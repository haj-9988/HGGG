#!/bin/sh
# Detect the project's package manager from lockfiles and run a command.
# Eliminates duplicated detection logic across Dockerfile stages.
#
# Usage:
#   sh scripts/pkg-run.sh install   # install dependencies
#   sh scripts/pkg-run.sh build     # production build
set -e

CMD="${1:?Usage: pkg-run.sh <install|build>}"

if [ -f package-lock.json ]; then
  case "$CMD" in
    install) npm ci --no-audit --no-fund ;;
    build)   npm run build ;;
  esac
elif [ -f yarn.lock ]; then
  corepack enable yarn
  case "$CMD" in
    install) yarn install --frozen-lockfile --production=false ;;
    build)   yarn build ;;
  esac
elif [ -f pnpm-lock.yaml ]; then
  corepack enable pnpm
  case "$CMD" in
    install) pnpm install --frozen-lockfile ;;
    build)   pnpm build ;;
  esac
else
  echo "No lockfile found." >&2
  exit 1
fi
