import Link from "next/link";
import { Arrow } from "@/components/icons";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { StructuredData } from "@/components/structured-data";
import { SITE_URL } from "@/lib/content";
import { AI_CALL_PATH, AI_CONSULTING_PATH, buildSlugs, consultingFaqs, consultingSteps, departments, promises, sampleRoadmap, survey } from "@/lib/ai-consulting";
import { getService } from "@/lib/service-pages";
import { pageMetadata } from "@/lib/page-metadata";

const service = getService("ai-consulting")!;
export const metadata = pageMetadata("AI Consulting for Businesses", service.description, AI_CONSULTING_PATH, service.keywords);

export default function AiConsultingPage() {
  const builds = buildSlugs.map(getService).filter(item => !!item);
  return <main id="main" className="service-detail-page ac-page">
    <div className="page-intro shell service-detail-intro ac-intro">
      <Breadcrumbs items={[{ label: "Services", href: "/services" }, { label: "AI consulting" }]} />
      <h1>Find what slows you down. <span className="cyan">Fix it with AI.</span></h1>
      <p>We learn how your business runs, find the bottlenecks and write a clear roadmap. Then we build it with your team.</p>
      <div className="service-intro-actions"><Link prefetch={false} href={AI_CALL_PATH} className="button button-primary">Book my free AI call<Arrow /></Link><a href="#steps" className="text-link">How it works<span aria-hidden="true">↓</span></a></div>
    </div>

    <section className="ac-gap shell" aria-labelledby="gap-title">
      <h2 id="gap-title">Buying AI is easy. Earning from it is not.</h2>
      <div className="ac-bars">
        <p style={{ "--w": "80%" } as React.CSSProperties}><strong>80%</strong><span>of people say AI improved their own productivity</span></p>
        <p style={{ "--w": "37%" } as React.CSSProperties}><strong>37%</strong><span>say AI added to their company’s profit</span></p>
      </div>
      <p className="ac-gap-note">The companies that gain the most change how the work is done. They do not just add a tool on top. That is the part we help with.</p>
      <a className="ac-source" href={survey.url} target="_blank" rel="noopener noreferrer">Source: {survey.source}</a>
    </section>

    <section className="sv-block shell" id="steps" aria-labelledby="steps-title">
      <h2 id="steps-title">How it works.</h2>
      <ol className="ac-steps">{consultingSteps.map((step, index) => <li key={step.title}><span className="ac-dot" aria-hidden="true">{index + 1}</span><div><h3>{step.title}</h3><p>{step.detail}</p></div><p className="ac-get"><span>You get</span>{step.get}</p></li>)}</ol>
    </section>

    <section className="sv-block shell" aria-labelledby="dept-title">
      <h2 id="dept-title">Where AI can help.</h2>
      <div className="ac-dept" role="table" aria-label="Common problems by department and how we fix them">
        <div className="ac-dept-head" role="row"><span role="columnheader">Department</span><span role="columnheader">Today</span><span role="columnheader">After the fix</span></div>
        {departments.map(item => <div className="ac-dept-row" role="row" key={item.name}><h3 role="rowheader">{item.name}</h3><p role="cell" className="ac-today">{item.today}</p><p role="cell" className="ac-fixed">{item.fixed}</p></div>)}
      </div>
    </section>

    <section className="sv-block shell ac-road" aria-labelledby="road-title">
      <div><h2 id="road-title">What a roadmap looks like.</h2><p>Short, ranked and in simple words. You can see what comes first, what can wait and what is not worth your money yet.</p></div>
      <figure className="ac-sheet">
        <figcaption><strong>Example only</strong><span>A clothing shop that sells on Instagram and WhatsApp</span></figcaption>
        <table><thead><tr><th scope="col">Fix</th><th scope="col">Helps</th><th scope="col">Effort</th><th scope="col">Decision</th></tr></thead>
          <tbody>{sampleRoadmap.map(row => <tr key={row.fix} data-decision={row.decision}><th scope="row">{row.fix}{row.reason && <small>{row.reason}</small>}</th><td>{row.help}</td><td>{row.effort}</td><td><b>{row.decision}</b></td></tr>)}</tbody></table>
      </figure>
    </section>

    <section className="sv-block shell" aria-labelledby="promise-title">
      <h2 id="promise-title">How we work.</h2>
      <ul className="ac-promises">{promises.map(item => <li key={item.title}><h3>{item.title}</h3><p>{item.text}</p></li>)}</ul>
    </section>

    <section className="sv-block shell" aria-labelledby="proof-title">
      <Link prefetch={false} href="/work/gujjar-brother-transport" className="ac-proof">
        <div><h2 id="proof-title">From paper registers to one screen.</h2><p>Gujjar Brother Transport kept trips, oil changes and driver loans on paper and monthly sheets. We built one web app that now holds vehicles, drivers, trips and accounts in one place.</p><span className="text-link">Read the case study<Arrow /></span></div>
        <img src="/assets/screens/gujjar-brother-transport-desktop-1440.webp" alt="Gujjar Brother Transport web app start screen" width="1440" height="900" loading="lazy" decoding="async" />
      </Link>
    </section>

    <section className="sv-block sv-split shell" aria-labelledby="build-title">
      <div><h2 id="build-title">What we build.</h2><ul className="ac-builds">{builds.map(item => <li key={item.slug}><Link prefetch={false} href={`/services/${item.slug}`}><strong>{item.title}</strong><Arrow /></Link></li>)}</ul></div>
      <div><h2>FAQ.</h2><div className="faq-list">{consultingFaqs.map(faq => <details key={faq.question}><summary>{faq.question}<span aria-hidden="true">+</span></summary><p>{faq.answer}</p></details>)}</div></div>
    </section>

    <div className="shell service-end-cta"><div className="project-callout"><div><h2>Tell us what slows you down.</h2></div><Link prefetch={false} className="button button-primary" href={AI_CALL_PATH}>Book my free AI call<Arrow /></Link></div></div>

    <StructuredData data={{ "@context": "https://schema.org", "@graph": [
      { "@type": "Service", "@id": `${SITE_URL}${AI_CONSULTING_PATH}#service`, name: "AI consulting", serviceType: "AI consulting", description: service.description, url: `${SITE_URL}${AI_CONSULTING_PATH}`, areaServed: ["Pakistan", "Worldwide"], provider: { "@id": `${SITE_URL}/#organization` } },
      { "@type": "FAQPage", mainEntity: consultingFaqs.map(faq => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })) },
    ] }} />
  </main>;
}
