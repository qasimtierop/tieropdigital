import type { Metadata } from "next";
import { GameFeedbackInbox } from "@/components/game-feedback-inbox";

export const metadata: Metadata = { title: "Game reviews inbox", robots: { index: false, follow: false }, referrer: "no-referrer" };

/** Private page for us: opens only with the owner's link (the key after # is never sent in the address). */
export default function GameFeedbackPage() {
  return <main id="main" className="ob-page">
    <header className="ob-hero shell"><span className="eyebrow">TIEROP DIGITAL / PRIVATE</span><h1>Game reviews</h1></header>
    <section className="shell gi"><GameFeedbackInbox /></section>
  </main>;
}
