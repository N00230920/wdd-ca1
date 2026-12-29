#!/usr/bin/env bash
#
# Runs the drop app on ECS Fargate, behind a load balancer, in the default
# VPC. It creates:
#
#   - drop-alb-sg, which allows HTTP from anywhere, drop-tasks-sg, which only
#     allows the app's port 8000 from the load balancer, and drop-database-sg,
#     which only lets the tasks reach MySQL
#   - drop-db, an RDS MySQL database
#   - drop-app-files-<account id>, a private S3 bucket for uploaded files
#   - drop-app, an ECR repository, with an image built from this repository
#     if it doesn't have one yet
#   - the app's config in Parameter Store under /drop-app/
#   - ecsTaskExecutionRole, if you don't have it already, which ECS uses to
#     pull the image and read the config, and drop-task-role, which the app
#     uses to read and write the bucket
#   - the log group /ecs/drop-task
#   - GitHub as an identity provider in IAM, if your account doesn't have it,
#     and drop-app-github, a role that GitHub Actions in your repository uses
#     to push images and deploy them. Its ARN is stored in the repository
#     variable AWS_ROLE_ARN.
#   - the target group drop-targets, and the load balancer drop-alb with a
#     listener on port 80
#   - the cluster dropbox-cluster, the task definition drop-task, and the
#     service drop-service, which runs two tasks behind the load balancer
#
# It also creates the database tables, by running the image once with
# node db/migrate.js before the service starts.
#
# Run it from the root of the repository:
#
#   ./scripts/create-infrastructure.sh
#
# Delete everything again with ./scripts/destroy-infrastructure.sh

set -euo pipefail

cd "$(dirname "$0")/.."

export AWS_REGION=eu-west-1

# Print output straight to the terminal, instead of opening it in a pager
# that waits for you to press q
export AWS_PAGER=""

APP_PORT=8000
ALB_SG_NAME=drop-alb-sg
TASKS_SG_NAME=drop-tasks-sg
DB_SG_NAME=drop-database-sg
DB_ID=drop-db
DB_SUBNET_GROUP=drop-db-subnets
DB_NAME=dropbox
DB_USER=admin
ECR_REPO=drop-app
PARAM_PATH=/drop-app
EXECUTION_ROLE_NAME=ecsTaskExecutionRole
TASK_ROLE_NAME=drop-task-role
GITHUB_ROLE_NAME=drop-app-github
LOG_GROUP_NAME=/ecs/drop-task
TARGET_GROUP_NAME=drop-targets
ALB_NAME=drop-alb
CLUSTER_NAME=dropbox-cluster
SERVICE_NAME=drop-service
TASK_FAMILY=drop-task
CONTAINER_NAME=drop

# Every resource gets this tag, so that you can find them in the console
PROJECT_TAG=wdd-ecs
TAGS="Key=Project,Value=$PROJECT_TAG"

# The script uses the GitHub CLI to find your repository and to store the
# role's ARN in it

if ! command -v gh > /dev/null; then
  echo "The GitHub CLI isn't installed. Install it, run gh auth login, and run"
  echo "this script again."
  exit 1
fi

if ! gh auth status > /dev/null 2>&1; then
  echo "The GitHub CLI isn't logged in. Run gh auth login, and run this script"
  echo "again."
  exit 1
fi

# gh works out the repository from the folder's git remote
GITHUB_REPO=$(gh repo view --json nameWithOwner --jq .nameWithOwner)
GITHUB_BRANCH=$(gh repo view --json defaultBranchRef --jq .defaultBranchRef.name)

# The OIDC subject that GitHub puts in tokens for workflows on the default
# branch. Asking GitHub for it gets the exact format for your repository.
SUBJECT_PREFIX=$(gh api "repos/$GITHUB_REPO/actions/oidc/customization/sub" --jq .sub_claim_prefix)
SUBJECT="$SUBJECT_PREFIX:ref:refs/heads/$GITHUB_BRANCH"

ACCOUNT_ID=$(aws sts get-caller-identity --query Account --output text)
BUCKET=drop-app-files-$ACCOUNT_ID
FRONTEND_BUCKET=drop-ecs-frontend-$ACCOUNT_ID
FRONTEND_DISTRIBUTION_ID=$(gh api "repos/$GITHUB_REPO/actions/variables/CLOUDFRONT_DISTRIBUTION_ID" --jq .value)
REGISTRY=$ACCOUNT_ID.dkr.ecr.$AWS_REGION.amazonaws.com

