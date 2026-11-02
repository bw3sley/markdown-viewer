// Renders public/og-image.png (1200x630). Run with `npm run og`.
// Launches system Edge or Chrome through playwright-core, so no browser download is needed.
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { chromium } from "playwright-core";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "../..");

async function launch() {
  for (const channel of ["msedge", "chrome"]) {
    try {
      return await chromium.launch({ channel });
    } catch {
      // try the next browser
    }
  }

  throw new Error("No browser found. Install Microsoft Edge or Google Chrome.");
}

const browser = await launch();

try {
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
  });
  await page.goto(pathToFileURL(resolve(root, "scripts/og/template.html")).href);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: resolve(root, "public/og-image.png") });
} finally {
  await browser.close();
}
