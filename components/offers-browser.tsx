"use client";
import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { Arrow } from "@/components/icons";
import { OfferArt, OfferLogo } from "@/components/offer-art";
import type { Offer, OfferCategory } from "@/lib/offers";

type Category = { id: OfferCategory; label: string };

const pkr = (n: number) => n.toLocaleString("en-PK");

function Check() {
  return <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="m3 8.5 3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

/** Searchable offer grid: compact cards, tap one to see details and order on WhatsApp. */
export function OffersBrowser({ offers, categories, whatsappUrl }: { offers: Offer[]; categories: Category[]; whatsappUrl: string }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<OfferCategory | "all">("all");
  const [selected, setSelected] = useState<Offer | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return offers.filter(o => (category === "all" || o.category === category) &&
      (!q || [o.name, o.maker, o.tag, o.badge, categories.find(c => c.id === o.category)?.label].some(v => v?.toLowerCase().includes(q))));
  }, [offers, categories, query, category]);

  const open = (offer: Offer) => {
    setSelected(offer);
    dialog.current?.showModal();
    history.replaceState(null, "", `${location.pathname}${location.search}#${offer.id}`);
  };
  const close = () => dialog.current?.close();

  // Open an offer from a shared link such as /offers#chatgpt.
  useEffect(() => {
    const id = decodeURIComponent(location.hash.slice(1));
    const offer = offers.find(o => o.id === id);
    if (offer) open(offer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const order = selected ? `${whatsappUrl}?text=${encodeURIComponent(selected.outOfStock ? `Hello Tierop Digital, please tell me when ${selected.name} is back in stock.` : selected.message)}` : "#";

  return <>
    <div className="ob-tools">
      <label className="ob-search">
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2" /><path d="m20 20-4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
        <span className="sr-only">Search offers</span>
        <input type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search ChatGPT, Canva, YouTube…" autoComplete="off" enterKeyHint="search" />
      </label>
      <div className="ob-chips" role="group" aria-label="Filter by category">
        <button type="button" aria-pressed={category === "all"} onClick={() => setCategory("all")}>All</button>
        {categories.map(c => <button key={c.id} type="button" aria-pressed={category === c.id} onClick={() => setCategory(c.id)}>{c.label}</button>)}
      </div>
    </div>

    {shown.length ? <ul className="ob-grid" aria-label="Offers">
      {shown.map(o => <li key={o.id}>
        <button type="button" className={`ob-card ${o.outOfStock ? "ob-card--out" : o.hot ? "ob-card--hot" : ""}`} style={{ "--offer-accent": o.accent } as CSSProperties} onClick={() => open(o)} aria-haspopup="dialog">
          {o.outOfStock ? <span className="ob-badge ob-badge--out">Out of stock</span> : (o.badge || o.hot) && <span className="ob-badge">{o.badge ?? "Popular"}</span>}
          <OfferLogo icon={o.icon} logos={o.logos} mark={o.mark} label={o.name} />
          <strong className="ob-name">{o.name}</strong>
          <span className="ob-price">Rs {pkr(o.price)}</span>
          <span className="ob-unit">{o.unit}</span>
        </button>
      </li>)}
    </ul> : <p className="ob-empty">No offer found for “{query}”. <a href={`${whatsappUrl}?text=${encodeURIComponent(`Hello Tierop Digital, do you have ${query}?`)}`} target="_blank" rel="noopener noreferrer" className="cyan">Ask us on WhatsApp</a></p>}

    <dialog ref={dialog} className="ob-dialog" aria-labelledby="ob-dialog-title" onClose={() => history.replaceState(null, "", location.pathname + location.search)} onClick={e => { if (e.target === e.currentTarget) close(); }}>
      {selected && <div className="ob-sheet" style={{ "--offer-accent": selected.accent } as CSSProperties}>
        <button type="button" className="ob-close" onClick={close} aria-label="Close">×</button>
        <OfferArt icon={selected.icon} logos={selected.logos} mark={selected.mark} label={selected.name} />
        <div className="ob-sheet-body">
          <span className={`offer-tag${selected.outOfStock ? " offer-tag--out" : ""}`}>{selected.outOfStock ? "Out of stock" : selected.badge ?? selected.tag}</span>
          <h2 id="ob-dialog-title">{selected.name}</h2>
          {selected.maker && <span className="offer-maker">{selected.maker}</span>}
          <p>{selected.description}</p>
          <ul className="offer-features">{selected.features.map(f => <li key={f}><Check />{f}</li>)}</ul>
          <div className="ob-sheet-price"><span>PKR</span><strong>{pkr(selected.price)}</strong>{selected.regularPrice && <s className="offer-was">{pkr(selected.regularPrice)}</s>}<em>{selected.unit}</em></div>
          <a className={`button ob-order${selected.outOfStock ? " ob-order--out" : ""}`} href={order} target="_blank" rel="noopener noreferrer">{selected.outOfStock ? "Tell me when it's back" : "Order on WhatsApp"} <Arrow /><span className="sr-only"> (opens in a new tab)</span></a>
          <small>{selected.outOfStock ? "Out of stock right now. Message us and we will tell you when it is back." : "Plan and activation are confirmed on WhatsApp before you pay."}</small>
        </div>
      </div>}
    </dialog>
  </>;
}
