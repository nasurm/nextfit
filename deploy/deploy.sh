#!/usr/bin/env bash
# Runs on the server (called by the GitHub Actions deploy job). Starts Nextfit and health-checks it.
# Touches only this stack: its own folder, container, volume and port.
set -euo pipefail
ROOT="/opt/apps/nextfit/production"
cd "$ROOT/src/deploy"

if ! docker info >/dev/null 2>&1; then docker() { sudo -n "$(command -v docker)" "$@"; }; fi

# The keys arrive from the HUB_KEY (or older LLM_GATEWAY_KEY) and TOPHUB_GITHUB_TOKEN GitHub secrets. Either secret holds
# Scout's own AI hub key; with none the cards use the projects' own words; with no GitHub token, GitHub is searched
# three times slower.
# KEEP_ENV=1 (a deploy from the owner's PC, which has none of those secrets): keep the .env already here, untouched.
# It must exist: writing one from an empty environment would drop every key.
if [ "${KEEP_ENV:-}" = "1" ]; then
  [ -s .env ] || { echo "KEEP_ENV=1 but there is no .env in $PWD: stopping, nothing changed." >&2; exit 1; }
  export PORT="$(grep -m1 '^PORT=' .env | cut -d= -f2)"; export PORT="${PORT:-8091}"
  echo "Keeping the server's .env ($(grep -c '=' .env) settings: $(cut -d= -f1 .env | tr '\n' ' '))"
else
export PORT="${PORT:-8091}"
(umask 077 && {
  echo "PORT=$PORT"
  HUB="${HUB_KEY:-${LLM_GATEWAY_KEY:-}}"
  [ -z "$HUB" ] || echo "TOPHUB_LLM_KEY=$HUB"
  [ -z "${TOPHUB_GITHUB_TOKEN:-}" ] || echo "TOPHUB_GITHUB_TOKEN=$TOPHUB_GITHUB_TOKEN"
  # briefings: email sender and the admin view (see compose.yml); all optional
  for k in RESEND_API_KEY EMAIL_FROM EMAIL_REPLY_TO GMAIL_USER GMAIL_APP_PASSWORD NEXTFIT_ADMIN_EMAILS NEXTFIT_ADMIN_TOTP_SECRET BENCHLM_API_KEY; do
    [ -z "${!k:-}" ] || echo "$k=${!k}"
  done
} > .env)
fi
has() { grep -q "^$1=." .env; }  # read from .env itself, so both ways of deploying report the same
if has RESEND_API_KEY && has EMAIL_FROM; then echo "Briefings email through Resend."
elif has GMAIL_USER && has GMAIL_APP_PASSWORD; then echo "Briefings email through Gmail."
else echo "No email sender: sign-in is closed and due briefings are held in the outbox."; fi
if has TOPHUB_LLM_KEY; then echo "Cards worded through the AI hub."
else echo "No hub key: the shelf words its cards from GitHub's descriptions."; fi

docker network inspect ai-shared >/dev/null 2>&1 || docker network create ai-shared >/dev/null

# Once, from the name tophub: its containers hold the port. Stopped, never with -v: the data volumes are pinned by name
# in compose.yml, so the nextfit stack opens the same catalog.
if [ -n "$(docker ps -q --filter label=com.docker.compose.project=tophub)" ]; then
  docker compose -p tophub down --remove-orphans
  echo "Stopped the old tophub stack (its data stays in tophub_data)."
fi

docker compose pull -q
docker compose up -d --remove-orphans --force-recreate
docker image prune -f >/dev/null

for i in $(seq 1 30); do
  if curl -fsS "http://127.0.0.1:$PORT/health" >/dev/null 2>&1; then
    curl -fsS "http://127.0.0.1:$PORT/health"; echo
    echo "Running on 127.0.0.1:$PORT (the office reads /tophub.json; the first fill takes about two minutes)"
    exit 0
  fi
  sleep 2
done
docker compose ps
docker compose logs --tail=80 tophub
exit 1
