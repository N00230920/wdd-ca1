#!/usr/bin/env bash
#
# Deletes everything from create-infrastructure.sh, including the database
# and every uploaded file:
#
#   - every service in the cluster dropbox-cluster, and then the cluster
#   - every revision of the task definition drop-task
#   - the load balancer drop-alb and the target group drop-targets
#   - the database drop-db and its subnet group drop-db-subnets
#   - the bucket drop-app-files-<account id>, the ECR repository drop-app,
#     the config under /drop-app/ and the log group /ecs/drop-task
#   - the security groups drop-database-sg, drop-tasks-sg and drop-alb-sg
#   - the roles drop-task-role and drop-app-github, and the drop app's policy
#     on ecsTaskExecutionRole
#
# It also deletes what the earlier EC2 version of the app left behind: every
# instance in drop-instances-sg, that security group, dropbox-alb-sg and the
# role drop-instance-role.
#
# It doesn't delete the role ecsTaskExecutionRole, or GitHub as an identity
# provider, because other work in your account can use them.
#
# It is safe to run more than once, and skips anything that doesn't exist.
#
#   ./scripts/destroy-infrastructure.sh

set -euo pipefail

export AWS_REGION=eu-west-1

# Print output straight to the terminal, instead of opening it in a pager
# that waits for you to press q
export AWS_PAGER=""

CLUSTER_NAME=dropbox-cluster
TASK_FAMILY=drop-task
ALB_NAME=drop-alb
TARGET_GROUP_NAME=drop-targets
TASKS_SG_NAME=drop-tasks-sg
DB_SG_NAME=drop-database-sg
ALB_SG_NAME=drop-alb-sg
DB_ID=drop-db
DB_SUBNET_GROUP=drop-db-subnets
ECR_REPO=drop-app
PARAM_PATH=/drop-app
LOG_GROUP_NAME=/ecs/drop-task
EXECUTION_ROLE_NAME=ecsTaskExecutionRole
EXECUTION_POLICY_NAME=drop-ecs-task-execution
TASK_ROLE_NAME=drop-task-role
GITHUB_ROLE_NAME=drop-app-github

# Left over from the EC2 version of the app
INSTANCES_SG_NAME=drop-instances-sg
OLD_ALB_SG_NAME=dropbox-alb-sg
INSTANCE_ROLE_NAME=drop-instance-role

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

# Services next. Deleting a service with --force stops its tasks, and a
# cluster can't be deleted while it still has services. While a task is
# running, its network interface keeps drop-tasks-sg in use.

CLUSTER_STATUS=$(aws ecs describe-clusters \
  --clusters "$CLUSTER_NAME" \
  --query 'clusters[0].status' \
  --output text)

if [ "$CLUSTER_STATUS" = "ACTIVE" ]; then
  SERVICE_ARNS=$(aws ecs list-services \
    --cluster "$CLUSTER_NAME" \
    --query 'serviceArns' \
    --output text)

  if [ -n "$SERVICE_ARNS" ]; then
    for service in $SERVICE_ARNS; do
      echo "Deleting service ${service##*/}"
      aws ecs delete-service \
        --cluster "$CLUSTER_NAME" \
        --service "$service" \
        --force \
        > /dev/null
    done

    echo "Waiting for the services' tasks to stop"
    # $SERVICE_ARNS is left unquoted so that each ARN is a separate argument
    # shellcheck disable=SC2086
    aws ecs wait services-inactive --cluster "$CLUSTER_NAME" --services $SERVICE_ARNS
  fi

  # Tasks started without a service, such as the one that creates the
  # database tables, if it's still running
  TASK_ARNS=$(aws ecs list-tasks \
    --cluster "$CLUSTER_NAME" \
    --query 'taskArns' \
    --output text)

  if [ -n "$TASK_ARNS" ]; then
    for task in $TASK_ARNS; do
      echo "Stopping task ${task##*/}"
      aws ecs stop-task --cluster "$CLUSTER_NAME" --task "$task" > /dev/null
    done

    # shellcheck disable=SC2086
    aws ecs wait tasks-stopped --cluster "$CLUSTER_NAME" --tasks $TASK_ARNS
  fi

  echo "Deleting cluster $CLUSTER_NAME"
  aws ecs delete-cluster --cluster "$CLUSTER_NAME" > /dev/null
