// Environment configuration for the independent inquiry intake server.

const TRUE_VALUES = new Set(["1", "true", "yes", "on"]);

function list(value) {
  return String(value ?? "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

export function readConfig(env = process.env) {
  const enabled = TRUE_VALUES.has(String(env.PUBLIC_INQUIRY_ENABLED ?? "").toLowerCase());
  const problems = [];

  const allowedOrigins = list(env.PUBLIC_SITE_ORIGIN).map((origin) => origin.replace(/\/+$/, ""));
  const turnstileSecretKey = String(env.TURNSTILE_SECRET_KEY ?? "").trim();
  const supabaseUrl = String(env.SUPABASE_URL ?? "").trim();
  const supabaseServiceRoleKey = String(env.SUPABASE_SERVICE_ROLE_KEY ?? "").trim();

  if (enabled) {
    if (!allowedOrigins.length) problems.push("PUBLIC_SITE_ORIGIN is required when intake is enabled");
    if (!turnstileSecretKey) problems.push("TURNSTILE_SECRET_KEY is required when intake is enabled");
    if (!supabaseUrl) problems.push("SUPABASE_URL is required when intake is enabled");
    if (!supabaseServiceRoleKey) problems.push("SUPABASE_SERVICE_ROLE_KEY is required when intake is enabled");
  }

  const port = Number.parseInt(String(env.PORT ?? "8080"), 10);

  return {
    enabled,
    problems,
    port: Number.isFinite(port) ? port : 8080,
    allowedOrigins,
    turnstileSecretKey,
    turnstileHostnames: list(env.TURNSTILE_HOSTNAMES),
    supabaseUrl,
    supabaseServiceRoleKey,
    ipHashSalt: String(env.IP_HASH_SALT ?? "").trim(),
    maxBodyBytes: Number.parseInt(String(env.MAX_BODY_BYTES ?? "8192"), 10) || 8192,
    rateLimitMax: Number.parseInt(String(env.RATE_LIMIT_MAX ?? "5"), 10) || 5,
    rateLimitWindowMs: Number.parseInt(String(env.RATE_LIMIT_WINDOW_MS ?? "600000"), 10) || 600000,
    trustProxy: TRUE_VALUES.has(String(env.TRUST_PROXY ?? "true").toLowerCase()),
  };
}
