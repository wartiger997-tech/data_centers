// Extra copy-paste example commands per AWS service (slug → commands).
// Rendered under the main code sample on each /aws/[slug] page.
export const awsCommands: Record<string, string[]> = {
  ec2: [
    "aws ec2 describe-instances --filters Name=instance-state-name,Values=running",
    "aws ec2 create-tags --resources i-0123 --tags Key=role,Value=web",
    "aws ec2 stop-instances --instance-ids i-0123",
  ],
  lambda: [
    "aws lambda list-functions --max-items 10",
    "aws lambda update-function-code --function-name my-fn --zip-file fileb://code.zip",
    "aws lambda invoke --function-name my-fn --payload '{\"name\":\"Ada\"}' out.json",
  ],
  ecs: [
    "aws ecs list-clusters",
    "aws ecs describe-services --cluster prod --services my-app",
    "aws ecs update-service --cluster prod --service my-app --desired-count 6",
  ],
  eks: [
    "aws eks list-clusters",
    "aws eks describe-cluster --name prod --query cluster.status",
    "kubectl get pods -A",
  ],
  s3: [
    "aws s3 mb s3://my-bucket",
    "aws s3 cp file.txt s3://my-bucket/ --sse aws:kms",
    "aws s3api list-objects-v2 --bucket my-bucket --query 'Contents[].Key'",
  ],
  ebs: [
    "aws ec2 describe-volumes --filters Name=volume-type,Values=gp3",
    "aws ec2 create-snapshot --volume-id vol-0123 --description nightly",
    "aws ec2 modify-volume --volume-id vol-0123 --size 1000",
  ],
  efs: [
    "aws efs describe-file-systems",
    "aws efs create-mount-target --file-system-id fs-0123 --subnet-id subnet-1",
    "aws efs describe-mount-targets --file-system-id fs-0123",
  ],
  rds: [
    "aws rds describe-db-instances --db-instance-identifier prod-db",
    "aws rds create-db-snapshot --db-instance-identifier prod-db --db-snapshot-identifier snap-1",
    "aws rds reboot-db-instance --db-instance-identifier prod-db --force-failover",
  ],
  dynamodb: [
    "aws dynamodb list-tables",
    "aws dynamodb get-item --table-name users --key '{\"userId\":{\"S\":\"u-1\"}}'",
    "aws dynamodb query --table-name users --key-condition-expression 'userId = :u' --expression-attribute-values '{\":u\":{\"S\":\"u-1\"}}'",
  ],
  elasticache: [
    "aws elasticache describe-cache-clusters",
    "aws elasticache describe-cache-parameters --cache-parameter-group-name default.redis7",
    "aws elasticache create-snapshot --cache-cluster-id redis-1 --snapshot-name snap-1",
  ],
  vpc: [
    "aws ec2 describe-vpcs",
    "aws ec2 describe-route-tables --filters Name=vpc-id,Values=vpc-0123",
    "aws ec2 describe-network-interfaces --filters Name=vpc-id,Values=vpc-0123",
  ],
  route53: [
    "aws route53 list-hosted-zones",
    "aws route53 list-resource-record-sets --hosted-zone-id Z123",
    "aws route53 get-health-check-status --health-check-id abc",
  ],
  cloudfront: [
    "aws cloudfront list-distributions",
    "aws cloudfront get-distribution-config --id E123",
    "aws cloudfront list-invalidations --distribution-id E123",
  ],
  elb: [
    "aws elbv2 describe-load-balancers",
    "aws elbv2 describe-target-health --target-group-arn $TG",
    "aws elbv2 describe-listeners --load-balancer-arn $LB",
  ],
  iam: [
    "aws iam get-user --user-name alice",
    "aws iam list-attached-role-policies --role-name app-role",
    "aws iam simulate-principal-policy --policy-source-arn arn:aws:iam::111:user/alice --action-names s3:GetObject",
  ],
  kms: [
    "aws kms list-keys",
    "aws kms describe-key --key-id alias/my-key",
    "aws kms encrypt --key-id alias/my-key --plaintext 'hello' --query CiphertextBlob --output text",
  ],
  cognito: [
    "aws cognito-idp list-user-pools --max-results 10",
    "aws cognito-idp admin-get-user --user-pool-id us-east-1_ABC --username alice",
    "aws cognito-identity get-id --identity-pool-id us-east-1:pool",
  ],
  sqs: [
    "aws sqs list-queues",
    "aws sqs get-queue-attributes --queue-url $Q --attribute-names ApproximateNumberOfMessages",
    "aws sqs purge-queue --queue-url $Q",
  ],
  sns: [
    "aws sns list-topics",
    "aws sns list-subscriptions-by-topic --topic-arn $ARN",
    "aws sns publish --topic-arn $ARN --message 'hello'",
  ],
  eventbridge: [
    "aws events list-event-buses",
    "aws events list-rules --event-bus-name default",
    "aws events put-events --entries '[{\"Source\":\"app\",\"DetailType\":\"deploy\",\"Detail\":\"{}\"}]'",
  ],
  "step-functions": [
    "aws stepfunctions list-state-machines",
    "aws stepfunctions start-execution --state-machine-arn $ARN --input '{\"k\":1}'",
    "aws stepfunctions describe-execution --execution-arn $EXEC",
  ],
  kinesis: [
    "aws kinesis list-streams",
    "aws kinesis describe-stream --stream-name events",
    "aws kinesis get-shard-iterator --stream-name events --shard-id shardId-000000000000 --shard-iterator-type TRIM_HORIZON",
  ],
  athena: [
    "aws athena list-databases --catalog DataCatalog",
    "aws athena start-query-execution --query-string 'SELECT 1' --result-configuration OutputLocation=s3://q/",
    "aws athena get-query-results --query-execution-id $QID",
  ],
  sagemaker: [
    "aws sagemaker list-notebook-instances",
    "aws sagemaker list-training-jobs --max-results 5",
    "aws sagemaker list-endpoints",
  ],
  bedrock: [
    "aws bedrock list-foundation-models --query 'modelSummaries[].modelId'",
    "aws bedrock-runtime invoke-model --model-id anthropic.claude-3-sonnet --body '{\"prompt\":\"hi\",\"max_tokens\":50}' out.txt",
    "aws bedrock list-knowledge-bases",
  ],
  cloudwatch: [
    "aws cloudwatch list-metrics --namespace AWS/EC2",
    "aws cloudwatch get-metric-statistics --namespace AWS/EC2 --metric-name CPUUtilization --start-time 2024-01-01T00:00:00Z --end-time 2024-01-02T00:00:00Z --period 3600 --statistics Average",
    "aws cloudwatch describe-alarms",
  ],
  cloudformation: [
    "aws cloudformation list-stacks",
    "aws cloudformation validate-template --template-body file://stack.yaml",
    "aws cloudformation deploy --stack-name prod --template-file stack.yaml --capabilities CAPABILITY_IAM",
  ],
  snowball: [
    "aws snowball list-jobs",
    "aws snowball describe-job --job-id JID",
    "aws snowball get-snowball-credentials --job-id JID",
  ],
};