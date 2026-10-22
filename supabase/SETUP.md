# Supabase setup for the blog CMS (one-time, ~5 minutes)

Project: `https://exhdgerxpucdtgsbnrlz.supabase.co`

1. **Run the migration** — Dashboard → SQL Editor → New query → paste all of
   `supabase/migrations/20261021000000_blog_cms.sql` → Run. It creates the tables, RLS policies,
   the `blog-images` bucket (public, 5 MB, JPEG/PNG/WebP/GIF) and its storage policies. Safe to re-run.
2. **Turn off public sign-up** — Authentication → Sign In / Providers → Email: keep Email enabled,
   switch **"Allow new users to sign up" off**. (Even if left on, new users get no write access.)
3. **Create the editor account** — Authentication → Users → Add user → Create new user →
   email + strong password, tick **Auto Confirm User**.
4. **Grant blog access** — SQL Editor:
   ```sql
   insert into public.blog_admins (user_id)
   select id from auth.users where email = 'EDITOR_EMAIL_HERE'
   on conflict do nothing;
   ```
   Remove access later with `delete from public.blog_admins where user_id = (select id from auth.users where email = '…');`
5. **URL configuration** — Authentication → URL Configuration → Site URL = your live site URL
   (e.g. `https://hydroge.vercel.app`). Used in any auth emails.
6. **Verify** (SQL Editor):
   ```sql
   select tablename, rowsecurity from pg_tables where tablename like 'blog_%';   -- all true
   select id, public, file_size_limit from storage.buckets where id = 'blog-images';
   ```

## Testing the policies locally
`npm run test:db` starts a throwaway Postgres (needs Postgres 14+ binaries, e.g. `brew install postgresql@16`;
must not run as root), applies Supabase-compatible stubs + the migration twice, and runs 11 RLS tests.
