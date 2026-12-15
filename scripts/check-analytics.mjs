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
      return route.fulfill({ json: { ok: !fail, local: false }, status: fail ? 503 : 200 });
    }
    assert(["HEAD", "GET"].includes(route.request().method()));
    const response = await route.fetch({ url: loopback + url.pathname + url.search, maxRedirects: 0 });
    return route.fulfill({ response });
  });

  const page = await context.newPage();
  page.setDefaultTimeout(7000);
  const button = (name) => page.getByRole("button", { name, exact: true });
  const commands = () => page.evaluate(() => (window.dataLayer || []).map((entry) => Array.from(entry)));
  const events = async () => (await commands()).filter(([command]) => command === "event");
  const email = page.getByRole("textbox", { name: "Work email" });
  for (const hostname of [loopback, "https://rift.rhelo-bible.workers.dev"]) {
    await page.goto(hostname + "/");
    assert.equal(await button("Cookie settings").count(), 0);
  }
  await page.goto(site + "/?email=hidden-value&name=private#sample");
  await button("Decline").click();
  await page.reload();
  await button("Cookie settings").waitFor();
  assert.equal(await button("Allow analytics").count(), 0);
  assert.equal(tags.length, 0);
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
  assert.equal(config[1], id);
  assert.equal(config[2].send_page_view, false);
  assert.equal(config[2].allow_google_signals, false);
  assert.equal(config[2].allow_ad_personalization_signals, false);
  assert.deepEqual((await events()).map((e) => e[2].page_location), [site + "/"]);
  await email.fill("fixture@team.demo");
  await button("Join the waitlist").click();
  await page.getByText(/You’re on the list/).waitFor();
  await page.getByRole("link", { name: "Request a private evaluation" }).click();
  await page.waitForURL(site + "/contact/?intent=evaluation");
  await button("Request evaluation").waitFor();
  await email.fill("fixture@team.demo");
  await page.locator("textarea").fill("private project detail");
  fail = true;
  await button("Request evaluation").click();
  await page.getByRole("alert").waitFor();
  fail = false;
  await button("Request evaluation").click();
  await page.getByText("Request received").waitFor();
  await button("Make another request").click();
  await email.fill("test@example.invalid");
  await button("Request evaluation").click();
  await page.getByText("Request received").waitFor();
  assert.deepEqual((await events()).map((e) => e[1]), ["page_view", "sign_up", "page_view", "generate_lead"]);
  assert.equal((await events())[2][2].page_location, site + "/contact/");
  assert.doesNotMatch(JSON.stringify(await commands()), /team\.demo|@|private project|hidden-value|intent=|#sample/);
  await context.addCookies([{ name: "_ga", value: "temporary", url: site }]);
  await button("Cookie settings").click();
  await button("Decline").click();
  assert.equal(await page.evaluate((id) => window["ga-disable-" + id], id), true);
  assert.equal((await context.cookies()).some(({ name }) => name === "_ga"), false);
  await page.reload();
  await button("Cookie settings").waitFor();
  assert.equal(tags.length, 1);
  assert.deepEqual(await commands(), []);
  assert.deepEqual(unexpected, []);
  console.log("Verified consent, sanitized single page views, successful requests, test filtering and withdrawal.");
} finally {
  await browser.close();
}
