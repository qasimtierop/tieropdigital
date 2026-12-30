import Link from "next/link";
import type { CSSProperties } from "react";
import { imageSrcSet, ourGames, type PortfolioProject } from "@/lib/portfolio";

/** Every game as a small card. A playable game opens on VIVERSE; a "soon" game opens its own page on this site. */
export function GameCards() {
  return <ul className="hg-list">
    {ourGames.map(game => <li key={game.slug} style={{ "--pf-accent": game.accent } as CSSProperties}>
      {game.status === "soon"
        ? <Link prefetch={false} className="hg-card hg-card--soon" href={`/work/${game.slug}`}><CardBody game={game} /></Link>
        : <a className="hg-card" href={game.url} target="_blank" rel="noopener noreferrer" aria-label={`Play ${game.name} on VIVERSE (opens in a new tab)`}><CardBody game={game} /></a>}
    </li>)}
  </ul>;
}

function CardBody({ game }: { game: PortfolioProject }) {
  return <>
    <span className="hg-media"><img src={game.cover.src} srcSet={imageSrcSet(game.cover.src)} sizes="(max-width: 760px) 45vw, 230px" alt="" loading="lazy" decoding="async" referrerPolicy="no-referrer" /></span>
    <strong className="hg-name">{game.name.split(":")[0]}</strong>
    <span className="hg-play">{game.status === "soon" ? "Coming soon" : "▶ Play"}</span>
  </>;
}
