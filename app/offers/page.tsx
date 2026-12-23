import { pageMetadata } from "@/lib/page-metadata";
import { WHATSAPP_URL } from "@/lib/content";
import { offerCategories, offers } from "@/lib/offers";
import { OffersBrowser } from "@/components/offers-browser";

export const metadata = pageMetadata("Offers", "Tierop Digital offers in PKR: ChatGPT, Claude, Gemini, Google Veo 3 Ultra, HeyGen, StealthWriter, Canva Pro, CapCut Pro, Adobe Creative Cloud, YouTube Premium, Udemy, Coursera and PC games.", "/offers");

export default function OffersPage() {
  return <main id="main" className="ob-page">
    <header className="ob-hero shell">
      <span className="eyebrow">TIEROP DIGITAL / OFFERS</span>
      <h1>Offers</h1>
    </header>
    <section className="shell ob-section" aria-label="All offers">
      <OffersBrowser offers={offers} categories={offerCategories.map(({ id, label }) => ({ id, label }))} whatsappUrl={WHATSAPP_URL} />
    </section>
  </main>;
}
