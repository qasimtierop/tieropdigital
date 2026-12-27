import { pageMetadata } from "@/lib/page-metadata";
import { StructuredData } from "@/components/structured-data";
import { SITE_URL, serviceCategories } from "@/lib/content";
import { servicePages } from "@/lib/service-pages";
import { ServicesBrowser } from "@/components/services-browser";
export const metadata = pageMetadata("AI Consulting, Web & Creative Services", "AI consulting first: we find what slows your business down and fix it. Plus automation, chatbots, websites, Shopify, web apps, design, video and SEO from Tierop Digital.", "/services");
export default function ServicesPage() {
  const order = serviceCategories.filter(name => name !== "All services") as string[];
  // AI consulting and the AI services come first; the rest keep their order.
  const items = [...servicePages].sort((a, b) => order.indexOf(a.category) - order.indexOf(b.category)).map(({ slug, title, category, logos }) => ({ slug, title, category, logos }));
  return <main id="main" className="ob-page">
    <header className="ob-hero shell">
      <span className="eyebrow">TIEROP DIGITAL / SERVICES</span>
      <h1>Services</h1>
    </header>
    <section className="shell ob-section" aria-label="All services">
      <ServicesBrowser items={items} categories={serviceCategories.filter(name => name !== "All services")} />
    </section>
    <StructuredData data={{ "@context": "https://schema.org", "@type": "CollectionPage", name: "Tierop Digital Services", url: `${SITE_URL}/services`, mainEntity: { "@type": "ItemList", itemListElement: servicePages.map((service, index) => ({ "@type": "ListItem", position: index + 1, name: service.title, url: `${SITE_URL}/services/${service.slug}` })) } }} />
  </main>;
}