# Find the default VPC and one subnet in each of two Availability Zones

VPC_ID=$(aws ec2 describe-vpcs \
  --filters Name=is-default,Values=true \
  --query 'Vpcs[0].VpcId' \
  --output text)

if [ "$VPC_ID" = "None" ]; then
  echo "This region has no default VPC. Create one in the VPC console with"
  echo "Actions, Create default VPC, and run this script again."
  exit 1
fi

subnet_in_zone() {
  aws ec2 describe-subnets \
    --filters Name=vpc-id,Values="$VPC_ID" Name=availability-zone,Values="$1" \
    --query 'Subnets[0].SubnetId' \
    --output text
}

SUBNET_A=$(subnet_in_zone "${AWS_REGION}a")
SUBNET_B=$(subnet_in_zone "${AWS_REGION}b")

security_group_id() {
  aws ec2 describe-security-groups \
    --filters Name=vpc-id,Values="$VPC_ID" Name=group-name,Values="$1" \
    --query 'SecurityGroups[0].GroupId' \
    --output text
}

# Stop if a previous run left resources behind

already_exists() {
  echo "$1 already exists, so this script has been run before."
  echo "Run ./scripts/destroy-infrastructure.sh first, then run this script again."
  exit 1
}

for sg in "$ALB_SG_NAME" "$TASKS_SG_NAME" "$DB_SG_NAME"; do
  if [ "$(security_group_id "$sg")" != "None" ]; then
    already_exists "The security group $sg"
  fi
done

if [ "$(aws ecs describe-clusters --clusters "$CLUSTER_NAME" \
  --query 'clusters[0].status' --output text)" = "ACTIVE" ]; then
  already_exists "The cluster $CLUSTER_NAME"
fi

if [ "$(aws elbv2 describe-load-balancers \
  --query "LoadBalancers[?LoadBalancerName=='$ALB_NAME'] | [0].LoadBalancerArn" \
  --output text)" != "None" ]; then
  already_exists "The load balancer $ALB_NAME"
fi

if [ "$(aws elbv2 describe-target-groups \
  --query "TargetGroups[?TargetGroupName=='$TARGET_GROUP_NAME'] | [0].TargetGroupArn" \
  --output text)" != "None" ]; then
  already_exists "The target group $TARGET_GROUP_NAME"
fi

if aws rds describe-db-instances --db-instance-identifier "$DB_ID" > /dev/null 2>&1; then
  already_exists "The database $DB_ID"
fi

if aws iam get-role --role-name "$GITHUB_ROLE_NAME" > /dev/null 2>&1; then
  already_exists "The role $GITHUB_ROLE_NAME"
fi

# Security groups. Traffic can only go internet -> load balancer (port 80)
# -> tasks (port 8000) -> database (port 3306).

echo "Creating security groups $ALB_SG_NAME, $TASKS_SG_NAME and $DB_SG_NAME"

create_security_group() {
  aws ec2 create-security-group \
    --group-name "$1" \
    --description "$2" \
    --vpc-id "$VPC_ID" \
    --tag-specifications "ResourceType=security-group,Tags=[{$TAGS}]" \
    --query GroupId \
    --output text
}

ALB_SG_ID=$(create_security_group "$ALB_SG_NAME" "Drop app load balancer")

aws ec2 authorize-security-group-ingress \
  --group-id "$ALB_SG_ID" \
  --protocol tcp \
  --port 80 \
  --cidr 0.0.0.0/0 \
  > /dev/null

# On Fargate, each task gets its own network interface, and this security
# group is attached to it. There's no port mapping like with docker run -p, so
# traffic goes straight to the app's port.
TASKS_SG_ID=$(create_security_group "$TASKS_SG_NAME" "Drop app ECS tasks")

aws ec2 authorize-security-group-ingress \
  --group-id "$TASKS_SG_ID" \
  --protocol tcp \
  --port "$APP_PORT" \
  --source-group "$ALB_SG_ID" \
  > /dev/null

DB_SG_ID=$(create_security_group "$DB_SG_NAME" "Drop app database")

aws ec2 authorize-security-group-ingress \
  --group-id "$DB_SG_ID" \
  --protocol tcp \
  --port 3306 \
  --source-group "$TASKS_SG_ID" \
  > /dev/null

