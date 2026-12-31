#!/usr/bin/env bash
# Build the local new-api image and push it to a remote Docker registry.
#
# Usage:
#   ./scripts/build-push-image.sh
#   TAG=v1.0.0 ./scripts/build-push-image.sh
#   SKIP_PUSH=1 ./scripts/build-push-image.sh
#   APT_MIRROR= ./scripts/build-push-image.sh
#
# Environment:
#   REGISTRY     Registry host. Default: registry.cn-hangzhou.aliyuncs.com
#   NAMESPACE    Registry namespace. Default: gpuai
#   IMAGE_NAME   Image name. Default: new-api
#   TAG          Remote/local tag. Default: today's date, YYYYMMDD
#   PLATFORM     Build platform. Default: linux/amd64
#   LOCAL_NAME   Local image name. Default: new-api
#   APT_MIRROR   Debian apt mirror host. Default: mirrors.tuna.tsinghua.edu.cn
#                Set APT_MIRROR= to use the official Debian sources.
#   SKIP_PUSH    Set to 1 to build and tag only.

set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "${ROOT_DIR}"

REGISTRY="${REGISTRY:-registry.cn-hangzhou.aliyuncs.com}"
NAMESPACE="${NAMESPACE:-gpuai}"
IMAGE_NAME="${IMAGE_NAME:-new-api}"
TAG="${TAG:-$(date +%Y%m%d)}"
PLATFORM="${PLATFORM:-linux/amd64}"
LOCAL_NAME="${LOCAL_NAME:-new-api}"
APT_MIRROR="${APT_MIRROR-mirrors.tuna.tsinghua.edu.cn}"
SKIP_PUSH="${SKIP_PUSH:-0}"

LOCAL_IMAGE="${LOCAL_NAME}:${TAG}"
REMOTE_IMAGE="${REGISTRY}/${NAMESPACE}/${IMAGE_NAME}:${TAG}"

need_cmd() {
  if ! command -v "$1" >/dev/null 2>&1; then
    echo "missing command: $1" >&2
    exit 1
  fi
}

need_cmd docker
need_cmd git

if ! docker info >/dev/null 2>&1; then
  echo "Docker daemon is not running" >&2
  exit 1
fi

if [[ ! -f Dockerfile ]]; then
  echo "Dockerfile not found in ${ROOT_DIR}" >&2
  exit 1
fi

VERSION_BACKUP=""
DOCKERFILE_TMP=""
cleanup() {
  if [[ -n "${VERSION_BACKUP}" && -f "${VERSION_BACKUP}" ]]; then
    mv "${VERSION_BACKUP}" VERSION
  fi
  if [[ -n "${DOCKERFILE_TMP}" && -f "${DOCKERFILE_TMP}" ]]; then
    rm -f "${DOCKERFILE_TMP}"
  fi
}
trap cleanup EXIT

VERSION_VALUE="$(tr -d '[:space:]' < VERSION || true)"
if [[ -z "${VERSION_VALUE}" ]]; then
  VERSION_VALUE="$(git describe --tags --always --dirty 2>/dev/null || echo dev)"
  VERSION_BACKUP="$(mktemp)"
  cp VERSION "${VERSION_BACKUP}"
  printf '%s\n' "${VERSION_VALUE}" > VERSION
  echo "VERSION was empty, using ${VERSION_VALUE} for this build"
fi

DOCKERFILE_PATH="Dockerfile"
if [[ -n "${APT_MIRROR}" ]]; then
  DOCKERFILE_TMP="$(mktemp)"
  awk -v mirror="${APT_MIRROR}" '
    $0 == "RUN apt-get update \\" {
      print "RUN sed -i \"s/deb.debian.org/" mirror "/g\" /etc/apt/sources.list.d/debian.sources \\"
      print "    && apt-get update \\"
      next
    }
    { print }
  ' Dockerfile > "${DOCKERFILE_TMP}"
  if ! grep -q "s/deb.debian.org/${APT_MIRROR}/g" "${DOCKERFILE_TMP}"; then
    echo "failed to inject Debian apt mirror into Dockerfile" >&2
    exit 1
  fi
  DOCKERFILE_PATH="${DOCKERFILE_TMP}"
  echo "using Debian apt mirror: ${APT_MIRROR}"
fi

echo "building ${LOCAL_IMAGE} (${PLATFORM})"
docker build \
  --platform "${PLATFORM}" \
  -f "${DOCKERFILE_PATH}" \
  -t "${LOCAL_IMAGE}" \
  .

docker tag "${LOCAL_IMAGE}" "${REMOTE_IMAGE}"
echo "tagged ${REMOTE_IMAGE}"

if [[ "${SKIP_PUSH}" == "1" ]]; then
  echo "SKIP_PUSH=1, skip docker push"
  echo "local image:  ${LOCAL_IMAGE}"
  echo "remote image: ${REMOTE_IMAGE}"
  exit 0
fi

echo "pushing ${REMOTE_IMAGE}"
if ! docker push "${REMOTE_IMAGE}"; then
  echo "push failed. login first:" >&2
  echo "  docker login ${REGISTRY}" >&2
  exit 1
fi

echo "done"
echo "local image:  ${LOCAL_IMAGE}"
echo "remote image: ${REMOTE_IMAGE}"
