# Mine Tycoon — P7 Hardening & Operations

Production-hardening pass. Server: `.230` (192.168.0.230). API service: `minetycoon-api.service`
(`/opt/minetycoon/server`, port 8100, behind Nginx Proxy Manager → https://tycoon.epicube.ch).

## Anti-cheat / security (server.js)

- **Per-player mutex.** Every mutating `/api/*` request acquires an in-process lock keyed by
  `player_id` (resolved from the session in a `preHandler` hook, released in `onResponse`). This
  serializes a player's requests so the non-atomic read→spend→persist sequence can't be raced into
  a double-spend. Verified: 10 concurrent `/buy/machine` with funds for one → exactly 1 success,
  9× `402`, final state consistent.
- **Auth rate limiting.** In-process sliding window, 20 attempts / 60 s **per client IP** on
  `/api/register` and `/api/login` → `429`. Requires `trustProxy: true` so the limiter sees the
  real client IP from `X-Forwarded-For` (NPM sets it); otherwise all players would share one bucket.
  Verified per-IP isolation (IP A limited while IP B is not).
- **Request body limit** 16 KB; **security headers** `X-Content-Type-Options: nosniff`,
  `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: same-origin` on every response.
- Authority model unchanged and confirmed sound: block selection is server-side
  (`pickRandomBlock`), `/break` enforces a min wall-clock floor per block, no endpoint mints coins
  from client-supplied quantities (purchases only ever *spend* validated costs).
- Port 8100 listens on `0.0.0.0` but is only reachable via NPM on the LAN; only 80/443 are
  WAN-exposed. `trustProxy` is therefore safe (clients can't reach 8100 directly to spoof XFF).

## Backups

- `/opt/minetycoon/backup.sh` → `pg_dump … | gzip` to `/var/backups/minetycoon/`, keeps the 14 most
  recent dumps.
- `minetycoon-backup.timer` runs it daily at 04:30 (`Persistent=true`). `minetycoon-backup.service`
  is the oneshot. Verified: dump produced, `gunzip -t` OK, contains all tables.

### Restore procedure

```bash
# stop the API so nothing writes during restore
sudo systemctl stop minetycoon-api.service
# (optional) drop & recreate, or restore into the existing DB
gunzip -c /var/backups/minetycoon/minetycoon-YYYYmmdd-HHMMSS.sql.gz \
  | PGPASSWORD=tycoonpass_mt1 psql -h 127.0.0.1 -U tycoon -d minetycoon
sudo systemctl start minetycoon-api.service
```

## Load test

`node /tmp/loadtest.mjs` (local, the heaviest endpoint `/api/state`): 2000 requests @ 50 concurrent
→ **0 failures, ~893 req/s, p50 48 ms, p95 82 ms, p99 206 ms**. Comfortable for the target
(hundreds of players, sparse requests). `/state` writes on every call (lazy accrue+refine+persist);
a future optimization is to skip the persist when nothing changed.

## Economy review

Reviewed `app-server/data.js`. Structure is sound for an idle/tycoon loop — geometric cost growth
(×1.15 machines/refineries, ×1.12 housing/amenities, ×1.3 vehicles) against linear output, with
real sinks (workers need housing+amenities, refining consumes raw goods, logistics consume fuel).

First-unit payback escalates sensibly: hand 100 s → electric 200 s → excavator 467 s → quarry
1000 s → laser 2500 s. Refining roughly ×3–10 value (cobblestone 2 → smooth stone 20). No dominant
strategy or dead-end after the double-spend race was closed.

Known intentional quirk: the **gold pickaxe** (speed ×12, harvest T1) mirrors vanilla MC — fast but
can't harvest iron+; the diamond pickaxe (×8, T4) is the real progression pick. Pacing/curve tuning
beyond this needs live playtest data and is intentionally left for post-launch telemetry.

## Retired

- `minetycoon-web.service` (old static MVP on :8099) disabled & stopped; no longer listening.
