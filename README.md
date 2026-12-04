# Routara SAT Public Website

This is a separate, static public marketing website for the **Routara SAT** working brand. It is intentionally independent of the private owner dashboard, future teacher workspace, and future student learning portal.

## What it contains

The website presents the 12-week programme, its original teaching method, parent-facing expectations, an original interactive course map, and an English/Arabic language toggle. It does **not** contain student accounts, teacher keys, course downloads, parent contact data, payments, active leads, automation settings, or private evidence.

The intake endpoint for the parent/guardian interest form is prepared but not deployed (`server/`, see [INQUIRY_ENDPOINT.md](INQUIRY_ENDPOINT.md)). The form itself has client-side validation, bilingual pending/error/success states, and a Turnstile-ready secure submission path. It remains **inactive by default** because the endpoint and public Turnstile site key are blank in the public source; when blank, the form validates locally and visibly says that no details were sent or stored. When activated, the browser sends only the approved minimal fields to the independent endpoint over HTTPS, while the server validates consent, origin, payload size, Turnstile, and rate limits before writing to Supabase. The public repository never contains the Turnstile secret or a Supabase service-role key.

## Run locally

Any static web server can serve this folder. For example, from a computer with Node.js and Vite installed:

```bash
vite --host 0.0.0.0
```

Open the local address Vite displays. There is no build step, database, secret, or server dependency.

## Before hosting or buying a domain

1. Obtain Egypt-relevant clearance for the **Routara** / **Routara SAT** name.
2. Register the domain under an email account controlled only by the owner.
3. Apply `independent-handoff/supabase/004_inquiry_student_context.sql` to the independent Supabase project, then deploy the intake server in `server/` — see [INQUIRY_ENDPOINT.md](INQUIRY_ENDPOINT.md).
4. Host the independent inquiry server, configure `PUBLIC_INQUIRY_ENABLED=true`, `PUBLIC_SITE_ORIGIN`, `TURNSTILE_SECRET_KEY`, `SUPABASE_URL`, and `SUPABASE_SERVICE_ROLE_KEY` only in the private host’s secret settings, and keep the service unavailable until tested.
5. Put the public Turnstile site key and approved HTTPS inquiry endpoint into the public deployment configuration; never place the Turnstile secret or Supabase service-role key in this repository.
6. Run an end-to-end staging test with a controlled test inquiry, verify the private dashboard record and audit event, then approve activation.
7. Publish a reviewed privacy notice and final parent offer/payment terms.
8. Keep all private portals on separate protected addresses and do not upload this website’s public code with private credentials.

## Suggested future address structure

| Purpose | Suggested address after domain registration | Visibility |
|---|---|---|
| Public programme site | `www.yourdomain.com` | Public and searchable only after final approval |
| Owner operations | `admin.yourdomain.com` | Private login only |
| Teacher workspace | `teach.yourdomain.com` | Private login only |
| Student learning portal | `learn.yourdomain.com` | Private login only |

## Brand boundary

Routara SAT is a working brand pending availability clearance. The site must not claim College Board affiliation, use official assessment items, or promise a score.
