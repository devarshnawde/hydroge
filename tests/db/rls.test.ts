import { afterAll, beforeAll, describe, expect, it } from "vitest";
import pg from "pg";

/** Runs only via scripts/test-db.sh (needs TEST_DATABASE_URL). */
const url = process.env.TEST_DATABASE_URL;
const d = url ? describe : describe.skip;

const ADMIN = "00000000-0000-0000-0000-00000000a001";
const USER = "00000000-0000-0000-0000-00000000b002";
let client: pg.Client;

type Who = "anon" | "user" | "admin";
async function as<T>(who: Who, fn: (c: pg.Client) => Promise<T>): Promise<T> {
  await client.query("begin");
  try {
    await client.query(`set local role ${who === "anon" ? "anon" : "authenticated"}`);
    await client.query(`select set_config('request.jwt.claim.sub', $1, true)`, [who === "admin" ? ADMIN : who === "user" ? USER : ""]);
    return await fn(client);
  } finally {
    await client.query("rollback");
  }
}
async function rejects(who: Who, sql: string, params: unknown[] = []) {
  return as(who, async (c) => {
    try {
      await c.query(sql, params);
      return false;
    } catch (e) {
      return /row-level security|permission denied/.test(String((e as Error).message));
    }
  });
}

d("RLS: blog tables and storage", () => {
  beforeAll(async () => {
    client = new pg.Client({ connectionString: url });
    await client.connect();
    await client.query(`insert into auth.users (id, email) values ($1,'admin@x.test'), ($2,'user@x.test')`, [ADMIN, USER]);
    await client.query(`insert into public.blog_admins (user_id) values ($1)`, [ADMIN]);
    await client.query(`insert into public.blog_categories (id, name, slug) values ('10000000-0000-0000-0000-000000000001','Farming','farming')`);
    await client.query(`insert into public.blog_posts (title, slug, status, published_at, author_id) values
      ('Published post','published-post','published', now() - interval '1 day', $1),
      ('Draft post','draft-post','draft', null, $1),
      ('Scheduled post','scheduled-post','published', now() + interval '7 days', $1)`, [ADMIN]);
  });
  afterAll(async () => client?.end());

  it("anonymous visitors see only published, already-live posts", async () => {
    const slugs = await as("anon", async (c) => (await c.query("select slug from blog_posts order by slug")).rows.map((r) => r.slug));
    expect(slugs).toEqual(["published-post"]);
  });

  it("signed-in non-admins cannot see drafts either", async () => {
    const n = await as("user", async (c) => (await c.query("select count(*)::int n from blog_posts")).rows[0].n);
    expect(n).toBe(1);
  });

  it("admins see every post, including drafts and scheduled", async () => {
    const n = await as("admin", async (c) => (await c.query("select count(*)::int n from blog_posts")).rows[0].n);
    expect(n).toBe(3);
  });

  it("anon and non-admins cannot insert posts or categories", async () => {
    for (const who of ["anon", "user"] as const) {
      expect(await rejects(who, `insert into blog_posts (title, slug) values ('Hacked','hacked')`)).toBe(true);
      expect(await rejects(who, `insert into blog_categories (name, slug) values ('Hack','hack')`)).toBe(true);
    }
  });

  it("anon and non-admins cannot update or delete posts", async () => {
    expect(await rejects("anon", `update blog_posts set title = 'x' where slug = 'published-post'`)).toBe(true);
    expect(await rejects("anon", `delete from blog_posts`)).toBe(true);
    const changed = await as("user", async (c) => {
      const u = await c.query(`update blog_posts set title = 'Defaced' where slug = 'published-post'`);
      const del = await c.query(`delete from blog_posts`);
      return (u.rowCount ?? 0) + (del.rowCount ?? 0);
    });
    expect(changed).toBe(0);
  });

  it("non-admins cannot make themselves admin", async () => {
    expect(await rejects("user", `insert into blog_admins (user_id) values ($1)`, [USER])).toBe(true);
    const isAdmin = await as("user", async (c) => (await c.query("select public.is_blog_admin() a")).rows[0].a);
    expect(isAdmin).toBe(false);
  });

  it("admins can create, publish, unpublish and delete", async () => {
    const ok = await as("admin", async (c) => {
      const ins = await c.query(`insert into blog_posts (title, slug, category_id) values ('New article','new-article','10000000-0000-0000-0000-000000000001') returning id, author_id, status`);
      const id = ins.rows[0].id;
      expect(ins.rows[0].author_id).toBe(ADMIN);
      expect(ins.rows[0].status).toBe("draft");
      await c.query(`update blog_posts set status='published', published_at=now() where id=$1`, [id]);
      await c.query(`update blog_posts set status='draft' where id=$1`, [id]);
      const del = await c.query(`delete from blog_posts where id=$1`, [id]);
      await c.query(`insert into blog_categories (name, slug) values ('News','news')`);
      return del.rowCount;
    });
    expect(ok).toBe(1);
  });

  it("constraints reject bad slugs and published posts without a date", async () => {
    const msg = async (sql: string) => as("admin", async (c) => c.query(sql).then(() => "ok", (e) => String(e.message)));
    expect(await msg(`insert into blog_posts (title, slug) values ('Bad slug','Bad Slug!')`)).toMatch(/check constraint/);
    expect(await msg(`insert into blog_posts (title, slug, status) values ('No date','no-date','published')`)).toMatch(/published_has_date/);
    expect(await msg(`insert into blog_posts (title, slug) values ('Dup','published-post')`)).toMatch(/duplicate key/);
  });

  it("updated_at changes on update", async () => {
    const moved = await as("admin", async (c) => {
      const before = (await c.query(`select updated_at from blog_posts where slug='draft-post'`)).rows[0].updated_at;
      await c.query(`select pg_sleep(0.01)`);
      await c.query(`update blog_posts set title='Draft post edited' where slug='draft-post'`);
      const after = (await c.query(`select updated_at from blog_posts where slug='draft-post'`)).rows[0].updated_at;
      return after > before;
    });
    expect(moved).toBe(true);
  });

  it("storage: only admins can upload, and only into blog-images", async () => {
    expect(await rejects("anon", `insert into storage.objects (bucket_id, name) values ('blog-images','a.png')`)).toBe(true);
    expect(await rejects("user", `insert into storage.objects (bucket_id, name) values ('blog-images','a.png')`)).toBe(true);
    await client.query(`insert into storage.buckets (id, name) values ('other','other') on conflict do nothing`);
    expect(await rejects("admin", `insert into storage.objects (bucket_id, name) values ('other','a.png')`)).toBe(true);
    const n = await as("admin", async (c) => (await c.query(`insert into storage.objects (bucket_id, name) values ('blog-images','posts/a.png')`)).rowCount);
    expect(n).toBe(1);
  });

  it("storage bucket is public with size and type limits", async () => {
    const b = (await client.query(`select public, file_size_limit, allowed_mime_types from storage.buckets where id='blog-images'`)).rows[0];
    expect(b.public).toBe(true);
    expect(Number(b.file_size_limit)).toBe(5242880);
    expect(b.allowed_mime_types).not.toContain("image/svg+xml");
  });
});
