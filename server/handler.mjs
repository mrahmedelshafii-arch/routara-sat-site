// Request handler for the public inquiry intake endpoint.
// Dependencies are injected so the whole path can be tested without network,
// Supabase, or Cloudflare.

import { createHash } from "node:crypto";
import { validateInquiryPayload, ValidationError } from "./validate.mjs";

const JSON_HEADERS = { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" };

function clientIp(req, trustProxy) {
  if (trustProxy) {
    const forwarded = String(req.headers["x-forwarded-for"] ?? "").split(",")[0].trim();
    if (forwarded) return forwarded;
  }
  return req.socket?.remoteAddress ?? "unknown";
}

function hash(value, salt) {
  return createHash("sha256").update(`${salt}:${value ?? ""}`).digest("hex").slice(0, 32);
}

function readBody(req, limit) {
  return new Promise((resolve, reject) => {
    let size = 0;
    let settled = false;
    const chunks = [];
    req.on("data", (chunk) => {
      if (settled) return; // keep draining so the 413 response can still be delivered
      size += chunk.length;
      if (size > limit) {
        settled = true;
        chunks.length = 0;
        reject(Object.assign(new Error("body-too-large"), { code: "body-too-large" }));
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => {
      if (settled) return;
      settled = true;
      resolve(Buffer.concat(chunks).toString("utf8"));
    });
    req.on("error", (error) => {
      if (settled) return;
      settled = true;
      reject(error);
    });
  });
}

export function createInquiryHandler({ config, verifier, store, limiter, contactLimiter, logger = console, now = Date.now }) {
  function send(res, status, body, extraHeaders = {}) {
    const payload = JSON.stringify(body);
    res.writeHead(status, { ...JSON_HEADERS, "Content-Length": Buffer.byteLength(payload), ...extraHeaders });
    res.end(payload);
  }

  function corsHeaders(origin) {
    return {
      "Access-Control-Allow-Origin": origin,
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Accept",
      "Access-Control-Max-Age": "600",
      Vary: "Origin",
    };
  }

  return async function handle(req, res) {
    const startedAt = now();
    const path = (req.url ?? "/").split("?")[0];
    const origin = req.headers.origin ? String(req.headers.origin).replace(/\/+$/, "") : "";

    if (path === "/health" && (req.method === "GET" || req.method === "HEAD")) {
      return send(res, 200, { status: "ok", intake: config.enabled ? "enabled" : "disabled" });
    }

    if (path !== "/api/inquiry") {
      return send(res, 404, { accepted: false, error: "not-found" });
    }

    if (req.method === "OPTIONS") {
      if (config.allowedOrigins.length && !config.allowedOrigins.includes(origin)) {
        return send(res, 403, { accepted: false, error: "origin-not-allowed" });
      }
      res.writeHead(204, corsHeaders(origin || config.allowedOrigins[0] || ""));
      return res.end();
    }

    if (req.method !== "POST") {
      return send(res, 405, { accepted: false, error: "method-not-allowed" }, { Allow: "POST, OPTIONS" });
    }

    if (!config.enabled) {
      logger.log?.(JSON.stringify({ event: "inquiry", outcome: "disabled", status: 503 }));
      return send(res, 503, { accepted: false, error: "intake-disabled" });
    }

    const headers = config.allowedOrigins.length ? corsHeaders(origin) : {};
    if (config.allowedOrigins.length && !config.allowedOrigins.includes(origin)) {
      logger.log?.(JSON.stringify({ event: "inquiry", outcome: "origin-rejected", status: 403, origin }));
      return send(res, 403, { accepted: false, error: "origin-not-allowed" }, headers);
    }

    const contentType = String(req.headers["content-type"] ?? "").toLowerCase();
    if (!contentType.startsWith("application/json")) {
      return send(res, 415, { accepted: false, error: "unsupported-media-type" }, headers);
    }

    const ip = clientIp(req, config.trustProxy);
    const ipLimit = limiter.check(`ip:${ip}`);
    if (!ipLimit.allowed) {
      logger.log?.(JSON.stringify({ event: "inquiry", outcome: "rate-limited", status: 429 }));
      return send(res, 429, { accepted: false, error: "rate-limited" }, { ...headers, "Retry-After": String(ipLimit.retryAfterSeconds) });
    }

    let raw;
    try {
      raw = await readBody(req, config.maxBodyBytes);
    } catch (error) {
      if (error?.code === "body-too-large") return send(res, 413, { accepted: false, error: "payload-too-large" }, headers);
      return send(res, 400, { accepted: false, error: "invalid-payload" }, headers);
    }

    let parsed;
    try {
      parsed = JSON.parse(raw);
    } catch {
      return send(res, 400, { accepted: false, error: "invalid-json" }, headers);
    }

    let inquiry;
    try {
      inquiry = validateInquiryPayload(parsed);
    } catch (error) {
      if (error instanceof ValidationError) {
        return send(res, 400, { accepted: false, error: error.code, field: error.field ?? null }, headers);
      }
      return send(res, 400, { accepted: false, error: "invalid-payload" }, headers);
    }

    if (contactLimiter) {
      const contactKey = hash(inquiry.email ?? inquiry.whatsapp ?? "", config.ipHashSalt);
      const contactLimit = contactLimiter.check(`contact:${contactKey}`);
      if (!contactLimit.allowed) {
        logger.log?.(JSON.stringify({ event: "inquiry", outcome: "contact-rate-limited", status: 429 }));
        return send(res, 429, { accepted: false, error: "rate-limited" }, { ...headers, "Retry-After": String(contactLimit.retryAfterSeconds) });
      }
    }

    let turnstile;
    try {
      turnstile = await verifier(inquiry.turnstileToken, ip);
    } catch {
      turnstile = { ok: false, reason: "verifier-error" };
    }
    if (!turnstile.ok) {
      logger.log?.(JSON.stringify({ event: "inquiry", outcome: "challenge-failed", status: 403, reason: turnstile.reason }));
      return send(res, 403, { accepted: false, error: "challenge-failed" }, headers);
    }

    try {
      const saved = await store.saveInquiry({
        inquiry,
        ipHash: hash(ip, config.ipHashSalt),
        userAgentHash: hash(String(req.headers["user-agent"] ?? ""), config.ipHashSalt),
        turnstile,
      });
      logger.log?.(JSON.stringify({ event: "inquiry", outcome: "accepted", status: 200, reference: saved.reference, durationMs: now() - startedAt }));
      return send(res, 200, { accepted: true, reference: saved.reference }, headers);
    } catch (error) {
      logger.error?.(JSON.stringify({ event: "inquiry", outcome: "store-failed", status: 502, message: String(error?.message ?? error).slice(0, 200) }));
      return send(res, 502, { accepted: false, error: "intake-unavailable" }, headers);
    }
  };
}
