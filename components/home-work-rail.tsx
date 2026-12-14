import Link from "next/link";
import type { CSSProperties } from "react";
import { getProject, statusLabel, type PortfolioImage as Photo, type PortfolioProject } from "@/lib/portfolio";
import { PortfolioImage } from "./portfolio-image";
import { WorkStack } from "./work-stack";
import { Arrow } from "./icons";


/** The projects on the home page, each shown with a real screenshot of its home page. */
const picks: { slug: string; photo?: Photo }[] = [
  { slug: "unlimited-job" },
  { slug: "solds" },
  { slug: "gujjar-brother-transport" },
  { slug: "r-racer" },
];

/** Home portfolio: full-size project cards that stack on top of each other as you scroll. */
export function HomeWorkRail() {
  const items = picks.map(pick => ({ project: getProject(pick.slug), photo: pick.photo })).filter((item): item is { project: PortfolioProject; photo: Photo | undefined } => !!item.project);
  return <section className="ws" id="selected-work" aria-labelledby="ws-title">
    <div className="home-rail-head ws-head shell">
      <div><h2 id="ws-title">Selected <em>work.</em></h2></div>
      <Link prefetch={false} href="/work" className="text-link">View all work <Arrow /></Link>
    </div>
    <WorkStack>
      {items.map(({ project, photo }, index) => <article key={project.slug} className="ws-card" style={{ "--i": index, "--pf-accent": project.accent } as CSSProperties}>
        <a href={`/work/${project.slug}`} className="ws-link" aria-label={`${project.name}: case study`}>
          <span className="ws-media"><PortfolioImage image={photo ?? project.cover} width={1800} sizes="(max-width: 760px) 100vw, 1240px" label={project.name} accent={project.accent} /></span>
          <span className="ws-shade" aria-hidden="true" />
          <span className="ws-top"><span className={`pf-status pf-status--${project.status}`}>{statusLabel[project.status]}</span></span>
          <span className="ws-body">
            <span className="ws-meta mono">{project.category.toUpperCase()} · {project.industry.toUpperCase()}</span>
            <strong className="ws-title">{project.name}</strong>
            <span className="ws-cta">Case study <Arrow /></span>
          </span>
          <span className="ws-dim" aria-hidden="true" />
        </a>
      </article>)}
    </WorkStack>
    
  </section>;
}
