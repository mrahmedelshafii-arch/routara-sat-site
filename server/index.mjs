// Bootstrap for the independent Routara inquiry intake server.
// Deploy separately from the static public site. Nothing here runs until the
// owner sets the environment variables described in INQUIRY_ENDPOINT.md.

import { createServer } from "node:http";
import { readConfig } from "./config.mjs";
import { createInquiryHandler } from "./handler.mjs";
import { createRateLimiter } from "./rate-limit.mjs";
import { createTurnstileVerifier } from "./turnstile.mjs";
import { createSupabaseStore } from "./supabase.mjs";

const config = readConfig(process.env);

if (config.problems.length) {
  console.error(JSON.stringify({ event: "startup", status: "invalid-config", problems: config.problems }));
  process.exit(1);
}

if (!config.enabled) {
  console.log(JSON.stringify({ event: "startup", status: "disabled", note: "Set PUBLIC_INQUIRY_ENABLED=true with the required settings to accept inquiries." }));
}

const verifier = config.turnstileSecretKey
  ? createTurnstileVerifier({ secretKey: config.turnstileSecretKey, allowedHostnames: config.turnstileHostnames })
  : async () => ({ ok: false, reason: "not-configured" });

const store = config.supabaseUrl && config.supabaseServiceRoleKey
  ? createSupabaseStore({ url: config.supabaseUrl, serviceRoleKey: config.supabaseServiceRoleKey })
  : { async saveInquiry() { throw new Error("store-not-configured"); } };

const handler = createInquiryHandler({
  config,
  verifier,
  store,
  limiter: createRateLimiter({ windowMs: config.rateLimitWindowMs, max: config.rateLimitMax }),
  contactLimiter: createRateLimiter({ windowMs: 60 * 60 * 1000, max: 3 }),
});

const server = createServer((req, res) => {
  handler(req, res).catch((error) => {
    console.error(JSON.stringify({ event: "request", status: 500, message: String(error?.message ?? error).slice(0, 200) }));
    if (!res.headersSent) res.writeHead(500, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ accepted: false, error: "server-error" }));
  });
});

server.listen(config.port, () => {
  console.log(JSON.stringify({ event: "startup", status: "listening", port: config.port, intake: config.enabled ? "enabled" : "disabled" }));
});

for (const signal of ["SIGTERM", "SIGINT"]) {
  process.on(signal, () => server.close(() => process.exit(0)));
}