# The database. It takes around 10 minutes to start, so it's created now and
# waited for further down.

echo "Creating database $DB_ID (ready in around 10 minutes)"

# 32 characters. RDS MySQL allows at most 41.
DB_PASSWORD=$(openssl rand -hex 16)

if ! aws rds describe-db-subnet-groups --db-subnet-group-name "$DB_SUBNET_GROUP" > /dev/null 2>&1; then
  aws rds create-db-subnet-group \
    --db-subnet-group-name "$DB_SUBNET_GROUP" \
    --db-subnet-group-description "Drop app database" \
    --subnet-ids "$SUBNET_A" "$SUBNET_B" \
    --tags "$TAGS" \
    > /dev/null
fi

aws rds create-db-instance \
  --db-instance-identifier "$DB_ID" \
  --engine mysql \
  --db-instance-class db.t4g.micro \
  --storage-type gp3 \
  --allocated-storage 20 \
  --storage-encrypted \
  --db-name "$DB_NAME" \
  --master-username "$DB_USER" \
  --master-user-password "$DB_PASSWORD" \
  --db-subnet-group-name "$DB_SUBNET_GROUP" \
  --vpc-security-group-ids "$DB_SG_ID" \
  --no-publicly-accessible \
  --backup-retention-period 1 \
  --tags "$TAGS" \
  > /dev/null

# S3 bucket for uploaded files, with all public access blocked. The app gives
# out short-lived signed links instead.

if aws s3api head-bucket --bucket "$BUCKET" > /dev/null 2>&1; then
  echo "Using the existing bucket $BUCKET"
else
  echo "Creating bucket $BUCKET"
  aws s3api create-bucket \
    --bucket "$BUCKET" \
    --create-bucket-configuration LocationConstraint="$AWS_REGION" \
    > /dev/null
fi

aws s3api put-public-access-block \
  --bucket "$BUCKET" \
  --public-access-block-configuration \
  BlockPublicAcls=true,IgnorePublicAcls=true,BlockPublicPolicy=true,RestrictPublicBuckets=true

# ECR repository for the app's image. The first task definition runs
# whatever is tagged "latest", so build and push one if it isn't there yet.
# After this, the deploy workflow pushes and deploys a new one every time
# something is merged to main.

if aws ecr describe-repositories --repository-names "$ECR_REPO" > /dev/null 2>&1; then
  echo "Using the existing repository $ECR_REPO"
else
  echo "Creating repository $ECR_REPO"
  aws ecr create-repository \
    --repository-name "$ECR_REPO" \
    --image-tag-mutability MUTABLE \
    --tags "$TAGS" \
    > /dev/null
fi

if ! aws ecr describe-images --repository-name "$ECR_REPO" --image-ids imageTag=latest > /dev/null 2>&1; then
  echo "Building the app's image and pushing it to $ECR_REPO"
  aws ecr get-login-password | docker login --username AWS --password-stdin "$REGISTRY"
  docker build --target production -t "$REGISTRY/$ECR_REPO:latest" .
  docker push "$REGISTRY/$ECR_REPO:latest"
fi

# The log group for the tasks' output

if [ "$(aws logs describe-log-groups --log-group-name-prefix "$LOG_GROUP_NAME" \
  --query "logGroups[?logGroupName=='$LOG_GROUP_NAME'] | length(@)" --output text)" = "0" ]; then
  echo "Creating log group $LOG_GROUP_NAME"
  aws logs create-log-group --log-group-name "$LOG_GROUP_NAME" --tags Project="$PROJECT_TAG"
fi

# The roles. Both are used by ECS tasks, so both trust ecs-tasks.amazonaws.com.
# put-role-policy replaces an inline policy with the same name, so running it
# on a role that already exists is safe.
#
# The execution role is what ECS itself uses to start a task: pull the image,
# read the config from Parameter Store and write to the log group. The task
# role is what the app inside the container uses, to reach the bucket.

TASKS_TRUST_POLICY='{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Principal": { "Service": "ecs-tasks.amazonaws.com" },
      "Action": "sts:AssumeRole"
    }
  ]
}'

