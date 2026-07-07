#!/usr/bin/env bash
set -euo pipefail

IMAGE_NAME="${IMAGE_NAME:-harness:local}"
PORT="${PORT:-3000}"

docker run --rm -p "${PORT}:3000" -e PORT=3000 "${IMAGE_NAME}"
