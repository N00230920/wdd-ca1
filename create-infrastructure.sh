#!/usr/bin/env bash
#
# Creates two EC2 instances in the default VPC, one in eu-west-1a and one in
# eu-west-1b. Each one runs a copy of the drop app in Docker.
#
# It also creates everything the app needs to start:
#   - drop-instances-sg, a security group that allows HTTP in from anywhere
#   - drop-database-sg, a security group that only lets the instances reach MySQL
#   - drop-db, an RDS MySQL database
#   - drop-app-files-<account id>, an S3 bucket for uploaded files
#   - drop-app, an ECR repository, with an image built from this repository
#     if it doesn't have one yet
#   - the app's config in Parameter Store under /drop-app/
#   - drop-instance-role, a role that lets the instances pull the image, read
#     the config, use the bucket, and lets you open a shell on them with
#     Session Manager
#
# Run it from the root of the repository:
#
#   ./create-infrastructure.sh
#
# Delete everything again with ./destroy-infrastructure.sh

set -euo pipefail

cd "$(dirname "$0")"

export AWS_REGION=eu-west-1

# Print output straight to the terminal, instead of opening it in a pager
# that waits for you to press q
export AWS_PAGER=""

INSTANCE_TYPE=t3.micro
SG_NAME=drop-instances-sg
DB_SG_NAME=drop-database-sg
ROLE_NAME=drop-instance-role
DB_ID=drop-db
DB_SUBNET_GROUP=drop-db-subnets
DB_NAME=dropbox
DB_USER=admin
ECR_REPO=drop-app
PARAM_PATH=/drop-app

# Every resource gets this tag, so that you can find them in the console.
# The publish workflow also uses it to find the instances to deploy to.
PROJECT_TAG=wdd-load-balancing
TAGS="Key=Project,Value=$PROJECT_TAG"

ACCOUNT_ID=$(aws sts get-caller-identity --query Account --output text)
BUCKET=drop-app-files-$ACCOUNT_ID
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

# Stop if a previous run left resources behind

EXISTING_SG=$(aws ec2 describe-security-groups \
  --filters Name=vpc-id,Values="$VPC_ID" Name=group-name,Values="$SG_NAME" \
  --query 'SecurityGroups[0].GroupId' \
  --output text)

if [ "$EXISTING_SG" != "None" ]; then
  echo "$SG_NAME already exists, so this script has been run before."
  echo "Run ./destroy-infrastructure.sh first, then run this script again."
  exit 1
fi

# The latest Amazon Linux 2023 image for x86. AWS publishes its ID in
# Parameter Store, so it never has to be looked up by hand.

AMI_ID=$(aws ssm get-parameter \
  --name /aws/service/ami-amazon-linux-latest/al2023-ami-kernel-default-x86_64 \
  --query Parameter.Value \
  --output text)

# Security groups. The instances accept HTTP from anywhere, and the database
# only accepts MySQL connections from the instances.

echo "Creating security groups $SG_NAME and $DB_SG_NAME"

SG_ID=$(aws ec2 create-security-group \
  --group-name "$SG_NAME" \
  --description "Drop app instances" \
  --vpc-id "$VPC_ID" \
  --tag-specifications "ResourceType=security-group,Tags=[{$TAGS}]" \
  --query GroupId \
  --output text)

aws ec2 authorize-security-group-ingress \
  --group-id "$SG_ID" \
  --protocol tcp \
  --port 80 \
  --cidr 0.0.0.0/0 \
  > /dev/null

DB_SG_ID=$(aws ec2 create-security-group \
  --group-name "$DB_SG_NAME" \
  --description "Drop app database" \
  --vpc-id "$VPC_ID" \
  --tag-specifications "ResourceType=security-group,Tags=[{$TAGS}]" \
  --query GroupId \
  --output text)

aws ec2 authorize-security-group-ingress \
  --group-id "$DB_SG_ID" \
  --protocol tcp \
  --port 3306 \
  --source-group "$SG_ID" \
  > /dev/null

# The database. It takes around 10 minutes to start, so it's created now and
# waited for further down.

echo "Creating database $DB_ID (ready in around 10 minutes)"

