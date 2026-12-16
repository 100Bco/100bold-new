#!/bin/bash
# Vercel "Ignored Build Step" for the two projects built from this repo.
#   bash scripts/ignore-build.sh main      -> 100bold-new (100bold.co)
#   bash scripts/ignore-build.sh pricing   -> 100bold-pricing (the *-pricing.100bold.co pages)
# Exit 0 = skip this build, exit 1 = build. When unsure, build.
PRICING='^(src/app/\(pricing\)/|src/components/pricing/|src/data/pricing\.js|src/styles/pricing(-mock)?\.css|public/pricing/|src/og-assets/img/pricing-)'
SHARED='^(src/middleware\.js|src/lib/|src/og-assets/(fonts|logo)|src/data/company\.js|src/data/websites\.js|public/founder/|package(-lock)?\.json|next\.config\.js|jsconfig\.json|scripts/ignore-build\.sh)'

prev="${VERCEL_GIT_PREVIOUS_SHA:-}"
[ -z "$prev" ] && exit 1
git cat-file -e "$prev^{commit}" 2>/dev/null || git fetch --depth=100 origin "$prev" >/dev/null 2>&1 || exit 1
files=$(git diff --name-only "$prev" HEAD 2>/dev/null) || exit 1
[ -z "$files" ] && exit 1

if [ "$1" = pricing ]; then
  # build when a pricing file or a shared file changed
  echo "$files" | grep -qE "$PRICING|$SHARED" && exit 1
  echo "Only main-site files changed: skipping the pricing build."; exit 0
else
  # build unless every changed file belongs to the pricing pages
  echo "$files" | grep -vqE "$PRICING" && exit 1
  echo "Only pricing-page files changed: skipping the main-site build."; exit 0
fi
