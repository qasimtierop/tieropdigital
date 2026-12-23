import { homedir } from "node:os";
import { join } from "node:path";
import { EMAIL, SITE_URL } from "./content";
import { GameReviewsDatabase } from "./game-reviews-database";
import { configuration } from "./inquiry-server";
import { equalTokens, sha256 } from "./security";

/** SHA-256 of the owner's private key. The key itself is random (256 bit) and is not stored anywhere in this repo. */
const OWNER_KEY_HASH = "AzNGJ_LtdQ3Y7udyz6mlvSa8qvrevXCeY3jzQ_g1-Iw";
export async function isOwner(request: Request) {
  const key = request.headers.get("x-owner-key") ?? "";
  return key.length <= 128 && equalTokens(await sha256(key), OWNER_KEY_HASH);
}

let database: GameReviewsDatabase | undefined;
/** Kept in the account's home folder, outside the website folder that each deploy replaces. */
export function gameReviews() {
  database ??= new GameReviewsDatabase(process.env.GAME_REVIEWS_DB_PATH?.trim() || join(homedir(), ".tierop-digital", "game-reviews.sqlite"));
  return database;
}

/** Emails a review through Resend when it is set up, otherwise FormSubmit. Returns "" when sent, or why it was not. */
async function sendReview(review: { id: string; game: string; rating: number; message: string; name: string }) {
  const subject = `${review.rating}/5 stars for ${review.game}: new game review`;
  const { resendKey, sender } = configuration();
  if (resendKey && sender) {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST", headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json", "Idempotency-Key": `game-review/${review.id}` },
      body: JSON.stringify({ from: `"TIEROP DIGITAL website" <${sender}>`, to: [EMAIL], subject, text: [`Game: ${review.game}`, `Rating: ${review.rating} out of 5`, `Name: ${review.name || "Not given"}`, "", review.message].join("\n") }),
      signal: AbortSignal.timeout(12000),
    });
    return response.ok ? "" : `Resend answered ${response.status}`;
  }
  const response = await fetch(`https://formsubmit.co/ajax/${EMAIL}`, {
    method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json", Origin: SITE_URL, Referer: `${SITE_URL}/` },
    body: JSON.stringify({ _subject: subject, _template: "table", _captcha: "false", Game: review.game, Rating: `${review.rating} out of 5`, Player: review.name || "Not given", Review: review.message }),
    signal: AbortSignal.timeout(12000),
  });
  const reply = await response.json().catch(() => ({})) as { success?: unknown; message?: unknown };
  return response.ok && String(reply.success) === "true" ? "" : String(reply.message || `FormSubmit answered ${response.status}`);
}
export async function emailReview(review: Parameters<typeof sendReview>[0]) {
  const note = await sendReview(review).catch(error => `The email service could not be reached (${error instanceof Error ? error.name : "error"}).`);
  gameReviews().setEmailResult(review.id, note);
  return note;
}
