# Architecture

## **Overview**

This project is a cloud-based file storage application inspired by Dropbox. It allows users to register, log in and manage their files through a web interface. Users can upload, download, rename, star and delete files.

*Technology Stack:*  
**Frontend:** React, Vite, Tailwind.  
**Backend:** Node.js and Express. Responsible for authentication, file management, database operations and communication with external services.  
**Database:** MySQL 8 with Drizzle ORM .Amazon S3 is used for file storage in production.  
**Observability:** OpenTelemetry, Grafana, Loki, Tempo and Prometheus 

*How it runs locally:*  
cd /wdd-ca1  
cp backend/.env.example backend/.env  
docker compose up \--build \-d  
docker compose exec app npm run db:seed  
Stop the application:  
docker compose down

* Local application: [http\://localhost:8000](http://localhost:8000/)  
* Health check: [http\://localhost:8000/health](http://localhost:8000/health)  
* Grafana: [http\://localhost:3001](http://localhost:3001/)  
* Live Application: [https\://n00230920.webdevdelivery.com/](https://n00230920.webdevdelivery.com/) 

Sample accounts: 

- alice@example.com / password123   
- bob@example.com / password123   
- charlie@example.com / password123 

## **Architecture diagram**

**images\Screenshot_2026-12-28_210555.png**

## **Infrastructure**

The production infrastructure is provisioned by scripts/create-infrastructure.sh. It runs in **eu-west-1**, uses the account’s default VPC and creates or configures the following resources.

### **Application and networking**

**Application Load Balancer (`drop-alb`)** — Internet-facing, across one subnet in each of two Availability Zones. Its HTTP listener accepts traffic on port 80 and forwards it to the app target group. The script does not configure HTTPS or a certificate.

**Target group (`drop-targets`)** — Uses IP targets on HTTP port 8000, as required for Fargate tasks with `awsvpc` networking. It checks `/health` every 10 seconds; two consecutive successes mark a target healthy, and two failures mark it unhealthy. The health endpoint also queries MySQL. Deregistration delay is set to 30 seconds.

**ECS cluster, task and service** — Cluster `dropbox-cluster`, task family `drop-task`, service `drop-service`. The Fargate task requests 256 CPU units and 512 MiB memory, runs a Linux container named `drop`, and exposes port 8000\. The Docker production image is built from the root Dockerfile.

**VPC and subnets** — The script uses the default VPC and selects one subnet in each of `eu-west-1a` and `eu-west-1b`. It assigns public IPs to Fargate tasks because this setup has no NAT gateway. The task security group still restricts inbound app traffic to the load balancer.

**ECR (`drop-app`)** — Stores the container image. The infrastructure script builds and pushes an initial `latest` image if needed. The GitHub Actions workflow later builds images tagged with the commit SHA and `latest`, then updates the ECS task definition.

**CloudWatch Logs (`/ecs/drop-task`)** — Receives container output through the ECS `awslogs` driver with stream prefix `ecs`.

### **Database, files and configuration**

**RDS MySQL (`drop-db`)** — MySQL on a `db.t4g.micro`, with encrypted storage, a generated admin password, automated backup retention, and public access disabled. Its subnet group covers the two selected Availability Zone subnets. The app connects using the RDS endpoint on port 3306\.

**S3 file bucket (`drop-app-files-<account id>`)** — Holds uploaded files. Public ACLs and public bucket policies are blocked. The application stores random UUID object keys and returns S3 presigned download URLs.

**SSM Parameter Store (`/drop-app/`)** — Supplies task environment variables. The DB password and app secret are `SecureString` parameters. The app secret is shared by all tasks, so login tokens and locally signed links can be validated regardless of which task handles a request.

**Database migration** — Before creating the service, the script runs the image once as a Fargate task with command `node db/migrate.js` and checks that it exits successfully.

### **Security group rules**

The script creates these inbound rules:

| Group | Inbound rule |
| ----- | ----- |
| `drop-alb-sg` | TCP port 80 from `0.0.0.0/0` |
| `drop-tasks-sg` | TCP port 8000 from `drop-alb-sg` |
| `drop-database-sg` | TCP port 3306 from `drop-tasks-sg` |

The script does not add other inbound rules. AWS creates new security groups with their default outbound allow-all rule. In effect, the intended inbound path is Internet → load balancer → app tasks → database.

### **IAM roles and policies**

The two ECS task roles trust `ecs-tasks.amazonaws.com` to assume them.

**`ecsTaskExecutionRole`** is used by ECS to start containers. The script attaches the AWS-managed `arn:aws:iam::aws:policy/service-role/AmazonECSTaskExecutionRolePolicy`, which provides the standard permissions for pulling images from ECR and sending logs to CloudWatch. It also adds inline policy **`drop-ecs-task-execution`**:

* `ssm:GetParameters` on `arn:aws:ssm:eu-west-1:<account-id>:parameter/drop-app/*`  
* `logs:CreateLogGroup` on `*`

The script notes that the SecureStrings use the AWS-managed `aws/ssm` key, so it does not add a separate `kms:Decrypt` permission.

**`drop-task-role`** is used by the app process. Its inline policy **`drop-s3-access`** allows `s3:GetObject`, `s3:PutObject` and `s3:DeleteObject` on `arn:aws:s3:::drop-app-files-<account-id>/*`. It grants object actions only, not bucket listing.

**`drop-app-github`** is used by the deployment workflow through GitHub’s OIDC provider. Its trust policy allows `sts:AssumeRoleWithWebIdentity` only when the token audience is `sts.amazonaws.com` and the token subject matches the repository’s default branch.

The script also creates or reuses the GitHub OIDC provider and stores the role ARN in the repository variable `AWS_ROLE_ARN`. ECS uses its service-linked role to manage task network interfaces and load-balancer registration.

### **Running several instances**

The ECS service is configured with `--desired-count 2`. ECS therefore maintains two Fargate tasks, each running its own copy of the app. The load balancer sends requests to healthy registered task IPs. The deploy.yml workflow updates the service’s task definition and waits for it to stabilize. The infrastructure script does **not** configure an Application Auto Scaling target or scaling policies.

Shared S3 storage, one RDS database and the shared `APP_SECRET` make the production tasks able to serve the same users and files. One caveat is that the app’s rate limits use the default in-process store from `express-rate-limit` in rate-limit.js; counters are therefore per task rather than shared across the service. The production configuration selects S3 storage. The local-file storage driver writes to each process’s local filesystem and would not provide shared uploads across multiple tasks.

## **Testing and developer experience**

The project has **unit, integration, and end-to-end tests**. Together, they cover validation and helper logic, the API against a real MySQL service, and a few key user journeys.

#### What the test suite covers

* **Backend unit tests** cover request schemas, HTTP errors, login-token creation and validation, signed local-storage links, and S3 storage behavior. The S3 tests mock AWS calls, so they check how the app uses the S3 SDK without requiring an AWS account.  
* **Backend integration tests** run against MySQL. They cover health checks, registration and login, authenticated profile and password operations, file uploads and management, search and sorting, ownership checks, rate limits, and downloads through signed links. These integration tests use the local file-storage driver.  
* **Frontend unit tests** cover the login, registration, profile-update, and password-change schemas, including invalid input, trimming, and length limits.  
* **Playwright end-to-end tests** cover logging in and out, registration, a wrong-password error, file upload/rename/star/delete, and changing the account name.

What runs on a pull request

The checks.yml workflow runs on pull requests and pushes to `main`. It has three jobs:

1. **Backend:** installs dependencies, runs ESLint and Prettier checks, runs unit tests, then runs integration tests with a MySQL service.  
2. **Frontend:** installs dependencies, runs ESLint and Prettier checks, and runs frontend unit tests.  
3. **Docker:** builds the production Docker image, which also builds the frontend as part of the image.

#### Running checks locally

Install dependencies once in each package:

```sh
cd backend && npm ci
cd ../frontend && npm ci
cd ../e2e && npm ci
```

Then run the backend unit tests and integration tests from `backend/`:

```sh
npm test -- --run
npm run test:integration
```

From `frontend/`, run its tests:

```sh
npm test
```

For browser tests, install Playwright’s Chromium browser if needed, then run from `e2e/`:

```sh
npx playwright install chromium
npm test
```

The Playwright config starts a separate test backend and database with Docker Compose, plus the Vite frontend. Docker needs to be available.

To run the same style and packaging checks as CI, use `npm run lint` and `npm run format:check` from both `backend/` and `frontend/`, then build the production image from the repo root:

```sh
docker build --target production -t drop-app .
```

## **Security**

The app validates API input before processing it. Passwords are hashed, and login tokens expire after seven days. Protected routes require a valid token, and users can only access their own files.

Login, registration, and file uploads are rate-limited. Uploads are limited to 50 MB. User files are kept in a private S3 bucket, and download links expire after one hour. The RDS database is encrypted, isn’t publicly accessible, and accepts connections only from ECS tasks.

GitHub Actions uses OIDC to get temporary AWS credentials. ECS uses separate IAM roles for accessing images and configuration, and for the app’s S3 access. The database password and app signing secret are stored in the SSM Parameter Store.

The ALB uses HTTP. Browser HTTPS depends on CloudFront, which is configured outside this repository. 

**images\image.png**

The AWS Grafana dashboard shows request rate, server error rate, response time, file uploads, ECS CPU and memory usage, and ALB healthy target count. These metrics help track both the app and its AWS resources.

The image shows an alert indicator on the server error rate panel. Those details need to be recorded from the Grafana alert rule. The Alert rule uses a contact point to email me of any high error rates.

## **Performance report**

The load tests measured how the deployed service responded as the number of users increased. They checked the service’s health, login and file operations, then sent repeated requests to the file-list endpoint at different load levels. 

How to run the k6 load tests:

```sh
export BASE_URL=http:"http://drop-alb-1041993423.eu-west-1.elb.amazonaws.com"
export EMAIL=alice@example.com
export PASSWORD=password123

k6 run \
  -e BASE_URL="$BASE_URL" \
  -e EMAIL="$EMAIL" \
  -e PASSWORD="$PASSWORD" \
  load-test/<test_name>.js

```

| Test | Max virtual users | Duration | HTTP requests | Average response | p95 response | Failed requests |
| ----- | ----- | ----- | ----- | ----- | ----- | ----- |
| Smoke | 1 | About 1 sec | 4 | 140.5 ms | 278.01 ms | 0% |
| Load | 5 | 2 min | 172 | 34 ms | 72.48 ms | 0% |
| Scale | 40 | 19 min | 19,558 | 92.19 ms | 478.4 ms | 0.04% (8) |
| Stress  | 200  | 5 min  | 6,067  | 3.03 sec  | 6.25 sec  | 0.06% (4)  |

The service handled the smoke and 5-user tests with no failures. At 40 users it remained within configured thresholds, though p95 response time was close to the limit. At 200 users the request failure rate stayed low, but response times rose sharply and failed the p95 threshold.

The auto scaling policy provides additional capacity when CPU demand rises, but the stress-test results show that the current configuration did not keep response times under 500 ms at 200 users. ECS service auto scaling is enabled with a minimum of 1 task and a maximum of 4\. Its target tracking policy aims to keep average CPU utilisation at 60%, with a 60-second scale-out cooldown and a 300-second scale-in cooldown. This lets ECS add tasks when CPU utilisation indicates increased demand, while waiting longer before removing capacity as demand falls.

## Decisions and trade-offs

I kept the project simple and used familiar web tools, so it’s easy to run and make changes without extra setup. I also kept the interface, styles and application code organised separately, which makes the project easier to follow. That approach suited the project’s size, but there are areas to improve: testing is limited, and the accessibility and error handling could be stronger. The current setup also keeps hosting and maintenance straightforward, though it may need to change if the site gets more users or features. If the project grows, I’d add more automated tests and a continuous integration workflow, then review the site with accessibility tools and improve deployment monitoring. I’d also revisit the structure as new features are added, so the code stays manageable. These changes would make the project more reliable and easier to build on over time.