fi

# Task definitions. A revision has to be deregistered before it can be
# deleted.

ACTIVE_REVISIONS=$(aws ecs list-task-definitions \
  --family-prefix "$TASK_FAMILY" \
  --status ACTIVE \
  --query 'taskDefinitionArns' \
  --output text)

for revision in $ACTIVE_REVISIONS; do
  echo "Deregistering task definition ${revision##*/}"
  aws ecs deregister-task-definition --task-definition "$revision" > /dev/null
done

INACTIVE_REVISIONS=$(aws ecs list-task-definitions \
  --family-prefix "$TASK_FAMILY" \
  --status INACTIVE \
  --query 'taskDefinitionArns' \
  --output text)

for revision in $INACTIVE_REVISIONS; do
  echo "Deleting task definition ${revision##*/}"
  aws ecs delete-task-definitions --task-definitions "$revision" > /dev/null || true
done

# The load balancer goes before the target group, because the target group
# can't be deleted while a load balancer is using it.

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

# Instances from the EC2 version of the app. A security group can't be
# deleted while an instance uses it.

INSTANCES_SG_ID=$(security_group_id "$INSTANCES_SG_NAME")

if [ "$INSTANCES_SG_ID" != "None" ]; then
  INSTANCE_IDS=$(aws ec2 describe-instances \
    --filters Name=instance.group-id,Values="$INSTANCES_SG_ID" \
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

# The log group, with the tasks' output

if [ "$(aws logs describe-log-groups --log-group-name-prefix "$LOG_GROUP_NAME" \
  --query "logGroups[?logGroupName=='$LOG_GROUP_NAME'] | length(@)" --output text)" != "0" ]; then
  echo "Deleting log group $LOG_GROUP_NAME"
  aws logs delete-log-group --log-group-name "$LOG_GROUP_NAME"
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

# Security groups. Stopped tasks and a deleted load balancer or database leave
# network interfaces behind for a few minutes, and a security group can't be
# deleted until they've gone. So keep trying for up to five minutes.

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

# A group can't be deleted while another group's rules refer to it. The
# database's group refers to the tasks' and the instances', and those refer
# to the load balancers', so they go in this order.
delete_security_group "$DB_SG_NAME"
delete_security_group "$TASKS_SG_NAME"
delete_security_group "$INSTANCES_SG_NAME"
delete_security_group "$ALB_SG_NAME"
delete_security_group "$OLD_ALB_SG_NAME"

# The roles. A role can't be deleted while it still has policies or is in an
# instance profile, so those are removed first.

delete_role() {
  local name=$1

  if ! aws iam get-role --role-name "$name" > /dev/null 2>&1; then
    return 0
  fi

  echo "Deleting role $name"

  if aws iam get-instance-profile --instance-profile-name "$name" > /dev/null 2>&1; then
    aws iam remove-role-from-instance-profile \
      --instance-profile-name "$name" \
      --role-name "$name" 2> /dev/null || true
    aws iam delete-instance-profile --instance-profile-name "$name"
  fi

  for policy in $(aws iam list-role-policies --role-name "$name" --query PolicyNames --output text); do
    aws iam delete-role-policy --role-name "$name" --policy-name "$policy"
  done

  for policy_arn in $(aws iam list-attached-role-policies --role-name "$name" \
    --query 'AttachedPolicies[].PolicyArn' --output text); do
    aws iam detach-role-policy --role-name "$name" --policy-arn "$policy_arn"
  done

  aws iam delete-role --role-name "$name"
}

delete_role "$TASK_ROLE_NAME"
delete_role "$GITHUB_ROLE_NAME"
delete_role "$INSTANCE_ROLE_NAME"

# ecsTaskExecutionRole stays, but loses the permission to read /drop-app/

if aws iam get-role-policy --role-name "$EXECUTION_ROLE_NAME" \
  --policy-name "$EXECUTION_POLICY_NAME" > /dev/null 2>&1; then
  echo "Removing $EXECUTION_POLICY_NAME from $EXECUTION_ROLE_NAME"
  aws iam delete-role-policy --role-name "$EXECUTION_ROLE_NAME" --policy-name "$EXECUTION_POLICY_NAME"
fi

echo "Done."
