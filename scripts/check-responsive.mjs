import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";

const BASE = process.env.BASE_URL ?? "http://localhost:3000";
const PAGES = ["/", "/connexion", "/inscription", "/contact", "/services", "/about"];
const APP_PAGES = ["/dashboard", "/publications", "/comptes"];
const WIDTHS = [280, 320, 360, 390, 768, 1024, 1440];
const APP_WIDTHS = [360, 390];

await mkdir("shots", { recursive: true });

const browser = await chromium.launch();
const overflows = [];
const headerErrors = [];

async function measure(page, contextLabel) {
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth
  );
  return overflow;
}

for (const path of PAGES) {
  const name = path === "/" ? "home" : path.slice(1);
  for (const w of WIDTHS) {
    const page = await browser.newPage({ viewport: { width: w, height: 800 } });
    try {
      await page.goto(`${BASE}${path}`, { waitUntil: "networkidle", timeout: 30000 });
    } catch {
      await page.waitForTimeout(1500);
    }
    const overflow = await measure(page);
    if (overflow > 0) {
      console.log(`DÉBORDEMENT ${path} @${w}px : +${overflow}px`);
      overflows.push({ path, w, overflow });
    }
    await page.screenshot({ path: `shots/${name}-${w}.png`, fullPage: true });
    await page.close();
  }
}

for (const path of APP_PAGES) {
  const name = path.slice(1);
  for (const w of APP_WIDTHS) {
    const context = await browser.newContext({ viewport: { width: w, height: 800 } });
    await context.addInitScript(() => localStorage.setItem("vayonis_token", "mock-token-responsive"));
    const page = await context.newPage();
    await page.route("**/api/v1/**", async (route) => {
      const url = route.request().url();
      const body = url.includes("/users/me")
        ? { id: "1", email: "marie@exemple.com", full_name: "Marie Test", is_active: true }
        : url.includes("/analytics")
          ? { total_posts: 0, published: 0, scheduled: 0, failed: 0 }
          : [];
      await route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify(body) });
    });
    try {
      await page.goto(`${BASE}${path}`, { waitUntil: "networkidle", timeout: 30000 });
    } catch {
      await page.waitForTimeout(1500);
    }
    await page.waitForTimeout(500);
    const overflow = await measure(page);
    if (overflow > 0) {
      console.log(`DÉBORDEMENT ${path} @${w}px : +${overflow}px`);
      overflows.push({ path, w, overflow });
    }
    const headers = await page.evaluate(
      () => [...document.querySelectorAll("header")].filter((h) => h.getBoundingClientRect().height > 0).length
    );
    if (headers !== 1) {
      console.log(`EN-TÊTES ${path} @${w}px : ${headers} en-tête(s) visible(s), 1 attendu`);
      headerErrors.push({ path, w, headers });
    }
    await page.screenshot({ path: `shots/${name}-${w}.png`, fullPage: true });
    await context.close();
  }
}

await browser.close();

let failed = false;
if (overflows.length > 0) {
  failed = true;
  console.log(`\n${overflows.length} débordement(s) détecté(s) :`);
  for (const o of overflows) console.log(`- ${o.path} @${o.w}px : +${o.overflow}px`);
}
if (headerErrors.length > 0) {
  failed = true;
  console.log(`\n${headerErrors.length} page(s) app sans en-tête unique :`);
  for (const o of headerErrors) console.log(`- ${o.path} @${o.w}px : ${o.headers} en-tête(s)`);
}
if (failed) {
  process.exitCode = 1;
} else {
  console.log("\nAucun débordement horizontal détecté.");
  console.log("En-tête unique vérifié sur /dashboard, /publications, /comptes à 360 et 390 px.");
}
