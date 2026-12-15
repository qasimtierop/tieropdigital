// Takes a real screenshot of the home page of every live project and saves it
// to public/assets/screens/<slug>-1440.webp and <slug>-720.webp.
// Runs in GitHub Actions (see .github/workflows/capture-screens.yml).
import { chromium, devices } from "playwright";
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const out = path.resolve(process.argv[2] ?? "public/assets/screens");
const sites = [
  { slug: "r-racer", url: "https://rracerltd.com", wake: true },
  { slug: "solds", url: "https://solds.co.uk/" },
  { slug: "gujjar-brother-transport", url: "https://gujar-transport-jshq.onrender.com/", wake: true },
  // Rahat's site shows "Mobile Access Not Supported" on phones, so only its laptop layout is shot.
  // It is cut just under the first heading, above text links that are not part of the hospital's content.
  { slug: "rahat-medical", url: "https://rahatabdulghaffarmc.com/", skipTop: 178, clipHeight: 805, views: ["desktop"] },
  { slug: "pearl-lemon-properties", url: "https://pearllemonproperties.com/" },
  // Sana Bearing Center (sanabearingcenter.com) answers automated browsers with a 401 verification page,
  // so its screenshots are added by hand.
];

// Set to a list of slugs to re-shoot only those sites; empty means all.
const ONLY = [];
if (ONLY.length) sites.splice(0, sites.length, ...sites.filter(site => ONLY.includes(site.slug)));
await mkdir(out, { recursive: true });
const browser = await chromium.launch();
// Some hosts sleep and first show a "starting" page; wake them all up front.
const sleepy = /is starting|please refresh|waking up|application loading|allocating compute/i;
await Promise.all(sites.filter(site => site.wake).map(site => fetch(site.url).catch(() => {})));
let failures = 0;
// Desktop: 1440x900 at 2x (2880px wide, sharp on retina laptops).
// Mobile: the site's real phone layout, 390x720 at 3x (1170px wide).
const views = [
  { name: "desktop", context: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 }, sizes: [2880, 1440] },
  { name: "mobile", context: { ...devices["iPhone 13"], viewport: { width: 390, height: 720 }, deviceScaleFactor: 3 }, sizes: [1170, 585] },
];
async function shoot(site, view) {
  // Sites with a plain title bar above their hero: load a taller window and cut the bar off.
  const top = view.name === "desktop" ? site.skipTop ?? 0 : site.skipTopMobile ?? 0;
  const { width } = view.context.viewport;
  const height = view.name === "desktop" && site.clipHeight ? site.clipHeight : view.context.viewport.height;
  const context = await browser.newContext({ locale: "en-GB", ...view.context, viewport: { width, height: view.context.viewport.height + top } });
  const page = await context.newPage();
  try {
    let ready = false;
    for (let attempt = 0; attempt < 4 && !ready; attempt++) {
      if (attempt) await page.waitForTimeout(20000);
      const response = await page.goto(site.url, { waitUntil: "networkidle", timeout: 120000 }).catch(error => { console.log(`goto ${site.slug}: ${error.message.split("\n")[0]}`); return null; });
      if (!response) await page.waitForLoadState("load").catch(() => {});
      console.log(`status ${site.slug} ${view.name}: ${response?.status() ?? "none"} at ${page.url()}`);
      await page.waitForTimeout(6000);
      const text = await page.evaluate(() => document.body?.innerText ?? "").catch(() => "");
      ready = text.trim().length > 80 && !sleepy.test(text);
      if (!ready) console.log(`text ${site.slug} ${view.name}: ${text.replace(/\s+/g, " ").slice(0, 400)}`);
      console.log(`${site.slug} ${view.name} attempt ${attempt + 1}: ${ready ? "ready" : "still starting"}`);
    }
    if (!ready) throw new Error("site never finished starting");
    for (const label of ["Accept all", "Accept All", "Accept", "I agree", "Got it", "OK", "Close"]) {
      const button = page.getByRole("button", { name: label, exact: true }).first();
      if (await button.isVisible().catch(() => false)) { await button.click().catch(() => {}); await page.waitForTimeout(800); }
    }
    if (view.name === "desktop") {
      const about = await page.evaluate(() => ({ title: document.title, text: (document.body?.innerText ?? "").replace(/\s+/g, " ").slice(0, 1500) })).catch(() => ({}));
      console.log(`about ${site.slug}: ${about.title} | ${about.text}`);
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(1500);
    const png = await page.screenshot({ type: "png", ...(top || height !== view.context.viewport.height ? { clip: { x: 0, y: top, width, height } } : {}) });
    for (const size of view.sizes) {
      await sharp(png).resize(size).webp({ quality: 86, smartSubsample: true }).toFile(path.join(out, `${site.slug}-${view.name}-${size}.webp`));
    }
    console.log(`ok ${site.slug} ${view.name}`);
  } catch (error) {
    failures++;
    console.error(`failed ${site.slug} ${view.name}: ${error.message}`);
  }
  await context.close();
}
for (const site of sites) for (const view of views) if (!site.views || site.views.includes(view.name)) await shoot(site, view);
await browser.close();
if (failures && failures >= sites.reduce((n, site) => n + (site.views?.length ?? views.length), 0)) process.exit(1);
