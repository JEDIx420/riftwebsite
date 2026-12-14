import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { chromium } from "playwright";

const local = "http://127.0.0.1:3000";
const axe = createRequire(import.meta.url).resolve("axe-core/axe.min.js");
const xml = await readFile("out/sitemap.xml", "utf8");
const pages = Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g), (match) => new URL(match[1]));
const errors = new Set();
const fragments = new Map();
const hrefs = new Set();
const paths = new Set(pages.map((p) => p.pathname));
const titles = new Set();
assert.ok(pages.length > 0, "Empty sitemap");

function check(ok, message) {
  if (!ok) errors.add(message);
}

const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL || "chrome" });
try {
  async function crawl(width) {
    const page = await browser.newPage({
      viewport: { width, height: width > 900 ? 900 : 844 },
      reducedMotion: "reduce",
    });
    page.setDefaultTimeout(5000);
    page.on("pageerror", (e) => errors.add(e.message));
    page.on("response", (res) => check(res.status() < 400, res.status() + " " + res.url()));
    for (const url of pages) {
      const path = url.pathname;
      const response = await page.goto(local + path);
      check(response.status() === 200, path + " failed");
      if (path === "/contact/") await page.waitForSelector("form");
      const info = await page.evaluate(async () => {
        await document.fonts.ready;
        return {
          title: document.title,
          width: document.documentElement.scrollWidth,
          count: document.querySelectorAll("main h1").length,
          canonical: document.querySelector("link[rel=canonical]")?.href,
          og: document.querySelector("meta[property='og:url']")?.content,
          hrefs: [...document.links].map((a) => a.href),
          ids: [...document.querySelectorAll("[id]")].map((e) => e.id),
          images: [...document.images].every((i) => i.complete && i.naturalWidth),
        };
      });
      check(info.width <= width, path + " scrolls to " + info.width + " at " + width);
      check(info.count === 1, path + " expected one page heading");
      check(
        info.canonical === url.href && info.og === url.href,
        path + " incorrect canonical or sharing URL",
      );
      check(info.images, path + " missing image");
      titles.add(info.title);
      fragments.set(path, info.ids);
      for (const href of info.hrefs) if (href.startsWith(local)) hrefs.add(href);
      if ((path.startsWith("/solutions/") && path !== "/solutions/") || path === "/product/") {
        await page.getByRole("button", { name: "Compare records" }).click();
        await page
          .getByText(path === "/solutions/payments/" ? "2 items need review" : "1 item needs review")
          .waitFor();
      }
      if (path === "/benchmarks/" || path === "/product/") {
        await page
          .locator("details")
          .evaluateAll((items) => items.forEach((item) => (item.open = true)));
      }
      check(
        await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
        path + " expanded content overflows at " + width,
      );
      await page.addScriptTag({ path: axe });
      const violations = await page.evaluate(async () => {
        const result = await window.axe.run();
        return result.violations.map(
          (v) =>
            v.id + " " + v.nodes[0]?.target.join(" ") + " " + v.nodes[0]?.failureSummary?.slice(0, 190),
        );
      });
      for (const v of violations) check(false, path + " @" + width + " " + v);
    }
    console.log("Checked " + pages.length + " pages at " + width + "px.");
    await page.close();
  }
  await Promise.all([crawl(1440), crawl(390), crawl(320), crawl(768)]);
  check(titles.size === pages.length, "Duplicate titles");
  for (const href of hrefs) {
    const { pathname, hash } = new URL(href);
    if (pathname.startsWith("/examples/")) {
      check((await fetch(href)).ok, "Missing example file " + pathname);
      continue;
    }
    check(paths.has(pathname), "Missing destination " + href);
    if (hash) check(fragments.get(pathname)?.includes(hash.slice(1)), "Missing fragment " + href);
  }
  console.log("Checked " + hrefs.size + " distinct local links.");
  const p = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
  p.setDefaultTimeout(4800);
  await p.goto(local + "/");
  const button = (name) => p.getByRole("button", { name, exact: true });
  const link = (name) => p.getByRole("link", { name, exact: true }).first();
  await button("Use cases").focus();
  await p.keyboard.press("Enter");
  await link("All use cases").waitFor();
  await p.keyboard.press("Escape");
  assert.equal(await button("Use cases").getAttribute("aria-expanded"), "false");
  const scenes = [
    { selector: 'main canvas[data-scene="day"]', name: "landscape" },
    { selector: '#early-access canvas[data-scene="dusk"]', name: "evening" },
  ];
  async function checkReducedMotion() {
    for (const { selector, name } of scenes) {
      await p.locator(selector).waitFor({ state: "hidden" });
      await button(`Pause ${name} animation`).waitFor({ state: "hidden" });
    }
  }
  await checkReducedMotion();
  await p.emulateMedia({ reducedMotion: "no-preference" });
  const nextFrames = () =>
    p.evaluate(
      () =>
        new Promise((resolve) => {
          let count = 0;
          function frame() {
            if (++count === 9) resolve();
            else requestAnimationFrame(frame);
          }
          requestAnimationFrame(frame);
        }),
    );
  for (const { selector, name } of scenes) {
    const canvas = p.locator(selector);
    const pause = button(`Pause ${name} animation`);
    const play = button(`Play ${name} animation`);
    const picture = () => canvas.evaluate((c) => c.toDataURL());
    const waitForMotion = (image) =>
      p.waitForFunction(
        ({ selector, image }) => {
          const c = document.querySelector(selector);
          return c.width > 0 && c.height > 0 && c.toDataURL() !== image;
        },
        { selector, image },
        { polling: 80 },
      );

    // Both scenes suspend rendering outside the viewport.
    await canvas.waitFor();
    await canvas.evaluate((c) => c.scrollIntoView({ block: "center", behavior: "instant" }));
    await pause.waitFor();
    const cloud = () =>
      p
        .locator("main img")
        .first()
        .evaluate((img) => {
          const style = getComputedStyle(img.parentElement, "::after");
          return { state: style.animationPlayState, position: style.transform };
        });
    await nextFrames();
    const initialSky = name === "landscape" ? await cloud() : null;
    await waitForMotion(await picture());
    if (initialSky) {
      assert.equal(initialSky.state, "running");
      assert.notEqual((await cloud()).position, initialSky.position);
    }
    await pause.click();
    await play.waitFor();
    await nextFrames();
    const paused = await picture();
    if (initialSky) assert.equal((await cloud()).state, "paused");
    await nextFrames();
    assert.ok(paused === (await picture()), `${name} animation changed while paused`);
    await play.click();
    await pause.waitFor();
    await waitForMotion(paused);
  }
  await p.emulateMedia({ reducedMotion: "reduce" });
  await checkReducedMotion();
  const schema = JSON.parse(await p.locator('script[type="application/ld+json"]').textContent());
  assert.equal(schema.url, pages[0].origin + "/");
  assert.equal(schema.publisher.url, "https://eagleeyesystems.in/");
  await link("See how it works").click();
  const slider = p.getByRole("slider");
  await p.getByText("$6,000 over").waitFor();
  await slider.press("Home");
  await p.getByText("The storage charge matches the contract.").waitFor();
  await slider.press("End");
  await p.getByText("$15,000 over").waitFor();
  await link("Join the waitlist").click();
  await p.waitForURL(local + "/#early-access");
  await p.getByRole("textbox", { name: "Work email" }).fill("local-waitlist@example.invalid");
  await button("Join the waitlist").click();
  await p.getByText("Saved in this local preview.", { exact: false }).waitFor();
  console.log(
    "Checked day and dusk motion controls, reduced motion, local AI example, publisher data and homepage signup.",
  );
  for (const [name, expected] of [
    ["Payments", "2 items"],
    ["Agent handoffs", "1 item"],
    ["Migrations", "1 item"],
  ]) {
    await button(name).click();
    await button("Compare records").click();
    await p.getByText(expected, { exact: false }).first().waitFor();
    await button("Reset example").click();
  }
  await p.setViewportSize({ width: 375, height: 800 });
  await button("Open menu").click();
  await button("Use cases").click();
  await link("Payment settlements").click();
  await p.waitForURL(local + "/solutions/payments/");
  await button("Compare records").click();
  await p.getByText("2 items need review").waitFor();
  await p.goto(local + "/developers/");
  await link("request access").click();
  await p.waitForURL(local + "/contact/?intent=evaluation");
  assert.equal(await p.getByRole("combobox").inputValue(), "Technical evaluation");
  await p.getByRole("textbox", { name: "Work email" }).fill("local-test@example.invalid");
  await p.route("**/api/access", (r) => r.abort());
  await button("Request evaluation").click();
  await p.getByRole("alert").waitFor();
  assert.equal(
    await p.getByRole("textbox", { name: "Work email" }).inputValue(),
    "local-test@example.invalid",
  );
  await p.unroute("**/api/access");
  await button("Request evaluation").click();
  await p.getByText("Saved in this local preview").waitFor();
  await p.goto(local + "/contact/?intent=investor");
  assert.equal(await p.getByRole("combobox").inputValue(), "Investor enquiry");
  await p.goto(local + "/benchmarks/#scale");
  await p.locator("#scale summary").click();
  await p.locator("#scale table").waitFor();
  console.log(
    "Checked keyboard and mobile navigation, interactive samples, test detail, contact intent, failure, retry and local save.",
  );
} finally {
  await browser.close();
  if (errors.size) {
    console.error([...errors].join("\n"));
    process.exitCode = 1;
  }
}
