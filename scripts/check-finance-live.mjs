// Public read-only release verification. No requests are submitted.
import { chromium } from "playwright";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
const b = await chromium.launch({
  channel: process.env.PLAYWRIGHT_CHANNEL || "chrome",
});
try {
  const p = await b.newPage({
    reducedMotion: "reduce",
    viewport: { width: 1366, height: 820 },
  });
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.setDefaultTimeout(16000);
  await p.route("**/*", (r) =>
    r.request().method() !== "GET" ||
    !["rift.lt", "www.rift.lt"].includes(new URL(r.request().url()).hostname)
      ? r.abort()
      : r.continue(),
  );
  for (const host of ["https://rift.lt", "https://www.rift.lt"]) {
    const resp = await p.goto(host + "/");
    assert.equal(resp.status(), 200);
    await p.locator("#how-it-works .rs-status").waitFor();
    assert.match(await p.innerText("h1"), /Can you sign off/);
    await p.locator("#payout").getByRole("button", { name: "Test the fee rule" }).click();
    await p.locator("#payout").getByText(/fails on B103/).waitFor();
    console.log(host, "verified finance release and Rust sample");
  }
  await p.goto("https://rift.lt/#how-it-works");
  const panel = p.locator("#how-it-works");
  await panel.locator(".rs-status").waitFor();
  assert.equal(await panel.locator(".rs-status").innerText(), "2 to review");
  assert.match(
    await panel.locator("tfoot").innerText(),
    /\$32.50.*\$32.50.*\$0.00/,
  );
  await panel.locator("input").first().fill("12.50");
  assert.equal(await panel.locator(".rs-status").innerText(), "1 to review");
  await panel.locator("[data-act=fix]").click();
  await panel.locator("[data-act=fix]").click();
  assert.equal(await panel.locator(".rs-status").innerText(), "Demo signed");
  await panel.locator("input").last().fill("");
  assert.equal(await panel.locator(".rs-status").innerText(), "1 to review");
  await p.getByRole("button", { name: "Exceptions", exact: true }).click();
  await p.getByText(/57 groups by absolute/).waitFor();
  await p.setViewportSize({ width: 390, height: 844 });
  await p.goto("https://rift.lt/licensing/#calculator");
  for (const [i, value] of ["50", "30", "10", "60", "199", "100"].entries())
    await p.locator("#calculator input").nth(i).fill(value);
  await p.getByText("$701.00 / month", { exact: true }).waitFor();
  assert(
    await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
  );
  await p
    .locator("#pricing")
    .getByRole("link", { name: "Request a settlement pilot" })
    .click();
  await p.waitForURL("https://rift.lt/contact/?intent=payments");
  await p.waitForFunction(
    () => document.querySelector("select")?.value === "Payment settlements",
  );
  for (const [route, expected] of [
    ["solutions/payments/", "The rule fits both gaps"],
    ["security/#model-access", "Cloud AI"],
    ["insights/reconcile-payouts-to-bank-deposits/", "Match both bank lines"],
    ["product/", "Payment operations checks the evidence"],
    ["benchmarks/#wide", "one-cent exception"],
    ["developers/#local-api", "POST /api/v1/reconcile"],
    ["solutions/", "Did every payment"],
  ]) {
    await p.goto("https://rift.lt/" + route);
    assert((await p.locator("main").innerText()).includes(expected), route);
  }
  await p.goto("https://rift.lt/solutions/payments/");
  await p.getByRole("button", { name: "B103 at $50" }).click();
  await p.getByText(/All 3 gaps fit/).waitFor();
  await p.locator("#payout summary").click();
  assert.equal(await p.locator("#payout details").getByText("Fits gap").count(), 3);
  await p.getByRole("button", { name: "B103 at $49" }).click();
  await p.locator("#payout details").getByText("Conflict").waitFor();
  await p.goto("https://rift.lt/product/");
  for (const stage of ["For review", "Signed", "Reopened"]) {
    await p.getByRole("button", { name: "Next step" }).click();
    await p.locator("#review-history [aria-current=step]").filter({ hasText: stage }).waitFor();
  }
  for (const f of [
    "examples/split-payout.csv",
    "desk/settle.wasm",
    "desk/sample.mjs",
    "examples/settlement-evidence.json",
    "examples/settlement.json",
    "examples/settlement-right.csv",
    "examples/settlement-left.csv",
  ]) {
    const response = await p.request.get("https://rift.lt/" + f);
    assert.equal(response.status(), 200);
    assert(
      (await response.body()).equals(await readFile("public/" + f)),
      f + " drift",
    );
  }
  assert.deepEqual(errors, []);
  console.log(
    "PASS live exercise, sign-off and reopen, residuals, ROI, contact routing, product, results, API, solutions and seven byte-verified assets. No lead submitted.",
  );
} finally {
  await b.close();
}
