// Small fixed-window limiter. Deliberately in memory: one intake instance,
// no shared store, and a restart only clears the window.

export function createRateLimiter({ windowMs = 10 * 60 * 1000, max = 5, maxKeys = 5000, now = Date.now } = {}) {
  const hits = new Map();

  function prune(at) {
    if (hits.size <= maxKeys) return;
    for (const [key, entry] of hits) {
      if (entry.resetAt <= at) hits.delete(key);
    }
    // Still too large after pruning expired keys: drop the oldest insertions.
    while (hits.size > maxKeys) {
      const oldest = hits.keys().next().value;
      hits.delete(oldest);
    }
  }

  return {
    check(key) {
      const at = now();
      const entry = hits.get(key);
      if (!entry || entry.resetAt <= at) {
        hits.set(key, { count: 1, resetAt: at + windowMs });
        prune(at);
        return { allowed: true, remaining: max - 1, retryAfterSeconds: 0 };
      }
      if (entry.count >= max) {
        return { allowed: false, remaining: 0, retryAfterSeconds: Math.max(1, Math.ceil((entry.resetAt - at) / 1000)) };
      }
      entry.count += 1;
      return { allowed: true, remaining: max - entry.count, retryAfterSeconds: 0 };
    },
    reset() {
      hits.clear();
    },
    get size() {
      return hits.size;
    },
  };
}
