// Opens the built site and saves screenshots of the changed sections for review.
import { chromium } from "playwright";
const base = process.argv[2] ?? "http://localhost:3000";
const out = process.argv[3] ?? "/tmp/pages";
const browser = await chromium.launch();
for (const [name, width, height] of [["desktop", 1440, 900], ["mobile", 390, 844]]) {
  const page = await browser.newPage({ viewport: { width, height } });
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.goto(`${base}/`, { waitUntil: "networkidle" });
  const inquiry = page.locator("#start-a-project");
  await inquiry.scrollIntoViewIfNeeded(); await page.waitForTimeout(2500);
  await inquiry.screenshot({ path: `${out}/home-inquiry-call-${name}.png` });
  await page.getByRole("button", { name: "Share your idea" }).click(); await page.waitForTimeout(800);
  await inquiry.screenshot({ path: `${out}/home-inquiry-idea-${name}.png` });
  await page.getByRole("button", { name: "Send my idea" }).click(); await page.waitForTimeout(600);
  await inquiry.screenshot({ path: `${out}/home-inquiry-errors-${name}.png` });
  const work = page.locator("#selected-work");
  await work.scrollIntoViewIfNeeded(); await page.waitForTimeout(1500);
  await page.screenshot({ path: `${out}/home-work-${name}.png` });
  await page.goto(`${base}/work`, { waitUntil: "networkidle" }); await page.waitForTimeout(1500);
  await page.screenshot({ path: `${out}/work-${name}.png`, fullPage: true });
  await page.goto(`${base}/contact#share-idea`, { waitUntil: "networkidle" }); await page.waitForTimeout(1500);
  await page.screenshot({ path: `${out}/contact-${name}.png`, fullPage: true });
  await page.goto(`${base}/work/umt-life-campus-simulator`, { waitUntil: "networkidle" }); await page.waitForTimeout(1500);
  await page.screenshot({ path: `${out}/umt-${name}.png` });
  await page.goto(`${base}/prices`, { waitUntil: "networkidle" }); await page.waitForTimeout(1200);
  await page.screenshot({ path: `${out}/prices-${name}.png`, fullPage: true });
  await page.goto(`${base}/contact?need=${encodeURIComponent("Game or 3D world")}#share-idea`, { waitUntil: "networkidle" }); await page.waitForTimeout(1800);
  console.log(`${name} need preselected: ${await page.locator("#idea-need").inputValue().catch(() => "missing")}`);
  await page.locator(".inquiry-panel").screenshot({ path: `${out}/contact-idea-${name}.png` });
  await page.locator(".site-footer").screenshot({ path: `${out}/footer-${name}.png` });
  await page.goto(`${base}/offers`, { waitUntil: "networkidle" }); await page.waitForTimeout(1500);
  await page.screenshot({ path: `${out}/offers-${name}.png`, fullPage: true });
  await page.goto(`${base}/work/rahat-medical`, { waitUntil: "networkidle" }); await page.waitForTimeout(1500);
  await page.screenshot({ path: `${out}/case-rahat-${name}.png`, fullPage: true });
  await page.goto(`${base}/work/r-racer`, { waitUntil: "networkidle" }); await page.waitForTimeout(1500);
  await page.screenshot({ path: `${out}/case-rracer-${name}.png`, fullPage: true });
  await page.goto(`${base}/`, { waitUntil: "networkidle" });
  const cards = page.locator(".ws-card");
  for (let i = 0; i < await cards.count(); i++) { await cards.nth(i).scrollIntoViewIfNeeded(); await page.waitForTimeout(900); await cards.nth(i).screenshot({ path: `${out}/home-card-${i + 1}-${name}.png` }); }
  console.log(`${name} page errors: ${errors.length ? errors.join(" | ") : "none"}`);
  await page.close();
}
await browser.close();