# 32 characters. RDS MySQL allows at most 41.
DB_PASSWORD=$(openssl rand -hex 16)

aws rds create-db-subnet-group \
  --db-subnet-group-name "$DB_SUBNET_GROUP" \
  --db-subnet-group-description "Drop app database" \
  --subnet-ids "$SUBNET_A" "$SUBNET_B" \
  --tags "$TAGS" \
  > /dev/null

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

# ECR repository for the app's image. The instances start whatever is tagged
# "latest", so build and push one if it isn't there yet. After this, the
# publish workflow pushes a new one every time something is merged to main.

if aws ecr describe-repositories --repository-names "$ECR_REPO" > /dev/null 2>&1; then
  echo "Using the existing repository $ECR_REPO"
else
  echo "Creating repository $ECR_REPO"
  aws ecr create-repository --repository-name "$ECR_REPO" --tags "$TAGS" > /dev/null
fi

if ! aws ecr describe-images --repository-name "$ECR_REPO" --image-ids imageTag=latest > /dev/null 2>&1; then
  echo "Building the app's image and pushing it to $ECR_REPO"
  aws ecr get-login-password | docker login --username AWS --password-stdin "$REGISTRY"
  docker build --target production -t "$REGISTRY/$ECR_REPO:latest" .
  docker push "$REGISTRY/$ECR_REPO:latest"
fi

# Role for the instances

if aws iam get-role --role-name "$ROLE_NAME" > /dev/null 2>&1; then
  echo "Using the existing role $ROLE_NAME"
else
  echo "Creating role $ROLE_NAME"

  aws iam create-role \
    --role-name "$ROLE_NAME" \
    --assume-role-policy-document '{
      "Version": "2012-10-17",
      "Statement": [{
        "Effect": "Allow",
        "Principal": { "Service": "ec2.amazonaws.com" },
        "Action": "sts:AssumeRole"
      }]
    }' \
    > /dev/null

  aws iam create-instance-profile \
    --instance-profile-name "$ROLE_NAME" \
    > /dev/null

  aws iam add-role-to-instance-profile \
    --instance-profile-name "$ROLE_NAME" \
    --role-name "$ROLE_NAME"
fi

# Session Manager, and pulling images from ECR
aws iam attach-role-policy \
  --role-name "$ROLE_NAME" \
  --policy-arn arn:aws:iam::aws:policy/AmazonSSMManagedInstanceCore
aws iam attach-role-policy \
  --role-name "$ROLE_NAME" \
  --policy-arn arn:aws:iam::aws:policy/AmazonEC2ContainerRegistryReadOnly

# Reading the app's config, and using the bucket
aws iam put-role-policy \
  --role-name "$ROLE_NAME" \
  --policy-name drop-app-access \
  --policy-document "{
    \"Version\": \"2012-10-17\",
    \"Statement\": [
      {
        \"Effect\": \"Allow\",
        \"Action\": \"ssm:GetParametersByPath\",
        \"Resource\": [
          \"arn:aws:ssm:$AWS_REGION:$ACCOUNT_ID:parameter$PARAM_PATH\",
          \"arn:aws:ssm:$AWS_REGION:$ACCOUNT_ID:parameter$PARAM_PATH/*\"
        ]
      },
      {
        \"Effect\": \"Allow\",
        \"Action\": [\"s3:GetObject\", \"s3:PutObject\", \"s3:DeleteObject\"],
        \"Resource\": \"arn:aws:s3:::$BUCKET/*\"
      }
    ]
  }"

# Wait for the database, then save the app's config. The instances read it
# when they start, so it has to be there before they're launched.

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
save_param PORT 8000
save_param DB_HOST "$DB_HOST"
save_param DB_PORT 3306
save_param DB_NAME "$DB_NAME"
save_param DB_USER "$DB_USER"
save_param DB_PASSWORD "$DB_PASSWORD" SecureString
save_param APP_SECRET "$(openssl rand -hex 32)" SecureString
save_param STORAGE_DRIVER s3
save_param S3_BUCKET "$BUCKET"
save_param AWS_REGION "$AWS_REGION"

