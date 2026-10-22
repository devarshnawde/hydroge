import { describe, expect, it } from "vitest";
import { slugify, textLength, validateCategoryInput, validatePostInput } from "@/lib/blog/validation";
import { sanitizePostHtml } from "@/lib/blog/sanitize";

const PREFIX = "https://proj.supabase.co/storage/v1/object/public/blog-images/";
const body = "<p>" + "Hydrogel holds water in the root zone. ".repeat(3) + "</p>";

describe("slugify", () => {
  it("normalises titles", () => {
    expect(slugify("Hydrogel for Grapes — 2026!")).toBe("hydrogel-for-grapes-2026");
    expect(slugify("  Café & Crème  ")).toBe("cafe-and-creme");
    expect(slugify("---")).toBe("");
    expect(slugify("a".repeat(150)).length).toBe(100);
  });
});

describe("validatePostInput", () => {
  it("accepts a valid draft and derives the slug from the title", () => {
    const r = validatePostInput({ title: "Water saving with hydrogel", content_html: "" }, { imagePrefix: PREFIX, publishing: false });
    expect(r.ok && r.data.slug).toBe("water-saving-with-hydrogel");
  });
  it("rejects short titles and long SEO fields", () => {
    const r = validatePostInput({ title: "Hi", seo_title: "x".repeat(71), seo_description: "y".repeat(171) }, { imagePrefix: PREFIX, publishing: false });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(Object.keys(r.fieldErrors).sort()).toEqual(["seo_description", "seo_title", "title"]);
  });
  it("requires real content and cover alt text when publishing", () => {
    const r = validatePostInput({ title: "A real title", content_html: "<p>Too short</p>", cover_image_url: PREFIX + "a.jpg" }, { imagePrefix: PREFIX, publishing: true });
    expect(!r.ok && r.fieldErrors.content_html && r.fieldErrors.cover_image_alt).toBeTruthy();
    const ok = validatePostInput({ title: "A real title", content_html: body, cover_image_url: PREFIX + "a.jpg", cover_image_alt: "Granules" }, { imagePrefix: PREFIX, publishing: true });
    expect(ok.ok).toBe(true);
  });
  it("rejects cover images from other sites and bad category ids", () => {
    const r = validatePostInput({ title: "A real title", cover_image_url: "https://evil.example/x.jpg", category_id: "1; drop table" }, { imagePrefix: PREFIX, publishing: false });
    expect(!r.ok && r.fieldErrors.cover_image_url && r.fieldErrors.category_id).toBeTruthy();
  });
  it("counts text, not markup", () => {
    expect(textLength("<p>ab</p><p>&nbsp;cd</p>")).toBe(5);
  });
});

describe("validateCategoryInput", () => {
  it("validates name length and derives slug", () => {
    expect(validateCategoryInput({ name: "Crop guides" })).toEqual({ ok: true, data: { name: "Crop guides", slug: "crop-guides", description: null } });
    expect(validateCategoryInput({ name: "x" }).ok).toBe(false);
  });
});

describe("sanitizePostHtml", () => {
  it("removes scripts, event handlers and javascript: links", () => {
    const out = sanitizePostHtml(`<p onclick="x()">Hi<script>alert(1)</script></p><a href="javascript:alert(1)">bad</a><iframe src="https://x"></iframe>`, PREFIX);
    expect(out).not.toMatch(/script|onclick|javascript:|iframe/i);
    expect(out).toContain("<p>Hi</p>");
  });
  it("keeps allowed formatting and marks external links", () => {
    const out = sanitizePostHtml(`<h2>Title</h2><ul><li><strong>a</strong></li></ul><a href="https://example.com">x</a><a href="/blog/">y</a>`, PREFIX);
    expect(out).toContain("<h2>Title</h2>");
    expect(out).toContain('<a href="https://example.com" target="_blank" rel="noopener noreferrer nofollow">x</a>');
    expect(out).toContain('<a href="/blog/">y</a>');
  });
  it("only keeps images from the blog bucket", () => {
    const out = sanitizePostHtml(`<img src="${PREFIX}ok.png" alt="ok" onerror="x()"><img src="https://tracker.example/p.gif"><img src="data:image/png;base64,AAA">`, PREFIX);
    expect(out).toBe(`<img src="${PREFIX}ok.png" alt="ok" />`);
  });
  it("downgrades h1 to h2", () => {
    expect(sanitizePostHtml("<h1>Big</h1>", PREFIX)).toBe("<h2>Big</h2>");
  });
});

import { safeAdminNext } from "@/lib/blog/redirect";
describe("safeAdminNext (open-redirect guard)", () => {
  it("keeps admin paths and rejects everything else", () => {
    expect(safeAdminNext("/admin/posts/new/")).toBe("/admin/posts/new/");
    expect(safeAdminNext("/admin/?status=draft")).toBe("/admin/?status=draft");
    for (const bad of ["https://evil.example/admin", "//evil.example", "/admin\\@evil.example", "/admin/login/", "/blog/", null, ""]) expect(safeAdminNext(bad)).toBe("/admin/");
  });
});
