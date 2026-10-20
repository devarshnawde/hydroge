import Link from "next/link";

export const metadata = { title: "About Sarovar", robots: { index: false }, alternates: { canonical: "/about/" } };

/** Alias for /aboutsarovar/ from the brief; static hosting has no server redirects. */
export default function Page() {
  return (
    <>
      <meta httpEquiv="refresh" content="0; url=/about/" />
      <div className="wrap py-20">
        <p>
          This page has moved to <Link className="link" href="/about/">About Sarovar</Link>.
        </p>
      </div>
    </>
  );
}
