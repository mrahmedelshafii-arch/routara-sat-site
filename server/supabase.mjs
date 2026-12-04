// Minimal Supabase REST client for the intake server.
// Uses the service-role key, which must only ever exist in the private host's
// secret settings. It is never part of this repository or the public site.

import { createHash } from "node:crypto";

function fingerprint(...parts) {
  return createHash("sha256").update(parts.filter(Boolean).join("|")).digest("hex").slice(0, 32);
}

export function createSupabaseStore({ url, serviceRoleKey, fetchImpl = fetch, timeoutMs = 5000 } = {}) {
  if (!url || !serviceRoleKey) throw new Error("supabase-config-missing");
  const base = url.replace(/\/+$/, "");

  async function insert(table, rows) {
    const response = await fetchImpl(`${base}/rest/v1/${table}`, {
      method: "POST",
      headers: {
        apikey: serviceRoleKey,
        Authorization: `Bearer ${serviceRoleKey}`,
        "Content-Type": "application/json",
        Prefer: "return=representation",
      },
      body: JSON.stringify(rows),
      signal: AbortSignal.timeout(timeoutMs),
    });
    if (!response.ok) {
      const detail = await response.text().catch(() => "");
      throw new Error(`supabase-${table}-${response.status}${detail ? `: ${detail.slice(0, 200)}` : ""}`);
    }
    return response.json().catch(() => []);
  }

  return {
    async saveInquiry({ inquiry, ipHash, userAgentHash, turnstile }) {
      const requestFingerprint = fingerprint(inquiry.email, inquiry.whatsapp, inquiry.studentGrade, inquiry.targetScoreBand);
      const inserted = await insert("inquiries", [
        {
          parent_name: inquiry.parentName,
          preferred_contact_method: inquiry.preferredContactMethod,
          email: inquiry.email,
          whatsapp: inquiry.whatsapp,
          student_grade: inquiry.studentGrade,
          target_score_band: inquiry.targetScoreBand,
          intended_test_window: inquiry.intendedTestWindow,
          consent_to_contact: inquiry.consentToContact,
          privacy_notice_version: inquiry.privacyNoticeVersion,
          source: "public-site",
          status: "new",
          turnstile_outcome: turnstile?.ok ? "passed" : "failed",
          turnstile_hostname: turnstile?.hostname ?? null,
          request_fingerprint: requestFingerprint,
        },
      ]);

      const row = Array.isArray(inserted) ? inserted[0] : null;
      if (!row?.id) throw new Error("supabase-insert-returned-no-row");

      await insert("inquiry_events", [
        {
          inquiry_id: row.id,
          event: "submitted",
          ip_hash: ipHash,
          user_agent_hash: userAgentHash,
        },
      ]).catch(() => []);

      return { id: row.id, reference: String(row.id).slice(0, 8).toUpperCase() };
    },
  };
}
