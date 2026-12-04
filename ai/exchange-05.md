---
id: 5
date: 2026-12-04
tool: Claude (claude.ai agent session with file tools, shell and browser)
model: Claude Opus 5.5
stage: testing
---
## Prompt summary

I asked the assistant to run the full test plan (all acceptance criteria plus security, links and browsers) against the local build and the deployed HTTPS site and to fill `docs/tests.csv` with real results.

## Exact prompt

```
Testing: run the full test plan (all AC-01..AC-11 + security, links, browsers) against the deployed HTTPS site https://deniyel-bedelov.xo.je and the local build, and fill docs/tests.csv with real results.
```

## Complete response

(During this turn the assistant opened the hosted URL in the Claude desktop built-in browser (HTTPS worked, but the InfinityFree default page was shown), tried to install Firefox/WebKit for Playwright (download blocked by the network allowlist), ran `npx html-validate`, Lighthouse 12 (mobile), the Playwright checks, a mailto/focus script, grep-based privacy and security checks, opened the GitHub and LinkedIn links, wrote `docs/tests.csv` (T-01 – T-19) and `docs/04_testing.md`, and committed. Its reply, verbatim:)

````
Тестирование провёл, все результаты настоящие. В `tests.csv` 19 тестов: **15 PASS, 4 FAIL**. Все AC-01…AC-11 покрыты, таблица трассировки лежит в `04_testing.md`.

**Что прошло** (локально, в Chrome на 375 и 1280 px):
- переключение KK/RU/EN, `<html lang>`, заголовок вкладки и description;
- язык запоминается после перезагрузки, работает `?lang=kk`;
- навигация, на мобилке нет горизонтального скролла, меню работает;
- валидация формы на текущем языке, `mailto:` открывается без единого запроса на сервер;
- порядок Tab и видимая рамка фокуса, страница 404;
- в контенте нет приватных данных, нет `http://` и секретов, ключи переводов совпадают;
- ссылки на GitHub и LinkedIn рабочие. LinkedIn показывает незалогиненным стену входа, это поведение самого LinkedIn.

**Найденные дефекты:**
- **D-01:** html-validate ругается на `<!doctype html>` в нижнем регистре.
- **D-02:** Lighthouse Performance 81 вместо 90+. Причина в сдвиге макета (CLS 0.397): мобильное меню сначала показывается, а потом прячется, когда загрузится JS.
- **D-03:** у логотипа «DB» aria-label не совпадает с видимым текстом. Это нарушение WCAG 2.5.3.
- **D-04:** на `https://deniyel-bedelov.xo.je` HTTPS уже работает, но сайт ещё не загружен: там стоит заглушка InfinityFree.

Firefox и Safari у меня запустить не получилось, это записано честно. Их проверит твой тестировщик на своих устройствах.

**Нужно от тебя:**
1. **Загрузи сайт** в `htdocs` из архива `site-upload-htdocs.zip`, включая `.htaccess`, и удали `index2.html`. Без этого D-04 не закрыть и не протестировать сайт на хостинге.
2. **Дай доступ на пуш:** https://github.com/apps/claude/installations/select_target → твой аккаунт → Only select repositories → `tsis01-24B031697`. Переименование я проверил, репозиторий открывается. В нём пока пусто, у меня локально уже 10 коммитов.
3. Когда сделаешь, отправь следующий обмен, debugging + refactoring:

```
Debugging + refactoring: fix defects D-01..D-04 from docs/04_testing.md, re-run the affected tests against the local build and the deployed HTTPS site, and refactor app.js/CSS where it improves maintainability. Show what changed and why.
```
````

## Output used

`docs/tests.csv` (T-01 – T-19), `docs/04_testing.md` (traceability, defects D-01 – D-04), evidence in `docs/evidence/local-run-2026-12-04*/`.

## Problems found

- The site was not deployed yet, so most "deployed" checks could not run; the assistant recorded this as a FAIL (T-19, D-04) instead of pretending. Right after this exchange I asked it to deploy; it uploaded the release through the InfinityFree File Manager in the built-in browser (I logged in myself because of the Cloudflare CAPTCHA and opened the File Manager because the account page shows the FTP password). Hosted tests T-20 – T-22 were then added.
- Firefox and Safari could not be installed in the test environment; Safari was later covered manually (T-33).

## Changes made

- Commits "T6: execute test plan, record 19 tests, traceability and 4 open defects" and "T8: first deployment to InfinityFree, hosted-site tests T-20..T-22".

## Verification sources

- html-validate (npm), Lighthouse 12 report `docs/evidence/local-run-2026-12-04/lighthouse-mobile.json`, Playwright results `e2e-results.json` and `extra-results.json`.
- Hosted site https://deniyel-bedelov.xo.je checked in the Claude desktop built-in browser.
