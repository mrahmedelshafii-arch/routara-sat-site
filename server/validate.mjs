// Validation for the parent/guardian interest form payload.
// Mirrors the client-side rules in app.js and adds the checks only a server can make.

const CONTACT_METHODS = new Set(["email", "whatsapp"]);
const GRADES = new Set(["grade10", "grade11", "grade12", "other"]);
const TARGET_BANDS = new Set(["not-sure", "800-999", "1000-1199", "1200-1399", "1400-plus"]);
const TEST_WINDOWS = new Set(["december2026", "spring2027", "later"]);
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^\+?[0-9][0-9\s\-()]{6,19}$/;
const NOTICE_VERSION_RE = /^\d{4}-\d{2}$/;

function text(value) {
  return typeof value === "string" ? value.trim() : "";
}

function stripControl(value) {
  // Keep the value readable in the dashboard while removing control characters.
  return value.replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim();
}

export class ValidationError extends Error {
  constructor(code, field) {
    super(code);
    this.name = "ValidationError";
    this.code = code;
    this.field = field;
  }
}

export function validateInquiryPayload(input) {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    throw new ValidationError("invalid-payload");
  }

  const parentName = stripControl(text(input.parentName));
  if (parentName.length < 2 || parentName.length > 80) {
    throw new ValidationError("parent-name-invalid", "parentName");
  }

  const preferredContactMethod = text(input.preferredContactMethod);
  if (!CONTACT_METHODS.has(preferredContactMethod)) {
    throw new ValidationError("contact-method-invalid", "preferredContactMethod");
  }

  const email = stripControl(text(input.email)).toLowerCase();
  const whatsapp = stripControl(text(input.whatsapp));

  if (preferredContactMethod === "email") {
    if (!EMAIL_RE.test(email) || email.length > 254) {
      throw new ValidationError("email-invalid", "email");
    }
  } else if (!PHONE_RE.test(whatsapp)) {
    throw new ValidationError("whatsapp-invalid", "whatsapp");
  }
  // Optional second channel: accept it only when it is well formed.
  if (email && (preferredContactMethod !== "email") && (!EMAIL_RE.test(email) || email.length > 254)) {
    throw new ValidationError("email-invalid", "email");
  }
  if (whatsapp && preferredContactMethod !== "whatsapp" && !PHONE_RE.test(whatsapp)) {
    throw new ValidationError("whatsapp-invalid", "whatsapp");
  }

  const studentGrade = text(input.studentGrade);
  if (!GRADES.has(studentGrade)) {
    throw new ValidationError("grade-invalid", "studentGrade");
  }

  const targetScoreBand = text(input.targetScoreBand);
  if (!TARGET_BANDS.has(targetScoreBand)) {
    throw new ValidationError("target-score-invalid", "targetScoreBand");
  }

  const rawWindow = text(input.intendedTestWindow);
  if (rawWindow && !TEST_WINDOWS.has(rawWindow)) {
    throw new ValidationError("test-window-invalid", "intendedTestWindow");
  }

  if (input.consentToContact !== true) {
    throw new ValidationError("consent-required", "consentToContact");
  }

  const privacyNoticeVersion = text(input.privacyNoticeVersion);
  if (!NOTICE_VERSION_RE.test(privacyNoticeVersion)) {
    throw new ValidationError("privacy-notice-version-invalid", "privacyNoticeVersion");
  }

  const turnstileToken = text(input.turnstileToken);
  if (!turnstileToken || turnstileToken.length > 2048) {
    throw new ValidationError("challenge-missing", "turnstileToken");
  }

  return {
    parentName,
    preferredContactMethod,
    email: email || null,
    whatsapp: whatsapp || null,
    studentGrade,
    targetScoreBand,
    intendedTestWindow: rawWindow || null,
    consentToContact: true,
    privacyNoticeVersion,
    turnstileToken,
  };
}
