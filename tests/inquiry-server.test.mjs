import assert from "node:assert/strict";
import { createServer } from "node:http";
import { test } from "node:test";

import { createInquiryHandler } from "../server/handler.mjs";
import { createRateLimiter } from "../server/rate-limit.mjs";
import { validateInquiryPayload } from "../server/validate.mjs";

const silentLogger = { log() {}, error() {} };

const validPayload = {
  parentName: "Mona Hassan",
  preferredContactMethod: "whatsapp",
  whatsapp: "+20 100 123 4567",
  studentGrade: "grade11",
  targetScoreBand: "1200-1399",
  intendedTestWindow: "december2026",
  consentToContact: true,
  privacyNoticeVersion: "2026-08",
  turnstileToken: "token-abc",
};

function baseConfig(overrides = {}) {
  return {
    enabled: true,
    allowedOrigins: ["https://routara.example"],
    turnstileSecretKey: "test-secret",
    turnstileHostnames: [],
    supabaseUrl: "https://example.supabase.co",
    supabaseServiceRoleKey: "service-role",
    ipHashSalt: "salt",
    maxBodyBytes: 4096,
    rateLimitMax: 5,
    rateLimitWindowMs: 600000,
    trustProxy: true,
    ...overrides,
  };
}

function makeStore() {
  const calls = [];
  return {
    calls,
    async saveInquiry(input) {
      calls.push(input);
      return { id: "11111111-2222-3333-4444-555555555555", reference: "11111111" };
    },
  };
}

async function withServer({ config = baseConfig(), verifier, store = makeStore(), limiter } = {}, run) {
  const handler = createInquiryHandler({
    config,
    verifier: verifier ?? (async () => ({ ok: true, hostname: "routara.example" })),
    store,
    limiter: limiter ?? createRateLimiter({ windowMs: 600000, max: 100 }),
    logger: silentLogger,
  });
  const server = createServer((req, res) => handler(req, res));
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address();
  const base = `http://127.0.0.1:${port}`;
  try {
    return await run(base, store);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
}

function post(base, body, { origin = "https://routara.example", contentType = "application/json", raw } = {}) {
  return fetch(`${base}/api/inquiry`, {
    method: "POST",
    headers: { "Content-Type": contentType, Origin: origin },
    body: raw ?? JSON.stringify(body),
  });
}

test("health check reports intake state without secrets", async () => {
  await withServer({}, async (base) => {
    const response = await fetch(`${base}/health`);
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { status: "ok", intake: "enabled" });
  });
});

test("disabled intake refuses submissions", async () => {
  await withServer({ config: baseConfig({ enabled: false }) }, async (base) => {
    const response = await post(base, validPayload);
    assert.equal(response.status, 503);
    assert.equal((await response.json()).error, "intake-disabled");
  });
});

test("a foreign origin is refused", async () => {
  await withServer({}, async (base) => {
    const response = await post(base, validPayload, { origin: "https://evil.example" });
    assert.equal(response.status, 403);
    assert.equal((await response.json()).error, "origin-not-allowed");
  });
});

test("preflight from the allowed origin returns CORS headers", async () => {
  await withServer({}, async (base) => {
    const response = await fetch(`${base}/api/inquiry`, {
      method: "OPTIONS",
      headers: { Origin: "https://routara.example" },
    });
    assert.equal(response.status, 204);
    assert.equal(response.headers.get("access-control-allow-origin"), "https://routara.example");
    assert.match(response.headers.get("access-control-allow-methods"), /POST/);
  });
});

test("non-JSON content type is refused", async () => {
  await withServer({}, async (base) => {
    const response = await post(base, validPayload, { contentType: "text/plain" });
    assert.equal(response.status, 415);
  });
});

test("malformed JSON is refused", async () => {
  await withServer({}, async (base) => {
    const response = await post(base, null, { raw: "{not json" });
    assert.equal(response.status, 400);
    assert.equal((await response.json()).error, "invalid-json");
  });
});

test("an oversized body is refused", async () => {
  await withServer({ config: baseConfig({ maxBodyBytes: 120 }) }, async (base) => {
    const response = await post(base, { ...validPayload, parentName: "x".repeat(400) });
    assert.equal(response.status, 413);
  });
});

test("missing consent is refused before any write", async () => {
  await withServer({}, async (base, store) => {
    const response = await post(base, { ...validPayload, consentToContact: false });
    assert.equal(response.status, 400);
    assert.equal((await response.json()).error, "consent-required");
    assert.equal(store.calls.length, 0);
  });
});

test("a bad email for an email-preferred inquiry is refused", async () => {
  await withServer({}, async (base) => {
    const response = await post(base, { ...validPayload, preferredContactMethod: "email", email: "nope" });
    assert.equal(response.status, 400);
    assert.equal((await response.json()).error, "email-invalid");
  });
});

test("a failed anti-spam challenge blocks the write", async () => {
  await withServer({ verifier: async () => ({ ok: false, reason: "challenge-failed" }) }, async (base, store) => {
    const response = await post(base, validPayload);
    assert.equal(response.status, 403);
    assert.equal((await response.json()).error, "challenge-failed");
    assert.equal(store.calls.length, 0);
  });
});

test("a valid inquiry is stored once and acknowledged with a reference", async () => {
  await withServer({}, async (base, store) => {
    const response = await post(base, validPayload);
    assert.equal(response.status, 200);
    const body = await response.json();
    assert.equal(body.accepted, true);
    assert.equal(body.reference, "11111111");
    assert.equal(store.calls.length, 1);
    const saved = store.calls[0].inquiry;
    assert.equal(saved.parentName, "Mona Hassan");
    assert.equal(saved.turnstileToken, "token-abc");
    assert.match(store.calls[0].ipHash, /^[0-9a-f]{32}$/);
    assert.doesNotMatch(store.calls[0].ipHash, /127\.0\.0\.1/);
  });
});

test("a storage failure returns a retryable error, not a false success", async () => {
  const failing = { async saveInquiry() { throw new Error("supabase-500"); } };
  await withServer({ store: failing }, async (base) => {
    const response = await post(base, validPayload);
    assert.equal(response.status, 502);
    assert.equal((await response.json()).error, "intake-unavailable");
  });
});

test("repeated submissions from one address are rate limited", async () => {
  const limiter = createRateLimiter({ windowMs: 600000, max: 2 });
  await withServer({ limiter }, async (base) => {
    assert.equal((await post(base, validPayload)).status, 200);
    assert.equal((await post(base, validPayload)).status, 200);
    const third = await post(base, validPayload);
    assert.equal(third.status, 429);
    assert.ok(third.headers.get("retry-after"));
  });
});

test("payload validation rejects unknown grades and missing fields", () => {
  assert.throws(() => validateInquiryPayload({ ...validPayload, studentGrade: "grade9" }), /grade-invalid/);
  assert.throws(() => validateInquiryPayload({ ...validPayload, targetScoreBand: "" }), /target-score-invalid/);
  assert.throws(() => validateInquiryPayload({ ...validPayload, turnstileToken: "" }), /challenge-missing/);
  const cleaned = validateInquiryPayload({ ...validPayload, parentName: "  Mona   Hassan  ", email: "" });
  assert.equal(cleaned.parentName, "Mona Hassan");
  assert.equal(cleaned.email, null);
});
