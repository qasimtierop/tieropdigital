import { gameNames } from "@/lib/portfolio";
import { GameCards } from "./game-cards";
import { GameReviewForm } from "./game-review-form";

/** Home page: all our games as small cards. Each card opens that game (see game-cards.tsx). */
export function HomeGames() {
  return <section className="hg shell" id="games" aria-labelledby="hg-title">
    <div className="home-rail-head hg-head">
      <h2 id="hg-title">Play our <em>games.</em></h2>
    </div>
    <GameCards />
    <div className="gr" id="rate-our-games">
      <div className="gr-copy"><h3>Played one? <em>Tell us.</em></h3><p>Your review goes straight to our team and helps us improve the next update.</p></div>
      <GameReviewForm games={gameNames} />
    </div>
  </section>;
}