if ! aws iam get-role --role-name "$EXECUTION_ROLE_NAME" > /dev/null 2>&1; then
  echo "Creating role $EXECUTION_ROLE_NAME"

  aws iam create-role \
    --role-name "$EXECUTION_ROLE_NAME" \
    --assume-role-policy-document "$TASKS_TRUST_POLICY" \
    > /dev/null

  aws iam attach-role-policy \
    --role-name "$EXECUTION_ROLE_NAME" \
    --policy-arn arn:aws:iam::aws:policy/service-role/AmazonECSTaskExecutionRolePolicy
fi

# DB_PASSWORD and APP_SECRET are SecureStrings encrypted with the AWS managed
# key aws/ssm, which needs no extra kms:Decrypt permission
aws iam put-role-policy \
  --role-name "$EXECUTION_ROLE_NAME" \
  --policy-name drop-ecs-task-execution \
  --policy-document "{
    \"Version\": \"2012-10-17\",
    \"Statement\": [
      {
        \"Effect\": \"Allow\",
        \"Action\": \"ssm:GetParameters\",
        \"Resource\": \"arn:aws:ssm:$AWS_REGION:$ACCOUNT_ID:parameter$PARAM_PATH/*\"
      },
      {
        \"Effect\": \"Allow\",
        \"Action\": \"logs:CreateLogGroup\",
        \"Resource\": \"*\"
      }
    ]
  }"

if ! aws iam get-role --role-name "$TASK_ROLE_NAME" > /dev/null 2>&1; then
  echo "Creating role $TASK_ROLE_NAME"

  aws iam create-role \
    --role-name "$TASK_ROLE_NAME" \
    --assume-role-policy-document "$TASKS_TRUST_POLICY" \
    --tags "$TAGS" \
    > /dev/null
fi

# The app uploads, downloads and deletes files
aws iam put-role-policy \
  --role-name "$TASK_ROLE_NAME" \
  --policy-name drop-s3-access \
  --policy-document "{
    \"Version\": \"2012-10-17\",
    \"Statement\": [
      {
        \"Effect\": \"Allow\",
        \"Action\": [\"s3:GetObject\", \"s3:PutObject\", \"s3:DeleteObject\"],
        \"Resource\": \"arn:aws:s3:::$BUCKET/*\"
      }
    ]
  }"

EXECUTION_ROLE_ARN=$(aws iam get-role --role-name "$EXECUTION_ROLE_NAME" --query Role.Arn --output text)
TASK_ROLE_ARN=$(aws iam get-role --role-name "$TASK_ROLE_NAME" --query Role.Arn --output text)

# GitHub as an identity provider. An account can only have one provider for
# GitHub, and every role that GitHub Actions uses shares it, so the script
# only adds it if it's missing.

PROVIDER_ARN=arn:aws:iam::$ACCOUNT_ID:oidc-provider/token.actions.githubusercontent.com

if aws iam get-open-id-connect-provider --open-id-connect-provider-arn "$PROVIDER_ARN" > /dev/null 2>&1; then
  # AWS only accepts tokens whose audience the provider lists
  AUDIENCES=$(aws iam get-open-id-connect-provider \
    --open-id-connect-provider-arn "$PROVIDER_ARN" \
    --query ClientIDList \
    --output text)

  case " $AUDIENCES " in
    *" sts.amazonaws.com "*) ;;
    *)
      aws iam add-client-id-to-open-id-connect-provider \
        --open-id-connect-provider-arn "$PROVIDER_ARN" \
        --client-id sts.amazonaws.com
      ;;
  esac
else
  echo "Adding GitHub as an identity provider"

  aws iam create-open-id-connect-provider \
    --url https://token.actions.githubusercontent.com \
    --client-id-list sts.amazonaws.com \
    > /dev/null
fi

# The role for GitHub Actions. The trust policy only accepts tokens from
# workflows on the default branch of your repository. The deploy workflow
# pushes the image to ECR, registers a new revision of the task definition
# that uses it, and points the service at that revision. Registering a
# revision that names the two roles above needs iam:PassRole on them.

echo "Creating role $GITHUB_ROLE_NAME for $GITHUB_REPO"

aws iam create-role \
  --role-name "$GITHUB_ROLE_NAME" \
  --tags "$TAGS" \
  --assume-role-policy-document "{
    \"Version\": \"2012-10-17\",
    \"Statement\": [
      {
        \"Effect\": \"Allow\",
        \"Principal\": { \"Federated\": \"$PROVIDER_ARN\" },
        \"Action\": \"sts:AssumeRoleWithWebIdentity\",
        \"Condition\": {
          \"StringEquals\": {
            \"token.actions.githubusercontent.com:aud\": \"sts.amazonaws.com\",
            \"token.actions.githubusercontent.com:sub\": \"$SUBJECT\"
          }
        }
      }
    ]
  }" \
  > /dev/null

