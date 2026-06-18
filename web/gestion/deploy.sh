#!/usr/bin/env bash
# Deploy Mine Tycoon to the .230 home server.
# Builds the frontend, copies backend .js + dist, restarts the systemd service, checks health.
set -euo pipefail
KEY=~/.ssh/id_ed25519
HOST=root@192.168.0.230
ROOT="$(cd "$(dirname "$0")" && pwd)"

echo "▶ build frontend"
( cd "$ROOT/app" && npm run build >/dev/null 2>&1 )

echo "▶ deploy backend (server.js, data.js, catalog.js, i18n item names)"
scp -i $KEY "$ROOT/app-server/server.js" "$ROOT/app-server/data.js" "$ROOT/app-server/catalog.js" \
  "$ROOT/app/src/game/i18n_blocks.json" "$ROOT/app/src/game/i18n_data.json" $HOST:/opt/minetycoon/server/ >/dev/null

echo "▶ deploy dist"
tar -C "$ROOT/app/dist" -czf - . | ssh -i $KEY $HOST 'rm -rf /opt/minetycoon/dist/* && tar -C /opt/minetycoon/dist -xzf -'

echo "▶ restart service"
ssh -i $KEY $HOST 'systemctl restart minetycoon-api && sleep 2 && systemctl is-active minetycoon-api'

echo "▶ health"
curl -s -o /dev/null -w "  /api/state -> %{http_code} (401 = up, auth required)\n" http://192.168.0.230:8100/api/state
echo "✓ deployed"
