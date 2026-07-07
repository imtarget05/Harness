#!/usr/bin/env bash
set -euo pipefail

IMAGE_NAME="${IMAGE_NAME:-harness:local}"

docker build -t "${IMAGE_NAME}" .
