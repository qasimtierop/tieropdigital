import type { CSSProperties } from "react";
import { gameNames, imageSrcSet, ourGames } from "@/lib/portfolio";
import { GameReviewForm } from "./game-review-form";

/** Home page: all our games as small cards. Each card opens that game on VIVERSE. */
export function HomeGames() {
  return <section className="hg shell" id="games" aria-labelledby="hg-title">
    <div className="home-rail-head hg-head">
      <h2 id="hg-title">Play our <em>games.</em></h2>
    </div>
    <ul className="hg-list">
      {ourGames.map(game => <li key={game.slug} style={{ "--pf-accent": game.accent } as CSSProperties}>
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
    <div className="gr" id="rate-our-games">
      <div className="gr-copy"><h3>Played one? <em>Tell us.</em></h3><p>Your review goes straight to our team and helps us improve the next update.</p></div>
      <GameReviewForm games={gameNames} />
    </div>
  </section>;
}
