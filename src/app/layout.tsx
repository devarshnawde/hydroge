import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { site } from "@/content/site";
import { OG_IMAGE } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.brand} — agricultural hydrogel & super absorbent polymers`, template: `%s | ${site.brand}` },
  description: site.description,
  applicationName: site.brand,
  openGraph: { siteName: site.brand, locale: "en_IN", type: "website", images: [OG_IMAGE] },
  twitter: { card: "summary_large_image", images: [OG_IMAGE.url] },
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#2a221d",
  width: "device-width",
  initialScale: 1,
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.brand,
  legalName: site.legalName,
  parentOrganization: { "@type": "Organization", name: site.group },
  url: site.url,
  logo: new URL("/sarovar-logo.png", site.url).toString(),
  foundingDate: String(site.since),
  telephone: site.contact.phone,
  email: site.contact.email,
  address: { "@type": "PostalAddress", addressLocality: site.city, addressRegion: site.state, addressCountry: "IN" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <body className="flex min-h-screen flex-col">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
