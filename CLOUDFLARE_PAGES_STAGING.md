# Cloudflare Pages Staging Setup — Prepared Only

This document records the settings for a later **owner-approved** Cloudflare Pages staging deployment. It does not create a Pages project, publish this site, connect a domain, activate a form, configure Turnstile, or collect any visitor data.

The public Routara SAT site remains a static, pre-launch information page. The private Routara dashboard is a separate application and must never share this repository, address, credentials, teacher materials, learner data, or owner records.

## Future Pages project settings

When the owner explicitly approves a private staging deployment, create a Pages project from the already private GitHub repository `mrahmedelshafii-arch/routara-sat-site`. For a static HTML/CSS/JavaScript site without a framework, Cloudflare documents `exit 0` as the appropriate no-build command and uses the selected output directory as the published site root.[^cloudflare-static]

| Dashboard field | Future staging value |
|---|---|
| GitHub repository | `mrahmedelshafii-arch/routara-sat-site` |
| Production branch | `main` |
| Framework preset | None |
| Build command | `exit 0` |
| Build output directory | `.` |
| Root directory | Repository root |
| Environment variables | None required at this stage |
| Custom domain | Do not configure |
| Turnstile site key | Do not configure |
| Inquiry endpoint | Do not configure |

## Required staging boundaries

Do not replace the current pre-launch message with a contact form yet. A future form must use a Cloudflare Turnstile site key that is separate from the server-only secret, submit only to the guarded private-server endpoint, include the approved privacy notice and consent checkbox, and remain disabled until the owner authorizes end-to-end staging tests. Cloudflare requires server-side Siteverify validation; a browser widget alone does not protect the form.[^turnstile]

Do not add any Supabase service-role credential, database password, Render secret, private asset URL, or dashboard address to this public repository. A Pages project can later rebuild from GitHub, but creating it is an operational deployment step that still needs the owner’s explicit confirmation.

[^cloudflare-static]: [Cloudflare Pages, “Static HTML”](https://developers.cloudflare.com/pages/framework-guides/deploy-anything/)
[^turnstile]: [Cloudflare Turnstile, “Validate the token”](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/)
