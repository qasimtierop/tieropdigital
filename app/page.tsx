import Link from "next/link";
import type { Metadata } from "next";
import { ConnectionScene } from "@/components/connection-scene";
import { Portrait } from "@/components/portrait";
import { HomeInquiry } from "@/components/home-inquiry";
import { WhatWeDo } from "@/components/what-we-do";
import { HeroRotator } from "@/components/hero-rotator";
import { HomeGames } from "@/components/home-games";
import { GameCards } from "@/components/game-cards";
import { GamesPopup } from "@/components/games-popup";
import { HomeConsulting } from "@/components/home-consulting";
import { AI_CALL_PATH } from "@/lib/ai-consulting";
import { imageSrcSet, ourGames } from "@/lib/portfolio";
import { HomeWorkRail } from "@/components/home-work-rail";
const homeDescription = "AI consulting for businesses in Pakistan and worldwide. Tierop Digital finds what slows you down, writes a clear AI roadmap and builds it with your team. Book a free call.";
export const metadata: Metadata = {
  title: { absolute: "TIEROP DIGITAL | AI Consulting, Automation & Web Development" },
  description: homeDescription,
  alternates: { canonical: "/" },
  openGraph: { title: "TIEROP DIGITAL | AI Consulting, Automation & Web Development", description: homeDescription, type: "website", url: "/", siteName: "TIEROP DIGITAL", images: [{ url: "/assets/hero-1536.webp", width: 1536, height: 1024 }] },
};
const popupCovers = ourGames.slice(0, 4).map(({ cover }) => ({ src: cover.src, srcSet: imageSrcSet(cover.src) }));
export default function Home() {
  return <main id="main"><section className="hero" aria-labelledby="hero-title"><div className="hero-art"><Portrait /></div><div className="hero-scrim" aria-hidden="true" /><div className="hero-orbits" aria-hidden="true"><span /><span /><i /></div><div className="hero-content shell"><h1 id="hero-title"><span className="hero-line">BEYOND</span><span className="hero-line hero-accent">ORDINARY<span className="hero-period">.</span></span></h1><HeroRotator /><div className="hero-actions"><Link prefetch={false} className="hero-cta" href={AI_CALL_PATH}>Book my free AI call</Link></div></div></section><WhatWeDo /><HomeConsulting /><ConnectionScene /><HomeGames /><HomeWorkRail /><HomeInquiry /><GamesPopup covers={popupCovers}><GameCards /></GamesPopup></main>;
}
