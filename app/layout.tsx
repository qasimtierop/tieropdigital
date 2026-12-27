import type { Metadata } from "next";
import "./globals.css";
import "./depth.css";
import "./connection.css";
import "./editorial.css";
import "./portfolio.css";
import "./refinements.css";
import "./expansion.css";
import "./polish.css";
import "./showcase.css";
import "./work-mock.css";
import "./shots.css";
import "./ai-consulting.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Effects } from "@/components/effects";
import { SiteIntro } from "@/components/site-intro";
import { EMAIL, SITE_URL } from "@/lib/content";

/** Loaded without blocking first paint; text shows in the fallback serif for a moment, then swaps. */
const SERIF_FONT = "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&display=swap";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "TIEROP DIGITAL | Beyond Ordinary", template: "%s | TIEROP DIGITAL" },
  description: "AI consulting that finds what slows your business down and fixes it. Tierop Digital also builds websites, Shopify stores, web apps, branding and video.",
  openGraph: { title: "TIEROP DIGITAL | Beyond Ordinary", description: "We find what slows your business down and fix it with AI.", type: "website", url: SITE_URL, siteName: "TIEROP DIGITAL", images: [{ url: "/assets/hero-1536.webp", width: 1536, height: 1024, alt: "TIEROP DIGITAL cinematic chrome portrait" }] },
  twitter: { card: "summary_large_image", title: "TIEROP DIGITAL | Beyond Ordinary", description: "We find what slows your business down and fix it with AI.", images: ["/assets/hero-1536.webp"] },
  icons: {
    icon: [
      { url: "/favicon-96.png", sizes: "96x96", type: "image/png" },
      { url: "/favicon-192.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><link rel="preload" href="/assets/fonts/sans-regular-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" /><link rel="preconnect" href="https://fonts.googleapis.com" /><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" /><link rel="preconnect" href="https://images.unsplash.com" /><script dangerouslySetInnerHTML={{ __html: `(function(){var l=document.createElement("link");l.rel="stylesheet";l.href="${SERIF_FONT}";l.media="print";l.onload=function(){l.media="all"};document.head.appendChild(l)})()` }} /><noscript><link rel="stylesheet" href={SERIF_FONT} /></noscript></head>
      <body id="top"><SiteIntro /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": [
        { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: "TIEROP DIGITAL", description: "AI consulting agency that finds business bottlenecks, writes a clear AI roadmap and builds it with the team.", knowsAbout: ["AI consulting", "Business process automation", "AI chatbots", "Web development", "Shopify development"], url: SITE_URL, email: EMAIL, telephone: "+923127204408", logo: `${SITE_URL}/assets/tierop-logo-384.webp`, sameAs: ["https://www.linkedin.com/company/tierop-digital/", "https://www.instagram.com/tieropdigital/"] },
        { "@type": "WebSite", "@id": `${SITE_URL}/#website`, name: "Tierop Digital", alternateName: "TIEROP DIGITAL", url: SITE_URL, publisher: { "@id": `${SITE_URL}/#organization` } },
      ] }) }} /><Header />{children}<Footer /><Effects /></body>
    </html>
  );
}
