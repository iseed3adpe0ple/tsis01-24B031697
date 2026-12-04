# Exact initial prompt (T4)

- **Date:** 2026-12-04
- **Tool / model:** Claude (claude.ai, agent session), model Claude Opus 5.5
- **Provenance (honest record):** the prompt below was drafted by the AI assistant in exchange 2 from `docs/requirements.csv`, `docs/03_design.md` and the facts I gave in exchange 2, and shown to me for review. On 2026-12-04 at 10:33 (UTC+5) I approved it and told the assistant to proceed ("group вторник с 13 до 16, гитхаб и инфинитифри сделаны, а тестировщика в конце"), without filling the square-bracket fields myself. The assistant therefore generated the first version from this text exactly as written; the bracket fields (Goodbridge details, subject list, LinkedIn URL) were left out of the first output instead of being invented.
- **First usable output:** [`first-output/`](first-output/) — a snapshot of `src/` as generated, before any testing or fixes.

---

```
INITIAL PROMPT — TSIS #01 personal website (implementation)

Role: you are my AI coding assistant. Generate the first working version of my personal website in /src of repository tsis01-24B031697, following AGENTS.md, docs/requirements.csv and docs/03_design.md exactly.

Repository map: AGENTS.md (conventions, commands), docs/requirements.csv (FR/NFR/US/AC), docs/03_design.md (architecture, language switching, decisions D-01..D-03), docs/02_content_privacy.md (what may be published), docs/diagrams/ (sitemap, wireframes).

Constraints:
- Static site only: index.html, 404.html, assets/css/styles.css, assets/js/app.js, i18n/kk.json, ru.json, en.json, favicon.svg, .htaccess (force HTTPS, security headers, ErrorDocument 404). Hosting: InfinityFree free plan.
- No frameworks, no external scripts/fonts/images, only https URLs, UTF-8.
- Required markers: data-testid="lang-kk|lang-ru|lang-en" on every page, data-testid="menu" on the mobile menu button, data-section="intro|education|subjects|activities|projects|plans|contact|privacy"; switching language changes <html lang>, <title> and meta description; no horizontal scroll at 375 px; alt on every image.
- Contact form: client-side validation with messages in the current language, then mailto:, nothing sent to a server.
- Accessibility: skip link, visible focus, aria-expanded on menu, aria-pressed on language buttons, prefers-reduced-motion for animations. Add subtle reveal animations.
- Do NOT invent any facts (awards, grades, skills, job titles). Use only the facts below. Do not publish birth date, phone, address, student ID, grades or teammates' names.
- Write natural Kazakh, Russian and English; same keys in all three JSON files. Also create tools/check_i18n.py that checks the keys match.

Facts about me:
- Name: Deniyel Bedelov (RU: Дэниел Беделов, KK: Дэниел Беделов)
- KBTU (Kazakh-British Technical University), major Information Systems, 2024–2028, now 3rd year
- School-gymnasium No. 22, Almaty (grades 1–8); Lyceum No. 134, Almaty (grades 9–11)
- Diploma of the STEP Computer Academy junior academy (Малая компьютерная академия ШАГ) [program / year if you want]
- Completed subjects: see attached screenshots [or list]
- Hobbies: playing piano, guitar including electric guitar, literature
- Extracurricular / experience: co-founder in a 3-person startup AID (AI assistant that answers business clients and works with their data; my part: [Docker/PostgreSQL/LLM integration, legal checks of data sources]); internship at Goodbridge [role, period, what I did]
- Projects: AID startup; Smart Campus room checker (course team project: room availability prototype built with Bolt.new, then team Git workflow with issues, pull requests and code review)
- Plans: graduate from KBTU in 2028, then a master's degree abroad (USA, Canada or Europe), build my career and life there and start a family
- Contacts: d_bedelov@kbtu.kz, GitHub https://github.com/iseed3adpe0ple, LinkedIn [URL]
- No photo for now.

Output: all files in src/ and tools/check_i18n.py, then a short list of what you did and what I must check myself.
```
