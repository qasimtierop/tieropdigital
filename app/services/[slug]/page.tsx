import Link from "next/link";
import { notFound } from "next/navigation";
import { Arrow } from "@/components/icons";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { StructuredData } from "@/components/structured-data";
import { SITE_URL, WHATSAPP_URL } from "@/lib/content";
import { servicePages, getService, aiAccessPackages } from "@/lib/service-pages";
import { pageMetadata } from "@/lib/page-metadata";

export const dynamicParams = false;
export function generateStaticParams() { return servicePages.filter(service => service.slug !== "ai-consulting").map(service => ({ slug: service.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const service = getService((await params).slug);
  return service ? pageMetadata(service.title, service.description, `/services/${service.slug}`, service.keywords) : {};
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const service = getService((await params).slug);
  if (!service) notFound();
  const access = service.slug === "chatgpt-gemini-services";
  const related = service.related.map(getService).filter(item => !!item);
  const contact = `/contact?service=${encodeURIComponent(service.title)}`;
  return <main id="main" className="service-detail-page">
    <div className="page-intro shell service-detail-intro"><Breadcrumbs items={[{ label: "Services", href: "/services" }, { label: service.title }]} /><div className="intro-topline"><span className="eyebrow">{service.category} / TIEROP DIGITAL</span></div><div className="sv-logos" aria-label="Tools we use">{service.logos.map(logo => <span key={logo.src} className="sv-logo"><img src={logo.src} alt={`${logo.name} logo`} width="48" height="48" decoding="async" /></span>)}</div><div className="service-title-layout"><h1>{service.title}<span className="cyan">.</span></h1><p>{service.description}</p></div><div className="service-intro-actions"><Link prefetch={false} href={contact} className="button button-primary">{access ? "Ask about a package" : service.category === "Advisory" ? "Book a free session" : "Free demo"}<Arrow /></Link><a href={access ? "#packages" : "#included"} className="text-link">{access ? "View packages" : "What you get"}<span aria-hidden="true">↓</span></a></div></div>
    {access && <section className="access-section shell" id="packages" aria-labelledby="packages-title"><div className="section-label"><span className="eyebrow">AI ACCESS / SIMPLE PRICES</span><span className="mono muted">PRICES IN PAKISTANI RUPEES</span></div><h2 id="packages-title">AI access. Clear prices.</h2><div className="access-grid">{aiAccessPackages.map(pack => <article className="access-card" key={pack.name}><span className="eyebrow">{pack.label}</span><h3>{pack.name}</h3>{pack.name === "ChatGPT" && <p className="access-user">Single user · Personal access</p>}<p className="access-price"><span>PKR</span> {pack.price.toLocaleString("en-PK")}</p><p className="access-duration">For <strong>{pack.duration}</strong><span>{pack.name === "ChatGPT" ? "Single user" : "Long-term access"}</span></p><a className="button button-primary" target="_blank" rel="noopener noreferrer" href={`${WHATSAPP_URL}?text=${encodeURIComponent(`Hello Tierop Digital, I am interested in the ${pack.name}${pack.name === "ChatGPT" ? " single-user" : ""} package: PKR ${pack.price.toLocaleString("en-PK")} for ${pack.duration}. Please confirm plan details and activation.`)}`}>Ask about {pack.name}<Arrow /></a></article>)}</div></section>}
    <section className="sv-block shell" id="included" aria-labelledby="included-title"><span className="eyebrow">WHAT YOU GET</span><h2 id="included-title">What you get.</h2><ul className="sv-checks">{service.deliverables.map(item => <li key={item}><span aria-hidden="true">✓</span>{item}</li>)}</ul></section>
    <section className="sv-block shell" aria-labelledby="steps-title"><span className="eyebrow">HOW IT WORKS</span><h2 id="steps-title">How it works.</h2><ol className="sv-steps">{service.steps.map((step, index) => <li key={step}><span className="mono cyan">0{index + 1}</span><p>{step}</p></li>)}</ol></section>
    <section className="sv-block sv-split shell" aria-labelledby="fit-title"><div><span className="eyebrow">GOOD FOR</span><h2 id="fit-title">Good for.</h2><ul className="sv-tags">{service.useCases.map(useCase => <li key={useCase}>{useCase}</li>)}</ul></div><div><span className="eyebrow">QUICK ANSWERS</span><h2>FAQ.</h2><div className="faq-list">{service.faqs.map(faq => <details key={faq.question}><summary>{faq.question}<span aria-hidden="true">+</span></summary><p>{faq.answer}</p></details>)}</div></div></section>
    <div className="shell service-end-cta"><div className="project-callout"><div><span className="eyebrow">READY WHEN YOU ARE</span><h2>{access ? "Questions about a package?" : service.category === "Advisory" ? "Book your free session." : "Let’s plan your project."}</h2></div><Link prefetch={false} className="button button-primary" href={contact}>{access ? "Ask about a package" : service.category === "Advisory" ? "Book a free session" : "Free demo"}<Arrow /></Link></div></div>
    <section className="section shell related-services" aria-labelledby="related-title"><div className="section-label"><span className="eyebrow" id="related-title">RELATED SERVICES</span><Link prefetch={false} className="text-link" href="/services">All services<Arrow /></Link></div><div className="related-service-grid">{related.map(item => <Link prefetch={false} href={`/services/${item.slug}`} className="related-service" key={item.slug}><span className="sv-logo sv-logo--sm"><img src={item.logos[0].src} alt="" width="28" height="28" loading="lazy" decoding="async" /></span><h3>{item.title}</h3><Arrow /></Link>)}</div></section>
    <StructuredData data={{ "@context": "https://schema.org", "@type": "Service", "@id": `${SITE_URL}/services/${service.slug}#service`, name: service.title, description: service.description, url: `${SITE_URL}/services/${service.slug}`, serviceType: service.title, provider: { "@id": `${SITE_URL}/#organization` }, ...(access ? { offers: aiAccessPackages.map(pack => ({ "@type": "Offer", name: `${pack.name}${pack.name === "ChatGPT" ? " single user" : ""}, ${pack.duration}`, price: pack.price, priceCurrency: "PKR", description: `Access package for ${pack.duration}. Plan and activation terms confirmed before ordering.`, url: `${SITE_URL}/services/${service.slug}#packages` })) } : {}) }} />
  </main>;
}
