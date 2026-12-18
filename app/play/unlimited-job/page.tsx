import type { Metadata } from "next";
import Link from "next/link";
import "./play.css";

export const metadata: Metadata = {
  title: "Play Unlimited Job",
  description: "Play UNLIMITED JOB: The Last Application, a story game by Tierop Digital, free in your browser. No download needed.",
  alternates: { canonical: "/play/unlimited-job" },
};

/** Full-screen browser player for the web build in /public/games/unlimited-job. Play only, no download. */
export default function PlayUnlimitedJob() {
  return <main id="main" className="play-stage">
    <div className="play-bar">
      <Link prefetch={false} href="/work/unlimited-job" className="play-back" aria-label="Back to the Unlimited Job case study"><span aria-hidden="true">‹</span> Back</Link>
      <span className="play-title">UNLIMITED <em>JOB</em></span>
      <span className="play-tip">Tip: use the game&apos;s full screen button for the best view</span>
    </div>
    <iframe
      className="play-frame"
      src="/games/unlimited-job/index.html?v=22"
      title="UNLIMITED JOB: The Last Application"
      allow="fullscreen; autoplay; gamepad; pointer-lock"
      allowFullScreen
    />
  </main>;
}
