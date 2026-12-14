#!/usr/bin/env bash
# Runs the database tests against a throwaway local PostgreSQL database.
# Usage: PGURL=postgres://postgres@localhost/postgres bash supabase/tests/run.sh
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
admin_url="${PGURL:-postgres://postgres@localhost/postgres}"
db="vc_test_$$"
psql "$admin_url" -qc "create database $db"
trap 'psql "$admin_url" -qc "drop database if exists $db with (force)"' EXIT
url="${admin_url%/*}/$db"
psql "$url" -q -v ON_ERROR_STOP=1 -f "$here/00_supabase_stub.sql"
for m in "$here"/../migrations/*.sql; do psql "$url" -q -v ON_ERROR_STOP=1 -f "$m"; done
for t in "$here"/[1-9]*.sql; do
  echo "== $(basename "$t")"
  psql "$url" -q -v ON_ERROR_STOP=1 -f "$t"
done
echo "All database tests passed."
