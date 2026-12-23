"use client";
import { useState, type CSSProperties } from "react";
import { portfolio, portfolioCategories, statusLabel, type PortfolioFilter } from "@/lib/portfolio";
import { PortfolioImage } from "./portfolio-image";

/** Our work: filter chips on top and small project cards (three to a row on phones), like the Offers page. */
export function PortfolioShowcase() {
  const [filter, setFilter] = useState<PortfolioFilter>("All work");
  const shown = filter === "All work" ? portfolio : portfolio.filter(project => project.category === filter);
  const chips = portfolioCategories.filter(name => name === "All work" || portfolio.some(project => project.category === name));
  return <>
    <div className="ob-tools">
      <div className="ob-chips" role="group" aria-label="Filter the portfolio">
        {chips.map(name => <button key={name} type="button" aria-pressed={filter === name} onClick={() => setFilter(name)}>{name === "All work" ? "All" : name}</button>)}
      </div>
    </div>
    <ul className="wk-grid" aria-label="Projects">
      {shown.map(project => <li key={project.slug}>
        <a href={`/work/${project.slug}`} className="wk-card" style={{ "--pf-accent": project.accent } as CSSProperties} aria-label={`${project.name}: case study`}>
          <span className="wk-media">
            <PortfolioImage image={project.cover} width={600} sizes="(max-width: 760px) 33vw, 25vw" label={project.name} accent={project.accent} />
            <span className={`wk-status wk-status--${project.status}`}>{statusLabel[project.status]}</span>
          </span>
          <strong className="wk-name">{project.name}</strong>
          <span className="wk-cat">{project.category}</span>
          <span className="wk-live">Case study →</span>
        </a>
        {project.category === "Games" && project.status === "playable" && <a className="wk-play" href={project.url} target="_blank" rel="noopener noreferrer" style={{ "--pf-accent": project.accent } as CSSProperties} aria-label={`Play ${project.name} on VIVERSE (opens in a new tab)`}>▶ Play on VIVERSE</a>}
      </li>)}
    </ul>
  </>;
}
