import Link from "next/link";
import { Arrow } from "@/components/icons";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { StructuredData } from "@/components/structured-data";
import { SITE_URL } from "@/lib/content";
import { AI_CALL_PATH, AI_CONSULTING_PATH, consultingFaqs, consultingSteps, fixes } from "@/lib/ai-consulting";
import { getService } from "@/lib/service-pages";
import { pageMetadata } from "@/lib/page-metadata";

const service = getService("ai-consulting")!;
export const metadata = pageMetadata("AI Consulting for Businesses", service.description, AI_CONSULTING_PATH, service.keywords);

export default function AiConsultingPage() {
  return <main id="main" className="service-detail-page ac-page">
    <div className="page-intro shell service-detail-intro ac-intro">
      <Breadcrumbs items={[{ label: "Services", href: "/services" }, { label: "AI consulting" }]} />
      <h1>Stop losing leads and hours. <span className="cyan">Fix it with AI.</span></h1>
      <p>We find what slows your business down, then build the fix.</p>
      <div className="service-intro-actions"><Link prefetch={false} href={AI_CALL_PATH} className="button button-primary">Book my free AI call<Arrow /></Link></div>
    </div>

    <section className="sv-block shell" aria-labelledby="fix-title">
      <h2 id="fix-title">What we fix.</h2>
      <ul className="ac-fixes">{fixes.map(item => <li key={item.problem}><span>{item.problem}</span><Arrow diagonal={false} /><strong>{item.fix}</strong></li>)}</ul>
    </section>

    <section className="sv-block shell" aria-labelledby="steps-title">
      <h2 id="steps-title">How it works.</h2>
      <ol className="ac-line">{consultingSteps.map((step, index) => <li key={step.title}><span className="ac-dot" aria-hidden="true">{index + 1}</span><h3>{step.title}</h3><p>{step.text}</p></li>)}</ol>
    </section>

    <section className="sv-block shell" aria-labelledby="proof-title">
      <Link prefetch={false} href="/work/gujjar-brother-transport" className="ac-proof">
        <div><h2 id="proof-title">From paper registers to one screen.</h2><p>Gujjar Brother Transport now runs its vehicles, drivers, trips and accounts from one web app we built.</p><span className="text-link">See the case study<Arrow /></span></div>
        <img src="/assets/screens/gujjar-brother-transport-desktop-1440.webp" alt="Gujjar Brother Transport web app start screen" width="1440" height="900" loading="lazy" decoding="async" />
      </Link>
    </section>

    <section className="sv-block shell ac-faq" aria-labelledby="faq-title">
      <h2 id="faq-title">Quick answers.</h2>
      <div className="faq-list">{consultingFaqs.map(faq => <details key={faq.question}><summary>{faq.question}<span aria-hidden="true">+</span></summary><p>{faq.answer}</p></details>)}</div>
    </section>

    <div className="shell service-end-cta"><div className="project-callout"><div><h2>What is slowing you down?</h2></div><Link prefetch={false} className="button button-primary" href={AI_CALL_PATH}>Book my free AI call<Arrow /></Link></div></div>

    <StructuredData data={{ "@context": "https://schema.org", "@graph": [
      { "@type": "Service", "@id": `${SITE_URL}${AI_CONSULTING_PATH}#service`, name: "AI consulting", serviceType: "AI consulting", description: service.description, url: `${SITE_URL}${AI_CONSULTING_PATH}`, areaServed: ["Pakistan", "Worldwide"], provider: { "@id": `${SITE_URL}/#organization` } },
      { "@type": "FAQPage", mainEntity: consultingFaqs.map(faq => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })) },
    ] }} />
  </main>;
}
