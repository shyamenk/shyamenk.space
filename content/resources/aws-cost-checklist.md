---
title: "AWS Cost Cut Checklist"
excerpt: "The 12 checks behind a ~51% cheaper compute bill and a ~70% cheaper staging environment. What to look at, the command to run, what it usually saves, and what can go wrong."
updated: "2026-12-29"
cta:
  title: "Want the scripts?"
  body: "I'm packaging these checks, the scripts and an audit report template into the AWS Cost & Secrets Audit Kit. Join the waitlist to hear first and get the early price."
  primary:
    label: "Join the waitlist"
    href: "mailto:shyamenk@gmail.com?subject=Waitlist%3A%20AWS%20Cost%20%26%20Secrets%20Audit%20Kit&body=Add%20me%20to%20the%20waitlist%20for%20the%20AWS%20Cost%20%26%20Secrets%20Audit%20Kit."
  secondary:
    label: "Or book a cost audit"
    href: "/contact"
---

I used these checks while moving a multi-tenant SaaS (9 microservices) from GCP to AWS. Compute came out about **51% cheaper** after moving to Graviton, and staging about **70% cheaper** with Fargate Spot and no NAT Gateway. Your numbers will differ, but the order of the checks works for most ECS, Lambda and RDS setups.

**How to use it:** go top to bottom. The first checks show where the money goes. The later ones only pay off once you know that. Prices change and differ by region, so check the [AWS pricing pages](https://aws.amazon.com/pricing/) before you promise anyone a number.

---

## 1. See where the money actually goes

**Look at:** the last 30 days by service, then by usage type for the top 3 services. Most bills are 3 services and a long tail.

```bash
aws ce get-cost-and-usage \
  --time-period Start=$(date -d '-30 days' +%F),End=$(date +%F) \
  --granularity MONTHLY --metrics UnblendedCost \
  --group-by Type=DIMENSION,Key=SERVICE
```

**Saves:** nothing directly. It tells you which of the next 11 checks matter.

**Risk:** none. Cost Explorer API calls cost about $0.01 each, so don't put this in a loop.

## 2. Set a budget and turn on anomaly detection

**Look at:** whether anyone gets told when spend jumps. Usually nobody does until the invoice arrives.

```bash
aws budgets create-budget --account-id <ACCOUNT_ID> \
  --budget '{"BudgetName":"monthly","BudgetLimit":{"Amount":"500","Unit":"USD"},"TimeUnit":"MONTHLY","BudgetType":"COST"}' \
  --notifications-with-subscribers '[{"Notification":{"NotificationType":"FORECASTED","ComparisonOperator":"GREATER_THAN","Threshold":100},"Subscribers":[{"SubscriptionType":"EMAIL","Address":"you@example.com"}]}]'
```

Then turn on **Cost Anomaly Detection** (Billing console → Cost Anomaly Detection → AWS services monitor). It's free.
**Saves:** the runaway bill you would otherwise find 30 days late.

**Risk:** alert fatigue if the threshold is too tight. Start with "forecast above 100%".

## 3. Move compute to Graviton (ARM64)

**Look at:** ECS task definitions, Lambda functions and RDS instances still on x86.

```bash
# ECS: which task definitions don't set ARM64
aws ecs describe-task-definition --task-definition <family> \
  --query 'taskDefinition.runtimePlatform'
# Lambda: functions still on x86_64
aws lambda list-functions --query "Functions[?Architectures[0]=='x86_64'].FunctionName"
```

Build multi-arch images (`docker buildx build --platform linux/amd64,linux/arm64`) and set `runtimePlatform.cpuArchitecture: ARM64` in the task definition.
**Saves:** AWS lists Graviton Fargate and Lambda at roughly 20% less per vCPU-hour, and it's often faster too. Ours came out ~51% cheaper because we right-sized (check 5) at the same time.

**Risk:** native dependencies and base images without ARM builds. Run the test suite on ARM before you switch production.

## 4. Use Fargate Spot for non-production

**Look at:** staging, preview and batch services running on regular Fargate.

```bash
aws ecs put-cluster-capacity-providers --cluster staging \
  --capacity-providers FARGATE FARGATE_SPOT \
  --default-capacity-provider-strategy capacityProvider=FARGATE_SPOT,weight=1
```

**Saves:** AWS advertises up to 70% off Fargate prices.

**Risk:** AWS can reclaim Spot tasks with a 2-minute warning, sent as **SIGTERM**. Your app has to stop taking new requests, finish the ones it has and exit. Set `stopTimeout` (max 120 s) and the load balancer deregistration delay to match. Without this you'll drop requests every time a task is reclaimed.

## 5. Right-size CPU and memory

**Look at:** tasks and instances using less than 40% of what they reserve. Turn on Container Insights, or check **Compute Optimizer**, which covers EC2, Lambda and ECS on Fargate.

```bash
aws compute-optimizer get-ecs-service-recommendations \
  --query 'ecsServiceRecommendations[].{svc:serviceArn,finding:finding}'
```

**Saves:** often 20–50% on over-provisioned services. Teams pick "1 vCPU / 2 GB" once and never look again.

**Risk:** memory-bound apps get OOM-killed if you cut too hard. Change one service at a time and watch p99 latency and restarts for a week.

## 6. Question every NAT Gateway

**Look at:** NAT Gateway hours and **NAT data processing** in Cost Explorer (check 1, usage type `NatGateway-Bytes`). Traffic to S3, ECR and CloudWatch through a NAT is usually the biggest waste.

```bash
aws ec2 describe-nat-gateways --query 'NatGateways[].{id:NatGatewayId,vpc:VpcId,state:State}'
```

- Add **gateway endpoints** for S3 and DynamoDB. They're free.
- Add interface endpoints for ECR and CloudWatch Logs if image pulls and logs go through the NAT. These cost money too, so compare.
- Non-production: tasks in public subnets with a public IP and tight security groups, and no NAT at all. This was most of our 70% staging saving.

**Saves:** each NAT Gateway bills per hour per AZ plus a charge per GB processed. That adds up fast with three AZs and image pulls.

**Risk:** public subnets need strict security groups. Keep NAT plus private subnets in production if your compliance rules require it.

## 7. Turn off non-production at night and on weekends

**Look at:** staging running 24/7 when people use it about 50 hours a week.

```bash
aws application-autoscaling put-scheduled-action --service-namespace ecs \
  --resource-id service/staging/api --scalable-dimension ecs:service:DesiredCount \
  --scheduled-action-name night-off --schedule "cron(0 20 ? * MON-FRI *)" \
  --scalable-target-action MinCapacity=0,MaxCapacity=0
```

Register the service once with `aws application-autoscaling register-scalable-target` (same resource ID and dimension), then add a matching morning action that scales back up. Set the timezone with `--timezone`.
**Saves:** around 65–70% of non-production compute (168 hours a week down to about 50).

**Risk:** someone in another timezone finds staging off. Publish the schedule.

## 8. Set log retention

**Look at:** CloudWatch log groups set to **Never expire**, which is the default.

```bash
aws logs describe-log-groups \
  --query 'logGroups[?retentionInDays==`null`].[logGroupName,storedBytes]' --output table
aws logs put-retention-policy --log-group-name <name> --retention-in-days 30
```

**Saves:** storage that grows every month forever. Also check ingestion: debug logging left on in production is often the bigger cost.

**Risk:** audit or compliance rules (HIPAA, for example) may require longer retention. Export to S3 with a lifecycle rule instead of keeping logs forever.

## 9. Delete what nobody uses

```bash
# Unattached EBS volumes
aws ec2 describe-volumes --filters Name=status,Values=available --query 'Volumes[].[VolumeId,Size]'
# Elastic IPs not attached to anything (public IPv4 is billed hourly)
aws ec2 describe-addresses --query 'Addresses[?AssociationId==`null`].PublicIp'
# Load balancers: check RequestCount in CloudWatch for ones with zero traffic
aws elbv2 describe-load-balancers --query 'LoadBalancers[].LoadBalancerName'
```

Also look for old snapshots, ECR images without a **lifecycle policy**, and RDS instances left over from tests.
**Saves:** usually small per item and large in total.

**Risk:** "unused" sometimes means "used once a quarter". Tag before you delete, wait a week, then delete.

## 10. Add S3 lifecycle rules

**Look at:** buckets without lifecycle rules, especially logs, backups and uploads.

- Expire or transition old objects (Standard-IA, Glacier) by prefix
- **Abort incomplete multipart uploads** after 7 days. You pay for them, and they don't show in the console listing.
- Use **Intelligent-Tiering** where access patterns are unknown

**Saves:** depends on volume. On log and backup buckets it's often the largest S3 line.

**Risk:** retrieval fees and minimum storage durations on the colder classes. Don't tier small, hot objects.

## 11. Clean up secrets and config

**Look at:** the number of Secrets Manager secrets, duplicate values, and plain config stored as secrets. One audit of 34 secrets found **532 duplicated values** and 33 weak credentials.

```bash
aws secretsmanager list-secrets --query 'length(SecretList)'
```

- Merge duplicates into one secret per service, as JSON key/value pairs
- Move non-secret config to **SSM Parameter Store** (standard parameters are free)
- Get keys out of `.env` files and images

**Saves:** Secrets Manager bills per secret per month plus API calls, so sprawl adds up. The security gain is bigger than the cost saving.

**Risk:** rotation breaks apps that cache credentials. Roll out one service at a time.

## 12. Commit only after the clean-up, then review weekly

- Buy **Compute Savings Plans** (they cover Fargate, Lambda and EC2) only **after** checks 3–7, sized to the baseline you'll still run in 12 months. Committing first locks in the waste.
- Review spend every week. Put it where the team already looks: [CostPulse](/projects/costpulse) posts AWS spend by service to Slack with `/cost`.

**Saves:** Savings Plans can cut a steady baseline a lot (see the AWS calculator for your term and payment option). The weekly review stops costs from creeping back.

**Risk:** over-committing. Start with 50–70% of your steady usage.