# The boot script. It installs Docker, then pulls the app's image from ECR and
# starts it with the config from Parameter Store. It also adds the
# deploy-drop command that the publish workflow uses to deploy new versions.
# Windows line endings are removed, because Linux can't run a script with them.

USER_DATA=$(tr -d '\r' < deploy/user-data.sh)

# Launches one instance. $1 is its name, $2 is the subnet.

launch_instance() {
  local name=$1
  local subnet=$2

  # A role that was created seconds ago can take a little while to reach EC2,
  # and until it does, run-instances fails with "Invalid IAM Instance Profile".
  # So try a few times before giving up.
  local error_file
  error_file=$(mktemp)

  for _ in 1 2 3 4 5 6; do
    # HttpPutResponseHopLimit=2 lets the container, which is one network hop
    # further away than the instance, get the role's credentials for S3.
    if aws ec2 run-instances \
      --image-id "$AMI_ID" \
      --instance-type "$INSTANCE_TYPE" \
      --subnet-id "$subnet" \
      --security-group-ids "$SG_ID" \
      --iam-instance-profile Name="$ROLE_NAME" \
      --metadata-options HttpTokens=required,HttpEndpoint=enabled,HttpPutResponseHopLimit=2 \
      --user-data "$USER_DATA" \
      --tag-specifications "ResourceType=instance,Tags=[{Key=Name,Value=drop-$name},{$TAGS}]" \
      --query 'Instances[0].InstanceId' \
      --output text 2> "$error_file"; then
      return 0
    fi

    sleep 5
  done

  cat "$error_file" >&2
  return 1
}

echo "Launching drop-instance-1 in ${AWS_REGION}a"
INSTANCE_1=$(launch_instance instance-1 "$SUBNET_A")

echo "Launching drop-instance-2 in ${AWS_REGION}b"
INSTANCE_2=$(launch_instance instance-2 "$SUBNET_B")

echo "Waiting for both instances to be running"
aws ec2 wait instance-running --instance-ids "$INSTANCE_1" "$INSTANCE_2"

# Create the database tables. This only needs doing once, from one instance,
# and only works once the app's container is running there, which takes a few
# minutes after the instance starts.

echo "Waiting for drop-instance-1 to connect to Session Manager"
until [ "$(aws ssm describe-instance-information \
  --filters Key=InstanceIds,Values="$INSTANCE_1" \
  --query 'length(InstanceInformationList)' \
  --output text)" = "1" ]; do
  sleep 10
done

echo "Creating the database tables (waits for the app to start first)"

COMMAND_ID=$(aws ssm send-command \
  --instance-ids "$INSTANCE_1" \
  --document-name AWS-RunShellScript \
  --parameters '{"commands": ["for i in $(seq 40); do docker exec drop node db/migrate.js && exit 0; sleep 15; done; exit 1"]}' \
  --query Command.CommandId \
  --output text)

while true; do
  STATUS=$(aws ssm get-command-invocation \
    --command-id "$COMMAND_ID" \
    --instance-id "$INSTANCE_1" \
    --query Status \
    --output text 2> /dev/null || echo Pending)

  case "$STATUS" in
    Pending | InProgress | Delayed) sleep 15 ;;
    *) break ;;
  esac
done

aws ssm get-command-invocation \
  --command-id "$COMMAND_ID" \
  --instance-id "$INSTANCE_1" \
  --query StandardOutputContent \
  --output text

if [ "$STATUS" != "Success" ]; then
  echo "Creating the tables failed ($STATUS). Open a shell on drop-instance-1 with"
  echo "Session Manager and check 'docker logs drop' and /var/log/cloud-init-output.log."
  exit 1
fi

aws ec2 describe-instances \
  --instance-ids "$INSTANCE_1" "$INSTANCE_2" \
  --query 'Reservations[].Instances[].{Name: Tags[?Key==`Name`] | [0].Value, ID: InstanceId, Zone: Placement.AvailabilityZone, PublicIP: PublicIpAddress}' \
  --output table

echo
echo "Done. Open http://<PublicIP> for each instance in a browser, or"
echo "http://<PublicIP>/health to check that it can reach the database."
