#!/bin/bash
cd "$(dirname "$0")"
PORT="${1:-8000}"
echo "Starting local server on http://localhost:${PORT}"
python3 -m http.server "${PORT}"
