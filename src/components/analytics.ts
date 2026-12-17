// Public GA4 web stream ID. No credentials, form fields or identifiers go in events.
const measurementId = "G-06S5HEGDGR";
export const consentKey = "rift_analytics_v1";
const notice = "analytics-2026-12-17";
const lifetime = 180 * 86400;

export function rememberConsent(choice: Choice) {
  const at = Date.now();
  localStorage.setItem(consentKey, JSON.stringify({ choice, notice, at, expires: at + lifetime * 1000 }));
}

type Choice = "accepted" | "declined";
type Tag = (...args: unknown[]) => void;
declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: Tag;
  }
}

let enabled = false;
let initialized = false;
let previousPage = "";

export function productionSite() {
  return (
    process.env.NODE_ENV === "production" &&
    ["https://rift.lt", "https://www.rift.lt"].includes(window.location.origin)
  );
}

export function privacySignal() {
  return (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;
}

export function readConsent(): Choice | null {
  if (privacySignal()) return "declined";
  try {
    const saved = JSON.parse(localStorage.getItem(consentKey) || "null");
    if (!saved || saved.notice !== notice || !Number.isFinite(saved.at) || saved.at > Date.now() ||
        saved.expires !== saved.at + lifetime * 1000 || saved.expires <= Date.now()) return null;
    return saved.choice === "accepted" || saved.choice === "declined" ? saved.choice : null;
  } catch {
    return null;
  }
}

function tag() {
  // gtag.js consumes the arguments object from each command.
  (window.dataLayer ??= []).push(arguments);
}

const adsOff = {
  ad_storage: "denied",
  ad_user_data: "denied",
  ad_personalization: "denied",
};

function referrer() {
  try {
    const url = new URL(document.referrer);
    // Don't retain search terms, private host names or full referral paths.
    if (url.protocol === "https:" && [
      "www.google.com", "www.google.co.in", "google.com", "www.bing.com", "duckduckgo.com",
      "eagleeyesystems.in", "opsflash.cloud", "github.com", "www.linkedin.com",
    ].includes(url.hostname)) return "https://" + url.hostname + "/";
  } catch {
    // Direct visit or no referrer.
  }
  return "";
}

// Attribute the first page seen with consent. Only known public codes can
// reach GA. Never pass query strings, search terms or click IDs to the tag.
function campaignCodes() {
  const params = new URLSearchParams(location.search);
  const code = (key: string, allowed: string[]) => {
    const values = params.getAll(key);
    return values.length === 1 ? allowed.find((v) => v === values[0].toLowerCase()) : undefined;
  };
  const source = code("utm_source", [
    "linkedin", "email", "partner", "newsletter", "sales", "eagleeye", "google", "bing", "rift", "opsflash",
  ]);
  const medium = code("utm_medium", ["referral", "social", "email", "outreach", "organic", "cpc"]);
  const name = code("utm_campaign", [
    "workflow-automation", "gtm-automation", "private-ai", "web-development", "workflow-pilot",
    "early-access", "technical-evaluation", "reconciliation",
  ]);
  const content = code("utm_content", [
    "demo", "assessment", "case-study", "calculator", "guide", "follow-up", "footer",
  ]);
  return {
    ...(source && { campaign_source: source }),
    ...(medium && { campaign_medium: medium }),
    ...(name && { campaign_name: name }),
    ...(content && { campaign_content: content }),
  };
}

function stop() {
  enabled = false;
  previousPage = "";
  Reflect.set(window, "ga-disable-" + measurementId, true);
  if (initialized) window.gtag?.("consent", "update", { ...adsOff, analytics_storage: "denied" });
  for (const name of ["_ga", "_ga_" + measurementId.slice(2)]) {
    for (const scope of ["", "; Domain=rift.lt"]) {
      document.cookie = name + "=; Max-Age=0; Path=/; Secure; SameSite=Lax" + scope;
    }
  }
}

// No requests to Google until explicit permission. Withdrawing permission
// disables this stream immediately and removes cookies at both host scopes.
export function applyConsent(choice: Choice | null) {
  if (!productionSite()) return;
  if (privacySignal() || choice !== "accepted") {
    stop();
    return;
  }
  if (enabled) return;
  enabled = true;
  Reflect.set(window, "ga-disable-" + measurementId, false);
  window.gtag ??= tag;
  const config = {
    send_page_view: false,
    cookie_expires: lifetime,
    cookie_update: false,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    page_location: "https://rift.lt/",
    page_referrer: referrer(),
    page_title: document.title,
  };
  if (!initialized) {
    window.gtag("consent", "default", { ...adsOff, analytics_storage: "denied" });
    // Some streams emit a page view at "js", before "config" runs.
    window.gtag("set", config);
    window.gtag("js", new Date());
  }
  window.gtag("consent", "update", { ...adsOff, analytics_storage: "granted" });
  if (!initialized) {
    initialized = true;
    window.gtag("config", measurementId, config);
    const script = document.createElement("script");
    script.async = true;
    script.referrerPolicy = "no-referrer";
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + measurementId;
    document.head.appendChild(script);
  }
}

export function trackPage() {
  if (!enabled) return;
  const link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) return;
  const canonical = new URL(link.href);
  if (
    canonical.origin !== "https://rift.lt" ||
    canonical.pathname !== location.pathname || !/^\/[a-z0-9/-]*$/.test(canonical.pathname)
  ) return;
  const page = canonical.origin + canonical.pathname;
  if (previousPage === page) return;
  window.gtag?.("event", "page_view", {
    send_to: measurementId,
    page_location: page,
    page_referrer: previousPage || referrer(),
    ...(!previousPage && campaignCodes()),
    page_title: document.title,
  });
  previousPage = page;
}

export type AccessForm = "waitlist" | "contact";

export function trackAccess(form: AccessForm, action: "lead_form_start" | "sign_up" | "generate_lead") {
  if (!enabled || !previousPage || !window.gtag) return false;
  try {
    window.gtag("event", action, {
      send_to: measurementId,
      form_name: form,
      page_location: previousPage,
      page_referrer: referrer(),
      page_title: document.title,
    });
    return true;
  } catch {
    // A blocked tag must never interfere with typing or submitting.
    return false;
  }
}

// Only named actions. Never include amounts, query strings or form contents.
export function trackInvestigation(action: "open_investigation" | "view_counterexample" | "request_settlement_pilot") {
  if (!enabled || !previousPage || !window.gtag) return;
  try {
    window.gtag("event", action, { send_to: measurementId, page_location: previousPage });
  } catch {
    // The example and enquiry must also work with analytics blocked.
  }
}