aws iam put-role-policy \
  --role-name "$GITHUB_ROLE_NAME" \
  --policy-name publish-and-deploy-drop-app \
  --policy-document "{
    \"Version\": \"2012-10-17\",
    \"Statement\": [
      {
        \"Effect\": \"Allow\",
        \"Action\": \"ecr:GetAuthorizationToken\",
        \"Resource\": \"*\"
      },
      {
        \"Effect\": \"Allow\",
        \"Action\": [
          \"ecr:BatchCheckLayerAvailability\",
          \"ecr:BatchGetImage\",
          \"ecr:CompleteLayerUpload\",
          \"ecr:InitiateLayerUpload\",
          \"ecr:PutImage\",
          \"ecr:UploadLayerPart\"
        ],
        \"Resource\": \"arn:aws:ecr:$AWS_REGION:$ACCOUNT_ID:repository/$ECR_REPO\"
      },
      {
        \"Effect\": \"Allow\",
        \"Action\": [\"ecs:DescribeTaskDefinition\", \"ecs:RegisterTaskDefinition\"],
        \"Resource\": \"*\"
      },
      {
        \"Effect\": \"Allow\",
        \"Action\": [\"ecs:UpdateService\", \"ecs:DescribeServices\"],
        \"Resource\": \"arn:aws:ecs:$AWS_REGION:$ACCOUNT_ID:service/$CLUSTER_NAME/$SERVICE_NAME\"
      },
      {
        \"Effect\": \"Allow\",
        \"Action\": \"iam:PassRole\",
        \"Resource\": [\"$EXECUTION_ROLE_ARN\", \"$TASK_ROLE_ARN\"],
        \"Condition\": {
          \"StringEquals\": { \"iam:PassedToService\": \"ecs-tasks.amazonaws.com\" }
        }
      }
    ]
  }"

# Permissions used by deploy-frontend.yml. The bucket and CloudFront distribution
# are managed outside this script; scope access to this bucket and the configured
# CloudFront distribution.
aws iam put-role-policy \
  --role-name "$GITHUB_ROLE_NAME" \
  --policy-name publish-frontend-s3 \
  --policy-document "{
    \"Version\": \"2012-10-17\",
    \"Statement\": [
      {
        \"Effect\": \"Allow\",
        \"Action\": \"s3:ListBucket\",
        \"Resource\": \"arn:aws:s3:::$FRONTEND_BUCKET\"
      },
      {
        \"Effect\": \"Allow\",
        \"Action\": \"s3:PutObject\",
        \"Resource\": \"arn:aws:s3:::$FRONTEND_BUCKET/*\"
      }
    ]
  }"

aws iam put-role-policy \
  --role-name "$GITHUB_ROLE_NAME" \
  --policy-name invalidate-frontend-cloudfront \
  --policy-document "{
    \"Version\": \"2012-10-17\",
    \"Statement\": [
      {
        \"Effect\": \"Allow\",
        \"Action\": \"cloudfront:CreateInvalidation\",
        \"Resource\": \"arn:aws:cloudfront::$ACCOUNT_ID:distribution/$FRONTEND_DISTRIBUTION_ID\"
      }
    ]
  }"

GITHUB_ROLE_ARN=$(aws iam get-role --role-name "$GITHUB_ROLE_NAME" --query Role.Arn --output text)

echo "Storing the role's ARN in the AWS_ROLE_ARN variable of $GITHUB_REPO"
gh variable set AWS_ROLE_ARN --repo "$GITHUB_REPO" --body "$GITHUB_ROLE_ARN"

# ECS uses a service-linked role to manage the load balancer and network
# interfaces for you. AWS usually creates it the first time you use ECS, so
# this fails harmlessly when the role already exists.

aws iam create-service-linked-role --aws-service-name ecs.amazonaws.com > /dev/null 2>&1 || true

# The target group. Fargate tasks are registered by IP address, on the app's
# port. GET /health also checks that the task can reach the database. A
# target is checked every 10 seconds, and two checks in a row change its
# status.

echo "Creating target group $TARGET_GROUP_NAME"

