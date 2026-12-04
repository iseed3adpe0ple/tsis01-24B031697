# TSIS #01 personal website

## Student

- **Name:** Bedelov Deniyel (Беделов Дэниел)
- **Student ID:** 24B031697
- **Course:** Software Engineering (KBTU), practice group Tuesday 13:00–16:00
- **Major:** Information Systems, 2024–2028

## Links

- **Website (HTTPS):** https://deniyel-bedelov.xo.je
- **Repository:** https://github.com/iseed3adpe0ple/tsis01-24B031697
- **Release:** tag `v1.0`
- **Vibe-coding tool:** Claude (claude.ai), model Claude Opus 5.5 — see `submission/02_Source.txt`

## Scope

A static three-language (Kazakh, Russian, English) personal website with sections: intro, education, completed subjects, activities, projects, future plans, contact and privacy, plus a custom 404 page. Built through a documented vibe-coding workflow: requirements → design → AI-generated first version → testing → debugging → agentic review → deployment on InfinityFree.

Out of scope: login, database, server-side form handling, analytics, third-party frameworks, fonts or images (`has_auth: false`).

Acceptance criteria are in [`docs/requirements.csv`](docs/requirements.csv); every AC has a PASS row in [`docs/tests.csv`](docs/tests.csv).

## How to run

```bash
# local preview
python3 -m http.server 8000 --directory src      # open http://localhost:8000

# checks
python3 tools/check_i18n.py                       # kk/ru/en keys + English fallback
npx --yes html-validate src/index.html src/404.html
python3 tools/e2e_check.py http://localhost:8000 /tmp/e2e src/i18n   # needs Playwright + Chrome
```

Deploy: upload the contents of `src/` (including `.htaccess`) to `htdocs/` on InfinityFree (File Manager → Upload → Zip & Extract, or FTP).

## Repository map

```
README.md, AGENTS.md, LICENSES.md, submission.json
src/                    website files exactly as uploaded to htdocs
  index.html, 404.html, favicon.svg, .htaccess
  assets/css/styles.css, assets/css/nojs.css, assets/js/app.js
  i18n/kk.json, ru.json, en.json
tools/                  check_i18n.py, e2e_check.py
docs/
  01_requirements.md … 08_checkpoints.md, requirements.csv, tests.csv
  diagrams/             sitemap, wireframes (SVG), sequence + class diagrams (Mermaid)
  evidence/             initial prompt, first output, screenshots, test and Lighthouse results
ai/                     exchange-01.md … exchange-08.md (exact prompts and responses)
submission/             01_Report.pdf, 02_Source.txt, 03_AI_Evidence.pdf, 04_Demo.txt, 05_presentation.pptx
```

> This repository is public. Never commit passwords, tokens, test logins or private data.
> Every hosting platform and public URL used in this project must work over HTTPS.
