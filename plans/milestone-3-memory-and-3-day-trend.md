# Milestone 3 — Memory & 3‑Day Trend

Goal: Reference yesterday’s entry and compute a mandatory 3‑day trend using only the chosen plugin. Keep configuration in persona; no UI changes.

## Deliverables
- Automatic reference to yesterday’s score when present
- 3‑day moving average computed by reading the last N entries (default N=3)
- Brief, supportive follow‑up that includes the trend

## Data Access (per storage convention)
JSONL
- Read `mood/log.jsonl` and extract the most recent 3 dates ≤ today.
- Compute mean(score) to one decimal place (e.g., 6.7). Handle fewer than 3 entries gracefully using available data.

Per‑day Markdown
- Resolve yesterday’s path: `mood/YYYY-MM-DD.md` for (today − 1 day).
- Read the last 3 daily files that exist; parse `score` lines; average them.

## Assistant Behavior
1) Yesterday reference
- If yesterday’s entry exists: “Yesterday you rated X. Any changes today?”

2) 3‑day trend
- Compute a lightweight moving average across the last 3 entries and present briefly, e.g., “3‑day avg: 6.3.”
- If fewer than 3 entries exist, compute using what’s available and note succinctly, e.g., “avg across 2 entries.”

3) Stay concise and supportive
- Avoid clinical tone; keep messages short and actionable.

## Plugin Execution Details
Option A — MCP Filesystem
- Use read/list tools to fetch the relevant entries and compute in‑chat.
- Be careful with path resolution; avoid stepping outside the allowed folder.

Option B — Google Sheets plugin (if read supported)
- Filter the last 3 rows by date and compute the average.
- If filtering isn’t supported, fetch a small recent window and let the LLM compute.

## Persona Addendum (paste into `DEFAULT_AGENT_CONFIG.systemRole` if needed)
- “When a new day starts, reference yesterday’s score if available. Also compute a 3‑day moving average using the last N=3 entries and include it briefly in your follow‑up. If fewer than 3 entries exist, compute with available data. Keep wording concise.”

## Verification
- With ≥3 past entries: output includes yesterday’s score and ‘3‑day avg’
- With 1–2 past entries: output includes yesterday if present and partial average
- With 0 entries: skip reference/avg and proceed normally

## Acceptance Criteria
- Yesterday reference shown when present
- 3‑day moving average included and correct
- No app code changes; all logic via persona + plugin calls

