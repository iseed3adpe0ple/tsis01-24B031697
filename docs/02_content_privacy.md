# Content, privacy and ethics

## Content inventory (kk, ru, en)

All text is written by me (with AI help for wording and translation) and stored in `src/i18n/kk.json`, `src/i18n/ru.json`, `src/i18n/en.json`. Each file has the same keys, so a missing translation is easy to spot.

| Item | Section | kk | ru | en | Source / owner |
| --- | --- | --- | --- | --- | --- |
| Name and short introduction | intro | yes | yes | yes | Me |
| KBTU, Information Systems, 2024 – 2028 | education | yes | yes | yes | Me |
| School-gymnasium No. 22, Almaty (grades 1–8) | education | yes | yes | yes | Me |
| Lyceum No. 134, Almaty (grades 9–11) | education | yes | yes | yes | Me |
| STEP Computer Academy (junior academy) diploma | education | yes | yes | yes | Me (only mentioned, no scan published) |
| Completed subjects with descriptions | subjects | yes | yes | yes | Me, based on course names |
| Hobbies: piano, guitar (incl. electric), literature | activities | yes | yes | yes | Me |
| Startup AID (general description only) | activities, projects | yes | yes | yes | Me and my team |
| Internship at Goodbridge (general description only) | activities | yes | yes | yes | Me |
| Smart Campus room checker (course team project) | projects | yes | yes | yes | Me and my course team |
| Future plans | plans | yes | yes | yes | Me |
| E-mail, GitHub, LinkedIn | contact | yes | yes | yes | Me |
| Privacy statement | privacy | yes | yes | yes | Me |
| Navigation, buttons, form validation messages, page titles and descriptions | all | yes | yes | yes | Me |
| Favicon (letters "DB") | all | – | – | – | Me, made for this site |

**Photographs, icons, certificates, external items:** none in release v1.0. No photos, no icon packs, no web fonts, no CSS frameworks. Links to GitHub and LinkedIn are plain text links, no brand logos.

## Public / private / omitted

| Detail | Class | Reason |
| --- | --- | --- |
| Full name (Deniyel Bedelov / Дэниел Беделов) | public | Needed for a personal site |
| University, major, years of study | public | Required content |
| Previous schools (number and city only) | public | Required content, no addresses |
| STEP academy diploma (fact only) | public | Achievement; the scan itself is omitted |
| Hobbies, startup, internship (general) | public | Required content |
| University e-mail, GitHub, LinkedIn | public | Professional contacts I choose to share |
| Future plans | public | Required content |
| Phone number | omitted | Not needed; spam and privacy risk |
| Home address | omitted | Safety |
| Date of birth | omitted | Identity-theft risk, not needed |
| Student ID number | omitted from the site | Private identifier (it appears only in the repository name, as the course requires) |
| Grades, transcripts, diploma scans | omitted | Forbidden by the brief |
| Photos of me | omitted (v1.0) | Not ready; may be added later |
| Names of teammates, startup clients and their business terms | omitted | Other people's data and confidential business information |
| Family and relationships | omitted | Private |
| Private content behind login | – | No login exists, so nothing is private on the site |

## Permissions

No information or photograph about another person is published. Team projects (AID, Smart Campus room checker) are described only by my own role and the general idea, without names of teammates or clients, so no permission is needed. If teammates' names or a group photo are added later, I will ask each person first and record their consent here.

## Risk assessment: oversharing, copyright, false claims, bias, account security

| Risk | What could go wrong | Control |
| --- | --- | --- |
| Oversharing | AI suggests adding birth date, phone, address or school addresses | Classification table above; checked by test T-13 (privacy review of all three JSON files) |
| Copyright | Copying text, photos or logos from other sites or templates | All text is my own; no third-party images, fonts or logos; LICENSES.md lists every reused item |
| False claims | AI invents awards, grades, skills or job titles | Every sentence checked against facts I gave; the AI was told not to invent facts; checked in agentic review |
| Bias in generated text | Over-promotional or stereotyped wording, uneven quality between languages | I reviewed tone in all three languages; same structure and keys in each JSON file |
| Account security | Hosting, GitHub or e-mail account taken over; secrets committed | Strong unique passwords and 2FA where available; no credentials in the repository or history; FTP password never written in files |

## Contact method

The contact section shows my university e-mail, GitHub and LinkedIn. The contact form does **not** send anything to a server: after client-side validation it opens the visitor's own mail client with the message filled in. The site therefore stores no visitor data, uses no cookies and no analytics. The chosen language is kept only in the visitor's own browser (`localStorage`).
