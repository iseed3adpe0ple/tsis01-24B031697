# Testing, security and quality

All executed tests with real results are in [`tests.csv`](tests.csv). The traceability table below maps every acceptance criterion to its tests.

## Requirements traceability

| AC | Requirement / story | Tests | Result (latest) |
| --- | --- | --- | --- |
| AC-01 | FR-01 / US-01 | T-01, T-21 | PASS (local and hosted) |
| AC-02 | FR-01 / US-02 | T-02, T-27 | PASS |
| AC-03 | FR-01 / US-02 | T-03 | PASS |
| AC-04 | FR-10 / US-03 | T-04 | PASS |
| AC-05 | FR-10 / US-03 | T-05 | PASS |
| AC-06 | FR-03 / US-04 | T-06 | PASS |
| AC-07 | NFR-01 / US-05 | T-07, T-26 | PASS |
| AC-08 | FR-08 / US-06 | T-08 | PASS |
| AC-09 | FR-08 / US-06 | T-09 | PASS |
| AC-10 | NFR-02 / US-07 | T-10, T-12, T-25 | PASS (T-12 failed, fixed, re-run as T-25) |
| AC-11 | FR-11 / US-08 | T-11, T-20 | PASS (local and hosted) |

Hosted re-test after fixes: T-28 (CLS 0 and fixes served on https://deniyel-bedelov.xo.je).

Extra tests without an AC: privacy (T-13), HTML validity (T-14), performance (T-15), security (T-16), i18n consistency (T-17), links (T-18), deployed site (T-19).

## Automated checks

Run on 2026-12-04 against the local build served with `python3 -m http.server --directory src`:

| Tool | What it checks | Result |
| --- | --- | --- |
| `tools/e2e_check.py` (Playwright + Google Chrome, 375 px and 1280 px) | language switching, `<html lang>`, title, ?lang=, reload memory, menu, overflow, form validation, skip link, 404 page, console errors | all checks passed, 0 console errors |
| `docs/evidence/local-run-2026-12-04b/extra-results.json` (Playwright) | mailto submission without HTTP requests, keyboard focus order and outline | passed |
| `tools/check_i18n.py` | identical keys, no empty values, all HTML keys present | OK, 100 keys |
| `npx html-validate` | HTML validity | first run 2 errors (D-01); after fix 0 errors |
| Lighthouse 12, mobile | performance / accessibility / best practices / SEO | first run 81 / 100 / 100 / 100 with CLS 0.397 (D-02) and label mismatch (D-03); after fixes 100 / 100 / 100 / 100, CLS 0 |

Browsers covered so far: Google Chrome (headless, Linux) and the Chromium-based built-in browser of the Claude desktop app. Firefox and Safari were **not** available in the automated test environment (download blocked). Safari on iPhone was covered by the manual test (T-33); Firefox remains untested.

## Manual user testing

| Test | Who | Device / browser | What was done | Result |
| --- | --- | --- | --- | --- |
| T-33 | Vova (another person, a friend) | iPhone, Safari | Opened https://deniyel-bedelov.xo.je and looked through the site | Reported that the site looks good; no defects reported |
| T-34 | Me | My phone | Opened the hosted site and looked through it | Looks good; no defects found |

Honest scope note: the testers gave a general visual verdict; detailed checks of every acceptance criterion were done by the automated tests above. Firefox was not tested by anyone (known limitation).

## Defects and corrections

| ID | Found by | Defect | Status |
| --- | --- | --- | --- |
| D-01 | T-14 | `<!doctype html>` in lowercase fails html-validate rule `doctype-style` | fixed: `<!DOCTYPE html>`; verified by T-23 |
| D-02 | T-15 | Layout shift 0.397 on mobile: before JavaScript adds the `js` class, the mobile navigation is shown (no-JS fallback), then hidden, which pushes `<main>` up | fixed: no-JS rules moved to `nojs.css` loaded in `<noscript>`, so the menu is hidden from the first paint; verified by T-24 (CLS 0, performance 100) and T-26 (no-JS fallback still works) |
| D-03 | T-12 | Brand link text "DB" does not match its aria-label "Deniyel Bedelov — home" (WCAG 2.5.3 Label in Name) | fixed: aria-label "DB — Deniyel Bedelov, home" contains the visible text; verified by T-25 |
| D-04 | T-19 | Release not yet uploaded to InfinityFree `htdocs/` | fixed 2026-12-04: uploaded via File Manager → Upload & Extract; verified by T-20 – T-22 |
| D-00 | content review before first test run | Completed-subjects list showed current fall 2026 courses as completed | fixed in commit "T5: add real completed subjects…" |

## HTTPS, input validation, secrets, authentication, failure handling, backup

- **HTTPS:** `https://deniyel-bedelov.xo.je/` opens with a valid certificate (checked 2026-12-04 in the built-in browser). `.htaccess` redirects HTTP to HTTPS and sets `upgrade-insecure-requests`. No `http://` assets (T-16).
- **Input validation:** the only input is the contact form. Name (1–80 chars), e-mail (pattern, max 120), message (10–2000 chars) are validated client-side; values are only URL-encoded into a `mailto:` link and never inserted into the page as HTML, so there is no injection path. Nothing is sent to a server (T-09).
- **Secrets:** the site has no API keys or credentials. Repository grep found no secrets (T-16). Hosting and FTP credentials are not stored in any file.
- **Security headers:** `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy` and a strict `Content-Security-Policy` (`script-src 'self'`, no inline scripts) are set in `.htaccess` and confirmed on the hosted site (T-22).
- **Authentication:** none (`has_auth: false`); there is no private area.
- **Graceful failure:** if a language file cannot be loaded, the built-in English text stays and a notice is shown; `localStorage` errors (private mode) are caught; without JavaScript the navigation is visible and the English content is readable.
- **Backup:** full source in the public GitHub repository; the deployed copy in `htdocs/` is the release build of `src/`.

## Refactoring (iteration 2)

- `app.js` split into four objects (`I18n`, `Menu`, `ContactForm`, `Reveal`) with one `CONFIG` object for all constants (languages, storage key, paths, e-mail, minimum message length).
- Language detection rewritten as an ordered candidate list (`?lang=` → saved → browser → default) instead of nested `if`s.
- The language is saved and written to the URL **only when the visitor clicks a language button**; an automatically detected language is no longer stored (previously every first visit wrote to `localStorage`).
- Removed a condition that was always true (`code !== DEFAULT_LANG || current.dict === null`).
- Form validation split into `validate()` and `mailtoHref()`; error re-translation moved into `ContactForm`.
- CSS: one `--error` colour variable for light and dark themes replaces two duplicated rule blocks; no-JS rules moved to `nojs.css`.

## Hosting observation

InfinityFree adds an anti-bot check: a first visit without its cookie is answered with a small JavaScript page that sets a cookie and reloads the URL with `&i=1` (seen on 2026-12-04 in T-28). Real browsers pass it automatically; tools without JavaScript (curl, some link checkers) see only that check page. Recorded as a hosting limitation in `06_deployment.md`.
