import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const [html, script, css] = await Promise.all([
  readFile(new URL("index.html", root), "utf8"),
  readFile(new URL("app.js", root), "utf8"),
  readFile(new URL("styles.css", root), "utf8"),
]);

assert.match(html, /data-language-toggle/, "The public site must provide a language toggle.");
assert.match(html, /Student’s current grade/, "The interest form must include the current-grade prompt.");
assert.match(html, /Student’s target SAT score/, "The interest form must include the target-score prompt.");
assert.match(html, /data-course-preview/, "The public site must include the interactive course-preview container.");
assert.match(html, /data-inquiry-endpoint=""/, "The public source must remain disabled until the approved endpoint is configured.");
assert.match(html, /faqEightQ/, "The public page must include the expanded FAQ translation hooks.");
assert.match(script, /const courseWeeks = \[/, "The preview must be built from an explicit original course map.");
assert.equal((script.match(/phase: "/g) ?? []).length, 12, "The course preview must map all 12 weeks.");
assert.match(script, /event\.preventDefault\(\)/, "The inactive form must prevent browser submission.");
assert.match(script, /if \(!endpoint \|\| !form\.dataset\.turnstileSiteKey\)/, "Submission must remain blocked unless endpoint and anti-spam configuration are present.");
assert.match(script, /fetch\(endpoint/, "Active submission must use the configured endpoint only.");
assert.match(css, /body\.rtl/, "The stylesheet must define a right-to-left Arabic view.");

console.log("Public-site bilingual preview and inactive-form checks passed.");
