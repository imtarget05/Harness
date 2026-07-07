#!/usr/bin/env bash
set -euo pipefail

PROJECT_ID="${PROJECT_ID:-}"
SERVICE_NAME="${SERVICE_NAME:-harness}"
REGION="${REGION:-us-central1}"
IMAGE_TAG="${IMAGE_TAG:-gcr.io/${PROJECT_ID}/${SERVICE_NAME}:latest}"

if [[ -z "${PROJECT_ID}" ]]; then
  echo "PROJECT_ID is required"
  exit 1
fi

gcloud config set project "${PROJECT_ID}"
gcloud builds submit --tag "${IMAGE_TAG}" .
gcloud run deploy "${SERVICE_NAME}" \
  --image "${IMAGE_TAG}" \
  --region "${REGION}" \
  --platform managed \
  --allow-unauthenticated
