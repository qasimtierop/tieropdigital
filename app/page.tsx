import Link from "next/link";
import type { Metadata } from "next";
import { ConnectionScene } from "@/components/connection-scene";
import { Portrait } from "@/components/portrait";
import { HomeInquiry } from "@/components/home-inquiry";
import { WhatWeDo } from "@/components/what-we-do";
import { HeroRotator } from "@/components/hero-rotator";
import { HomeGames } from "@/components/home-games";
import { HomeWorkRail } from "@/components/home-work-rail";
const homeDescription = "Tierop Digital builds websites, Shopify stores, custom web apps, AI automation, games and brand content for businesses in Pakistan and worldwide. Book a free demo.";
export const metadata: Metadata = {
  title: { absolute: "TIEROP DIGITAL | Websites, Shopify, Web Apps & AI Automation" },
  description: homeDescription,
  alternates: { canonical: "/" },
  openGraph: { title: "TIEROP DIGITAL | Websites, Shopify, Web Apps & AI Automation", description: homeDescription, type: "website", url: "/", siteName: "TIEROP DIGITAL", images: [{ url: "/assets/hero-1536.webp", width: 1536, height: 1024 }] },
};
export default function Home() {
  return <main id="main"><section className="hero" aria-labelledby="hero-title"><div className="hero-art"><Portrait /></div><div className="hero-scrim" aria-hidden="true" /><div className="hero-orbits" aria-hidden="true"><span /><span /><i /></div><div className="hero-content shell"><h1 id="hero-title"><span className="hero-line">BEYOND</span><span className="hero-line hero-accent">ORDINARY<span className="hero-period">.</span></span></h1><HeroRotator /><div className="hero-actions"><Link prefetch={false} className="hero-cta" href="/contact">Get my free demo</Link></div></div></section><WhatWeDo /><ConnectionScene /><HomeGames /><HomeWorkRail /><HomeInquiry /></main>;
}
