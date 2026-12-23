import type { CSSProperties } from "react";
import { imageSrcSet, portfolio } from "@/lib/portfolio";

/** Every game of ours, playable ones first. New games added to lib/portfolio.ts show up here by themselves. */
const games = portfolio.filter(project => project.category === "Games" && project.url)
  .sort((a, b) => Number(a.status === "soon") - Number(b.status === "soon"));

/** Home page: all our games as small cards. Each card opens that game on VIVERSE. */
export function HomeGames() {
  return <section className="hg shell" id="games" aria-labelledby="hg-title">
    <div className="home-rail-head hg-head">
      <h2 id="hg-title">Play our <em>games.</em></h2>
    </div>
    <ul className="hg-list">
      {games.map(game => <li key={game.slug} style={{ "--pf-accent": game.accent } as CSSProperties}>
        <a className="hg-card" href={game.url} target="_blank" rel="noopener noreferrer" aria-label={`Play ${game.name} on VIVERSE${game.status === "soon" ? ", coming soon" : ""} (opens in a new tab)`}>
          <span className="hg-media">
            <img src={game.cover.src} srcSet={imageSrcSet(game.cover.src)} sizes="(max-width: 760px) 33vw, 180px" alt="" loading="lazy" decoding="async" referrerPolicy="no-referrer" />
            {game.status === "soon" && <span className="hg-soon">Coming soon</span>}
          </span>
          <strong className="hg-name">{game.name.split(":")[0]}</strong>
          <span className="hg-play">▶ Play</span>
        </a>
      </li>)}
    </ul>
  </section>;
}
