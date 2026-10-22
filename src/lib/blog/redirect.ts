/** Only allow returning to admin pages after sign-in, never to another site. */
export function safeAdminNext(raw: string | null | undefined): string {
  if (!raw || !raw.startsWith("/admin") || raw.startsWith("//") || raw.includes("\\") || raw.startsWith("/admin/login")) return "/admin/";
  try {
    const u = new URL(raw, "https://x.invalid");
    return u.origin === "https://x.invalid" && u.pathname.startsWith("/admin") ? u.pathname + u.search : "/admin/";
  } catch {
    return "/admin/";
  }
}
