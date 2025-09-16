# Milestone 1 — Setup & Choose Plugin Path

Goal: Run LobeChat locally, set the wellness persona, and connect a storage plugin so the assistant can read/write mood entries without modifying core code.

## Deliverables
- Running LobeChat dev server
- Persona configured via environment (no code changes)
- Storage path chosen and verified:
  - Option A: MCP Filesystem (Streamable HTTP)
  - Option B: Google Sheets plugin (if it supports append)
- Assistant can list and call the chosen plugin’s tools

## Prerequisites
- Node 18+ and bun installed
- pnpm installed
- Model provider access (OpenAI-compatible or local Ollama)

## Steps
1) Create feature branch
- Branch: `username/feat/wellness-checkin`
- Use rebase workflow and gitmoji commit messages

2) Install and run
- Install deps: `pnpm i`
- Start dev: `bun run dev`
- Verify UI loads

3) Configure model provider
- Create `.env.local` (or use Docker envs) with provider + key + model.
- Run a test message to confirm completion works.

4) Configure persona via `DEFAULT_AGENT_CONFIG`
- Add to `.env.local` (single line; wrap strings in quotes if they contain `;`):

```
DEFAULT_AGENT_CONFIG="systemRole=You are an encouraging wellness coach. Each day: (1) Check whether today has a mood entry using the configured plugin, (2) If not, ask: ‘How are you feeling today (1–10)? Any short note?’, (3) Save date (YYYY-MM-DD), score (1–10), and optional note using the plugin, (4) Keep entries deterministic and machine-readable. Storage conventions: either write JSONL entries to mood/log.jsonl or create files at mood/YYYY-MM-DD.md within the configured folder; pick one and be consistent. When today already has an entry, don’t ask again; instead, be available for normal conversation."
```

Tips
- Keep wording concise; the LLM should use the plugin instead of inventing file formats.
- If you already prefer a format, add a short, explicit directive: e.g., “Always append a line to mood/log.jsonl with keys: date, score, note.”

5) Choose and connect storage plugin

Option A — MCP Filesystem (local-first)
- Install a Streamable HTTP–capable MCP Filesystem server (example):
  - NPM package: `npm i -g otak-mcp-filesystem`
  - Start HTTP/SSE MCP server: `otak-mcp-filesystem-mcp` (default port 8765)
  - Optional: configure allowed directory (see repo README), e.g. `~/wellness` or a Docker-mounted path like `/data/wellness`
- In LobeChat: Settings → Plugins → Add MCP Plugin
  - Type: Streamable HTTP
  - MCP Endpoint URL: `http://localhost:8765`
  - Name/Identifier: e.g., `filesystem`
  - Test connection until success

Option B — Google Sheets plugin (fastest if write is supported)
- Open Plugin Store and install “Access Google Sheet(s)” or a comparable sheets plugin
- Prepare a sheet with headers: `date,score,note`
- Configure plugin according to its docs (API keys, scopes)
- Verify the plugin can append rows; if not supported, select Option A

6) Verify end-to-end tool usage
- In a test session with the persona:
  - Ask it to list available tools (the LLM may not literally list, but it should be willing to use them)
  - Execute a simple read/write test:
    - Option A: write a test file `mood/test.md` then read it back
    - Option B: append a temporary row, then read recent rows if supported

## Acceptance Criteria
- LobeChat launches and responds with configured provider
- Persona shows up with wellness-coach behavior
- Exactly one storage path is chosen and confirmed working via a real plugin call
- No application code changes required

---

Out of Scope for M1
- Database schema changes
- UI changes for settings or toggles
- Broad test runs or unrelated refactors

