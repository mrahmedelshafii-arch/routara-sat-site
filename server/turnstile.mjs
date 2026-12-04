// Cloudflare Turnstile server-side validation.
// The browser widget alone protects nothing: this is the check that matters.

const SITEVERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

export function createTurnstileVerifier({ secretKey, allowedHostnames = [], fetchImpl = fetch, timeoutMs = 5000 } = {}) {
  if (!secretKey) throw new Error("turnstile-secret-missing");

  return async function verify(token, remoteIp) {
    if (!token) return { ok: false, reason: "missing-token" };

    const form = new URLSearchParams({ secret: secretKey, response: token });
    if (remoteIp) form.set("remoteip", remoteIp);

    let response;
    try {
      response = await fetchImpl(SITEVERIFY_URL, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: form.toString(),
        signal: AbortSignal.timeout(timeoutMs),
      });
    } catch {
      return { ok: false, reason: "verifier-unreachable" };
    }

    if (!response.ok) return { ok: false, reason: `verifier-http-${response.status}` };

    let body;
    try {
      body = await response.json();
    } catch {
      return { ok: false, reason: "verifier-bad-json" };
    }

    if (body?.success !== true) {
      return { ok: false, reason: "challenge-failed", codes: Array.isArray(body?.["error-codes"]) ? body["error-codes"] : [] };
    }

    if (allowedHostnames.length && body.hostname && !allowedHostnames.includes(body.hostname)) {
      return { ok: false, reason: "hostname-not-allowed" };
    }

    return { ok: true, hostname: body.hostname ?? null, challengeTs: body.challenge_ts ?? null };
  };
}
