"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";

const SEEN = "tierop-games-popup";

/** Opens once per visit on the home page, after the opening animation. One tap on it shows every game. */
export function GamesPopup({ covers, children }: { covers: { src: string; srcSet?: string }[]; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const [ready, setReady] = useState(false);
  const [all, setAll] = useState(false);

  useEffect(() => {
    try { if (sessionStorage.getItem(SEEN)) return; } catch { /* storage blocked: still show it */ }
    const root = document.documentElement.classList;
    const wait = root.contains("intro-play") && !root.contains("intro-done") ? 3300 : 700;
    const timer = setTimeout(() => {
      if (!dialog.current || document.querySelector("dialog[open], [role=dialog]")) return;
      try { sessionStorage.setItem(SEEN, "1"); } catch { /* storage blocked */ }
      setReady(true);
      dialog.current.showModal();
    }, wait);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => { if (all) { dialog.current?.scrollTo(0, 0); title.current?.focus(); } }, [all]);

  const close = () => dialog.current?.close();
  return <dialog ref={dialog} className={`gp${all ? " gp--all" : ""}`} aria-label="Our games" onClick={event => { if (event.target === event.currentTarget) close(); }}>
    {ready && <>
      <button type="button" className="gp-close" aria-label="Close" onClick={close}>×</button>
      {all
        ? <div className="gp-all"><h2 ref={title} tabIndex={-1}>Pick a game.</h2>{children}</div>
        : <button type="button" className="gp-invite" onClick={() => setAll(true)}>
          <span className="gp-covers" aria-hidden="true">{covers.map(cover => <img key={cover.src} src={cover.src} srcSet={cover.srcSet} sizes="220px" alt="" decoding="async" referrerPolicy="no-referrer" />)}</span>
          <span className="gp-title">Play our games.</span>
          <span className="gp-text">We make our own 3D games. Play them free in your browser.</span>
          <span className="gp-cta">See all games</span>
        </button>}
    </>}
  </dialog>;
}
