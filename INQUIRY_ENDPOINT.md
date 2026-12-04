# Parent inquiry endpoint — prepared, not switched on

This branch adds the missing server side of the parent interest form. The public
page already had the form, the checks, the Arabic and English messages and the
"send" code; what it never had was anything to send to.

Nothing here is live. No server is deployed, no database exists yet, no secret
is stored in this repository, and the public site still behaves exactly as it
does today: the form stays in preview mode and says no details were sent.

## What is in this branch

| Path | What it is |
|---|---|
| `server/index.mjs` | Starts the intake server. Refuses to start with missing settings. |
| `server/handler.mjs` | The one public route, `POST /api/inquiry`, plus `/health`. |
| `server/validate.mjs` | Re-checks every field the form sends, on the server. |
| `server/turnstile.mjs` | Cloudflare Turnstile server-side validation (the real anti-spam check). |
| `server/rate-limit.mjs` | Per-address and per-contact limits. |
| `server/supabase.mjs` | Writes the inquiry and its audit row to Supabase. |
| `server/config.mjs` | Reads and checks the environment settings. |
| `independent-handoff/supabase/004_inquiry_student_context.sql` | The tables: `inquiries` and `inquiry_events`, with row-level security on and no public access. |
| `tests/inquiry-server.test.mjs` | 14 tests covering the refusal paths, the success path and the rate limit. |

What a submission goes through:

1. Only `POST /api/inquiry` is accepted, only as JSON, only under 8 KB.
2. The browser's `Origin` must match the configured public site address.
3. The sending address is rate limited (5 per 10 minutes) and so is the contact
   (3 per hour), so one parent cannot be flooded and a bot cannot spray.
4. Every field is validated again: name, contact method and the matching email
   or WhatsApp number, grade, target band, consent, privacy notice version.
5. The Turnstile token is verified with Cloudflare from the server. A widget
   alone protects nothing.
6. Only then is the inquiry written, with the consent text version and a hashed
   IP in an audit row. Logs never contain a name, an email or a phone number.
7. The page gets `{ "accepted": true, "reference": "…" }`. Any failure returns a
   refusal, never a false success.

## How to review it

Read `server/handler.mjs` and `independent-handoff/supabase/004_inquiry_student_context.sql`;
those two files hold the whole security story. To run the tests:

```bash
node --test tests/*.test.mjs
```

To start it locally with intake switched off (the safe default):

```bash
cd server && PUBLIC_INQUIRY_ENABLED=false node index.mjs
```

`GET /health` then answers `{"status":"ok","intake":"disabled"}` and every
submission is refused with `intake-disabled`.

## How to switch it on later

Each step is the owner's decision. None of them is done yet.

1. **Database.** Create a separate Supabase project for intake (not the owner
   dashboard project). Apply `independent-handoff/supabase/004_inquiry_student_context.sql`
   in its SQL editor.
2. **Anti-spam.** In Cloudflare Turnstile, create a widget for the public site
   address. Note the site key (public) and the secret key (private).
3. **Host.** Deploy `server/` to a small Node host such as Render: root
   directory `server`, start command `node index.mjs`, Node 20 or newer. Set the
   settings below in the host's secret settings only.
4. **Test.** With `PUBLIC_SITE_ORIGIN` set to a staging address, send one
   controlled test inquiry from that address and confirm the row and the audit
   row appear.
5. **Activate the form.** In `index.html`, fill the two empty attributes:
   `data-inquiry-endpoint="https://…/api/inquiry"` and
   `data-turnstile-site-key="…"`. The page then swaps the preview notice for the
   active notice and loads the challenge by itself.
6. **Verify.** Send one more real test inquiry from the live address, confirm it
   arrives, then delete the test row.
7. **Roll back** by emptying those two attributes again. The form returns to
   preview mode immediately.

### Settings

| Setting | Meaning |
|---|---|
| `PUBLIC_INQUIRY_ENABLED` | `true` accepts inquiries. Anything else keeps the server up and refuses everything. |
| `PUBLIC_SITE_ORIGIN` | The exact public site address, comma separated if there are two. |
| `TURNSTILE_SECRET_KEY` | Turnstile secret. Never in this repository. |
| `TURNSTILE_HOSTNAMES` | Optional extra check that the challenge came from your own domain. |
| `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` | The intake project and its service-role key. Never in this repository or in the browser. |
| `IP_HASH_SALT` | Any long random string, so stored IP hashes cannot be reversed. |
| `PORT` | Defaults to 8080. |
| `RATE_LIMIT_MAX`, `RATE_LIMIT_WINDOW_MS` | Defaults: 5 submissions per 10 minutes per address. |
| `MAX_BODY_BYTES` | Defaults to 8192. |
| `TRUST_PROXY` | `true` behind Render or any proxy that sets `X-Forwarded-For`. |

## Still open, and not decided by this branch

- The privacy notice itself, and how long inquiries are kept.
- Who is told when an inquiry arrives (email, WhatsApp, dashboard badge).
- Whether inquiries should also appear in the owner dashboard, and how the two
  systems authenticate to each other.
- The programme price and terms the parent is eventually offered.
