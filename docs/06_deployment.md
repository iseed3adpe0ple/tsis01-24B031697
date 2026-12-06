# Deployment and launch

## Hosting platforms (all must use HTTPS)

| Platform | Use | URL | HTTPS |
| --- | --- | --- | --- |
| InfinityFree (free plan, free subdomain) | Hosting of the website | https://deniyel-bedelov.xo.je | yes — valid certificate, HTTP redirects to HTTPS (T-29), HSTS (T-32) |
| GitHub | Public source repository and backup | https://github.com/iseed3adpe0ple/tsis01-24B031697 | yes |
| Claude (claude.ai) | Vibe-coding tool (AI assistant session) | private session, no public share link — exchanges in `ai/` | yes |

Nothing was bought: no paid hosting, no custom domain, no paid plan of the AI tool.

## Public URL

**https://deniyel-bedelov.xo.je**

Language links: https://deniyel-bedelov.xo.je/?lang=kk · https://deniyel-bedelov.xo.je/?lang=ru · https://deniyel-bedelov.xo.je/?lang=en

## Release tag

`v1.0` — the full 40-character SHA is given in the submission form (`git rev-parse v1.0`). The deployed files in `htdocs/` are identical to `src/` at this tag.

## Launch date

First deployment: 2026-12-04 10:55 (UTC+5). Final release v1.0: 2026-12-04.

## How the release was uploaded

1. InfinityFree client area → account → **File Manager** (filemanager.ai) → `/htdocs`.
2. **Upload → Zip & Extract** with an archive of the contents of `src/` (built from the pushed GitHub commit), extracted into `/htdocs`.
3. The InfinityFree placeholder files (`index2.html`, an empty "files for your website should be uploaded here!" file) were left in place; `index.html` takes priority, so they are not shown.
4. After every upload the hosted site was re-tested (T-20 – T-22, T-28, T-32).

FTP credentials were never written into any file of this repository.

## Screenshots

- Hosted site, mobile 375 px, Kazakh: [`evidence/deployed-2026-12-04/mobile-kk-deployed.jpg`](evidence/deployed-2026-12-04/mobile-kk-deployed.jpg)
- Local release, desktop and mobile in all three languages, 404 page, form errors, focus: [`evidence/local-run-2026-12-04b/`](evidence/local-run-2026-12-04b/), [`evidence/local-run-2026-12-04d/`](evidence/local-run-2026-12-04d/)

## Checks on hosted site

| Check | Test | Result |
| --- | --- | --- |
| HTTPS, valid certificate | T-19, T-21 | PASS |
| HTTP → HTTPS redirect | T-29 | PASS |
| Kazakh / Russian / English, `<html lang>`, title | T-21, T-28 | PASS |
| 375 px: no horizontal scroll, CLS 0 | T-21, T-28 | PASS |
| All 8 `data-section` blocks present | T-21 | PASS |
| Custom 404 page with HTTP status 404 | T-20 | PASS |
| Security headers (CSP, HSTS, nosniff, X-Frame-Options, Referrer-Policy) | T-22, T-32 | PASS |
| Caching headers | T-32 | PASS |
| Real phone, Safari on iPhone (another person) | T-33 | PASS |
| Real phone (me) | T-34 | PASS |

## Hosting limitations

- **Anti-bot check:** InfinityFree answers a first visit without its cookie with a short JavaScript check and reloads the page with `&i=1` appended to the URL (observed 2026-12-04). Browsers pass it automatically; clients without JavaScript (curl, simple link checkers) see only the check page.
- **No server-side e-mail:** PHP `mail()` is heavily restricted on the free plan, so the contact form opens the visitor's mail app instead of sending from the server.
- **Availability of the free service:** on 2026-12-04 the InfinityFree dashboard showed "Control Panel on https://cpanel.infinityfree.com unreachable" (the File Manager and the website still worked). A free service can have outages that I cannot control; the full source is backed up on GitHub.
- **Caching:** CSS/JS/JSON are cached for one week (review decision R-06), so a returning visitor may see an older stylesheet or script for up to a week after an update.
