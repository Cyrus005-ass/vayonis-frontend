import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";

const BASE = process.env.BASE_URL ?? "http://localhost:3000";
const PAGES = ["/", "/connexion", "/inscription", "/contact", "/services", "/about"];
const WIDTHS = [280, 320, 360, 390, 768, 1024, 1440];

await mkdir("shots", { recursive: true });

const browser = await chromium.launch();
const overflows = [];

for (const path of PAGES) {
  const name = path === "/" ? "home" : path.slice(1);
  for (const w of WIDTHS) {
    const page = await browser.newPage({ viewport: { width: w, height: 800 } });
    try {
      await page.goto(`${BASE}${path}`, { waitUntil: "networkidle", timeout: 30000 });
    } catch {
      await page.waitForTimeout(1500);
    }
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth
    );
    if (overflow > 0) {
      console.log(`DÉBORDEMENT ${path} @${w}px : +${overflow}px`);
      overflows.push({ path, w, overflow });
    }
    await page.screenshot({ path: `shots/${name}-${w}.png`, fullPage: true });
    await page.close();
  }
}

await browser.close();

if (overflows.length > 0) {
  console.log(`\n${overflows.length} débordement(s) détecté(s) :`);
  for (const o of overflows) console.log(`- ${o.path} @${o.w}px : +${o.overflow}px`);
  process.exitCode = 1;
} else {
  console.log("\nAucun débordement horizontal détecté.");
}
