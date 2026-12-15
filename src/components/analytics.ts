// Public GA4 web stream ID. No credentials, form fields or identifiers go in events.
const measurementId = "G-06S5HEGDGR";
export const consentKey = "rift_analytics_v1";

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

export function readConsent(): Choice | null {
  try {
    const saved = localStorage.getItem(consentKey);
    return saved === "accepted" || saved === "declined" ? saved : null;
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
  if (choice !== "accepted") {
    if (enabled || choice === "declined") stop();
    return;
  }
  if (enabled) return;
  enabled = true;
  Reflect.set(window, "ga-disable-" + measurementId, false);
  window.gtag ??= tag;
  const config = {
    send_page_view: false,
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
    page_title: document.title,
  });
  previousPage = page;
}

export function trackAccess(kind: "waitlist" | "project") {
  if (!enabled || !previousPage) return;
  window.gtag?.("event", kind === "waitlist" ? "sign_up" : "generate_lead", {
    send_to: measurementId,
    page_location: previousPage,
    page_referrer: referrer(),
    page_title: document.title,
  });
}
