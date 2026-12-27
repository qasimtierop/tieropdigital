import { pageMetadata } from "@/lib/page-metadata";
import { StructuredData } from "@/components/structured-data";
import { SITE_URL, serviceCategories } from "@/lib/content";
import { servicePages } from "@/lib/service-pages";
import Link from "next/link";
import { Arrow } from "@/components/icons";
import { AI_CALL_PATH, AI_CONSULTING_PATH } from "@/lib/ai-consulting";
import { ServicesBrowser } from "@/components/services-browser";
export const metadata = pageMetadata("AI Consulting, Web & Creative Services", "AI consulting first: we find what slows your business down and fix it. Plus automation, chatbots, websites, Shopify, web apps, design, video and SEO from Tierop Digital.", "/services");
export default function ServicesPage() {
  const order = serviceCategories.filter(name => name !== "All services") as string[];
  // AI consulting is our one service; everything else sits under "We also build", AI work first.
  const items = servicePages.filter(service => service.slug !== "ai-consulting").sort((a, b) => order.indexOf(a.category) - order.indexOf(b.category)).map(({ slug, title, category, logos }) => ({ slug, title, category, logos }));
  return <main id="main" className="ob-page">
    <header className="ob-hero shell">
      <span className="eyebrow">TIEROP DIGITAL / SERVICES</span>
      <h1>Services</h1>
    </header>
    <section className="shell ac-main" aria-labelledby="ac-main-title">
      <div><h2 id="ac-main-title"><Link prefetch={false} href={AI_CONSULTING_PATH}>AI consulting</Link></h2><p>We find what slows your business down, then build the fix.</p></div>
      <div className="ac-main-actions"><Link prefetch={false} className="button button-primary" href={AI_CALL_PATH}>Book my free AI call<Arrow /></Link><Link prefetch={false} className="text-link" href={AI_CONSULTING_PATH}>See how it works<Arrow /></Link></div>
    </section>
    <section className="shell ob-section" aria-labelledby="also-title">
      <h2 id="also-title" className="ac-also-title">We also <em>build.</em></h2>
      <ServicesBrowser items={items} categories={serviceCategories.filter(name => name !== "All services")} />
    </section>
    <StructuredData data={{ "@context": "https://schema.org", "@type": "CollectionPage", name: "Tierop Digital Services", url: `${SITE_URL}/services`, mainEntity: { "@type": "ItemList", itemListElement: servicePages.map((service, index) => ({ "@type": "ListItem", position: index + 1, name: service.title, url: `${SITE_URL}/services/${service.slug}` })) } }} />
  </main>;
}
