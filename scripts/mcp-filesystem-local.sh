#!/usr/bin/env bash
set -euo pipefail

# Simple helper to install and run a Streamable HTTP MCP Filesystem server.
# Defaults:
#  - Global npm install of `otak-mcp-filesystem`
#  - Serves on http://localhost:8765
#  - Uses data directory at ./data/wellness (created if missing)

DIR_ROOT=$(cd "$(dirname "$0")/.." && pwd)
DATA_DIR="$DIR_ROOT/data/wellness"
PORT=${PORT:-8765}

echo "[mcp-fs] Ensuring data dir at: $DATA_DIR"
mkdir -p "$DATA_DIR/mood"

if ! command -v otak-mcp-filesystem-mcp >/dev/null 2>&1; then
  echo "[mcp-fs] Installing otak-mcp-filesystem globally..."
  npm i -g otak-mcp-filesystem
fi

echo "[mcp-fs] Starting MCP Filesystem on :$PORT"
echo "[mcp-fs] IMPORTANT: Configure the server to restrict access to: $DATA_DIR"
echo "[mcp-fs] If the server supports an allowed-dir option, use it to point at $DATA_DIR"

# Launch the server (foreground). Adjust args if your version supports allowed dir or root params.
exec otak-mcp-filesystem-mcp --port "$PORT"

