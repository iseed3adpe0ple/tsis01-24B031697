---
id: 8
date: 2026-12-04
tool: Claude (claude.ai agent session with file tools, shell and browser)
model: Claude Opus 5.5
stage: refactoring
---
## Prompt summary

I gave my decisions on the review findings (R-01 corrected, R-02 – R-06 accepted, R-08 rejected, R-07 and R-09 to be discussed). The assistant implemented them — including refactoring the i18n check tool and the caching/fetch logic — re-tested locally and on the hosted site, and explained R-07 in more detail.

## Exact prompt

Two messages within one turn:

```
r-01 correct: убери ссылку
r-02 accept
r-03 accept
r-04 accept
r-05 accept
r-06 accept
r-07 не знаю, насчет этого подробнее
```

```
r-08 reject
r-09 разберемся
```

## Complete response

(During this turn the assistant removed the repository link and its translation keys, added HSTS and `mod_expires` rules to `.htaccess`, added accessible names to the language buttons, a background fallback in CSS, removed `cache: 'no-cache'` from `app.js`, extended `tools/check_i18n.py` with an HTML parser that compares the English fallback with `en.json` (and proved it with a deliberate change that was then reverted), re-ran html-validate, Lighthouse and Playwright, committed, pushed, uploaded the release through File Manager and checked the hosted headers. Its reply, verbatim:)

```
Принятые замечания внедрены, перепроверены и уже работают на сайте:
- **R-01 (corrected):** ссылка на репозиторий со студенческим ID убрана.
- **R-02:** HSTS включён: `max-age=31536000` реально приходит с сервера.
- **R-03:** кнопки языков называются «KK — Қазақша», «RU — Русский», «EN — English». «KK» стоит первым, чтобы не сломать правило совпадения видимого текста и доступного имени.
- **R-04:** у шапки появился запасной фон для старых браузеров.
- **R-05:** `check_i18n.py` теперь сравнивает английский текст в HTML с `en.json`. Я специально испортил одну фразу, и проверка это поймала.
- **R-06:** CSS, JS и JSON кэшируются на неделю, HTML всегда перепроверяется.
- **R-08 (rejected):** записал причину так: «всего 2 страницы, шаблонизатор добавил бы шаг сборки и зависимость в статический сайт, который заливается как есть». Если формулировка не твоя, напиши свою.

Lighthouse по-прежнему 100/100/100/100. Добавлены тесты T-30…T-32, всё запушено.

**R-07 подробнее.** Тут два отдельных предложения:

1. **`hreflang`.** Это теги в `<head>`, которые говорят Google: «у страницы есть версии на kk, ru и en, вот их адреса». Подвох в том, что у нас язык переключает JavaScript, а сам HTML всегда приходит на английском. Значит, по адресам `?lang=kk` и `?lang=ru` робот без JS получит тот же английский текст. Получается, `hreflang` пообещает поисковику то, чего сервер на деле не отдаёт. Чтобы это было честно, нужны три отдельные HTML-страницы, а это как раз то решение, которое мы отвергли в D-01.
2. **Open Graph.** Это превью ссылки, когда ей делятся в Telegram или LinkedIn: заголовок, описание, картинка. Оно полезно, но по той же причине всегда будет английским. Картинки-превью у нас нет: её надо делать, и она увеличит размер.

Для студенческого сайта, который проверяют по прямой ссылке, поисковая оптимизация не цель. Варианты такие:
- **reject:** обоснованно, по причине выше;
- **correct:** добавить только английский Open Graph (заголовок и описание, без картинки), а `hreflang` не делать.

**R-09** («разберемся») закроет ручной тестировщик: пусть откроет сайт на своём телефоне (часто это Safari на iPhone) и, если есть, в Firefox на ноутбуке. Тогда я впишу: «R-09 accepted, covered by manual test».

**Что осталось до сдачи:**
1. Твоё решение по R-07.
2. **Ручной тест с человеком**: имя, устройство и браузер, что он нашёл. Можно сегодня или завтра.
3. Потом я соберу финальные документы: 6+ AI-обменов, деплой, чекпоинты, README, `submission.json`, отчёт PDF, AI Evidence PDF и презентацию .pptx. Затем ставлю тег **v1.0** и даю тебе SHA для формы.
4. **Рефлексию (400–600 слов)** я набросаю по реальным событиям, но ты её прочитаешь и поправишь своими словами: на защите спросят именно тебя.
```

## Output used

All accepted/corrected changes (commit `b5f6131`), extended `tools/check_i18n.py`, tests T-30 – T-32. After the explanation I rejected R-07 ("reject") and R-09 was covered by the manual tests T-33 and T-34.

## Problems found

- In its review reply (exchange 7) the "KK" accessible-name fix was suggested as "Қазақша" only; that would have broken the label-in-name rule fixed in D-03. The implemented version keeps the visible text first ("KK — Қазақша"), verified by Lighthouse (T-30).
- R-06 trade-off: a changed CSS/JS file can stay cached for up to a week for returning visitors; accepted knowingly.
- "D-01" in the R-07 explanation should be "D-01 design decision" (in `03_design.md`), not defect D-01 — same label used twice.

## Changes made

- Commit `b5f6131` "review: apply R-01 (corrected), R-02..R-06 (accepted)"; decisions recorded in `docs/05_ai_review.md`.

## Verification sources

- Hosted response headers after re-upload (T-32): HSTS `max-age=31536000`, `app.js` `max-age=604800`, HTML `max-age=0`.
- Lighthouse report `docs/evidence/local-run-2026-12-04d/lighthouse-mobile.json`, `tools/check_i18n.py` negative test (T-31).
