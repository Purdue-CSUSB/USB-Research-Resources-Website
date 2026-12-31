#!/usr/bin/env bash
# Save the raw responses from both event sources, so we can see exactly what the keyword filter
# and the moderation model receive. Output is gitignored. Run with: npm run scrape:dump
set -euo pipefail

out="$(dirname "$0")/../scrape-output"
mkdir -p "$out"

curl -fsSL 'https://events.purdue.edu/api/2/events?days=180&pp=100' > "$out/purdue-events.json"
curl -fsSL 'https://research.purdue.edu/wp-json/wp/v2/event?per_page=100&_fields=title,link,content,acf' > "$out/research-office.json"

wc -c "$out"/*.json
