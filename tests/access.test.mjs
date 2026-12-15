import assert from "node:assert/strict";
import test from "node:test";
import { onRequestGet, onRequestPost } from "../functions/api/access.js";

const email = "test+preview@example.invalid";
const local = "http://127.0.0.1:3000";
const noWrite = () => assert.fail("Invalid requests must not reach KV");

function submit(input, put = noWrite, origin = local, headers = {}) {
  const request = new Request(origin + "/api/access", {
    method: "POST",
    headers: { origin, "content-type": "application/json; charset=utf-8", ...headers },
    body: typeof input === "string" ? input : JSON.stringify(input),
  });
  return onRequestPost({ request, env: { RIFT_ACCESS: { put } } });
}

async function checkError(response, status) {
  const data = await response.json();
  assert.equal(response.status, status);
  assert.equal(data.ok, false);
  assert.ok(data.error);
  assert.ok(!data.error.includes(email));
}

test("stores only the submitted fields and timestamp behind opaque, unique keys", async () => {
  const writes = [];
  const put = async (key, value, options) => {
    assert.equal(options.expirationTtl, 365 * 86400);
    writes.push([key, JSON.parse(value)]);
  };
  for (let i = 0; i < 2; i++) {
    const res = await submit(
      {
        email: " " + email + " ",
        interest: " Billing ",
        message: " Hi ",
        website: "",
        extra: "ignored",
      },
      put,
    );
    assert.equal(res.status, 200);
    assert.equal(res.headers.get("cache-control"), "no-store");
    assert.deepEqual(await res.json(), { ok: true, local: true });
  }
  assert.equal(writes.length, 2);
  assert.notEqual(writes[0][0], writes[1][0]);
  for (const [key, record] of writes) {
    assert.match(key, /^request:[0-9a-f-]{36}$/);
    const { createdAt, ...form } = record;
    assert.equal(new Date(createdAt).toISOString(), createdAt);
    assert.deepEqual(form, { email, interest: "Billing", message: "Hi", purpose: "reply", noticeVersion: "rift-2026-12-15" });
  }
});

test("accepts the email alone and identifies only loopback preview hosts as local", async () => {
  for (const [origin, expected] of [
    [local, true],
    ["http://localhost:8788", true],
    ["http://[::1]:8788", true],
    ["https://localhost.example.invalid", false],
    ["https://riftwebsite.pages.dev", false],
  ]) {
    const res = await submit({ email }, async () => {}, origin);
    assert.deepEqual(await res.json(), { ok: true, local: expected });
  }
});

test("accepts the maximum field lengths", async () => {
  const res = await submit(
    { email, interest: "a".repeat(80), message: "b".repeat(1200) },
    async () => {},
  );
  assert.equal(res.status, 200);
});

test("rejects invalid bodies, emails and honeypot attempts", async () => {
  for (const input of [
    null,
    [],
    {},
    "not json",
    { email: 1 },
    { email: "abc" },
    { email: "alice@host" },
    { email: "a..b@host.invalid" },
    { email: "a@@host.invalid" },
    { email: "a@-host.invalid" },
    { email: "a b@host.invalid" },
    { email: "a".repeat(65) + "@host.invalid" },
    { email, interest: 3 },
    { email, interest: "a".repeat(81) },
    { email, message: [] },
    { email, message: "b".repeat(1201) },
    { email, website: "https://example.invalid" },
    { email, website: false },
  ])
    await checkError(await submit(input), 400);
});

test("rejects cross-origin, non-JSON and oversized submissions", async () => {
  await checkError(await submit({ email }, noWrite, local, { origin: "https://example.invalid" }), 403);
  await checkError(await submit({ email }, noWrite, local, { "content-type": "text/plain" }), 415);
  await checkError(await submit({ email, extra: "x".repeat(16384) }), 413);
});

test("never reports success if the binding is absent or the write fails", async () => {
  await checkError(await submit({ email }, null), 503);
  await checkError(
    await submit({ email }, async () => {
      await new Promise((resolve) => setImmediate(resolve));
      throw new Error("KV failed for " + email);
    }),
    503,
  );
});

test("GET is never a route for reading requests", async () => {
  const res = onRequestGet();
  assert.equal(res.headers.get("allow"), "POST");
  await checkError(res, 405);
});

test("only early access gets invitations, never other enquiries or client-supplied purposes", async () => {
  for (const interest of ["Early access", "Technical evaluation", "Investor enquiry", "General enquiry", ""]) {
    let record;
    const response = await submit({ email, interest, purpose: "invitation" }, async (_, value) => { record = JSON.parse(value); });
    assert.equal(response.status, 200);
    assert.equal(record.purpose, interest === "Early access" ? "invitation" : "reply");
  }
});
