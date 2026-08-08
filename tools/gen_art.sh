#!/usr/bin/env bash
# AI 일러스트 순차 생성 러너 — 이미 존재하는 타깃은 스킵(재실행 안전)
set -u
IMAGEN="/Users/taehyeong/.claude/plugins/cache/gptaku-plugins/pumasi/1.11.6/skills/image/scripts/imagen.sh"
ROOT="/Users/taehyeong/Documents/GitHub/ww2"
PDIR="$ROOT/tools/art-prompts"
OUT="$ROOT/assets/img/art"
LOG="$ROOT/tools/tmp/art-gen.log"
mkdir -p "$OUT" "$ROOT/tools/tmp"
: > "$LOG"
ok=0; fail=0
for pf in "$PDIR"/*.md; do
  name="$(basename "$pf" .md)"
  target="$OUT/$name.png"
  aspect="3:2"
  [[ "$name" == "mascot-mari" ]] && aspect="1:1"
  if [[ -s "$target" ]]; then echo "SKIP $name" >> "$LOG"; continue; fi
  echo "=== GEN $name ($aspect) $(date +%H:%M:%S)" >> "$LOG"
  if bash "$IMAGEN" "$pf" "$target" "$aspect" >> "$LOG" 2>&1; then
    ok=$((ok+1)); echo "OK  $name" >> "$LOG"
  else
    fail=$((fail+1)); echo "FAIL $name" >> "$LOG"
  fi
done
echo "ART_DONE ok=$ok fail=$fail" | tee -a "$LOG"