TARGET_GROUP_ARN=$(aws elbv2 create-target-group \
  --name "$TARGET_GROUP_NAME" \
  --target-type ip \
  --protocol HTTP \
  --port "$APP_PORT" \
  --vpc-id "$VPC_ID" \
  --health-check-path /health \
  --health-check-interval-seconds 10 \
  --healthy-threshold-count 2 \
  --unhealthy-threshold-count 2 \
  --matcher HttpCode=200 \
  --tags "$TAGS" \
  --query 'TargetGroups[0].TargetGroupArn' \
  --output text)

# The default deregistration delay is 300 seconds, which makes every old task
# take five minutes to stop during a deployment

aws elbv2 modify-target-group-attributes \
  --target-group-arn "$TARGET_GROUP_ARN" \
  --attributes Key=deregistration_delay.timeout_seconds,Value=30 \
  > /dev/null

# The load balancer and its listener

echo "Creating load balancer $ALB_NAME"

ALB_ARN=$(aws elbv2 create-load-balancer \
  --name "$ALB_NAME" \
  --type application \
  --scheme internet-facing \
  --subnets "$SUBNET_A" "$SUBNET_B" \
  --security-groups "$ALB_SG_ID" \
  --tags "$TAGS" \
  --query 'LoadBalancers[0].LoadBalancerArn' \
  --output text)

aws elbv2 create-listener \
  --load-balancer-arn "$ALB_ARN" \
  --protocol HTTP \
  --port 80 \
  --default-actions Type=forward,TargetGroupArn="$TARGET_GROUP_ARN" \
  > /dev/null

# Wait for the database, then save the app's config. ECS reads it when a task
# starts, so it has to be there before the first one does.

echo "Waiting for database $DB_ID to be available"
aws rds wait db-instance-available --db-instance-identifier "$DB_ID"

DB_HOST=$(aws rds describe-db-instances \
  --db-instance-identifier "$DB_ID" \
  --query 'DBInstances[0].Endpoint.Address' \
  --output text)

echo "Saving the app's config under $PARAM_PATH/"

save_param() {
  aws ssm put-parameter \
    --name "$PARAM_PATH/$1" \
    --value "$2" \
    --type "${3:-String}" \
    --overwrite \
    > /dev/null
}

save_param NODE_ENV production
save_param PORT "$APP_PORT"
save_param DB_HOST "$DB_HOST"
save_param DB_PORT 3306
save_param DB_NAME "$DB_NAME"
save_param DB_USER "$DB_USER"
save_param DB_PASSWORD "$DB_PASSWORD" SecureString
save_param APP_SECRET "$(openssl rand -hex 32)" SecureString
save_param STORAGE_DRIVER s3
save_param S3_BUCKET "$BUCKET"
save_param AWS_REGION "$AWS_REGION"
save_param MAX_UPLOAD_MB 50
save_param TRUST_PROXY 1

# Every parameter under /drop-app/ becomes an environment variable in the
# container. ECS doesn't load a whole path by itself, so each one is listed
# in the task definition by name, with the ARN to read it from.

SECRETS=""
while read -r NAME ARN; do
  SECRETS="$SECRETS{\"name\": \"${NAME#"$PARAM_PATH"/}\", \"valueFrom\": \"$ARN\"},"
done < <(aws ssm get-parameters-by-path \
  --path "$PARAM_PATH" \
  --query 'Parameters[].[Name, ARN]' \
  --output text)
SECRETS="[${SECRETS%,}]"

# The cluster and the first revision of the task definition. The task
# definition has no tags, because the deploy workflow copies its settings
# into every new revision, and registering a revision with tags needs
# ecs:TagResource.

echo "Creating cluster $CLUSTER_NAME"

aws ecs create-cluster \
  --cluster-name "$CLUSTER_NAME" \
  --tags key=Project,value="$PROJECT_TAG" \
  > /dev/null

echo "Registering task definition $TASK_FAMILY"

