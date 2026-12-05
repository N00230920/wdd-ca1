#!/usr/bin/env bash
#
# Deletes everything from create-infrastructure.sh and the load balancing
# tutorial, including the database and every uploaded file:
#
#   - the load balancer drop-alb and the target group drop-targets
#   - every instance in the security group drop-instances-sg, including any
#     you launched yourself
#   - the database drop-db and its subnet group drop-db-subnets
#   - the bucket drop-app-files-<account id>, the ECR repository drop-app and
#     the config under /drop-app/
#   - the security groups drop-instances-sg, drop-database-sg and drop-alb-sg
#   - the role drop-instance-role
#
# It is safe to run more than once, and skips anything that doesn't exist.
#
#   ./destroy-infrastructure.sh

set -euo pipefail

export AWS_REGION=eu-west-1

# Print output straight to the terminal, instead of opening it in a pager
# that waits for you to press q
export AWS_PAGER=""

ALB_NAME=drop-alb
TARGET_GROUP_NAME=drop-targets
SG_NAME=drop-instances-sg
DB_SG_NAME=drop-database-sg
ALB_SG_NAME=drop-alb-sg
ROLE_NAME=drop-instance-role
DB_ID=drop-db
DB_SUBNET_GROUP=drop-db-subnets
ECR_REPO=drop-app
PARAM_PATH=/drop-app

ACCOUNT_ID=$(aws sts get-caller-identity --query Account --output text)
BUCKET=drop-app-files-$ACCOUNT_ID

read -r -p "This deletes the drop app, its database and every uploaded file. Type 'drop-app' to continue: " ANSWER
if [ "$ANSWER" != "drop-app" ]; then
  echo "Cancelled, nothing was deleted."
  exit 1
fi

VPC_ID=$(aws ec2 describe-vpcs \
  --filters Name=is-default,Values=true \
  --query 'Vpcs[0].VpcId' \
  --output text)

security_group_id() {
  aws ec2 describe-security-groups \
    --filters Name=vpc-id,Values="$VPC_ID" Name=group-name,Values="$1" \
    --query 'SecurityGroups[0].GroupId' \
    --output text
}

# The database takes the longest to delete, so it's started first and waited
# for further down.

DB_STATUS=$(aws rds describe-db-instances \
  --query "DBInstances[?DBInstanceIdentifier=='$DB_ID'] | [0].DBInstanceStatus" \
  --output text)

if [ "$DB_STATUS" != "None" ] && [ "$DB_STATUS" != "deleting" ]; then
  echo "Deleting database $DB_ID"
  aws rds delete-db-instance \
    --db-instance-identifier "$DB_ID" \
    --skip-final-snapshot \
    --delete-automated-backups \
    > /dev/null
fi

# The load balancer goes next, because the target group can't be deleted
# while a load balancer is using it.

ALB_ARN=$(aws elbv2 describe-load-balancers \
  --query "LoadBalancers[?LoadBalancerName=='$ALB_NAME'] | [0].LoadBalancerArn" \
  --output text)

if [ "$ALB_ARN" != "None" ]; then
  echo "Deleting load balancer $ALB_NAME"
  aws elbv2 delete-load-balancer --load-balancer-arn "$ALB_ARN"
  aws elbv2 wait load-balancers-deleted --load-balancer-arns "$ALB_ARN"
fi

TARGET_GROUP_ARN=$(aws elbv2 describe-target-groups \
  --query "TargetGroups[?TargetGroupName=='$TARGET_GROUP_NAME'] | [0].TargetGroupArn" \
  --output text)

# AWS reports the load balancer as deleted shortly before it releases the
# target group, so the first attempts can fail with ResourceInUse. Keep trying
# for up to a minute.

if [ "$TARGET_GROUP_ARN" != "None" ]; then
  echo "Deleting target group $TARGET_GROUP_NAME"

  for _ in $(seq 12); do
    if aws elbv2 delete-target-group --target-group-arn "$TARGET_GROUP_ARN" 2> /dev/null; then
      break
    fi

    sleep 5
  done

  # If it still exists, one last try that shows the error
  if aws elbv2 describe-target-groups --target-group-arns "$TARGET_GROUP_ARN" > /dev/null 2>&1; then
    aws elbv2 delete-target-group --target-group-arn "$TARGET_GROUP_ARN"
  fi
fi

# Instances. A security group can't be deleted while an instance uses it.

SG_ID=$(security_group_id "$SG_NAME")

