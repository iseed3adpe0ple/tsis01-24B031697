# AI workflow and agentic review

## Context given to the agent

Review request (exchange "review", 2026-12-04, Claude Opus 5.5 acting as reviewer agent):

> Review: act as a reviewer agent. Review src/ against docs/requirements.csv, security, accessibility and maintainability. Give numbered findings; I will accept, correct or reject each.

Context available to the agent: the whole repository — `AGENTS.md` (conventions, commands), `docs/requirements.csv` (FR/NFR/US/AC), `docs/02_content_privacy.md` (privacy rules), `docs/03_design.md` (architecture), `docs/tests.csv` (test results), `src/` (code), plus live access to the hosted site https://deniyel-bedelov.xo.je for checks. The agent verified findings against the code and the hosted site before reporting them.

## Review findings

Decisions are mine (Deniyel Bedelov). Each important finding was checked by me against the code, the hosted site or a test before deciding.

| ID | Suggestion | Decision | Reason | Evidence (commit, file, test) |
| --- | --- | --- | --- | --- |
| R-01 | Privacy (NFR-03, `02_content_privacy.md`): the "Source code on GitHub" link shows the student ID in the URL (`tsis01-24B031697`), although the privacy doc says the ID is omitted from the site. Remove the link or update the privacy doc. | _pending_ | | `src/index.html` line 154 |
| R-02 | Security: no `Strict-Transport-Security` header. HTTP→HTTPS redirect works (T-29), but HSTS would stop the first insecure request on later visits. Add `Header always set Strict-Transport-Security "max-age=31536000"`. | _pending_ | | `src/.htaccess`; T-22, T-29 |
| R-03 | Accessibility: language buttons are announced as "KK", "RU", "EN", which screen readers spell out letter by letter. Give each an accessible name in its own language ("Қазақша", "Русский", "English") while keeping the short visible text. | _pending_ | | `src/index.html` lines 36–38, `src/404.html` lines 20–22 |
| R-04 | Compatibility (NFR-08): header background uses `color-mix()` without a fallback. In browsers without support (Safari < 16.2, Firefox < 113) the declaration is dropped and the sticky header becomes transparent, so text scrolls under it. Add `background: var(--bg);` before it. | _pending_ | | `src/assets/css/styles.css` line 62 |
| R-05 | Maintainability: the English text exists twice — as fallback in `index.html` and in `en.json` — and `tools/check_i18n.py` does not compare them, so they can drift. Extend the check to compare the HTML fallback with `en.json`. | _pending_ | | `tools/check_i18n.py`, `src/index.html` |
| R-06 | Performance: dictionaries are fetched with `cache: 'no-cache'` and there are no caching headers, so every visit revalidates all files. Add `mod_expires` rules (e.g. CSS/JS/JSON 1 week) and use the default fetch cache. | _pending_ | | `src/assets/js/app.js` line 50, `src/.htaccess` |
| R-07 | SEO / i18n: add `<link rel="alternate" hreflang="kk|ru|en" href="…?lang=…">` and translated Open Graph tags so search engines know about the three language versions. | _pending_ | | `src/index.html` `<head>` |
| R-08 | Maintainability: the language-switch markup and header are duplicated in `index.html` and `404.html`. Generate both pages from one template (e.g. a small build script) to avoid drift. | _pending_ | | `src/index.html`, `src/404.html` |
| R-09 | Testing gap (NFR-08): only Chromium-based browsers were tested (T-01 – T-28). Firefox and Safari must be covered, e.g. in the manual test with another person. | _pending_ | | `docs/04_testing.md` "Automated checks" |

Accepted suggestions are implemented in the commit referenced in the Evidence column; rejected ones keep the reason here.
