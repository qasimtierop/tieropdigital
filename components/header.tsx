"use client";
import Link from "next/link";
import { useRef, useEffect, useState, type CSSProperties } from "react";
import { usePathname } from "next/navigation";
import { EMAIL } from "@/lib/content";
import { Arrow } from "./icons";
import { offers } from "@/lib/offers";
const links = [{ href: "/", label: "Home" }, { href: "/services/ai-consulting", label: "AI Consulting" }, { href: "/work", label: "Work" }, { href: "/products", label: "Products" }, { href: "/services", label: "Services" }, { href: "/about", label: "Studio" }, { href: "/prices", label: "Prices" }, { href: "/team", label: "Team" }];
/** AI Consulting has its own menu link, so Services is not highlighted on that page. */
const isCurrent = (href: string, pathname: string) => href === "/" ? pathname === "/" : pathname.startsWith(href) && !(href === "/services" && pathname.startsWith("/services/ai-consulting"));
export function Logo({ footer = false }: { footer?: boolean }) {
  return <Link prefetch={false} className={`brand ${footer ? "brand-footer" : ""}`} href="/" aria-label="Tierop Digital home"><img src="/assets/tierop-logo-384.webp" width="384" height="384" alt="TIEROP DIGITAL" decoding="async" /></Link>;
}
export function Header() {
  const pathname = usePathname(); const dialog = useRef<HTMLDialogElement>(null); const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    let previous = false;
    const update = () => { const scrolled = scrollY > 20; if (scrolled !== previous) { header.current?.classList.toggle("scrolled", scrolled); previous = scrolled; } };
    update(); window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  const close = () => { dialog.current?.close(); setOpen(false); };
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; return () => { document.body.style.overflow = ""; }; }, [open]);
  useEffect(() => { dialog.current?.close(); }, [pathname]);
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <header ref={header} className="site-header"><div className="header-inner shell">
      <Logo />
      <nav className="desktop-nav" aria-label="Main navigation">{links.map(link => <Link prefetch={false} key={link.href} href={link.href} aria-current={isCurrent(link.href, pathname) ? "page" : undefined}>{link.label}<span className="nav-dot" /></Link>)}</nav>
      <Link prefetch={false} className="offers-button" href="/offers">Offers <span className="offers-count" aria-hidden="true">{String(offers.length).padStart(2, "0")}</span></Link>
      <Link prefetch={false} className="header-cta" href="/contact">Let’s talk <Arrow /></Link>
      <button className="menu-button" aria-label="Open navigation" aria-expanded={open} aria-controls="mobile-navigation" onClick={() => { setOpen(true); dialog.current?.showModal(); }}><span /><span /></button>
    </div></header>
    <dialog ref={dialog} id="mobile-navigation" className="mobile-menu" aria-label="Site navigation" onClose={() => setOpen(false)}>
      <div className="mobile-menu-top"><Logo /><button className="close-menu" onClick={close} aria-label="Close navigation">×</button></div>
      <nav aria-label="Mobile navigation">{[...links, { href: "/contact", label: "Let’s talk" }].map((link, i) => <Link prefetch={false} href={link.href} onClick={close} key={link.href} style={{ "--menu-index": i } as CSSProperties} aria-current={isCurrent(link.href, pathname) ? "page" : undefined}><span className="mono">0{i + 1}</span>{link.label}<Arrow /></Link>)}</nav>
      <div className="menu-bottom"><Link prefetch={false} href="/offers" className="offers-button" onClick={close}>Explore offers <Arrow /></Link><a className="menu-email" href={`mailto:${EMAIL}`}>{EMAIL}</a></div>
    </dialog>
  </>;
}
