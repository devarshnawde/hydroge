#!/usr/bin/env bash
# Starts a throwaway local Postgres, applies the Supabase stubs + blog migration (twice, to prove
# it is re-runnable) and runs the RLS test suite against it. Requires Postgres 14+ binaries.
set -euo pipefail
PGBIN="${PGBIN:-$(dirname "$(command -v initdb 2>/dev/null || ls /usr/lib/postgresql/*/bin/initdb | tail -1)")}"
DIR="$(mktemp -d)"
PORT="${TEST_PG_PORT:-54329}"
cleanup() { "$PGBIN/pg_ctl" -D "$DIR" -m immediate stop >/dev/null 2>&1 || true; rm -rf "$DIR"; }
trap cleanup EXIT
"$PGBIN/initdb" -D "$DIR" -U postgres --auth=trust >/dev/null
"$PGBIN/pg_ctl" -D "$DIR" -o "-p $PORT -k $DIR -c listen_addresses=''" -l "$DIR/log" start >/dev/null
URL="postgresql://postgres@/postgres?host=$DIR&port=$PORT"
PGOPTIONS="-c client_min_messages=warning" psql "$URL" -v ON_ERROR_STOP=1 -q -f tests/db/supabase-stub.sql
PGOPTIONS="-c client_min_messages=warning" psql "$URL" -v ON_ERROR_STOP=1 -q -f supabase/migrations/20261021000000_blog_cms.sql
PGOPTIONS="-c client_min_messages=warning" psql "$URL" -v ON_ERROR_STOP=1 -q -f supabase/migrations/20261021000000_blog_cms.sql
TEST_DATABASE_URL="$URL" npx vitest run tests/db