aws ecs register-task-definition \
  --cli-input-json "{
    \"family\": \"$TASK_FAMILY\",
    \"networkMode\": \"awsvpc\",
    \"requiresCompatibilities\": [\"FARGATE\"],
    \"cpu\": \"256\",
    \"memory\": \"512\",
    \"runtimePlatform\": { \"cpuArchitecture\": \"X86_64\", \"operatingSystemFamily\": \"LINUX\" },
    \"executionRoleArn\": \"$EXECUTION_ROLE_ARN\",
    \"taskRoleArn\": \"$TASK_ROLE_ARN\",
    \"containerDefinitions\": [
      {
        \"name\": \"$CONTAINER_NAME\",
        \"image\": \"$REGISTRY/$ECR_REPO:latest\",
        \"essential\": true,
        \"portMappings\": [{ \"containerPort\": $APP_PORT, \"protocol\": \"tcp\" }],
        \"secrets\": $SECRETS,
        \"logConfiguration\": {
          \"logDriver\": \"awslogs\",
          \"options\": {
            \"awslogs-group\": \"$LOG_GROUP_NAME\",
            \"awslogs-region\": \"$AWS_REGION\",
            \"awslogs-stream-prefix\": \"ecs\"
          }
        }
      }
    ]
  }" \
  > /dev/null

# Fargate tasks in the default VPC need a public IP to pull the image from
# ECR and read Parameter Store, because there's no NAT gateway. The security
# group still only lets the load balancer in.
NETWORK="awsvpcConfiguration={subnets=[$SUBNET_A,$SUBNET_B],securityGroups=[$TASKS_SG_ID],assignPublicIp=ENABLED}"

# Create the database tables. This runs the app's image once, with the
# command replaced by node db/migrate.js, and waits for it to finish. Its
# output goes to the log group like any other task's.

echo "Creating the database tables"

MIGRATE_TASK_ARN=$(aws ecs run-task \
  --cluster "$CLUSTER_NAME" \
  --task-definition "$TASK_FAMILY" \
  --launch-type FARGATE \
  --network-configuration "$NETWORK" \
  --overrides "{\"containerOverrides\": [{\"name\": \"$CONTAINER_NAME\", \"command\": [\"node\", \"db/migrate.js\"]}]}" \
  --query 'tasks[0].taskArn' \
  --output text)

aws ecs wait tasks-stopped --cluster "$CLUSTER_NAME" --tasks "$MIGRATE_TASK_ARN"

MIGRATE_EXIT_CODE=$(aws ecs describe-tasks \
  --cluster "$CLUSTER_NAME" \
  --tasks "$MIGRATE_TASK_ARN" \
  --query 'tasks[0].containers[0].exitCode' \
  --output text)

if [ "$MIGRATE_EXIT_CODE" != "0" ]; then
  aws ecs describe-tasks \
    --cluster "$CLUSTER_NAME" \
    --tasks "$MIGRATE_TASK_ARN" \
    --query 'tasks[0].{Task: stoppedReason, Container: containers[0].reason}' \
    --output table
  echo "Creating the tables failed (exit code $MIGRATE_EXIT_CODE). Check the"
  echo "task's output in the log group $LOG_GROUP_NAME."
  exit 1
fi

# The service. A rolling deployment starts new tasks before it stops old
# ones (minimum 100%, maximum 200%), and the circuit breaker rolls back a
# deployment whose tasks keep failing.

echo "Creating service $SERVICE_NAME"

aws ecs create-service \
  --cluster "$CLUSTER_NAME" \
  --service-name "$SERVICE_NAME" \
  --task-definition "$TASK_FAMILY" \
  --desired-count 2 \
  --launch-type FARGATE \
  --network-configuration "$NETWORK" \
  --load-balancers "targetGroupArn=$TARGET_GROUP_ARN,containerName=$CONTAINER_NAME,containerPort=$APP_PORT" \
  --health-check-grace-period-seconds 120 \
  --deployment-configuration "minimumHealthyPercent=100,maximumPercent=200,deploymentCircuitBreaker={enable=true,rollback=true}" \
  --tags key=Project,value="$PROJECT_TAG" \
  > /dev/null

echo "Waiting for both tasks to start and pass their health checks"
aws ecs wait services-stable --cluster "$CLUSTER_NAME" --services "$SERVICE_NAME"

ALB_DNS=$(aws elbv2 describe-load-balancers \
  --load-balancer-arns "$ALB_ARN" \
  --query 'LoadBalancers[0].DNSName' \
  --output text)

echo
echo "Done. Open http://$ALB_DNS in a browser, or"
echo "http://$ALB_DNS/health to check that the app can reach the database."
echo
echo "Every push to $GITHUB_BRANCH now builds a new image and deploys it to"
echo "$SERVICE_NAME, using the role $GITHUB_ROLE_NAME."
