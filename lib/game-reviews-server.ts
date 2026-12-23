import { homedir } from "node:os";
import { join } from "node:path";
import { EMAIL } from "./content";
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

/** Emails a review from the server when Resend is set up. Returns null when it is not, so the browser sends it instead. */
export async function emailFromServer(review: { id: string; game: string; rating: number; message: string; name: string }) {
  const { resendKey, sender } = configuration();
  if (!resendKey || !sender) return null;
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST", headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json", "Idempotency-Key": `game-review/${review.id}` },
      body: JSON.stringify({ from: `"TIEROP DIGITAL website" <${sender}>`, to: [EMAIL], subject: `${review.rating}/5 stars for ${review.game}: new game review`, text: [`Game: ${review.game}`, `Rating: ${review.rating} out of 5`, `Name: ${review.name || "Not given"}`, "", review.message].join("\n") }),
      signal: AbortSignal.timeout(12000),
    });
    return response.ok ? "" : `Resend answered ${response.status}.`;
  } catch { return "Resend could not be reached."; }
}
