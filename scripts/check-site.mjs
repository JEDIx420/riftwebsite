import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { chromium } from "playwright";

const local = "http://127.0.0.1:3000";
const axe = createRequire(import.meta.url).resolve("axe-core/axe.min.js");
const xml = await readFile("out/sitemap.xml", "utf8");
const pages = Array.from(
  xml.matchAll(/<loc>([^<]+)<\/loc>/g),
  (match) => new URL(match[1]),
);
const errors = new Set();
const fragments = new Map();
const hrefs = new Set();
const paths = new Set(pages.map((p) => p.pathname));
const titles = new Set();
assert.ok(pages.length > 0, "Empty sitemap");
assert.ok(paths.has("/agentic-reconciliation/"), "Agentic reconciliation missing from sitemap");

function check(ok, message) {
  if (!ok) errors.add(message);
}

const usageReport = JSON.parse(
  await readFile("public/examples/usage/report.json", "utf8"),
);

async function checkWalkthrough(page, path) {
  const main = page.getByRole("main");
  const press = (name) =>
    main.getByRole("button", { name, exact: true }).click();
  const select = (name) =>
    main.getByRole("radio", { name, exact: true }).check();

  if (path === "/agentic-reconciliation/") {
    const demo = main.locator("#fee-check");
    const rows = demo.locator("tbody tr");
    assert.match(await main.innerText(), /Cloud AI preview/i);
    assert.equal(await rows.count(), 2);
    await press("All 6 batches");
    assert.equal(await rows.count(), 6);
    assert.equal(await rows.filter({ hasText: "Fits gap" }).count(), 2);
    assert.equal(await rows.filter({ hasText: "Unchanged" }).count(), 3);
    assert.match(await rows.filter({ hasText: "Conflict" }).innerText(), /B103.*\$50\.00.*\$49\.00/);
    assert.match(await rows.last().innerText(), /−€12\.00/);
    assert.equal(await demo.getByRole("button", { name: "All 6 batches" }).getAttribute("aria-pressed"), "true");
    await press("Only the gaps");
    assert.equal(await rows.count(), 2);
    await press("All 6 batches");
    await main.locator("#study-method summary").click();
    const days = main.locator("#study-method tbody tr");
    assert.equal(await days.count(), 5);
    assert.equal((await days.locator("td:first-of-type").allTextContents()).reduce((sum,n) => sum + Number(n), 0), 1622);
    assert.match(await days.first().innerText(), /720\.43/);
    assert.match(await days.last().innerText(), /504\.59/);
    assert(await main.locator("#settlement-study dt").evaluateAll(nodes =>
      nodes.length === 3 && nodes.every(node => node.scrollWidth <= node.clientWidth + 1)
    ), "Settlement study figures must fit their column");
    for (const detail of await main.locator("#review-controls details").all()) {
      if (!(await detail.evaluate(node => node.open))) await detail.locator("summary").click();
      assert(await detail.evaluate(node => node.open));
    }
    assert.match(await main.innerText(), /cannot change payments/);
    assert.match(await main.innerText(), /simulated services/);
    assert.equal(await main.locator('a[href="/contact/?intent=payments"]').count(), 2);
  } else if (path === "/solutions/payments/") {
    const sample = main.locator("[data-payout]");
    assert.equal(await sample.locator("table").first().locator("tbody tr").count(), 6);
    await sample.locator("summary").click();
    const result = sample.locator("details tbody");
    assert.equal(await result.getByText("Fits gap").count(), 2);
    assert.equal(await result.getByText("Conflict").count(), 1);
    assert.match(await result.locator("tr").nth(2).innerText(), /B103.*50.00.*Conflict/);
    await press("B103 at $50");
    assert.equal(await result.getByText("Fits gap").count(), 3);
    assert.equal(await result.getByText("Unchanged").count(), 3);
    assert.equal(await result.getByText("Conflict").count(), 0);
    await sample.getByText(/ledger is .6.50 higher/).waitFor();
    await sample.getByText("On hold").waitFor();
    await press("B103 at $49");
    await sample.getByText(/fails on B103/).waitFor();
  } else if (path === "/product/") {
    const history = main.locator("#review-history");
    for (const status of ["On hold", "For review", "Signed", "Reopened"]) {
      assert.match(await history.locator('[aria-current=step]').innerText(), new RegExp(status));
      await press(status === "Reopened" ? "Start again" : "Next step");
    }
    assert.match(await history.locator('[aria-current=step]').innerText(), /On hold/);
  } else if (path.startsWith("/solutions/") && path !== "/solutions/") {
    const records = main.getByRole("group", { name: "Inspect sample records" });
    const heading = records.getByRole("heading");
    const ids = (await main.locator("table tbody th").allTextContents()).map(
      (id) => id.replace(/^#/, "Payment "),
    );
    let index = ids.indexOf(await heading.textContent());
    assert.ok(
      index >= 0 && ids.length > 1,
      path + " review must start on a sample row",
    );
    for (const [action, delta] of [
      ["Next check", 1],
      ["Previous check", -1],
    ]) {
      // Include wrapping in both directions on every use case.
      for (let i = 0; i < ids.length; i++) {
        await press(action);
        index = (index + delta + ids.length) % ids.length;
        await records
          .getByRole("heading", { name: ids[index], exact: true })
          .waitFor();
      }
    }
  }

  if (path === "/") {
    assert.match((await main.locator("h1").textContent()).replace(/\s+/g, " "), /AI-assisted reconciliation\. Mathematically verified\./);
    assert.equal(await main.locator('a[href="/agentic-reconciliation/"]').count(), 1);
    await press("Test the fee rule");
    await main.locator("#payout").getByText(/fails on B103/).waitFor();
    await press("Reset example");
    await main.locator("#payout").getByText(/ledger is .5.50 higher/).waitFor();
    const example = main.locator("#how-it-works rift-settlement");
    const status = example.locator(".rs-status");
    await status.filter({ hasText: "2 to review" }).waitFor();
    await example.getByRole("button", { name: "Inspect P002" }).click();
    assert.match(
      await example.locator(".rs-info").innerText(),
      /P002 is \$2.50 short/,
    );
    await example.locator("input").first().fill("12.50");
    assert.equal(await status.textContent(), "1 to review");
    await press("Load corrected export");
    await press("Sign sample close");
    assert.equal(await status.textContent(), "Demo signed");
    await example.locator("input").last().fill("");
    assert.equal(await status.textContent(), "1 to review");
    await example.getByRole("button", { name: "Reset", exact: true }).click();
    await press("Evidence");
    await main.getByText(/7,945,192 already balanced/).waitFor();
    await press("Exceptions");
    await main.getByText(/57 groups by absolute/).waitFor();
    await main.locator("#explanations button", { hasText: "Next" }).click();
    await main.getByText("5–8 of 57").waitFor();
    await press("Rule");
  }
  if (path === "/reconciliation-lab/") {
    const recheck = main.getByRole("group", {
      name: "Incremental comparison simulation",
    });
    const expect = async (pattern) =>
      recheck.locator("[aria-live]").filter({ hasText: pattern }).waitFor();
    await expect(/3,200 differences.*100 groups compared/);
    await press("Replace one file");
    await expect(/1 group to recheck.*99 results reusable/);
    await press("Recheck the group");
    await expect(/3,187 differences.*99 results reused/);
    await press("Start again");
    await expect(/3,200 differences/);
  }

  if (
    path === "/benchmarks/" ||
    path === "/insights/billion-records-on-a-laptop/"
  ) {
    const chart = main
      .getByRole("figure")
      .filter({ hasText: "Rift and checkpointed DuckDB" });
    for (const [label, values] of [
      ["One file changed", ["303 ms", "488 ms", "81.1 MiB", "35.2 MiB"]],
      [
        "Full comparison",
        ["3.263 s", "3.367 s", "15.68 s", "31.145 s", "103.6 MiB", "126.6 MiB"],
      ],
    ]) {
      await press(label);
      for (const value of values)
        await chart.getByText(value, { exact: true }).waitFor();
    }
  }

  if (path === "/reconciliation-lab/") {
    const simulation = main.locator("#simulate-out");
    assert.match(await simulation.textContent(), /Two changed lines/);
    await main.locator("#shift").fill("0");
    assert.match(await simulation.textContent(), /All three lines agree/);
    const comparison = main.locator("#compare-out");
    assert.match(await comparison.textContent(), /2 differences in cents/);
    await main
      .locator("#after")
      .fill(await main.locator("#before").inputValue());
    assert.match(await comparison.textContent(), /All records agree/);
    await main.locator("#balanced").fill("100");
    assert.match(
      await main.locator("#benchmark-out").textContent(),
      /Totals flagged 0 .* Line comparisons flagged 100/,
    );
  }

  if (path === "/solutions/cloud/") {
    const slider = main.getByRole("slider");
    await main.getByText("$6,000 over").waitFor();
    await slider.press("Home");
    await main.getByText("The storage charge matches the contract.").waitFor();
    await slider.press("End");
    await main.getByText("$15,000 over").waitFor();
  }

  if (path === "/product/") {
    const rule = main.locator("#agents");
    for (const [factor, matches] of [
      [10, 1],
      [100, 2],
    ]) {
      await press("Divide by " + factor);
      await rule
        .getByRole("status")
        .filter({ hasText: matches + " of 3" })
        .waitFor();
      assert.equal(
        await rule.getByRole("img", { name: "Matches rule" }).count(),
        matches,
      );
    }
  }

  if (path === "/security/") {
    const preview = main.locator("#report-access [aria-live] p");
    await select("One exception");
    await preview.filter({ hasText: /103.*tenant_id/ }).waitFor();
    await select("No details");
    await preview.filter({ hasText: /Nothing shared/ }).waitFor();
    assert.doesNotMatch(await preview.textContent(), /\d|\$/);
    await select("Summary");
    await preview.filter({ hasText: /3 lines/ }).waitFor();
    assert.doesNotMatch(await preview.textContent(), /103|\$/);
    await main.getByText("Explore optional AI access").click();
    const agent = main.locator("#agent-access");
    await agent.getByRole("radio", { name: "One exception" }).check();
    await agent
      .locator("[aria-live] p")
      .filter({ hasText: /103.*\$441/ })
      .waitFor();
    await agent.getByRole("radio", { name: "No AI" }).check();
    await agent
      .locator("[aria-live] p")
      .filter({ hasText: /Nothing shared/ })
      .waitFor();
  }

  if (path === "/licensing/") {
    const calc = main.locator("#calculator");
    const values = ["50", "30", "10", "60", "199", "100"];
    for (let i = 0; i < values.length; i++)
      await calc.locator("input").nth(i).fill(values[i]);
    await calc.getByText("$701.00 / month", { exact: true }).waitFor();
    await calc.locator("input").nth(2).fill("31");
    await calc.getByText("-$349.00 / month", { exact: true }).waitFor();
    await press("Clear calculator");
    const choice = main.locator("[aria-live]");
    for (const [label, destination] of [
      ["Deploy in production", "/contact/?intent=general"],
      ["Check an earlier release", "#earlier-releases"],
      ["Test Rift with my team", "/contact/?intent=evaluation"],
    ]) {
      await select(label);
      const href = await choice.getByRole("link").getAttribute("href");
      assert.equal(
        new URL(href, page.url()).href,
        new URL(destination, page.url()).href,
      );
    }
  }

  if (path === "/developers/") {
    // Exercise the manual fallback without touching the system clipboard.
    await page.evaluate(() => {
      Object.defineProperty(navigator, "clipboard", { value: undefined });
    });
    const manualCopy = async (name) => {
      await press(name);
      const text = await main
        .getByRole("textbox", { name: "Select and copy the code" })
        .inputValue();
      await press("Done");
      return text;
    };
    const status = main.locator("#manifest [role=status]");
    for (const [name, groups, code] of [
      ["No changes", 2, 0],
      ["One change", 1, 1],
      ["First run", 0, 0],
    ]) {
      await press(name);
      await status
        .filter({
          hasText: new RegExp(groups + " of 2 groups reused.*Exit " + code),
        })
        .waitFor();
      const file = code ? "updated.json" : "exports.json";
      assert.ok(
        (await manualCopy("Copy manifest command")).startsWith(
          "rift compare-manifest " + file + " --state ./exports.state",
        ),
      );
    }
    await press("updated.json");
    assert.equal(
      JSON.parse(await manualCopy("Copy manifest JSON")).target[1],
      "updated-b.parquet",
    );
    assert.match(
      await manualCopy("Copy pipeline"),
      /SystemExit\(run\.returncode\)/,
    );
    await press("Compare file to itself");
    await main.getByText(/All match.*Exit 0/).waitFor();
    assert.match(
      await manualCopy("Copy command"),
      /approved\.parquet approved\.parquet/,
    );
    await press("Compare with staged file");
    await main.getByText(/2 differences.*Exit 1/).waitFor();
    const command = await manualCopy("Copy command");
    assert.match(command, /approved\.parquet staged\.parquet/);
    assert.equal(await manualCopy("Copy comparison command"), command);
    for (const [name, field] of [
      ["Summary", "summary"],
      ["Changes", "discrepancies"],
    ]) {
      await press(name);
      const json = await manualCopy("Copy JSON");
      assert.equal(await main.locator("#report pre").textContent(), json);
      assert.deepEqual(JSON.parse(json), { [field]: usageReport[field] });
    }
    await press("Python");
    const script = await manualCopy("Copy script");
    assert.equal(await main.locator("#report pre").textContent(), script);
    assert.match(script, /SystemExit\(run\.returncode\)/);
  }
}

const browser = await chromium.launch({
  channel: process.env.PLAYWRIGHT_CHANNEL || "chrome",
});
try {
  async function crawl(width) {
    const page = await browser.newPage({
      viewport: { width, height: width > 900 ? 900 : 844 },
      reducedMotion: "reduce",
    });
    page.setDefaultTimeout(5000);
    page.on("pageerror", (e) => errors.add(e.message));
    page.on("response", (res) =>
      check(res.status() < 400, res.status() + " " + res.url()),
    );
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
          images: [...document.images].every(
            (i) => i.complete && i.naturalWidth,
          ),
        };
      });
      check(
        info.width <= width,
        path + " scrolls to " + info.width + " at " + width,
      );
      check(info.count === 1, path + " expected one page heading");
      check(
        info.canonical === url.href && info.og === url.href,
        path + " incorrect canonical or sharing URL",
      );
      check(info.images, path + " missing image");
      titles.add(info.title);
      fragments.set(path, info.ids);
      for (const href of info.hrefs)
        if (href.startsWith(local)) hrefs.add(href);
      if (
        path.startsWith("/solutions/") && path !== "/solutions/" && path !== "/solutions/payments/"
      ) {
        await page.getByRole("button", { name: "Compare records" }).click();
        await page
          .getByText(
            [
              "/solutions/usage/",
              "/solutions/charges/",
            ].includes(path)
              ? "2 items need review"
              : "1 item needs review",
          )
          .waitFor();
      }
      await checkWalkthrough(page, path);
      if (path === "/benchmarks/" || path === "/product/") {
        await page
          .locator("details")
          .evaluateAll((items) => items.forEach((item) => (item.open = true)));
      }
      check(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth,
        ),
        path + " expanded content overflows at " + width,
      );
      await page.addScriptTag({ path: axe });
      const violations = await page.evaluate(async () => {
        const result = await window.axe.run();
        return result.violations.map(
          (v) =>
            v.id +
            " " +
            v.nodes[0]?.target.join(" ") +
            " " +
            v.nodes[0]?.failureSummary?.slice(0, 190),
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
    if (hash)
      check(
        fragments.get(pathname)?.includes(hash.slice(1)),
        "Missing fragment " + href,
      );
  }
  console.log("Checked " + hrefs.size + " distinct local links.");
  const p = await browser.newPage({
    viewport: { width: 1440, height: 900 },
    reducedMotion: "reduce",
  });
  p.setDefaultTimeout(4800);
  await p.goto(local + "/");
  const button = (name) => p.getByRole("button", { name, exact: true });
  const link = (name) => p.getByRole("link", { name, exact: true }).first();
  await button("Solutions").focus();
  await p.keyboard.press("Enter");
  await link("All solutions").waitFor();
  await p.keyboard.press("Escape");
  assert.equal(
    await button("Solutions").getAttribute("aria-expanded"),
    "false",
  );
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
  // Leave ordinary scrolling available for readers who request reduced motion.
  await p.mouse.wheel(0, 97);
  await p.waitForFunction(() => window.scrollY > 0 && window.scrollY < 130);
  await p.evaluate(() => scrollTo(0, 0));
  for (const [width, height] of [
    [320, 568],
    [375, 667],
    [390, 844],
    [430, 932],
    [568, 320],
    [844, 390],
    [768, 1024],
    [1024, 1366],
    [960, 600],
    [1024, 600],
    [1100, 690],
    [1366, 768],
    [1920, 1080],
    [2560, 1080],
    [1440, 900],
  ]) {
    await p.setViewportSize({ width, height });
    const geometry = await p.evaluate(async () => {
      await new Promise((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(resolve)),
      );
      const hero = document.querySelector("main > section");
      const actions = hero.querySelectorAll("a.button");
      return {
        height: hero.offsetHeight,
        start: document.querySelector("#investigation").offsetTop,
        card: document.querySelector("#payout").getBoundingClientRect().top,
        table: document.querySelector("#payout table").getBoundingClientRect().bottom,
        end: actions[actions.length - 1].getBoundingClientRect().bottom,
        fits: [
          ...document.querySelectorAll("#performance [data-metric]"),
        ].every((link) => link.scrollWidth <= link.clientWidth + 1),
      };
    });
    assert.ok(geometry.height >= height, "Hero should fill the viewport");
    assert.equal(geometry.start, geometry.height, "Investigation directly follows hero");
    assert.ok(geometry.card < height, "First question starts in the first viewport");
    assert.ok(geometry.table <= geometry.height, "Keep all payout rows in hero");
    if (width > 970 && height > 675)
      assert.ok(geometry.height <= height + 10, "Desktop hero fits viewport");
    assert.ok(
      geometry.end < height,
      "Hero action outside viewport at " + width,
    );
    assert.ok(geometry.fits, "Metric extends beyond its link at " + width);
  }
  await p.emulateMedia({ reducedMotion: "no-preference" });
  await p.mouse.move(600, 370);
  await p.mouse.wheel(0, 100);
  const atMetrics = () =>
    Math.abs(
      document.querySelector("#investigation").getBoundingClientRect().top -
        document.querySelector("header").offsetHeight,
    ) < 1;
  await p.waitForFunction(atMetrics);
  await p.mouse.wheel(0, -100);
  await p.waitForFunction(() => window.scrollY === 0);
  const metrics = p.locator("#performance [data-metric]");
  assert.equal(await metrics.count(), 2);
  for (const metric of await metrics.all()) {
    await metric.hover();
    await p.waitForFunction(() => {
      const glyph = document.querySelector("[data-metric]:hover [data-glyph]");
      return glyph && getComputedStyle(glyph).transform !== "none";
    });
  }
  await p.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
  const phone = await browser.newPage({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  });
  phone.setDefaultTimeout(4800);
  await phone.goto(local);
  await phone.waitForSelector("canvas[data-running]");
  const touch = await phone.context().newCDPSession(phone);
  const finger = (type, y) =>
    touch.send("Input.dispatchTouchEvent", {
      type,
      touchPoints: y ? [{ x: 118, y }] : [],
    });
  await finger("touchStart", 645);
  for (const y of [610, 555, 490, 405]) await finger("touchMove", y);
  await finger("touchEnd");
  await phone.waitForFunction(() => {
    const top = document.querySelector("#payout").getBoundingClientRect().top;
    return Math.abs(top - document.querySelector("header").offsetHeight - 24) <= 1;
  });
  await phone.close();
  console.log(
    "Checked the hero at 15 screen sizes, wheel and touch navigation, reduced motion and both animated metrics.",
  );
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
    await canvas.evaluate((c) =>
      c.scrollIntoView({ block: "center", behavior: "instant" }),
    );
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
    assert.ok(
      paused === (await picture()),
      `${name} animation changed while paused`,
    );
    await play.click();
    await pause.waitFor();
    await waitForMotion(paused);
  }
  await p.emulateMedia({ reducedMotion: "reduce" });
  await checkReducedMotion();
  const schema = JSON.parse(
    await p.locator('script[type="application/ld+json"]').textContent(),
  );
  assert.equal(schema.url, pages[0].origin + "/");
  assert.equal(schema.publisher.url, "https://eagleeyesystems.in/");
  await link("See how Rift works").click();
  await p.locator("#how-it-works .rs-info").waitFor();
  await p.goto(local + "/reconciliation-lab/#delivery-review");
  const files = p.getByRole("group", { name: "Choose a customer file" });
  const matches = files.getByRole("button", { name: /, match$/ });
  await button("Totals only").click();
  await button("Customer 4, match").waitFor();
  assert.equal(await matches.count(), 10);
  await button("Every line").click();
  await button("Customer 4, review").waitFor();
  assert.equal(await matches.count(), 4);
  assert.equal(
    await files.getByRole("button", { name: /, review$/ }).count(),
    6,
  );
  await button("Customer 8, review").click();
  await p.getByText(/100 expected IDs disappeared/).waitFor();
  await button("Customer 0, match").click();
  await p.getByText(/All 10 million lines match/).waitFor();
  await p.goto(local + "/#early-access");
  await p.waitForURL(local + "/#early-access");
  await p
    .getByRole("textbox", { name: "Work email" })
    .fill("local-waitlist@example.invalid");
  await button("Join the waitlist").click();
  await p.getByText("Saved in this local preview.", { exact: false }).waitFor();
  console.log(
    "Checked day and dusk motion controls, reduced motion, customer file replay, publisher data and homepage signup.",
  );
  await p.goto(local + "/reconciliation-lab/#delivery-review");
  for (const [name, expected] of [
    ["Billing", "1 item"],
    ["Migrations", "1 item"],
    ["Payments", "2 items"],
  ]) {
    await button(name).click();
    await button("Compare records").click();
    await p.getByText(expected, { exact: false }).first().waitFor();
    await button("Reset example").click();
  }
  await p.setViewportSize({ width: 375, height: 800 });
  await button("Open menu").click();
  await button("Product").click();
  await p.locator('nav a[href="/agentic-reconciliation/"]').click();
  await p.waitForURL(local + "/agentic-reconciliation/");
  await button("All 6 batches").click();
  await p.locator("#fee-check").getByText("Conflict").waitFor();
  await button("Open menu").click();
  await button("Solutions").click();
  await link("Payment settlements").click();
  await p.waitForURL(local + "/solutions/payments/");
  await button("B103 at $50").click();
  await p.getByText(/All 3 gaps fit/).waitFor();
  await p.locator("main .closing a").click();
  await p.waitForURL(local + "/contact/?intent=payments");
  await button("Request a settlement pilot").waitFor();
  assert.equal(await p.getByRole("combobox").inputValue(), "Payment settlements");
  await p.locator("input[name=email]").fill("local-test@example.invalid");
  await button("Request a settlement pilot").click();
  await p.getByText("Saved in this local preview").waitFor();
  for (const plan of ["Professional", "Business", "Enterprise"]) {
    await p.goto(local + "/licensing/");
    await link("Discuss " + plan).click();
    await button("Discuss " + plan).waitFor();
    assert.equal(await p.getByRole("combobox").inputValue(), "Payment settlements · " + plan);
  }
  await p.goto(local + "/developers/");
  await link("request access").click();
  await p.waitForURL(local + "/contact/?intent=evaluation");
  assert.equal(
    await p.getByRole("combobox").inputValue(),
    "Technical evaluation",
  );
  await p
    .getByRole("textbox", { name: "Work email" })
    .fill("local-test@example.invalid");
  await p.route("**/api/access", (r) => r.abort());
  await button("Request a pilot").click();
  await p.getByRole("alert").waitFor();
  assert.equal(
    await p.getByRole("textbox", { name: "Work email" }).inputValue(),
    "local-test@example.invalid",
  );
  await p.unroute("**/api/access");
  await button("Request a pilot").click();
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
