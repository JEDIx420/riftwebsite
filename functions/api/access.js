const MAX_BYTES = 16 * 1024;
const LOCAL_HOSTS = new Set(["localhost", "127.0.0.1", "[::1]", "::1"]);
const UNAVAILABLE = "We couldn’t save your request. Please try again or email the team.";

function error(status, message, headers = {}) {
  return Response.json(
    { ok: false, error: message },
    { status, headers: { "Cache-Control": "no-store", ...headers } },
  );
}

function validEmail(email) {
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return false;
  const [name, domain] = email.split("@");
  return (
    name.length <= 64 &&
    !name.startsWith(".") &&
    !name.endsWith(".") &&
    !name.includes("..") &&
    !/[\u0000-\u001f<>(),:;\[\]\\"]/.test(name) &&
    domain.split(".").every((part) => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(part))
  );
}

export function onRequestGet() {
  return error(405, "Only POST requests are accepted.", { Allow: "POST" });
}

export async function onRequestPost({ request, env }) {
  if (request.method !== "POST") return onRequestGet();
  const url = new URL(request.url);
  const origin = request.headers.get("origin");
  if (origin && origin !== url.origin) return error(403, "Use the form on this site.");
  if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") {
    return error(415, "Please send the request as JSON.");
  }

  let data;
  try {
    // Bound the input even if the request arrives without a Content-Length.
    const reader = request.body?.getReader();
    if (!reader) return error(400, "Please provide your request details.");
    const bytes = new Uint8Array(MAX_BYTES);
    let size = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (size + value.length > MAX_BYTES) {
        await reader.cancel();
        return error(413, "Please shorten your request.");
      }
      bytes.set(value, size);
      size += value.length;
    }
    data = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes.subarray(0, size)));
  } catch {
    return error(400, "We couldn’t read your request.");
  }

  if (!data || typeof data !== "object" || Array.isArray(data)) {
    return error(400, "Please provide your request details.");
  }
  const { email, interest = "", message = "", website = "" } = data;
  if (website !== "") return error(400, "Please leave the website field empty.");
  if (typeof email !== "string" || !validEmail(email.trim())) {
    return error(400, "Enter a valid email address.");
  }
  if (typeof interest !== "string" || interest.length > 80) {
    return error(400, "Keep your area of interest to 80 characters or fewer.");
  }
  if (typeof message !== "string" || message.length > 1200) {
    return error(400, "Keep your message to 1,200 characters or fewer.");
  }

  if (typeof env?.RIFT_ACCESS?.put !== "function") return error(503, UNAVAILABLE);
  // Only a deliberate early-access request permits an invitation.
  // Never treat historical enquiries as a marketing list.
  const record = {
    purpose: interest.trim() === "Early access" ? "invitation" : "reply",
    noticeVersion: "rift-2026-12-15",
    email: email.trim(),
    interest: interest.trim(),
    message: message.trim(),
    createdAt: new Date().toISOString(),
  };
  try {
    await env.RIFT_ACCESS.put("request:" + crypto.randomUUID(), JSON.stringify(record), { expirationTtl: 365 * 86400 });
  } catch {
    return error(503, UNAVAILABLE);
  }
  return Response.json(
    { ok: true, local: LOCAL_HOSTS.has(url.hostname) },
    { headers: { "Cache-Control": "no-store" } },
  );
}
