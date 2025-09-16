# Wellness M3 Verification

This guide helps verify Milestone 3: yesterday reference and 3‑day moving average via the filesystem MCP plugin, with zero app code changes.

## Prerequisites
- MCP Filesystem server connected as `filesystem` in LobeChat
- Persona configured in `.env.local` with `plugins=filesystem` and the M3 persona text
- Model provider set (OpenAI key or local Ollama)

## Seed Sample Data (optional)

```bash
bash scripts/seed-mood-entries.sh 6 7 8
```

This appends three lines for dates: today‑2, yesterday, today into `data/wellness/mood/log.jsonl`.

## Start Dev UI

```bash
bun run dev
```

## Test Scenarios

1) With ≥3 entries
   - Ask the assistant for a check‑in.
   - Expected: It briefly references yesterday’s score and shows `3‑day avg: N.N`.

2) With 1–2 entries
   - Remove older lines, keep ≤2 recent entries.
   - Expected: It references yesterday if present and shows `avg across k entries` for k=1 or 2.

3) With 0 entries
   - Move/rename the log temporarily.
   - Expected: It skips reference/avg and proceeds normally.

## Notes
- The assistant reads `data/wellness/mood/log.jsonl` and computes in‑chat.
- All behavior is driven by persona text and the plugin; no UI/code changes required.

