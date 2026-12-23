import { existsSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { createTransport } from "nodemailer";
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

/**
 * Emails a review to our own inbox. Returns "" when a mail server accepted it, or why it was not sent.
 * Best first: the inbox's own login (MAIL_PASSWORD), Resend, then this server's mail program, then straight to our mail server.
 */
export async function emailReview(review: { id: string; game: string; rating: number; message: string; name: string }) {
  const subject = `${review.rating}/5 stars for ${review.game}: new game review`;
  const text = [`Game: ${review.game}`, `Rating: ${review.rating} out of 5`, `Player: ${review.name || "Not given"}`, "", review.message, "", "Sent from the review form on tieropdigital.com"].join("\n");
  const mail = { from: { name: "Tierop game reviews", address: EMAIL }, to: EMAIL, subject, text, messageId: `<game-review-${review.id}-${Date.now()}@tieropdigital.com>` };
  const timeouts = { connectionTimeout: 10000, greetingTimeout: 10000, socketTimeout: 15000 };
  const { resendKey, sender } = configuration();
  const password = process.env.MAIL_PASSWORD;
  const routes: [string, () => Promise<unknown>][] = [];
  if (password) routes.push(["mailbox", () => createTransport({ host: "smtp.hostinger.com", port: 465, secure: true, auth: { user: EMAIL, pass: password }, ...timeouts }).sendMail(mail)]);
  if (resendKey && sender) routes.push(["Resend", async () => {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST", headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: `"TIEROP DIGITAL website" <${sender}>`, to: [EMAIL], subject, text }), signal: AbortSignal.timeout(12000),
    });
    if (!response.ok) throw new Error(`answered ${response.status}`);
  }]);
  const program = ["/usr/sbin/sendmail", "/usr/lib/sendmail"].find(path => existsSync(path));
  if (program) routes.push(["server mail program", () => createTransport({ sendmail: true, path: program }).sendMail(mail)]);
  routes.push(["direct", () => createTransport({ host: "mx1.hostinger.com", port: 25, name: "tieropdigital.com", ...timeouts }).sendMail(mail)]);
  const problems: string[] = [];
  let note = "";
  for (const [route, send] of routes) {
    try { await send(); note = ""; problems.length = 0; console.info("Game review emailed by:", route); break; }
    catch (error) { problems.push(`${route}: ${error instanceof Error ? error.message : "failed"}`); }
  }
  if (problems.length) note = problems.join(" | ").slice(0, 300);
  gameReviews().setEmailResult(review.id, note);
  return note;
}
