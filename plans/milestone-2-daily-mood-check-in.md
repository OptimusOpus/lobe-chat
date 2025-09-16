# Milestone 2 — Daily Mood Check‑in (Plugin‑First)

Goal: Implement daily mood logging behavior using only plugins (no core code changes). On first user message each day, the assistant prompts for a 1–10 score and optional note, then persists via the chosen plugin. If today already has an entry, skip prompting.

## Deliverables

- Deterministic storage convention chosen and documented (JSONL or per‑day Markdown)
- Assistant reliably prompts only once per day
- End‑to‑end save of `date, score, note` via plugin

## Storage Conventions

Pick one and keep it consistent so the assistant can reason reliably.

Option A — JSONL (recommended for simple scans)

- File: `mood/log.jsonl`
- Each line (UTF‑8, no trailing comma):

```
{"date":"YYYY-MM-DD","score":<number 1-10>,"note":"<optional string>"}
```

Option B — Per‑day Markdown

- File per day: `mood/YYYY-MM-DD.md`
- Content:

```
# Mood – YYYY-MM-DD
score: <1-10>
note: <free text>
```

## Assistant Behavior

1. Gating check (don’t prompt twice)

- On first user message each day, check whether today already has an entry using the plugin:
  - JSONL: read `mood/log.jsonl` and scan for a line with today’s `date`
  - Markdown: check file existence `mood/YYYY-MM-DD.md`
- If found, skip the prompt and proceed with normal conversation.

2. Ask the daily question

- Prompt: “How are you feeling today (1–10)? Any short note?”
- Accept variations like “7, feeling focused” or separate messages.

3. Persist via plugin

- JSONL path: append a single line to `mood/log.jsonl` with `date,score,note`.
- Markdown path: write (create/overwrite) `mood/YYYY-MM-DD.md` with the template above.
- Keep only one entry per date.

4. Confirm briefly

- Acknowledge save success; avoid re‑asking the same day.

## Plugin Execution Details

Option A — MCP Filesystem

- Read/exists check: use the server’s read/list tools to test presence (e.g., `Read`/`LS`).
- Append/write: use the server’s write tool (e.g., `Write`).
- Keep paths under the allowed directory (e.g., `/data/wellness`).

Option B — Google Sheets plugin (if append supported)

- Append a row with `date,score,note`.
- Verify the plugin can read back today’s row for the gating check.
- If append or read‑back is not supported, switch to Option A.

## Persona Addendum (paste into `DEFAULT_AGENT_CONFIG.systemRole` if needed)

- “Before prompting, check if today’s entry exists (JSONL scan or per‑day file). If found, do not prompt again. When saving, keep the file format consistent and deterministic. Never invent fields.”

## Verification

- Start the day with no entry → assistant prompts and saves successfully
- Start the day with an existing entry → no duplicate prompt
- Manual file inspection shows correct format

## Acceptance Criteria

- One reliable daily prompt at most
- Successful persistence of entries via plugin
- No app code changes; behavior enforced by persona and tooling only
