import Link from "next/link";
import { EMAIL, INSTAGRAM_URL, LINKEDIN_URL, WHATSAPP_URL } from "@/lib/content";
import { Arrow, Spark, WhatsApp } from "./icons";
import { Logo } from "./header";
import { Flower } from "./flower";
import { SayName } from "./say-name";

export function Footer() {
  return <footer className="site-footer"><div className="shell">
    <div className="footer-invitation reveal"><div className="footer-invitation-copy"><span className="eyebrow"><Spark /> YOUR NEXT CHAPTER</span><Link prefetch={false} href="/contact" className="footer-title">Let’s make<br /><span>it different.</span><span className="footer-arrow"><Arrow /></span></Link><p className="footer-intro">Less manual work. A smarter system.<br />Start with a clear conversation.</p></div><div className="footer-sculpture"><Flower /><span className="eyebrow flower-caption">CREATIVITY IN FULL BLOOM.</span></div></div>
    <div className="footer-grid">
      <div className="footer-brand"><Logo footer /><div><span className="footer-availability"><span className="status-dot" /> OPEN FOR COLLABORATIONS</span><SayName variant="pill" /></div></div>
      <div className="footer-explore"><Link prefetch={false} href="/">Home</Link><Link prefetch={false} href="/services/ai-consulting">AI consulting</Link><Link prefetch={false} href="/work">Our work</Link><Link prefetch={false} href="/services">Services</Link><Link prefetch={false} href="/about">The studio</Link><Link prefetch={false} href="/prices">Prices</Link><Link prefetch={false} href="/reviews">Reviews</Link><Link prefetch={false} href="/team">Our team</Link><Link prefetch={false} href="/contact">Start a project <Arrow /></Link></div>
      <div className="footer-contact"><span className="eyebrow">GOOD CONVERSATIONS START HERE</span><a className="email-link footer-primary-email" href={`mailto:${EMAIL}`}>{EMAIL}<Arrow /></a><a className="instagram-link footer-wa-link" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" aria-label="Chat with Tierop Digital on WhatsApp (opens in a new tab)"><WhatsApp /><span>WhatsApp</span><Arrow /></a><a className="instagram-link" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Tierop Digital on Instagram (opens in a new tab)"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".7" fill="currentColor" /></svg><span>@tieropdigital</span><Arrow /></a><a className="instagram-link linkedin-link" href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" aria-label="Follow Tierop Digital on LinkedIn (opens in a new tab)"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M8 10.5V17M8 7.5v.01M11.5 17v-6.5M11.5 13.2c0-1.6 1-2.7 2.4-2.7 1.5 0 2.1 1 2.1 2.7V17" strokeLinecap="round" /></svg><span>Follow us on LinkedIn</span><Arrow /></a></div>
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} TIEROP DIGITAL</span><span className="footer-note">Creativity with purpose.</span><div><Link prefetch={false} href="/privacy">Privacy</Link><Link prefetch={false} href="/terms">Terms</Link><a href="#top" className="back-top">Back to top ↑</a></div></div>
  </div></footer>;
}
