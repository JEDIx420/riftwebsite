import assert from "node:assert/strict";
import { chromium } from "playwright";

// Read-only check. Replay a noisy trackpad flick, then visit every section
// down and back up with the pointer fixed as the controls scroll past it.
const url = process.argv.includes("--live") ? "https://rift.lt/" : "http://127.0.0.1:3000/";
const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL || "chrome" });
async function checkScroll(width, height) {
  const page = await browser.newPage({
    viewport: { width, height },
    reducedMotion: "no-preference",
  });
  const label = width + "×" + height;
  try {
    page.setDefaultTimeout(10000);
    assert.ok((await page.goto(url)).ok());
    await page.locator('canvas[data-scene="day"][data-running]').waitFor();
    await page.waitForSelector("#how-it-works .rs-shell");
    await page.evaluate(() => document.fonts.ready);
    const { starts, limit, space } = await page.evaluate(() => {
      const bar = document.querySelector("header").offsetHeight;
      const starts = [...document.querySelectorAll("main > [data-chapter]")].map((node) =>
        Math.max(0, Math.round(node.getBoundingClientRect().top - bar)),
      );
      return {
        starts,
        limit: document.documentElement.scrollHeight - innerHeight,
        space: innerHeight - bar,
      };
    });
    assert.equal(starts.length, 8);
    await page.mouse.move(width * 0.29, height * 0.54);
    const position = () => page.evaluate(() => Math.round(scrollY));
    const step = async (delta) => {
      await page.mouse.wheel(0, delta);
      // Observe the final position after motion, not a point passed en route.
      await page.waitForTimeout(560);
      return position();
    };

    for (const dy of [
      76, 81, 78, 52, 32, 21, 16, 8, 15, 11, 9, 6, 4, 4, 4, 4, 4, 4, 4, 3, 3, 3, 2, 1,
    ]) {
      await page.mouse.wheel(0, dy);
      await page.waitForTimeout(23);
    }
    await page.waitForTimeout(550);
    const stops = [0, await position()];
    assert.ok(stops[1] >= space * 0.3 && stops[1] <= starts[1], label + " momentum skipped the investigation");
    if (starts[1] <= space + 32) assert.equal(stops[1], starts[1], label + " desktop first step");
    else assert.ok(stops[1] < starts[1], label + " stacked payout card needs a reading stop");
    while (stops.at(-1) < limit) {
      const next = await step(100);
      const distance = next - stops.at(-1);
      assert.ok(distance >= space * 0.3, label + " short or stalled step at " + next);
      assert.ok(distance <= space + 41, label + " skipped content at " + next);
      stops.push(next);
    }
    for (const top of starts) assert.ok(stops.includes(top), label + " missed section " + top);
    for (const top of stops.slice(0, -1).reverse()) {
      assert.equal(await step(-100), top, label + " did not retrace the same stops");
    }
    console.log(label + " down and back through " + stops.join(", "));
  } finally {
    await page.close();
  }
}

try {
  await Promise.all([
    checkScroll(607, 828),
    checkScroll(1280, 720),
    checkScroll(1440, 900),
    checkScroll(390, 844),
  ]);
} finally {
  await browser.close();
}
