import Link from "next/link";
import { Arrow } from "./icons";
import { AI_CALL_PATH, AI_CONSULTING_PATH, alsoSlugs, consultingSteps } from "@/lib/ai-consulting";
import { getService } from "@/lib/service-pages";

/** Home page: our main work (AI consulting) in five steps, then links to everything else we build. */
export function HomeConsulting() {
  const also = alsoSlugs.map(getService).filter(item => !!item);
  return <section className="ac-home shell" id="ai-consulting" aria-labelledby="ac-home-title">
    <div className="ac-home-head">
      <h2 id="ac-home-title">AI <em>consulting.</em></h2>
      <p>Many businesses buy an AI tool and hope it helps. We start with your business, find the real problem, then build the fix.</p>
    </div>
    <ol className="ac-line">{consultingSteps.map((step, index) => <li key={step.title}><span className="ac-dot" aria-hidden="true">{index + 1}</span><h3>{step.title}</h3><p>{step.short}</p></li>)}</ol>
    <div className="ac-home-actions"><Link prefetch={false} className="button button-primary" href={AI_CALL_PATH}>Book my free AI call<Arrow /></Link><Link prefetch={false} className="text-link" href={AI_CONSULTING_PATH}>See how it works<Arrow /></Link></div>
    <div className="ac-also"><h3>We also build</h3><ul>{also.map(item => <li key={item.slug}><Link prefetch={false} href={`/services/${item.slug}`}>{item.title}</Link></li>)}</ul></div>
  </section>;
}
