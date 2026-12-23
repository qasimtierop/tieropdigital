export const runtime = "nodejs";
export const dynamic = "force-dynamic";
import { NextResponse } from "next/server";
import { gameReviewSchema } from "@/lib/game-review-schema";
import { emailFromServer, gameReviews, isOwner } from "@/lib/game-reviews-server";
import { cookie, csrfValid, ensureCsrf } from "@/lib/inquiry-server";
import { gameNames } from "@/lib/portfolio";
import { readLimitedBody, sameOrigin, sha256 } from "@/lib/security";

const headers = { "Cache-Control": "no-store, private" };
const visitorHash = (request: Request) => sha256(`game-review:${cookie(request, "td_csrf")}`);
const fail = (error: string, status: number) => NextResponse.json({ error }, { status, headers });

/** Everyone gets a form token. The owner, with the private key, gets the reviews. */
export async function GET(request: Request) {
  if (request.headers.has("x-owner-key")) {
    if (!await isOwner(request)) return fail("This private link is not valid.", 403);
    try { return NextResponse.json({ reviews: gameReviews().list() }, { headers }); }
    catch (error) { console.error("Game reviews storage unavailable.", error); return fail("The reviews could not be opened.", 503); }
  }
  const carrier = NextResponse.json({});
  const csrf = ensureCsrf(carrier, request);
  const response = NextResponse.json({ csrf }, { headers });
  for (const value of carrier.headers.getSetCookie()) response.headers.append("Set-Cookie", value);
  return response;
}

export async function POST(request: Request) {
  if (!sameOrigin(request) || !csrfValid(request)) return fail("Please refresh the page and try again.", 403);
  let raw: unknown;
  try { raw = JSON.parse(await readLimitedBody(request, 16384)); } catch { return fail("Your review could not be read. Please try again.", 400); }
  const parsed = gameReviewSchema.safeParse(raw);
  if (!parsed.success) return fail(parsed.error.issues[0]?.message ?? "Please check your review.", 400);
  const { website: _trap, ...review } = parsed.data;
  if (!gameNames.includes(review.game)) return fail("Choose the game you played.", 400);
  try {
    const result = gameReviews().add({ ...review, visitorHash: await visitorHash(request) }, Math.floor(Date.now() / 1000));
    if (result === "limited") return fail("That is a lot of reviews at once. Please try again in an hour.", 429);
    if (result === "duplicate") return NextResponse.json({ saved: true, mail: false }, { headers });
    // The review is already safe. Without a server email service, the browser sends the email.
    const note = await emailFromServer(review);
    if (note !== null) gameReviews().setEmailResult(review.id, note);
    return NextResponse.json({ saved: true, mail: note === null }, { headers });
  } catch (error) { console.error("Game review was not saved.", error); return fail("Your review was not saved. Please try again in a moment.", 503); }
}

/** Records whether the email went out. Allowed for us, or for the visitor who wrote that review. */
export async function PATCH(request: Request) {
  if (!sameOrigin(request)) return fail("Please refresh the page and try again.", 403);
  try {
    const { id, note } = JSON.parse(await readLimitedBody(request, 4096)) as { id?: unknown; note?: unknown };
    if (typeof id !== "string" || typeof note !== "string") return fail("Nothing to update.", 400);
    const allowed = await isOwner(request) || (csrfValid(request) && gameReviews().wroteBy(id, await visitorHash(request)));
    if (!allowed) return fail("This review cannot be changed.", 403);
    gameReviews().setEmailResult(id, note);
    return NextResponse.json({ updated: true }, { headers });
  } catch { return fail("The review could not be updated.", 503); }
}

export async function DELETE(request: Request) {
  if (!sameOrigin(request) || !await isOwner(request)) return fail("This private link is not valid.", 403);
  const id = new URL(request.url).searchParams.get("id") ?? "";
  try { return NextResponse.json({ removed: gameReviews().remove(id) }, { headers }); } catch { return fail("The review could not be removed.", 503); }
}
