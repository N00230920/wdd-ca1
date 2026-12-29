# Dropbox

A file-storage web application that allows users to register, log in, and upload, download, rename, star and delete files.

The application includes:
- **Frontend:** React
- **Backend:** Node.js and Express
- **Database:** MySQL with Drizzle ORM
- **File storage:** Local storage during development, with Amazon S3 available for production
- **Deployment:** Docker images on AWS ECS Fargate; frontend hosted in S3 and CloudFront

**Live application:** https://n00230920.webdevdelivery.com/

## Run locally

### Prerequisites

- Git
- Docker Desktop with Docker Compose

Node.js is included in the Docker image, so it is not needed to run the app with Compose. Install Node.js 22.23 or later if you want to run the backend or frontend tools directly on your machine.

### 1. Clone the repository

```bash
git clone https://github.com/N00230920/wdd-ca1.git
cd wdd-ca1
```

### 2. Create the local environment file

```bash
cp backend/.env.example backend/.env
```

These settings are for local development only. Do not use them in production or commit `backend/.env`.

### 3. Build and start the app

From the repository root:

```bash
docker compose up --build -d
```

Compose starts the app, MySQL, and the local Grafana LGTM observability container. It waits for MySQL to become healthy before starting the app.

### 4. Add sample data

```bash
docker compose exec app npm run db:seed
```

**Warning:** Seeding deletes the current data in the configured local database, then recreates tables and sample users and files. Only run it when you are okay resetting that local data.

### 5. Open the services

- App: http://localhost:8000
- API health check: http://localhost:8000/health
- Local Grafana: http://localhost:3001

Sample accounts use the password `password123`:

| Email |
|---|
| `alice@example.com` |
| `bob@example.com` |
| `charlie@example.com` |

These accounts are for local development only.

To stop the local services, run `docker compose down`. This keeps the named database and upload volumes. Run `docker compose down -v` only when you intentionally want to delete that local data.


### Create the AWS app infrastructure

From the repository root in Bash, WSL, or Linux:

```bash
aws sts get-caller-identity
gh auth status
./scripts/create-infrastructure.sh
```

The script checks the GitHub repository and AWS account, creates the app resources, generates the database password and app signing secret, stores app settings in SSM Parameter Store, runs database migrations, and starts the ECS service. It waits for the RDS database and ECS service to become ready. At the end it prints the ALB address and health-check URL.

The script is intended for a fresh setup. It stops if several named resources already exist; do not delete or recreate resources just to get past that check. The separate `scripts/destroy-infrastructure.sh` removes infrastructure and can delete application data.

### Deploy application changes

The GitHub Actions workflows deploy on pushes to `main`:

- `deploy.yml` builds the production Docker image, pushes it to ECR, and updates the ECS service.
- `deploy-frontend.yml` builds the frontend, uploads it to the frontend S3 bucket, and invalidates CloudFront's `index.html`.

Open a pull request to run the checks workflow. After changes are merged to `main`, the deploy workflows run. Configure GitHub branch protection if passing checks must be required before a merge.

## Useful Docker commands

Run these commands from the repository root.

| Command | Description |
|---|---|
| `docker compose up --build -d` | Build and start the application and database in the background |
| `docker compose logs -f app` | Follow application logs |
| `docker compose logs -f db` | Follow database logs |
| `docker compose exec app npm run db:migrate` | Apply migrations that have not yet run |
| `docker compose exec app npm run db:seed` | Reset the local database and add sample data |
| `docker compose down` | Stop and remove the containers |
| `docker compose down -v` | Stop containers and delete the database and uploads volumes |

**Note:** `docker compose down` keeps the named volumes, so your local database and uploaded files remain. Use `docker compose down -v` only when you intentionally want to delete that local data.

## Running code checks

The project uses GitHub Actions to run linting, formatting checks and a production Docker build for pull requests. You can run the same checks locally.

### Backend

```bash
cd backend
npm ci
npm run lint
npm run format:check
```

### Frontend

```bash
cd frontend
npm ci
npm run lint
npm run format:check
```

### Production Docker build

From the repository root:

```bash
docker build --target production -t drop-app .
```

## Database migrations

When database schema changes are made, create a migration using the backend's Drizzle tooling:

```bash
docker compose exec app npm run db:generate
```

Review the generated migration and include it in your pull request. To apply pending migrations to the local database:

```bash
docker compose exec app npm run db:migrate
```

Do not use `db:seed` to update a database that contains data you need to keep; it deletes the existing application data. Use migrations for normal schema updates.

## API documentation

The API's OpenAPI specification is available at `backend/openapi.yaml`. You can import it into a REST API client such as Postman to explore and send requests to the API.

If using Postman, in the import settings, set "Parameter generation" to "Example" so the requests use the sample users.

Most requests need you to be logged in. Send the "Log in" request, and copy the `token` from its response. Then open the collection's Authorization tab, choose "Bearer Token", and paste the token in. Every request in the collection then sends it. Tokens expire after 7 days.
