import { beforeEach, describe, expect, it } from "vitest";
import { deleteCategory, deletePost, saveCategory, savePost, setPostStatus, type BlogRepo, type DbError } from "@/lib/blog/service";
import type { BlogPost } from "@/lib/blog/types";

const PREFIX = "https://proj.supabase.co/storage/v1/object/public/blog-images/";
const BODY = "<p>" + "Hydrogel keeps water near the roots between irrigations. ".repeat(2) + "</p>";

/** In-memory repo that mimics the RLS outcome: non-admin writes fail with 42501. */
function memoryRepo(user: string | null, admin: boolean) {
  const posts = new Map<string, BlogPost>();
  const cats = new Map<string, { name: string; slug: string }>();
  let n = 0;
  const id = () => `00000000-0000-4000-8000-${String(++n).padStart(12, "0")}`;
  const deny: DbError = { code: "42501", message: "new row violates row-level security policy" };
  const repo: BlogRepo & { posts: typeof posts } = {
    posts,
    currentUserId: async () => user,
    isAdmin: async () => admin,
    getPost: async (i) => posts.get(i) ?? null,
    insertPost: async (row) => {
      if (!admin) return { error: deny };
      if ([...posts.values()].some((p) => p.slug === row.slug)) return { error: { code: "23505", message: "duplicate key" } };
      const i = id();
      const now = new Date().toISOString();
      posts.set(i, { ...row, id: i, created_at: now, updated_at: now });
      return { id: i };
    },
    updatePost: async (i, patch) => {
      if (!admin) return { error: deny };
      const p = posts.get(i);
      if (!p) return { error: deny };
      if (patch.slug && [...posts.values()].some((o) => o.slug === patch.slug && o.id !== i)) return { error: { code: "23505", message: "duplicate key" } };
      posts.set(i, { ...p, ...patch, updated_at: new Date().toISOString() });
      return {};
    },
    deletePost: async (i) => (admin && posts.delete(i) ? {} : { error: deny }),
    insertCategory: async (row) => {
      if ([...cats.values()].some((c) => c.slug === row.slug)) return { error: { code: "23505", message: "dup" } };
      const i = id();
      cats.set(i, row);
      return { id: i };
    },
    updateCategory: async (i, row) => (cats.has(i) ? (cats.set(i, row), {}) : { error: deny }),
    deleteCategory: async (i) => (cats.delete(i) ? {} : { error: deny }),
  };
  return repo;
}

const opts = (intent: "save" | "draft" | "publish", id?: string) => ({ intent, id, imagePrefix: PREFIX, now: new Date("2026-10-21T10:00:00Z") });

describe("authorisation", () => {
  it("rejects signed-out users before touching data", async () => {
    const r = memoryRepo(null, false);
    const res = await savePost(r, { title: "Hello world", content_html: BODY }, opts("publish"));
    expect(res).toMatchObject({ ok: false, error: "Your session has ended. Sign in again." });
    expect(r.posts.size).toBe(0);
  });
  it("rejects signed-in non-admins for every write", async () => {
    const r = memoryRepo("u1", false);
    const id = "00000000-0000-4000-8000-000000000001";
    for (const res of [
      await savePost(r, { title: "Hello world" }, opts("draft")),
      await setPostStatus(r, id, "published"),
      await deletePost(r, id),
      await saveCategory(r, { name: "News" }),
      await deleteCategory(r, id),
    ]) expect(res).toMatchObject({ ok: false, error: "Your account does not have editor access." });
  });
});

describe("post lifecycle", () => {
  let r: ReturnType<typeof memoryRepo>;
  beforeEach(() => (r = memoryRepo("admin", true)));

  it("creates a draft, publishes, updates, unpublishes and deletes", async () => {
    const draft = await savePost(r, { title: "Grapes and hydrogel", content_html: "" }, opts("draft"));
    expect(draft.ok && draft.data.status).toBe("draft");
    const id = draft.ok ? draft.data.id : "";
    expect(r.posts.get(id)?.published_at).toBeNull();

    expect((await savePost(r, { title: "Grapes and hydrogel", content_html: "" }, opts("publish", id))).ok).toBe(false);

    const pub = await savePost(r, { title: "Grapes and hydrogel", content_html: BODY }, opts("publish", id));
    expect(pub).toMatchObject({ ok: true, message: "Article published." });
    expect(r.posts.get(id)).toMatchObject({ status: "published", published_at: "2026-10-21T10:00:00.000Z" });

    const upd = await savePost(r, { title: "Grapes and hydrogel (updated)", slug: "grapes-hydrogel", content_html: BODY }, { ...opts("publish", id), now: new Date("2027-01-01") });
    expect(upd.ok && upd.data.paths).toEqual(["/blog", "/blog/grapes-hydrogel", "/blog/grapes-and-hydrogel"]);
    expect(r.posts.get(id)?.published_at).toBe("2026-10-21T10:00:00.000Z");

    const un = await setPostStatus(r, id, "draft");
    expect(un.ok && r.posts.get(id)?.status).toBe("draft");

    const del = await deletePost(r, id);
    expect(del.ok && r.posts.size).toBe(0);
  });

  it("sanitises content before saving", async () => {
    const res = await savePost(r, { title: "Safe content", content_html: `<p>Hi</p><script>alert(1)</script><img src="https://evil.example/x.png">` }, opts("draft"));
    const id = res.ok ? res.data.id : "";
    expect(r.posts.get(id)?.content_html).toBe("<p>Hi</p>");
  });

  it("reports duplicate slugs on the slug field", async () => {
    await savePost(r, { title: "Same title" }, opts("draft"));
    const dup = await savePost(r, { title: "Same title" }, opts("draft"));
    expect(dup).toMatchObject({ ok: false, fieldErrors: { slug: expect.stringContaining("already uses this slug") } });
  });

  it("'save' keeps the current status", async () => {
    const pub = await savePost(r, { title: "Kept live", content_html: BODY }, opts("publish"));
    const id = pub.ok ? pub.data.id : "";
    const res = await savePost(r, { title: "Kept live", content_html: BODY }, opts("save", id));
    expect(res.ok && res.data.status).toBe("published");
  });

  it("refuses to publish an empty post via quick publish", async () => {
    const d = await savePost(r, { title: "Empty one" }, opts("draft"));
    const res = await setPostStatus(r, d.ok ? d.data.id : "", "published");
    expect(res).toMatchObject({ ok: false });
  });

  it("rejects unknown or malformed ids", async () => {
    expect(await savePost(r, { title: "Ghost post" }, opts("save", "not-a-uuid"))).toMatchObject({ ok: false, error: "This article no longer exists." });
    expect(await deletePost(r, "00000000-0000-4000-8000-999999999999")).toMatchObject({ ok: false });
  });
});

describe("categories", () => {
  it("creates, renames, rejects duplicates and deletes", async () => {
    const r = memoryRepo("admin", true);
    const a = await saveCategory(r, { name: "Crop guides" });
    expect(a.ok).toBe(true);
    expect(await saveCategory(r, { name: "Crop guides" })).toMatchObject({ ok: false, fieldErrors: { slug: expect.any(String) } });
    const id = a.ok ? a.data.id : "";
    expect((await saveCategory(r, { name: "Crop guide articles" }, id)).ok).toBe(true);
    expect((await deleteCategory(r, id)).ok).toBe(true);
  });
});
