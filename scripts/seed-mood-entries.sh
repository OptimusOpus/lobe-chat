#!/usr/bin/env bash
set -euo pipefail

# Seed 3 recent mood entries into data/wellness/mood/log.jsonl for verification.
# Usage: bash scripts/seed-mood-entries.sh [score1 score2 score3]
# Defaults: 6 7 8 (3 days: today-2, today-1, today)

DIR_ROOT=$(cd "$(dirname "$0")/.." && pwd)
LOG="$DIR_ROOT/data/wellness/mood/log.jsonl"
mkdir -p "$(dirname "$LOG")"

S1=${1:-6}
S2=${2:-7}
S3=${3:-8}

DATE1=$(date -u -d "2 days ago" +%F 2>/dev/null || date -u -v-2d +%F)
DATE2=$(date -u -d "1 day ago" +%F 2>/dev/null || date -u -v-1d +%F)
DATE3=$(date -u +%F)

echo "{"date":"$DATE1","score":$S1,"note":"seed"}" >> "$LOG"
echo "{"date":"$DATE2","score":$S2,"note":"seed"}" >> "$LOG"
echo "{"date":"$DATE3","score":$S3,"note":"seed"}" >> "$LOG"

echo "Seeded entries to $LOG:"
tail -n 5 "$LOG" || true

