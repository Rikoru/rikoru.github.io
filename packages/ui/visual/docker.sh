#!/bin/sh
# Runs the visual tests in the pinned Playwright image, the same one CI uses.
# Usage: pnpm visual            compare against the baselines
#        pnpm visual:update     rewrite the baselines (review the diff!)
# Needs Docker. Works on a copy of the repo, so the container's Linux
# node_modules never touch yours; only the screenshots are copied back.
# Extra `docker run` flags (a proxy, a CA file) go in VISUAL_DOCKER_ARGS.
set -eu
IMAGE="mcr.microsoft.com/playwright:v1.66.0-noble"
REPO="$(cd "$(dirname "$0")/../../.." && pwd)"

# shellcheck disable=SC2086
docker run --rm --ipc=host ${VISUAL_DOCKER_ARGS:-} -v "$REPO:/repo" "$IMAGE" sh -euc '
  mkdir /work && cd /repo
  tar --exclude=node_modules --exclude=.next --exclude=out \
    --exclude=storybook-static -cf - . | tar -xf - -C /work
  cd /work
  npm install -g pnpm@10.28.0
  pnpm install --frozen-lockfile
  pnpm --filter @portfolio/ui build-storybook
  status=0
  pnpm --filter @portfolio/ui exec playwright test -c visual/playwright.config.ts "$@" || status=$?
  rm -rf /repo/packages/ui/visual/__screenshots__ /repo/packages/ui/visual/test-results
  [ -d packages/ui/visual/__screenshots__ ] && cp -r packages/ui/visual/__screenshots__ /repo/packages/ui/visual/
  [ -d packages/ui/visual/test-results ] && cp -r packages/ui/visual/test-results /repo/packages/ui/visual/
  exit $status
' sh "$@"
