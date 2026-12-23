import { EMAIL } from "./content";

type ReviewEmail = { game: string; rating: number; message: string; name: string };

/** Emails a saved review to our inbox from the browser (FormSubmit does not answer servers). Returns "" when sent, or why it was not. */
export async function mailReview(review: ReviewEmail) {
  try {
    const response = await fetch(`https://formsubmit.co/ajax/${EMAIL}`, {
      method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, keepalive: true,
      body: JSON.stringify({ _subject: `${review.rating}/5 stars for ${review.game}: new game review`, _template: "table", _captcha: "false", Game: review.game, Rating: `${review.rating} out of 5`, Player: review.name || "Not given", Review: review.message }),
      signal: AbortSignal.timeout(45000),
    });
    const reply = await response.json().catch(() => ({})) as { success?: unknown; message?: unknown };
    return response.ok && String(reply.success) === "true" ? "" : String(reply.message || `The email service answered ${response.status}.`);
  } catch (error) { return `The email service could not be reached (${error instanceof Error ? error.name : "error"}).`; }
}
