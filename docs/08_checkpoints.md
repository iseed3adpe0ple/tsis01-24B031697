# Supervision checkpoints

**Honest status:** none of the five teacher supervision checkpoints took place with the teacher. The whole project was done on 2026-12-04, between my Software Engineering practice classes (Tuesdays 13:00–16:00), and I did not show intermediate results to the teacher before the deadline. Instead, at each checkpoint stage I did a self-review with the AI assistant; what was reviewed and what changed is recorded below so the process stays traceable.

| Checkpoint | With teacher? | Self-review (date, time UTC+5) | What was reviewed | What changed afterwards |
| --- | --- | --- | --- | --- |
| 01 Requirements | No | 2026-12-04, ~08:23 | Scope, public/private/omitted content, 8 user stories, 11 AC, backlog with 2 iterations | Birth date, student ID, grades and teammates' names classified as omitted; contact form moved to iteration 2 |
| 02 Design | No | 2026-12-04, ~08:25 | Sitemap, desktop/mobile wireframes, sequence + class diagrams, language switching, design decisions D-01 – D-03 | PHP `mail()` wording corrected after checking InfinityFree documentation (heavily restricted, not "unavailable"); `mailto:` form kept |
| 03 Prototype | No | 2026-12-04, ~10:36 – 10:55 | First generated version (local), repository structure, first deployment | Wrong "completed subjects" list fixed (D-00); real subjects, Goodbridge and LinkedIn added; repository renamed `tsis1-…` → `tsis01-…`; site deployed to InfinityFree |
| 04 Quality | No | 2026-12-04, ~10:50 – 11:26 | Traceability, 34 executed tests, defects D-01 – D-04, agentic review R-01 – R-09, manual tests | D-01 – D-04 fixed; R-01 corrected, R-02 – R-06 and R-09 accepted, R-07 and R-08 rejected |
| 05 Launch | No | 2026-12-04 / 2026-12-05 | Public URL, final evidence, reflection, release tag v1.0 | See `06_deployment.md` and `07_reflection.md` |

If the teacher gives feedback on the submitted version, I will record it here as a real checkpoint.
