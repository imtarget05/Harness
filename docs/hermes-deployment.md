# Hermes Deployment & Operations Guide

## Overview
Hermes acts as the remote routing and planning intelligence for Harness. It is designed to be an *enhancer*, not a single point of failure. If Hermes is down or unreachable, Harness automatically falls back to local routing (rule-based, semantic, or local models).

## Configuration
Hermes connection details are provided via environment variables.

### Environment Secrets
Create a `.env` file (see `.env.example`):
```env
HERMES_ENABLED=true
HERMES_BASE_URL=https://api.your-hermes-deployment.com/v1
HERMES_API_KEY=sk-your-secure-api-key
HERMES_TIMEOUT=5000
HERMES_RETRY_COUNT=3
HERMES_CONFIDENCE_THRESHOLD=0.7
```

## Deployment Options

### 1. Separate Service (Cloud Deploy)
If Hermes is a separate backend service, deploy it using standard cloud pipelines (AWS ECS, GCP Cloud Run, Kubernetes).
- **Versioning**: Ensure Hermes API versions match the contract in `docs/hermes-contract.md`. Use path versioning (e.g., `/v1/route`).
- **Rollback**: If a new Hermes deployment causes high latency or bad routing (visible in Harness observability metrics `hermes_errors`), rollback the Hermes service. Harness will use local fallback during the outage.

### 2. Co-located with Harness (Docker Compose)
If Hermes is deployed alongside Harness, use the following `docker-compose.yml` snippet:

```yaml
version: '3.8'
services:
  harness-api:
    build: .
    ports:
      - "3000:3000"
    environment:
      - HERMES_ENABLED=true
      - HERMES_BASE_URL=http://hermes:8080/v1
      - HERMES_API_KEY=${HERMES_API_KEY}
    depends_on:
      - hermes

  hermes:
    image: your-registry/hermes:latest
    ports:
      - "8080:8080"
    environment:
      - MODEL_WEIGHTS_PATH=/models
```

## Rollback & Failure Handling

### Fallback Mechanism
Harness implements a strict fallback chain in `src/orchestrator.ts`:
1. **Hermes** (Remote)
2. **Rule Router** (Local static rules)
3. **Semantic Router** (Local embedding matching)
4. **Default Agent**

### What happens if Hermes dies?
1. The `HermesClient` catches network errors or timeouts (`HERMES_TIMEOUT`).
2. It logs the error and increments the `hermes_errors` metric.
3. The Orchestrator catches the error, logs a warning, and proceeds to the Rule Router.
4. The system continues to function with local intelligence. No runtime crash occurs.

### Disabling Hermes Manually
If Hermes is misbehaving but not failing (e.g., returning bad routes with high confidence), you can kill switch it:
- **Via UI**: Navigate to the Harness UI, click "Show Hermes Settings", uncheck "Enabled", and click "Save".
- **Via Env**: Set `HERMES_ENABLED=false` and restart Harness.