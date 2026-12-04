---
id: 6
date: 2026-12-04
tool: Claude (claude.ai agent session with file tools, shell and browser)
model: Claude Opus 5.5
stage: debugging
---
## Prompt summary

I asked the assistant to fix defects D-01 – D-03 found in testing, re-run the affected tests locally and on the deployed site, and refactor `app.js` and CSS where it improves maintainability, explaining what changed and why.

## Exact prompt

```
Debugging + refactoring: fix defects D-01..D-03 from docs/04_testing.md, re-run the affected tests against the local build and the deployed HTTPS site, and refactor app.js/CSS where it improves maintainability. Show what changed and why.
```

## Complete response

(During this turn the assistant changed both HTML pages, moved the no-JS rules into `nojs.css`, rewrote `app.js` into modules, introduced the `--error` CSS variable, re-ran html-validate, Lighthouse, Playwright and a no-JavaScript test, committed and pushed, rebuilt the release from the GitHub commit inside the File Manager page and uploaded it with Upload & Extract, then measured the hosted page in the built-in browser. Its reply, verbatim:)

```
Все три дефекта исправлены, а исправленная версия перепроверена локально и на живом сайте.

**Что изменилось и почему**

| Дефект | Причина | Исправление | Проверка |
|---|---|---|---|
| **D-01** | `<!doctype html>` в нижнем регистре, html-validate выдаёт ошибку | `<!DOCTYPE html>` в обеих страницах | T-23: 0 ошибок |
| **D-02** (CLS 0.397) | Правила «без JS показывать меню» срабатывали до загрузки скрипта, поэтому меню на мобилке сначала появлялось, а потом пряталось и сдвигало всю страницу | Эти правила вынесены в `nojs.css`, который подключается внутри `<noscript>`. Теперь меню скрыто с первой отрисовки, а без JS навигация по-прежнему видна | T-24: Lighthouse **Performance 81 → 100**, CLS **0**. T-26: без JS сайт работает |
| **D-03** | Видимый текст логотипа «DB» не входил в его aria-label (WCAG 2.5.3) | aria-label теперь «DB — Deniyel Bedelov, home» | T-25: аудит проходит, Accessibility 100 |

**Рефакторинг**
- **app.js.** Все константы собраны в один объект `CONFIG`. Код разбит на четыре модуля: `I18n`, `Menu`, `ContactForm`, `Reveal`. Определение языка стало упорядоченным списком: `?lang=` → сохранённый → язык браузера → `en`. Убрано условие, которое было всегда истинным. Валидация формы разделена на `validate()` и `mailtoHref()`.
- **Поведение.** Язык сохраняется и попадает в URL **только при клике** посетителя. Раньше при каждом первом заходе в `localStorage` автоматически записывался язык браузера.
- **CSS.** Одна переменная `--error` для светлой и тёмной темы заменила два дублирующихся блока правил.

**Перепроверка**
- **Локально:** все тесты T-01…T-11 повторно прошли (T-27), ошибок в консоли нет. Lighthouse: 100 / 100 / 100 / 100.
- **На хостинге:** я перезалил коммит `f18435a` через File Manager. T-28: на 375 px CLS 0, скролла нет, сервер отдаёт исправленный HTML.

Попутно заметил особенность хостинга: при первом заходе InfinityFree сначала показывает короткую JS-проверку против ботов (в адресе появляется `&i=1`). Браузеры проходят её сами, а инструменты без JS видят только эту проверку. Я записал это в ограничения хостинга, оно пойдёт в отчёт.

Итого 29 тестов (T-01…T-28 плюс исходные), в репозитории 15 коммитов, всё запушено.

**Следующий шаг — агентное ревью.** Отправь:
[the review prompt — reproduced exactly in ai/exchange-07.md]
Я выдам пронумерованный список замечаний, а ты по каждому решишь: принять, исправить по-своему или отклонить. По гайду нужно минимум 3 принятых, 1 исправленный и 1 отклонённый.
```

## Output used

`src/index.html`, `src/404.html`, `src/assets/css/nojs.css`, `src/assets/css/styles.css`, `src/assets/js/app.js`; tests T-23 – T-28.

## Problems found

- The reply says "29 тестов (T-01…T-28 плюс исходные)" — that count is wrong: at that point there were 28 tests (T-01 – T-28). `tests.csv` is the correct source.
- On the first hosted check the browser tab still showed the cached old page (old aria-label); the assistant re-checked the HTML served with `cache: no-store` and then reloaded the page, which showed the fix.

## Changes made

- Commit `f18435a` "fix: D-01 doctype, D-02 layout shift, D-03 label in name; refactor app.js and CSS"; commit `4a21968` (hosted re-test T-28).

## Verification sources

- html-validate (0 errors), Lighthouse report `docs/evidence/local-run-2026-12-04c/lighthouse-mobile.json` (100/100/100/100, CLS 0), Playwright results in the same folder.
- Hosted site: `performance.getEntriesByType('layout-shift')` sum = 0 at 375 px.
- WCAG 2.1 Success Criterion 2.5.3 Label in Name (via Lighthouse audit `label-content-name-mismatch`).
