// Run after npm run preview. Chrome sees the production hostname, but all
// assets come from loopback and neither Google nor the access API is contacted.
import assert from "node:assert/strict";
import { chromium } from "playwright";

const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL || "chrome" });
const loopback = "http://127.0.0.1:3000";
const site = "https://rift.lt";
try {
  const context = await browser.newContext({
    serviceWorkers: "block",
    reducedMotion: "reduce",
    viewport: { width: 390, height: 844 },
  });
  const tags = [];
  const unexpected = [];
  let fail = false;
  let preview = false;
  await context.route("**/*", async (route) => {
    const url = new URL(route.request().url());
    if (url.origin === "https://www.googletagmanager.com" && url.pathname === "/gtag/js") {
      tags.push(url.searchParams.get("id"));
      return route.fulfill({ contentType: "application/javascript", body: "/* local fixture */" });
    }
    if (![loopback, site, "https://www.rift.lt", "https://rift.rhelo-bible.workers.dev"].includes(url.origin)) {
      unexpected.push(url.hostname);
      return route.abort();
    }
    if (url.pathname === "/api/access") {
      return route.fulfill({ json: { ok: !fail, local: preview }, status: fail ? 503 : 200 });
    }
    assert(["HEAD", "GET"].includes(route.request().method()));
    const response = await route.fetch({ url: loopback + url.pathname + url.search, maxRedirects: 0 });
    return route.fulfill({ response });
  });

  const page = await context.newPage();
  page.setDefaultTimeout(30000);
  const button = (name) => page.getByRole("button", { name, exact: true });
  const commands = () => page.evaluate(() => (window.dataLayer || []).map((entry) => Array.from(entry)));
  const events = async () => (await commands()).filter(([command]) => command === "event");
  const email = page.getByRole("textbox", { name: "Work email" });
  for (const hostname of [loopback, "https://rift.rhelo-bible.workers.dev"]) {
    await page.goto(hostname + "/");
    assert.equal(await button("Cookie settings").count(), 0);
  }
  const launch = "?utm_source=LinkedIn&utm_medium=social&utm_campaign=early-access&utm_content=demo";
  await page.goto(site + "/" + launch + "&email=hidden-value&utm_term=private&gclid=secret#sample");
  await button("Decline").click();
  const choice = await page.evaluate(() => JSON.parse(localStorage.getItem("rift_analytics_v1")));
  assert.equal(choice.choice, "declined");
  assert.equal(choice.notice, "analytics-2026-12-17");
  assert.equal(choice.expires - choice.at, 180 * 86400 * 1000);
  await page.reload();
  await button("Cookie settings").waitFor();
  assert.equal(await button("Allow analytics").count(), 0);
  assert.equal(tags.length, 0);
  await email.fill("no-consent@team.demo");
  assert.deepEqual(await commands(), []);
  await button("Cookie settings").click();
  await button("Allow analytics").click();
  await page.waitForLoadState("networkidle");
  assert.equal(tags.length, 1);
  const id = tags[0];
  assert.match(id, /^G-[A-Z0-9]+$/);
  const initial = await commands();
  assert.deepEqual(initial.map(([type]) => type), ["consent", "set", "js", "consent", "config", "event"]);
  const [defaults, settings, , grant, config, view] = initial;
  assert.equal(defaults[1], "default");
  assert.equal(defaults[2].analytics_storage, "denied");
  assert.equal(grant[1], "update");
  assert.equal(grant[2].analytics_storage, "granted");
  assert.deepEqual(settings[1], config[2]);
  assert.equal(settings[1].page_location, site + "/");
  assert.equal(settings[1].page_referrer, "");
  assert.equal(settings[1].page_title, await page.title());
  assert.equal(view[1], "page_view");
  assert.equal(view[2].campaign_source, "linkedin");
  assert.equal(view[2].campaign_medium, "social");
  assert.equal(view[2].campaign_name, "early-access");
  assert.equal(view[2].campaign_content, "demo");
  assert.equal(config[1], id);
  assert.equal(config[2].send_page_view, false);
  assert.equal(config[2].allow_google_signals, false);
  assert.equal(config[2].allow_ad_personalization_signals, false);
  assert.deepEqual((await events()).map((e) => e[2].page_location), [site + "/"]);
  await email.focus();
  await email.dispatchEvent("input");
  assert.equal((await events()).length, 1);
  await email.fill("fixture@team.demo");
  await email.fill("second@team.demo");
  assert.equal((await events()).length, 2);
  await button("Join the waitlist").click();
  await page.getByText(/You’re on the list/).waitFor();
  await page.locator("#early-access").getByRole("link", { name: "Request a pilot" }).click();
  await page.waitForURL(site + "/contact/?intent=payments");
  await button("Request a settlement pilot").waitFor();
  await email.fill("fixture@team.demo");
  await page.locator("textarea").fill("private project detail");
  fail = true;
  await button("Request a settlement pilot").click();
  await page.locator("form").getByRole("alert").waitFor();
  assert.deepEqual((await events()).map((e) => e[1]), [
    "page_view", "lead_form_start", "sign_up", "page_view", "lead_form_start",
  ]);
  fail = false;
  await button("Request a settlement pilot").click();
  await page.getByText("Request received").waitFor();
  await button("Make another request").click();
  await email.fill("test@example.invalid");
  await button("Request a settlement pilot").click();
  await page.getByText("Request received").waitFor();
  assert.deepEqual((await events()).map((e) => [e[1], e[2].form_name]), [
    ["page_view", undefined],
    ["lead_form_start", "waitlist"],
    ["sign_up", "waitlist"],
    ["page_view", undefined],
    ["lead_form_start", "contact"],
    ["generate_lead", "contact"],
    ["request_settlement_pilot", undefined],
    ["lead_form_start", "contact"],
  ]);
  assert.equal((await events())[3][2].page_location, site + "/contact/");
  assert.equal((await events())[3][2].campaign_source, undefined);
  assert.doesNotMatch(JSON.stringify(await commands()), /team\.demo|@|private|hidden-value|intent=|#sample|secret|utm_/);
  await page.goto(site + "/");
  await button("Test the fee rule").click();
  await page.getByRole("link", { name: /See all six batches/ }).click();
  await page.waitForURL(site + "/solutions/payments/");
  await button("B103 at $50").click();
  await button("B103 at $49").click();
  assert.deepEqual((await events()).map(e => e[1]), [
    "page_view", "view_counterexample", "open_investigation", "page_view", "view_counterexample"
  ]);
  assert.doesNotMatch(JSON.stringify(await commands()), /B10[123]|49\.00|50\.00|5\.50|team.demo/);
  await page.goto(site + "/contact/?intent=investor&utm_source=linkedin&utm_source=email" +
    "&utm_medium=secret&utm_campaign=private%40team.demo&utm_content=hidden-value");
  await button("Cookie settings").waitFor();
  await email.fill("fixture@team.demo");
  await button("Send enquiry").click();
  await page.getByText("Request received").waitFor();
  assert.deepEqual((await events()).map((e) => e[1]), ["page_view"]);
  assert.doesNotMatch(JSON.stringify(await commands()), /campaign_|secret|private|hidden-value|@/);
  await page.goto(site + "/contact/?intent=general");
  await button("Cookie settings").waitFor();
  preview = true;
  await email.fill("fixture@team.demo");
  await button("Send enquiry").click();
  await page.getByText("Saved in this local preview").waitFor();
  assert.deepEqual((await events()).map((e) => e[1]), ["page_view", "lead_form_start"]);
  await button("Make another request").click();
  preview = false;
  await context.addCookies([{ name: "_ga", value: "temporary", url: site }]);
  await button("Cookie settings").click();
  await button("Decline").click();
  assert.equal(await page.evaluate((id) => window["ga-disable-" + id], id), true);
  assert.equal((await context.cookies()).some(({ name }) => name === "_ga"), false);
  await email.fill("withdrawn@team.demo");
  await button("Send enquiry").click();
  await page.getByText("Request received").waitFor();
  assert.deepEqual((await events()).map((e) => e[1]), ["page_view", "lead_form_start"]);
  await page.reload();
  await button("Cookie settings").waitFor();
  assert.equal(tags.length, 4);
  assert.deepEqual(await commands(), []);
  assert.deepEqual(unexpected, []);
  // An opt-out signal takes precedence over a previously saved opt-in.
  await page.evaluate(() => {
    const saved = JSON.parse(localStorage.getItem("rift_analytics_v1"));
    localStorage.setItem("rift_analytics_v1", JSON.stringify({ ...saved, choice: "accepted" }));
  });
  await page.addInitScript(() => Object.defineProperty(navigator, "globalPrivacyControl", { value: true }));
  await page.reload();
  await button("Cookie settings").click();
  assert.equal(await button("Allow analytics").count(), 0);
  await button("Keep analytics off").click();
  // Let the last page's prefetched resources finish on loopback before disposal.
  await page.waitForLoadState("networkidle");
  assert.equal(tags.length, 4);
  assert.deepEqual(await commands(), []);
  assert.deepEqual(unexpected, []);
  await page.close();
  await context.unrouteAll({ behavior: "wait" });
  console.log("Verified consent, GPC, safe campaign attribution, form starts, confirmed conversions, exclusions and withdrawal.");
} finally {
  await browser.close();
}
