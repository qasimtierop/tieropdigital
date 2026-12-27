"use client";
import Link from "next/link";
import { useState, type CSSProperties } from "react";

type Item = { slug: string; title: string; category: string; logos: { src: string; name: string }[] };
const accents: Record<string, string> = { Development: "#00e5d0", "AI & automation": "#8b7bff", Creative: "#ff7a9c", Growth: "#ffc24a", Advisory: "#f0b90b" };

/** Services as small cards (three to a row on phones), filtered by category like the Offers page. */
export function ServicesBrowser({ items, categories }: { items: Item[]; categories: string[] }) {
  const [category, setCategory] = useState("all");
  const shown = category === "all" ? items : items.filter(item => item.category === category);
  return <>
    <div className="ob-tools">
      <div className="ob-chips" role="group" aria-label="Filter services">
        <button type="button" aria-pressed={category === "all"} onClick={() => setCategory("all")}>All</button>
        {categories.map(name => <button key={name} type="button" aria-pressed={category === name} onClick={() => setCategory(name)}>{name}</button>)}
      </div>
    </div>
    <ul className="ob-grid" aria-label="We also build">
      {shown.map(item => <li key={item.slug}>
        <Link prefetch={false} href={`/services/${item.slug}`} className="ob-card" style={{ "--offer-accent": accents[item.category] ?? "#00e5d0" } as CSSProperties}>
          <span className={`ob-logo ${item.logos.length > 1 ? "ob-logo--multi" : ""}`}>{item.logos.map((logo, i) => <img key={logo.src} src={logo.src} alt={i === 0 ? `${logo.name} logo` : ""} width="40" height="40" loading="lazy" decoding="async" />)}</span>
          <strong className="ob-name">{item.title}</strong>
          <span className="ob-unit">{item.category}</span>
        </Link>
      </li>)}
    </ul>
  </>;
}