if [ "$SG_ID" != "None" ]; then
  INSTANCE_IDS=$(aws ec2 describe-instances \
    --filters Name=instance.group-id,Values="$SG_ID" \
      Name=instance-state-name,Values=pending,running,stopping,stopped \
    --query 'Reservations[].Instances[].InstanceId' \
    --output text)

  if [ -n "$INSTANCE_IDS" ]; then
    echo "Terminating instances: $INSTANCE_IDS"
    # $INSTANCE_IDS is left unquoted so that each ID is a separate argument
    # shellcheck disable=SC2086
    aws ec2 terminate-instances --instance-ids $INSTANCE_IDS > /dev/null
    # shellcheck disable=SC2086
    aws ec2 wait instance-terminated --instance-ids $INSTANCE_IDS
  fi
fi

# The bucket, with every file in it

if aws s3api head-bucket --bucket "$BUCKET" > /dev/null 2>&1; then
  echo "Deleting bucket $BUCKET and its files"
  aws s3 rb "s3://$BUCKET" --force > /dev/null
fi

# The ECR repository, with every image in it

if aws ecr describe-repositories --repository-names "$ECR_REPO" > /dev/null 2>&1; then
  echo "Deleting repository $ECR_REPO"
  aws ecr delete-repository --repository-name "$ECR_REPO" --force > /dev/null
fi

# The app's config

PARAM_NAMES=$(aws ssm get-parameters-by-path \
  --path "$PARAM_PATH" \
  --query 'Parameters[].Name' \
  --output text)

if [ -n "$PARAM_NAMES" ]; then
  echo "Deleting the config under $PARAM_PATH/"
  for NAME in $PARAM_NAMES; do
    aws ssm delete-parameter --name "$NAME"
  done
fi

# Wait for the database, then delete its subnet group, which can't be deleted
# while the database uses it.

if [ "$DB_STATUS" != "None" ]; then
  echo "Waiting for database $DB_ID to finish deleting"
  aws rds wait db-instance-deleted --db-instance-identifier "$DB_ID"
fi

if aws rds describe-db-subnet-groups --db-subnet-group-name "$DB_SUBNET_GROUP" > /dev/null 2>&1; then
  echo "Deleting database subnet group $DB_SUBNET_GROUP"
  aws rds delete-db-subnet-group --db-subnet-group-name "$DB_SUBNET_GROUP"
fi

# Security groups. After a load balancer or database is deleted, its network
# interfaces take a few minutes to go away, and its security group can't be
# deleted until they have. So keep trying for up to five minutes.

delete_security_group() {
  local name=$1
  local id
  id=$(security_group_id "$name")

  if [ "$id" = "None" ]; then
    return 0
  fi

  echo "Deleting security group $name"

  for _ in $(seq 30); do
    if aws ec2 delete-security-group --group-id "$id" > /dev/null 2>&1; then
      return 0
    fi

    sleep 10
  done

  # One last try, this time showing the error
  aws ec2 delete-security-group --group-id "$id" > /dev/null
}

# The database's group goes first, because its inbound rule refers to the
# instances' group, and the instances' group refers to the load balancer's.
delete_security_group "$DB_SG_NAME"
delete_security_group "$SG_NAME"
delete_security_group "$ALB_SG_NAME"

# The role. Its instance profile and policies have to be removed before the
# role itself can be deleted.

if aws iam get-role --role-name "$ROLE_NAME" > /dev/null 2>&1; then
  echo "Deleting role $ROLE_NAME"

  if aws iam get-instance-profile --instance-profile-name "$ROLE_NAME" > /dev/null 2>&1; then
    aws iam remove-role-from-instance-profile \
      --instance-profile-name "$ROLE_NAME" \
      --role-name "$ROLE_NAME" 2> /dev/null || true
    aws iam delete-instance-profile --instance-profile-name "$ROLE_NAME"
  fi

  for ARN in $(aws iam list-attached-role-policies --role-name "$ROLE_NAME" \
    --query 'AttachedPolicies[].PolicyArn' --output text); do
    aws iam detach-role-policy --role-name "$ROLE_NAME" --policy-arn "$ARN"
  done

  for POLICY in $(aws iam list-role-policies --role-name "$ROLE_NAME" \
    --query 'PolicyNames' --output text); do
    aws iam delete-role-policy --role-name "$ROLE_NAME" --policy-name "$POLICY"
  done

  aws iam delete-role --role-name "$ROLE_NAME"
fi

echo "Done."
