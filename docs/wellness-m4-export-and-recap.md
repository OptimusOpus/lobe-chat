# Wellness M4: Export and Weekly Recap

This guide describes export and weekly recap workflows using the MCP Filesystem plugin (no core code changes).

## Persona Addendum
Already included in `.env.local` `DEFAULT_AGENT_CONFIG.systemRole`:
- "export mood to CSV" → read `mood/log.jsonl`, write `mood/export.csv` with header `date,score,note`.
- "weekly recap" → read last 7 entries, provide min/max/avg and a short supportive reflection; mention export path if present.

## Running the MCP Filesystem Server

Option A: Local script
```bash
bash scripts/mcp-filesystem-local.sh
```

Option B: Docker Compose
```bash
cd docker-compose
docker compose -f docker-compose.mcp.yml up -d
```
MCP server runs on `http://localhost:8765` with data at `data/wellness`.

## Export Helper (optional)
You can also export via a helper Node script:
```bash
node scripts/export-mood-csv.mjs
```
Outputs to `data/wellness/mood/export.csv`.

## Weekly Recap Helper (optional)
```bash
node scripts/weekly-recap.mjs
```
Prints a summary of the last 7 entries to the console.

## Verification
- In chat, ask: "export mood to CSV" → confirm `data/wellness/mood/export.csv` exists and content is correct.
- Ask: "weekly recap" → assistant summarizes last 7 entries concisely and supportively.

## Switching to Google Sheets
- Install a Sheets plugin from the LobeChat Plugin Store.
- Update `.env.local` `DEFAULT_AGENT_CONFIG.plugins` to the plugin identifier.
- Adjust persona wording to say the assistant should read/append rows and compute recap from the last 7 rows.

