#!/usr/bin/env bash
#
# Launches one more instance running the drop app, set up the same way as the
# two that create-infrastructure.sh makes. Give it a name:
#
#   ./add-instance.sh instance-3
#
# It does not register the instance with a target group. That part is up to you.
#
# Run ./create-infrastructure.sh before this, because the new instance uses the
# security group, role, database and config that script creates.

set -euo pipefail

cd "$(dirname "$0")"

export AWS_REGION=eu-west-1

# Print output straight to the terminal, instead of opening it in a pager
# that waits for you to press q
export AWS_PAGER=""

INSTANCE_TYPE=t3.micro
SG_NAME=drop-instances-sg
ROLE_NAME=drop-instance-role
PROJECT_TAG=wdd-load-balancing

if [ $# -ne 1 ]; then
  echo "Give the new instance a name, for example:"
  echo "  ./add-instance.sh instance-3"
  exit 1
fi

NAME=$1

VPC_ID=$(aws ec2 describe-vpcs \
  --filters Name=is-default,Values=true \
  --query 'Vpcs[0].VpcId' \
  --output text)

SG_ID=$(aws ec2 describe-security-groups \
  --filters Name=vpc-id,Values="$VPC_ID" Name=group-name,Values="$SG_NAME" \
  --query 'SecurityGroups[0].GroupId' \
  --output text)

if [ "$SG_ID" = "None" ]; then
  echo "$SG_NAME doesn't exist. Run ./create-infrastructure.sh first."
  exit 1
fi

# The new instance goes in eu-west-1a. The load balancer only sends traffic to
# the Availability Zones it was created in, which are 1a and 1b.
SUBNET=$(aws ec2 describe-subnets \
  --filters Name=vpc-id,Values="$VPC_ID" Name=availability-zone,Values="${AWS_REGION}a" \
  --query 'Subnets[0].SubnetId' \
  --output text)

AMI_ID=$(aws ssm get-parameter \
  --name /aws/service/ami-amazon-linux-latest/al2023-ami-kernel-default-x86_64 \
  --query Parameter.Value \
  --output text)

# The same boot script as the other instances. Windows line endings are
# removed, because Linux can't run a script with them.
USER_DATA=$(tr -d '\r' < deploy/user-data.sh)

echo "Launching drop-$NAME in ${AWS_REGION}a"

# HttpPutResponseHopLimit=2 lets the container get the role's credentials for S3
INSTANCE_ID=$(aws ec2 run-instances \
  --image-id "$AMI_ID" \
  --instance-type "$INSTANCE_TYPE" \
  --subnet-id "$SUBNET" \
  --security-group-ids "$SG_ID" \
  --iam-instance-profile Name="$ROLE_NAME" \
  --metadata-options HttpTokens=required,HttpEndpoint=enabled,HttpPutResponseHopLimit=2 \
  --user-data "$USER_DATA" \
  --tag-specifications "ResourceType=instance,Tags=[{Key=Name,Value=drop-$NAME},{Key=Project,Value=$PROJECT_TAG}]" \
  --query 'Instances[0].InstanceId' \
  --output text)

echo "Waiting for it to be running"
aws ec2 wait instance-running --instance-ids "$INSTANCE_ID"

echo
echo "Done. drop-$NAME is $INSTANCE_ID. The app takes another few minutes to start."
echo "It isn't registered with a target group, so the load balancer doesn't"
echo "know it exists yet."
