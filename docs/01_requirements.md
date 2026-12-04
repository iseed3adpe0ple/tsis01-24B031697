# Requirements baseline

All requirement, user story and acceptance criterion IDs are listed in [`requirements.csv`](requirements.csv). This file explains the context around them.

## Target audience

1. **Recruiters and internship coordinators** (Kazakhstan and abroad) who want a quick, truthful summary of my education, skills and projects.
2. **University staff and future master's admission committees** who check my study path and plans.
3. **Classmates, teammates and the local IT community** who prefer to read in Kazakh or Russian.

## User goals

| Audience | Goal | Covered by |
| --- | --- | --- |
| Recruiter | See education, subjects, projects and contact links in under a minute | FR-02 – FR-06, FR-08 |
| Admission committee | Understand my study path and future plans | FR-03, FR-07 |
| Any visitor | Read the site in Kazakh, Russian or English | FR-01, FR-10 |
| Any visitor | Contact me without exposing their own data to a server | FR-08, FR-09 |

## Scope

In scope: a static personal website with sections intro, education, subjects, activities, projects, plans, contact and privacy; full Kazakh, Russian and English versions; responsive desktop and mobile layout; contact form that opens the visitor's mail client; custom 404 page; deployment on InfinityFree over HTTPS.

## Constraints

- Free InfinityFree hosting and a free InfinityFree subdomain only; nothing may be bought.
- Free tier of the vibe-coding tool only.
- Deadline: 6 December 2026, 23:59 (UTC+5).
- Required automated-check markers: `data-testid="lang-kk|lang-ru|lang-en"`, `data-testid="menu"`, `data-section=...`, `<html lang>` updates on switch.
- Public repository: no secrets and no private data in files or history.
- On the InfinityFree free plan PHP `mail()` is heavily restricted (most messages are rejected), so the contact form does not submit to a server.

## Risks

| ID | Risk | Likelihood | Impact | Mitigation |
| --- | --- | --- | --- | --- |
| RK-01 | AI-generated text contains invented facts (fake awards, grades) | medium | high | I review every sentence against my own facts before commit |
| RK-02 | Kazakh translation is wrong or unnatural | medium | medium | Review translations myself; manual test with another person |
| RK-03 | Oversharing personal data | low | high | Content classification in `02_content_privacy.md` |
| RK-04 | InfinityFree outages or HTTPS certificate delay | medium | medium | Deploy early; keep a backup copy of `src/` in GitHub |
| RK-05 | Running out of time before the deadline | medium | high | Two short iterations, simple static architecture |

## Exclusions

- No login or authenticated area (`has_auth: false`), so no private photos or documents are stored anywhere.
- No database, no server-side form processing, no analytics or tracking cookies.
- No photo of me in the first release.
- No custom domain purchase.

## Backlog and iterations

| Priority | Item | Iteration |
| --- | --- | --- |
| 1 | FR-01, FR-02, FR-03, NFR-06: page skeleton, i18n JSON, language switch | 1 |
| 2 | FR-04 – FR-07, FR-09: all content sections in three languages | 1 |
| 3 | NFR-01, NFR-02, NFR-07: responsive layout, mobile menu, accessibility | 1 |
| 4 | FR-08: contact form with validation and mailto | 2 |
| 5 | FR-10: remembered language and ?lang= parameter | 2 |
| 6 | FR-11: 404 page | 2 |
| 7 | NFR-04, NFR-05, NFR-08: security headers, performance, browser checks | 2 |

**Iteration 1** delivers a usable three-language site with all required content (AC-01 – AC-03, AC-06, AC-07, AC-10).
**Iteration 2** adds the contact form, language memory, 404 page and hardening, and fixes defects found in testing (AC-04, AC-05, AC-08, AC-09, AC-11).

What changed after each supervision checkpoint is recorded in [`08_checkpoints.md`](08_checkpoints.md).
