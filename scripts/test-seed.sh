#!/usr/bin/env bash
# Applies migration + seed files to a throwaway Postgres and checks the results.
set -euo pipefail
PGBIN="${PGBIN:-$(dirname "$(command -v initdb 2>/dev/null || ls /usr/lib/postgresql/*/bin/initdb | tail -1)")}"
DIR="$(mktemp -d)"; PORT=54330
trap '"$PGBIN/pg_ctl" -D "$DIR" -m immediate stop >/dev/null 2>&1 || true; rm -rf "$DIR"' EXIT
"$PGBIN/initdb" -D "$DIR" -U postgres --auth=trust >/dev/null
"$PGBIN/pg_ctl" -D "$DIR" -o "-p $PORT -k $DIR -c listen_addresses=''" -l "$DIR/log" start >/dev/null
P() { PGOPTIONS="-c client_min_messages=warning" psql "postgresql://postgres@/postgres?host=$DIR&port=$PORT" -v ON_ERROR_STOP=1 -qAt "$@"; }
P -f tests/db/supabase-stub.sql
P -f supabase/migrations/20261021000000_blog_cms.sql
P -c "insert into auth.users (id, email) values ('00000000-0000-0000-0000-00000000a001','sarovarnutrifert@gmail.com')"
for f in knowledge-centre-articles demo-articles knowledge-centre-articles demo-articles; do P -f supabase/seed/$f.sql; done
echo "after seeding (run twice):"; P -c "select c.slug, p.status, count(*) from blog_posts p join blog_categories c on c.id=p.category_id group by 1,2 order by 1,2"
echo "anon sees:"; P -c "begin; set local role anon; select count(*) from blog_posts; rollback;"
echo "authors set:"; P -c "select count(*) from blog_posts where author_id is not null"
P -f supabase/seed/delete-demo-articles.sql
echo "after deleting demo:"; P -c "select (select count(*) from blog_posts), (select count(*) from blog_categories)"
P -f supabase/seed/delete-knowledge-centre-articles.sql
echo "after deleting KC copies:"; P -c "select (select count(*) from blog_posts), (select count(*) from blog_categories)"
