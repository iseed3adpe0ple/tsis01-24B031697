---
id: 7
date: 2026-12-04
tool: Claude (claude.ai agent session with file tools, shell and browser)
model: Claude Opus 5.5
stage: review
---
## Prompt summary

I asked the assistant to act as a reviewer agent and review `src/` against the requirements, security, accessibility and maintainability, returning numbered findings that I would accept, correct or reject.

## Exact prompt

```
Review: act as a reviewer agent. Review src/ against docs/requirements.csv, security, accessibility and maintainability. Give numbered findings; I will accept, correct or reject each.
```

## Complete response

(During this turn the assistant searched the code for the points below, opened `http://deniyel-bedelov.xo.je` in the built-in browser to confirm the HTTPS redirect (T-29), wrote the findings with "pending" decisions into `docs/05_ai_review.md` and committed. Its reply, verbatim:)

````
Ревью готово. Я проверил `src/` по требованиям, безопасности, доступности и поддерживаемости, а важные пункты сверил с кодом и живым сайтом. Заодно проверил, что `http://` перенаправляет на `https://` (T-29, PASS). Замечания записаны в `docs/05_ai_review.md`, решение по каждому за тобой.

**Замечания:**

**R-01 · Приватность.** Ссылка «Source code on GitHub» на сайте показывает студенческий ID в адресе (`tsis01-24B031697`). А в `02_content_privacy.md` написано, что ID на сайт не попадает. Нужно либо убрать ссылку, либо поправить документ.

**R-02 · Безопасность.** Нет заголовка HSTS (`Strict-Transport-Security`). Редирект на HTTPS работает, но HSTS защищает и от первого незащищённого запроса при повторных визитах.

**R-03 · Доступность.** Скринридер читает кнопки языков как «К-К», «Р-У», «И-Эн». Лучше дать им доступные имена: «Қазақша», «Русский», «English». Видимый текст при этом останется коротким.

**R-04 · Совместимость.** Фон шапки задан через `color-mix()` без запасного варианта. В старых Safari (до 16.2) и Firefox (до 113) шапка станет прозрачной, и текст будет просвечивать под ней.

**R-05 · Поддерживаемость.** Английский текст хранится дважды: в `index.html` и в `en.json`. Проверка `check_i18n.py` их не сравнивает, так что они могут разойтись.

**R-06 · Производительность.** Переводы грузятся с `no-cache`, а заголовков кэширования нет, поэтому при каждом визите всё перепроверяется. Можно добавить кэш на неделю.

**R-07 · SEO.** Добавить `hreflang`-ссылки и Open Graph для трёх языковых версий.

**R-08 · Поддерживаемость.** Шапка и кнопки языков продублированы в `index.html` и `404.html`. Можно генерировать обе страницы из одного шаблона скриптом сборки.

**R-09 · Пробел в тестах.** Проверены только браузеры на Chromium. Firefox и Safari не покрыты.

**Как ответить.** По гайду нужно минимум **3 accepted, 1 corrected, 1 rejected**, и решения должны быть твои. Пиши в таком формате:

```
R-01 accept
R-02 correct: <как сделать по-другому>
R-07 reject: <почему>
...
```

Если нужна моя рекомендация, скажу так. Явно стоит принять R-02, R-03, R-04 и R-05. В R-01 есть что исправить по-своему: например, оставить ссылку, раз имя репозитория задано курсом, но честно поправить документ о приватности. R-08 логично отклонить: шаблонизатор ради двух страниц только усложнит статический сайт. Но решаешь ты.
````

## Output used

Findings R-01 – R-09 in `docs/05_ai_review.md`. My decisions are recorded there and in exchange 8.

## Problems found

- I verified each important finding myself before deciding: R-01 (the link really contained the student ID), R-02 (no HSTS header in the hosted response, T-22), R-03 (accessible name was "KK"), R-04 (`color-mix()` without fallback in `styles.css`), R-05 (`check_i18n.py` did not read the HTML text), R-06 (`cache: 'no-cache'` in `app.js`).
- The assistant also recommended decisions; I did not follow its recommendation for R-01 (it suggested keeping the link and editing the privacy document; I removed the link).

## Changes made

- Commit `5b6de13` "T7: agentic review findings R-01..R-09 (decisions pending), redirect test T-29".

## Verification sources

- `src/` code, hosted response headers (T-22), HTTP→HTTPS redirect (T-29).
- Can I use, `color-mix()`: https://caniuse.com/mdn-css_types_color_color-mix (Safari/iOS Safari 16.2+, Firefox 113+), checked 2026-12-04.
