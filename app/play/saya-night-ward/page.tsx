import type { Metadata } from "next";
import Link from "next/link";
import "../unlimited-job/play.css";

export const metadata: Metadata = {
  title: "Play SAYA: Night Ward",
  description: "Play SAYA: Night Ward, a hospital horror game by Tierop Digital, free in your browser on phone, PC and VR. No download needed.",
  alternates: { canonical: "/play/saya-night-ward" },
};

/** Full-screen browser player for the web build in /public/games/saya-night-ward. */
export default function PlaySayaNightWard() {
  return <main id="main" className="play-stage">
    <div className="play-bar">
      <Link prefetch={false} href="/work/saya-night-ward" className="play-back" aria-label="Back to the SAYA: Night Ward case study"><span aria-hidden="true">‹</span> Back</Link>
      <span className="play-title">SAYA <em>NIGHT WARD</em></span>
      <span className="play-tip">Tip: headphones on, and use the full screen button for the best view</span>
    </div>
    <iframe
      className="play-frame"
      src="/games/saya-night-ward/index.html?v=2"
      title="SAYA: Night Ward"
      allow="fullscreen; autoplay; gamepad; pointer-lock; xr-spatial-tracking; accelerometer; gyroscope"
      allowFullScreen
    />
  </main>;
}
