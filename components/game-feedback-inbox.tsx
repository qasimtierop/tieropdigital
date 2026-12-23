"use client";
import { useEffect, useState } from "react";
import type { GameReview } from "@/lib/game-reviews-database";

const STORE = "tierop-owner-key";
function ownerKey() {
  const fromLink = new URLSearchParams(window.location.hash.slice(1)).get("key") ?? "";
  try { if (fromLink) localStorage.setItem(STORE, fromLink); return fromLink || (localStorage.getItem(STORE) ?? ""); } catch { return fromLink; }
}

/** Every review, newest first, with the average for each game. */
export function GameFeedbackInbox() {
  const [reviews, setReviews] = useState<GameReview[] | null>(null);
  const [error, setError] = useState("");
  const [game, setGame] = useState("All");
  const [busy, setBusy] = useState("");

  useEffect(() => {
    let alive = true;
    fetch("/api/game-reviews", { cache: "no-store", headers: { "X-Owner-Key": ownerKey() || "none" } })
      .then(async response => { const data = await response.json() as { reviews?: GameReview[]; error?: string }; if (!alive) return; if (data.reviews) setReviews(data.reviews); else setError(data.error ?? "The reviews could not be opened."); })
      .catch(() => { if (alive) setError("The connection failed. Please refresh the page."); });
    return () => { alive = false; };
  }, []);

  async function remove(review: GameReview) {
    const response = await fetch(`/api/game-reviews?id=${encodeURIComponent(review.id)}`, { method: "DELETE", headers: { "X-Owner-Key": ownerKey() || "none" } }).catch(() => null);
    if (response?.ok) setReviews(list => list?.filter(item => item.id !== review.id) ?? null); else setError("That review could not be deleted.");
  }

  async function resend(review: GameReview) {
    setBusy(review.id); setError("");
    const reply = await fetch(`/api/game-reviews?id=${encodeURIComponent(review.id)}`, { method: "PATCH", headers: { "X-Owner-Key": ownerKey() || "none" } }).then(response => response.json()).catch(() => ({})) as { emailNote?: string; error?: string };
    setBusy("");
    if (reply.emailNote === undefined) { setError(reply.error ?? "The email could not be sent."); return; }
    setReviews(list => list?.map(item => item.id === review.id ? { ...item, emailed: !reply.emailNote, emailNote: reply.emailNote ?? "" } : item) ?? null);
  }

  if (error && !reviews) return <p role="alert">{error}</p>;
  if (!reviews) return <p role="status">Loading reviews…</p>;
  if (!reviews.length) return <p>No reviews yet. New ones will show up here.</p>;
  const games = [...new Set(reviews.map(review => review.game))];
  const average = (list: GameReview[]) => (list.reduce((sum, review) => sum + review.rating, 0) / list.length).toFixed(1);
  const shown = game === "All" ? reviews : reviews.filter(review => review.game === game);
  return <>
    {error && <p role="alert">{error}</p>}
    <div className="ob-chips" role="group" aria-label="Filter by game">
      {["All", ...games].map(name => { const list = name === "All" ? reviews : reviews.filter(review => review.game === name); return <button key={name} type="button" aria-pressed={game === name} onClick={() => setGame(name)}>{name} ★ {average(list)} ({list.length})</button>; })}
    </div>
    <ul className="gi-list">
      {shown.map(review => <li key={review.id} className="rv-card">
        <span className="rv-stars" aria-label={`${review.rating} out of 5 stars`}><span aria-hidden="true">{"★".repeat(review.rating)}</span> {review.rating}/5</span>
        <p className="gi-message">{review.message}</p>
        <span className="rv-who"><strong>{review.game}</strong><span>{[review.name || "No name", new Date(review.createdAt * 1000).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" })].join(" · ")}</span></span>
        <span className="gi-mail">{review.emailed ? "✓ Emailed to you" : `Saved here, email not sent. ${review.emailNote}`}</span>
        <span className="gi-actions">{!review.emailed && <button type="button" className="gr-again" disabled={!!busy} onClick={() => void resend(review)}>{busy === review.id ? "Sending…" : "Send email again"}</button>}
        <button type="button" className="gr-again" onClick={() => { if (window.confirm("Delete this review?")) void remove(review); }}>Delete</button></span>
      </li>)}
    </ul>
  </>;
}
