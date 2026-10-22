-- Sarovar Hydrogel — Blog CMS schema, row-level security and storage policies.
-- Run once in Supabase Dashboard → SQL Editor (or `supabase db push`). Safe to re-run.

-- ── Admin membership ────────────────────────────────────────────────────────
create table if not exists public.blog_admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table public.blog_admins enable row level security;

-- SECURITY DEFINER so policies can check membership without exposing the table.
create or replace function public.is_blog_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.blog_admins where user_id = auth.uid());
$$;
revoke all on function public.is_blog_admin() from public;
grant execute on function public.is_blog_admin() to anon, authenticated;

drop policy if exists "blog_admins: read own row" on public.blog_admins;
create policy "blog_admins: read own row" on public.blog_admins
  for select to authenticated using (user_id = auth.uid());
-- No insert/update/delete policies: membership is managed only from the SQL editor.

-- ── Categories ──────────────────────────────────────────────────────────────
create table if not exists public.blog_categories (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 2 and 60),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(slug) <= 80),
  description text check (description is null or char_length(description) <= 300),
  created_at timestamptz not null default now()
);
alter table public.blog_categories enable row level security;

drop policy if exists "blog_categories: public read" on public.blog_categories;
create policy "blog_categories: public read" on public.blog_categories
  for select to anon, authenticated using (true);
drop policy if exists "blog_categories: admin insert" on public.blog_categories;
create policy "blog_categories: admin insert" on public.blog_categories
  for insert to authenticated with check (public.is_blog_admin());
drop policy if exists "blog_categories: admin update" on public.blog_categories;
create policy "blog_categories: admin update" on public.blog_categories
  for update to authenticated using (public.is_blog_admin()) with check (public.is_blog_admin());
drop policy if exists "blog_categories: admin delete" on public.blog_categories;
create policy "blog_categories: admin delete" on public.blog_categories
  for delete to authenticated using (public.is_blog_admin());

-- ── Posts ───────────────────────────────────────────────────────────────────
do $$ begin
  create type public.blog_post_status as enum ('draft', 'published');
exception when duplicate_object then null; end $$;

create table if not exists public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 3 and 160),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(slug) <= 100),
  excerpt text check (excerpt is null or char_length(excerpt) <= 300),
  content_html text not null default '' check (char_length(content_html) <= 200000),
  cover_image_url text check (cover_image_url is null or char_length(cover_image_url) <= 500),
  cover_image_alt text check (cover_image_alt is null or char_length(cover_image_alt) <= 200),
  category_id uuid references public.blog_categories (id) on delete set null,
  status public.blog_post_status not null default 'draft',
  published_at timestamptz,
  seo_title text check (seo_title is null or char_length(seo_title) <= 70),
  seo_description text check (seo_description is null or char_length(seo_description) <= 170),
  author_id uuid default auth.uid() references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint blog_posts_published_has_date check (status = 'draft' or published_at is not null)
);
create index if not exists blog_posts_status_published_idx on public.blog_posts (status, published_at desc);
create index if not exists blog_posts_category_idx on public.blog_posts (category_id);

create or replace function public.blog_touch_updated_at()
returns trigger language plpgsql set search_path = public as $$
begin
  new.updated_at := now();
  return new;
end $$;
drop trigger if exists blog_posts_touch on public.blog_posts;
create trigger blog_posts_touch before update on public.blog_posts
  for each row execute function public.blog_touch_updated_at();

alter table public.blog_posts enable row level security;

drop policy if exists "blog_posts: public read published" on public.blog_posts;
create policy "blog_posts: public read published" on public.blog_posts
  for select to anon, authenticated
  using ((status = 'published' and published_at <= now()) or public.is_blog_admin());
drop policy if exists "blog_posts: admin insert" on public.blog_posts;
create policy "blog_posts: admin insert" on public.blog_posts
  for insert to authenticated with check (public.is_blog_admin());
drop policy if exists "blog_posts: admin update" on public.blog_posts;
create policy "blog_posts: admin update" on public.blog_posts
  for update to authenticated using (public.is_blog_admin()) with check (public.is_blog_admin());
drop policy if exists "blog_posts: admin delete" on public.blog_posts;
create policy "blog_posts: admin delete" on public.blog_posts
  for delete to authenticated using (public.is_blog_admin());

-- Least privilege for the API roles (RLS still applies on top of these grants).
revoke all on public.blog_posts, public.blog_categories, public.blog_admins from anon, authenticated;
grant select on public.blog_posts, public.blog_categories to anon;
grant select, insert, update, delete on public.blog_posts, public.blog_categories to authenticated;
grant select on public.blog_admins to authenticated;

-- ── Storage: blog images ────────────────────────────────────────────────────
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('blog-images', 'blog-images', true, 5242880, array['image/jpeg', 'image/png', 'image/webp', 'image/gif'])
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

-- Public bucket: files are served by URL without a select policy. Listing/managing is admin-only.
drop policy if exists "blog-images: admin read" on storage.objects;
create policy "blog-images: admin read" on storage.objects
  for select to authenticated using (bucket_id = 'blog-images' and public.is_blog_admin());
drop policy if exists "blog-images: admin upload" on storage.objects;
create policy "blog-images: admin upload" on storage.objects
  for insert to authenticated with check (bucket_id = 'blog-images' and public.is_blog_admin());
drop policy if exists "blog-images: admin update" on storage.objects;
create policy "blog-images: admin update" on storage.objects
  for update to authenticated using (bucket_id = 'blog-images' and public.is_blog_admin())
  with check (bucket_id = 'blog-images' and public.is_blog_admin());
drop policy if exists "blog-images: admin delete" on storage.objects;
create policy "blog-images: admin delete" on storage.objects
  for delete to authenticated using (bucket_id = 'blog-images' and public.is_blog_admin());
