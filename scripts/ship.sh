#!/usr/bin/env bash
# Сборка и проверки; если всё прошло: коммит, слияние в main и пуш в dmytro
#   bash scripts/ship.sh "Сообщение коммита"
set -euo pipefail
test "$(git branch --show-current)" = main
npm run build > /tmp/ship-build.log 2>&1 || { tail -30 /tmp/ship-build.log; exit 1; }
node --experimental-websocket scripts/check-site.mjs --links
git add -A src docs scripts
if git diff --cached --quiet; then echo "nothing to commit"; exit 1; fi
git switch -q -c ship-tmp
git -c core.safecrlf=false commit -q -m "$1" -m "Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>" 2>/dev/null
git switch -q main
git merge -q --ff-only ship-tmp
git branch -q -d ship-tmp
git push -q dmytro main
git status -sb | head -5
git log --oneline -1
