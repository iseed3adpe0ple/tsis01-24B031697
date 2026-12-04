# AI workflow and agentic review

## Context given to the agent

Review request (exchange "review", 2026-12-04, Claude Opus 5.5 acting as reviewer agent):

> Review: act as a reviewer agent. Review src/ against docs/requirements.csv, security, accessibility and maintainability. Give numbered findings; I will accept, correct or reject each.

Context available to the agent: the whole repository — `AGENTS.md` (conventions, commands), `docs/requirements.csv` (FR/NFR/US/AC), `docs/02_content_privacy.md` (privacy rules), `docs/03_design.md` (architecture), `docs/tests.csv` (test results), `src/` (code), plus live access to the hosted site https://deniyel-bedelov.xo.je for checks. The agent verified findings against the code and the hosted site before reporting them.

## Review findings

Decisions are mine (Deniyel Bedelov). Each important finding was checked by me against the code, the hosted site or a test before deciding.

| ID | Suggestion | Decision | Reason | Evidence (commit, file, test) |
| --- | --- | --- | --- | --- |
| R-01 | Privacy (NFR-03, `02_content_privacy.md`): the "Source code on GitHub" link shows the student ID in the URL (`tsis01-24B031697`), although the privacy doc says the ID is omitted from the site. Remove the link or update the privacy doc. | corrected | The privacy issue is real, but instead of changing the privacy document I removed the link: the repository name must contain my student ID (course rule), and the site does not need to link to it. | commit b5f6131, `src/index.html`; T-32 |
| R-02 | Security: no `Strict-Transport-Security` header. HTTP→HTTPS redirect works (T-29), but HSTS would stop the first insecure request on later visits. Add `Header always set Strict-Transport-Security "max-age=31536000"`. | accepted | The site must be HTTPS-only; HSTS makes browsers refuse plain HTTP on later visits. One year is fine because the subdomain only serves this site. | commit b5f6131, `src/.htaccess`; T-32 |
| R-03 | Accessibility: language buttons are announced as "KK", "RU", "EN", which screen readers spell out letter by letter. Give each an accessible name in its own language ("Қазақша", "Русский", "English") while keeping the short visible text. | accepted | Checked with a screen-reader name query: "KK" was read as letters. Visible text stays short; the name keeps "KK" first so the label-in-name rule still passes. | commit b5f6131, `src/index.html`, `src/404.html`; T-30 |
| R-04 | Compatibility (NFR-08): header background uses `color-mix()` without a fallback. In browsers without support (Safari < 16.2, Firefox < 113) the declaration is dropped and the sticky header becomes transparent, so text scrolls under it. Add `background: var(--bg);` before it. | accepted | Confirmed that a dropped `color-mix()` leaves the header transparent; a solid fallback costs one line. | commit b5f6131, `src/assets/css/styles.css`; T-24 regression |
| R-05 | Maintainability: the English text exists twice — as fallback in `index.html` and in `en.json` — and `tools/check_i18n.py` does not compare them, so they can drift. Extend the check to compare the HTML fallback with `en.json`. | accepted | Two copies of the English text are a real drift risk; the extended check found no current drift and catches a deliberate change. | commit b5f6131, `tools/check_i18n.py`; T-31 |
| R-06 | Performance: dictionaries are fetched with `cache: 'no-cache'` and there are no caching headers, so every visit revalidates all files. Add `mod_expires` rules (e.g. CSS/JS/JSON 1 week) and use the default fetch cache. | accepted | Static files rarely change; HTML stays revalidated so content updates appear at once. Trade-off: a changed CSS/JS file can be up to a week old for returning visitors. | commit b5f6131, `src/.htaccess`, `src/assets/js/app.js`; T-32 |
| R-07 | SEO / i18n: add `<link rel="alternate" hreflang="kk|ru|en" href="…?lang=…">` and translated Open Graph tags so search engines know about the three language versions. | rejected | The language is switched by JavaScript and the server always returns the English HTML, so `?lang=kk|ru` alternates would promise search engines pages that crawlers without JavaScript never see; honest hreflang would need three separate HTML files, which design decision D-01 rejected. Open Graph previews would also always be English and need an image. Search ranking is not a goal of this site. | no change; `docs/03_design.md` D-01 |
| R-08 | Maintainability: the language-switch markup and header are duplicated in `index.html` and `404.html`. Generate both pages from one template (e.g. a small build script) to avoid drift. | rejected | Only two HTML pages: a template engine or build script would add a build step and a dependency to a static site that is uploaded as-is, which costs more than keeping two small headers in sync. | no change; `src/index.html`, `src/404.html` |
| R-09 | Testing gap (NFR-08): only Chromium-based browsers were tested (T-01 – T-28). Firefox and Safari must be covered, e.g. in the manual test with another person. | accepted | Covered by manual testing on real phones: iPhone Safari (tester Vova) and my own phone (T-33, T-34). Firefox desktop remains untested and is listed as a known limitation. | `docs/tests.csv` T-33, T-34; `docs/04_testing.md` |

Accepted suggestions are implemented in the commit referenced in the Evidence column; rejected ones keep the reason here.

**Summary:** 6 accepted (R-02, R-03, R-04, R-05, R-06, R-09), 1 corrected (R-01), 2 rejected (R-07, R-08).
