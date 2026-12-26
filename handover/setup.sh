#!/bin/bash
# Lay the source, tests and tools out as the scripts expect them.
#   bash setup.sh [FOLDER]     (default: $HOME/asl)
set -e
HERE="$(cd "$(dirname "$0")" && pwd)"; BASE="${1:-$HOME/asl}"
mkdir -p "$BASE/w/out/l" "$BASE/qa" "$BASE/main" "$BASE/fonts" "$BASE/tools" "$BASE/files"
cp -r "$HERE/source/." "$BASE/w/"; cp -r "$HERE/tests/lessons/." "$BASE/qa/"; cp -r "$HERE/tests/site/." "$BASE/main/"; cp "$HERE/fonts/"* "$BASE/fonts/"
cp "$HERE/fonts/"*.ttf "$BASE/qa/"; mkdir -p "$BASE/s"; cp "$HERE/source/scenes.js" "$BASE/s/"
# the scripts were written for /home/user
grep -rlE '/home/user|/mnt/project-files' "$BASE/w" "$BASE/qa" "$BASE/main" "$BASE/s" --include='*.js' --include='*.py' --include='*.sh' | while read -r f; do sed -i "s#/home/user#$BASE#g; s#/mnt/project-files#$BASE/files#g" "$f"; done
cd "$BASE/tools" && { [ -f package.json ] || npm init -y > /dev/null; } && npm install --no-audit --no-fund jsdom @resvg/resvg-js sharp harfbuzzjs @fontsource/anek-bangla @fontsource/noto-naskh-arabic
mkdir -p "$BASE/files/speaking-lab-picture-sample"
cd "$BASE/w" && node mkcore.js > /dev/null && node build.js | tail -1
echo "ready: $BASE"
