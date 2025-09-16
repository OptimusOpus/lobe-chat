# Milestone 4 — Extensibility & Docs

Goal: Provide simple export and recap workflows using plugins, and document the approach so it’s easy to maintain and extend without core code changes.

## Deliverables
- Export of mood logs to CSV/Markdown via plugin
- Simple “weekly recap” assistant command pattern
- Short HOWTO documenting the chosen plugin path and conventions
- If using MCP Filesystem: Docker Compose guidance with a mounted data dir (docs only)

## Export Options
Option A — MCP Filesystem (local-first)
- CSV export: read recent entries/files, produce CSV content in‑chat, then write to `mood/export.csv` via plugin.
- Markdown export: compile a digest and write to `mood/weekly.md`.

Option B — Google Sheets plugin
- Use the sheet’s native export/share features, or read rows and generate CSV in‑chat if needed.

Acceptance
- Export file exists and is readable
- For A: Confirm the file appears in the target folder and content is correct
- For B: Confirm exported sheet/CSV is accessible

## Weekly Recap (assistant command)
- Command: “weekly recap”
- Behavior: read last 7 entries via plugin, include highs/lows, average, and a short supportive reflection
- Output: keep <200 words; link to export if relevant

## Documentation (HOWTO)
Include a short doc (e.g., `docs/wellness-checkin.md` in your fork) describing:
- Which storage path is chosen (A or B) and why
- Exact storage convention: JSONL vs per‑day Markdown, folder paths, file naming
- How to switch between A and B later
- How to run/stop the MCP server (if Option A) and where data is stored

## Docker Compose Note (for Option A)
- Provide a Compose snippet in documentation (not committed here) that runs:
  - LobeChat container
  - MCP Filesystem server container
  - A shared volume mounted at `/data/wellness` in both
- Document how to update the MCP endpoint URL in LobeChat settings

## Verification
- Export command produces the expected artifact (CSV/MD)
- Weekly recap summarizes last 7 entries succinctly
- Docs explain setup and are easy to follow

## Acceptance Criteria
- Export and recap work end‑to‑end using plugins only
- Concise documentation exists for future users
- No app code changes required

