"use client";
import { useEffect, useRef, type CSSProperties } from "react";

/** Trust strip in place of the old service cards: written names, no logos. */
const badges = [
  { top: "RATED ON", name: "Upwork", stars: true, note: "5.0" },
  { top: "STORES ON", name: "Shopify" },
  { top: "SITES ON", name: "Webflow" },
  { top: "APPS WITH", name: "Next.js" },
  { top: "GAMES LIVE ON", name: "VIVERSE" },
];

/** Statement words; `true` marks words that light up in the accent colour. */
const statement: [string, boolean?][] = [["We"], ["help"], ["businesses"], ["in"], ["Pakistan"], ["and"], ["worldwide"], ["find"], ["what", true], ["slows", true], ["them", true], ["down,", true], ["then"], ["fix"], ["it"], ["with"], ["AI."]];

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
const ease = (n: number) => 1 - Math.pow(1 - n, 3);

/**
 * What we do on one screen: title, a statement that lights up as you scroll,
 * and a written trust strip (Upwork 5.0 rating, platforms we build on) that rises in one by one.
 */
export function WhatWeDo() {
  const root = useRef<HTMLElement>(null);
  const text = useRef<HTMLParagraphElement>(null);
  const grid = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const el = root.current, t = text.current, g = grid.current;
    if (!el || !t || !g) return;
    const cards = Array.from(g.children) as HTMLElement[];
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.setProperty("--wd-read", "1");
      cards.forEach(card => card.style.setProperty("--fly", "1"));
      return;
    }
    let frame = 0, read = -1;
    const last = cards.map(() => -1);
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      const tr = t.getBoundingClientRect();
      const r = clamp01((vh * .9 - tr.top) / (vh * .45 + tr.height * .6));
      if (Math.abs(r - read) > .001) { read = r; el.style.setProperty("--wd-read", r.toFixed(4)); }
      // Badges rise in while the strip travels from the bottom of the screen to 45%, one after another.
      const top = g.getBoundingClientRect().top;
      const p = clamp01((vh * 1.02 - top) / (vh * .55));
      cards.forEach((card, i) => {
        const v = ease(clamp01(p * 1.6 - i * .12));
        if (Math.abs(v - last[i]) > .001) { last[i] = v; card.style.setProperty("--fly", v.toFixed(4)); }
      });
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(update); };
    let listening = false;
    const watch = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !listening) { listening = true; addEventListener("scroll", queue, { passive: true }); addEventListener("resize", queue); queue(); }
      else if (!entry.isIntersecting && listening) { listening = false; removeEventListener("scroll", queue); removeEventListener("resize", queue); }
    }, { rootMargin: "25% 0px" });
    watch.observe(el);
    update();
    return () => { watch.disconnect(); removeEventListener("scroll", queue); removeEventListener("resize", queue); cancelAnimationFrame(frame); };
  }, []);

  return <section ref={root} className="wd" id="expertise" aria-labelledby="wd-title" style={{ "--wd-words": statement.length } as CSSProperties}>
    <div className="wd-inner shell">
      <h2 id="wd-title" className="wd-title">What we <em>do.</em></h2>
      <p ref={text} className="wd-statement" aria-label={statement.map(([w]) => w).join(" ")}>
        {statement.map(([word, accent], i) => <span key={i} aria-hidden="true" className={accent ? "is-accent" : undefined} style={{ "--i": i } as CSSProperties}>{word} </span>)}
      </p>
      <ul ref={grid} className="wd-badges" aria-label="Ratings and platforms">
        {badges.map(item => <li key={item.name} style={{ "--fly": 0 } as CSSProperties}>
          <span className="wd-badge-top">{item.top}</span>
          <strong className="wd-badge-name">{item.name}</strong>
          {item.stars && <span className="wd-badge-stars" aria-label="5 out of 5 stars"><span aria-hidden="true">★★★★★</span> {item.note}</span>}
        </li>)}
      </ul>
    </div>
  </section>;
}
