# Agent instructions

Instructions for any AI coding agent (and for me) working in this repository.

## Scope

Static personal website of Deniyel Bedelov (KBTU, Information Systems) in Kazakh, Russian and English, hosted on InfinityFree over HTTPS.
Requirements and acceptance criteria: `docs/requirements.csv`. Design: `docs/03_design.md`. Privacy rules: `docs/02_content_privacy.md`.

Out of scope: login, database, server-side form handling, analytics, third-party frameworks, fonts or images.

## Commands

```bash
# local preview (from repository root)
python3 -m http.server 8000 --directory src      # open http://localhost:8000

# check that all three dictionaries have the same keys and valid JSON
python3 tools/check_i18n.py

# HTML validation (optional, needs Node)
npx --yes html-validate src/index.html src/404.html

# release
git tag v1.0 && git push origin v1.0
git rev-parse v1.0                                # full SHA for the submission form
```

Deployment: upload the **contents** of `src/` (including `.htaccess`) to `htdocs/` on InfinityFree via File Manager or FTP.

## Conventions

- Semantic HTML5: `header`, `nav`, `main`, `section`, `footer`; one `h1` per page.
- All visible text lives in `src/i18n/{kk,ru,en}.json`; HTML elements reference it with `data-i18n="key"`; attributes with `data-i18n-attr="attr:key"`. The three files must have identical keys.
- Required test markers must never be removed: `data-testid="lang-kk|lang-ru|lang-en|menu"`, `data-section="intro|education|subjects|activities|projects|plans|contact|privacy"`.
- Switching language must update `<html lang>`, `<title>` and the meta description.
- CSS: mobile-first, CSS custom properties, no horizontal scroll at 375 px, respect `prefers-reduced-motion`.
- JavaScript: vanilla ES2017+, no dependencies, no inline event handlers.
- Only `https://` URLs; no external scripts, fonts or images.
- Commit messages: imperative, prefixed with the task (`T4: ...`, `fix: ...`).
- Never invent facts about the author (awards, grades, job titles). If something is unknown, leave it out and ask.

## Acceptance criteria

The release is done when every AC in `docs/requirements.csv` has a PASS row in `docs/tests.csv`, in particular:

- AC-01 – AC-03: full kk / ru / en text, `<html lang>` updates.
- AC-04, AC-05: language remembered; `?lang=` works.
- AC-06: navigation reaches every section.
- AC-07: no horizontal scroll at 375 px; menu shows language buttons.
- AC-08, AC-09: contact form validation messages in the current language; mail client opens; nothing sent to a server.
- AC-10: skip link and visible focus.
- AC-11: 404 page with language switch and link home.

- Public repository: no secrets and no private data.
- All hosting platforms, URLs and assets use HTTPS.
