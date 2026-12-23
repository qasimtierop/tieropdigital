"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { gameReviewSchema } from "@/lib/game-review-schema";
import { createRequestId } from "@/lib/request-id";
import { mailReview } from "@/lib/review-email";
import { Arrow } from "./icons";

const words = ["", "Bad", "Not great", "Okay", "Good", "Loved it"];

/** "Rate our games": pick a game, tap the stars, say what to improve. No account or email needed. */
export function GameReviewForm({ games }: { games: string[] }) {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const id = useRef("");
  const thanks = useRef<HTMLDivElement>(null);
  const shown = hover || rating;

  // The thank-you is much shorter than the form, so bring it back into view.
  useEffect(() => {
    if (!done) return;
    thanks.current?.focus({ preventScroll: true });
    thanks.current?.scrollIntoView({ behavior: "instant", block: "center" });
  }, [done]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const form = new FormData(event.currentTarget);
    id.current ||= createRequestId();
    const parsed = gameReviewSchema.safeParse({
      id: id.current, game: String(form.get("game") ?? ""), rating, message: String(form.get("message") ?? ""),
      name: String(form.get("name") ?? ""), website: String(form.get("website") ?? ""),
    });
    if (!parsed.success) { setError(parsed.error.issues[0]?.message ?? "Please check your review."); return; }
    setError(""); setSending(true);
    try {
      const token = await fetch("/api/game-reviews", { cache: "no-store", signal: AbortSignal.timeout(12000) }).then(response => response.json()) as { csrf?: string };
      const response = await fetch("/api/game-reviews", {
        method: "POST", headers: { "Content-Type": "application/json", "X-CSRF-Token": token.csrf ?? "" },
        body: JSON.stringify(parsed.data), signal: AbortSignal.timeout(15000),
      });
      const reply = await response.json() as { saved?: boolean; mail?: boolean; error?: string };
      if (reply.saved) {
        setDone(true); id.current = "";
        const review = parsed.data;
        // The review is saved, so the email runs in the background and never shows the player an error.
        if (reply.mail) void mailReview(review).then(note => fetch("/api/game-reviews", { method: "PATCH", keepalive: true, headers: { "Content-Type": "application/json", "X-CSRF-Token": token.csrf ?? "" }, body: JSON.stringify({ id: review.id, note }) })).catch(() => {});
      }
      else setError(reply.error ?? "Your review was not saved. Please try again.");
    } catch { setError("The connection failed. Your review is still here, please try again."); }
    finally { setSending(false); }
  }

  if (done) return <div ref={thanks} className="gr-panel gr-done" role="status" tabIndex={-1}>
    <strong>Thank you!</strong>
    <p>We read every review and use it to make the games better.</p>
    <button type="button" className="gr-again" onClick={() => { setDone(false); setRating(0); }}>Review another game</button>
  </div>;

  return <form className="gr-panel" onSubmit={submit} onChange={() => { if (error) setError(""); }} noValidate aria-busy={sending}>
    <fieldset className="gr-games" disabled={sending}>
      <legend>Which game did you play?</legend>
      <div>{games.map(game => <label key={game}><input type="radio" name="game" value={game} /><span>{game}</span></label>)}</div>
    </fieldset>
    <fieldset className="gr-stars" disabled={sending} onMouseLeave={() => setHover(0)}>
      <legend>Your rating</legend>
      <div>
        {[1, 2, 3, 4, 5].map(value => <label key={value} className={value <= shown ? "is-on" : ""} onMouseEnter={() => setHover(value)}>
          <input type="radio" name="rating" value={value} checked={rating === value} onChange={() => setRating(value)} aria-label={`${value} out of 5, ${words[value]}`} />
          <span aria-hidden="true">★</span>
        </label>)}
        <em aria-hidden="true">{words[shown]}</em>
      </div>
    </fieldset>
    <fieldset className="gr-write" disabled={sending}>
      <legend className="sr-only">Your review</legend>
      <div className="idea-field"><label htmlFor="gr-message">What did you like? What should we improve?</label>
        <textarea id="gr-message" name="message" rows={4} maxLength={1500} placeholder="Write in any language" /></div>
      <div className="idea-field"><label htmlFor="gr-name">Your name (optional)</label>
        <input id="gr-name" name="name" maxLength={60} autoComplete="given-name" /></div>
      <div className="honeypot" aria-hidden="true"><label htmlFor="gr-website">Leave this field empty</label><input id="gr-website" name="website" tabIndex={-1} autoComplete="off" /></div>
      {error && <p className="field-error gr-error" role="alert">{error}</p>}
      <button type="submit" className="button button-primary gr-submit" disabled={sending}>{sending ? "Sending…" : "Send review"} <Arrow /></button>
    </fieldset>
  </form>;
}
