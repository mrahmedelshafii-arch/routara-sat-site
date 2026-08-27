# Routara SAT Public Website

This is a separate, static public marketing website for the **Routara SAT** working brand. It is intentionally independent of the private owner dashboard, future teacher workspace, and future student learning portal.

## What it contains

The website presents the 12-week programme, its original teaching method, parent-facing expectations, an original interactive course map, and an English/Arabic language toggle. It does **not** contain student accounts, teacher keys, course downloads, parent contact data, payments, active leads, automation settings, or private evidence.

The parent/guardian interest form is deliberately a **non-submitting preview shell**. It asks only about current grade, target SAT score, intended test window, and guardian consent, but does not send, store, or share any information until the protected independent inquiry endpoint is hosted, Turnstile is configured, and the owner explicitly approves activation.

## Run locally

Any static web server can serve this folder. For example, from a computer with Node.js and Vite installed:

```bash
vite --host 0.0.0.0
```

Open the local address Vite displays. There is no build step, database, secret, or server dependency.

## Before hosting or buying a domain

1. Obtain Egypt-relevant clearance for the **Routara** / **Routara SAT** name.
2. Register the domain under an email account controlled only by the owner.
3. Configure the protected Render/Supabase/Turnstile inquiry route, then activate the already prepared consent-aware interest form only after owner approval.
4. Publish a reviewed privacy notice and final parent offer/payment terms.
5. Keep all private portals on separate protected addresses and do not upload this website’s public code with private credentials.

## Suggested future address structure

| Purpose | Suggested address after domain registration | Visibility |
|---|---|---|
| Public programme site | `www.yourdomain.com` | Public and searchable only after final approval |
| Owner operations | `admin.yourdomain.com` | Private login only |
| Teacher workspace | `teach.yourdomain.com` | Private login only |
| Student learning portal | `learn.yourdomain.com` | Private login only |

## Brand boundary

Routara SAT is a working brand pending availability clearance. The site must not claim College Board affiliation, use official assessment items, or promise a score.
