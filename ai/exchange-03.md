---
id: 3
date: 2026-12-04
tool: Claude (claude.ai agent session with file tools, shell and browser)
model: Claude Opus 5.5
stage: implementation
---
## Prompt summary

I told the assistant my group, that GitHub and InfinityFree accounts were created, and that the manual tester would come at the end — and thereby approved the initial prompt it had drafted. The assistant generated the first version of the website from that initial prompt and tested it locally.

## Exact prompt

```
group вторник с 13 до 16, гитхаб и инфинитифри сделаны, а тестировщика в конце
```

The implementation instructions the assistant followed are the initial prompt in [`docs/evidence/initial-prompt.md`](../docs/evidence/initial-prompt.md) (drafted in exchange 2, approved by this message).

## Complete response

(During this turn the assistant wrote `src/index.html`, `src/404.html`, `src/assets/css/styles.css`, `src/assets/js/app.js`, `src/i18n/{kk,ru,en}.json`, `src/favicon.svg`, `src/.htaccess`, `tools/check_i18n.py`; before the first run it removed three sentences it had written that I had not stated (film soundtracks, "classic and modern prose", "I build software with a focus on…"); saved the first output in `docs/evidence/first-output/`; ran a Playwright browser check at 375 px and 1280 px; and committed. Its reply, verbatim:)

```
Сайт сгенерирован и проверен локально. На мобилке (375 px) горизонтального скролла нет. Переключение KK/RU/EN меняет `<html lang>`, заголовок вкладки и description, выбор языка запоминается, работает `?lang=kk`. Ошибки в форме выводятся на текущем языке, первым по Tab идёт skip-link, у 404-страницы тоже есть все три кнопки языка. Ошибок в консоли нет. Скриншоты и результаты сохранены в `docs/evidence/`, в репозитории 7 коммитов. Сайт можно скачать архивом `site-upload-htdocs.zip`, а `desktop-ru.png` показывает, как выглядит русская версия.

Пару моментов я зафиксировал честно. В `initial-prompt.md` записано, что промпт написал я, а ты его одобрил своим сообщением, не заполняя квадратные скобки. Поэтому Goodbridge пока стоит одной строкой без деталей, предметов на сайте 4, а LinkedIn отсутствует: выдумывать это я не стал.

**Что нужно от тебя:**

1. **Переименуй репозиторий.** Сейчас он называется `tsis1-24B031697`, а гайд требует ровно `tsis01-24B031697`. Это делается в GitHub → Settings → Repository name. После этого я запушу все коммиты сам.
2. **InfinityFree.** Какой поддомен ты создал? Залить сайт можно двумя способами:
   - сам: File Manager → `htdocs` → удалить дефолтные файлы → загрузить содержимое `site-upload-htdocs.zip`, обязательно вместе с `.htaccess`;
   - или скажи «залей сам», зайди в аккаунт во встроенном браузере Claude, и я загружу всё через File Manager.
3. **Факты для сайта:**
   - Goodbridge: кем ты там был, когда (месяц и год) и чем занимался, 1–2 предложения;
   - скриншоты пройденных предметов;
   - ссылка на LinkedIn.
4. **AI-обмены (T7).** Нужно минимум 6 по этапам. Planning (×2) и implementation у нас уже есть. Остальные три сообщения пришли мне по очереди, **после** загрузки сайта:
   - `Testing: run the full test plan (all AC-01..AC-11 + security, links, browsers) against the deployed HTTPS site and the local build, and fill docs/tests.csv with real results.`
   - `Debugging + refactoring: fix every defect found in testing, add my Goodbridge/subjects/LinkedIn facts, and refactor app.js/CSS where it improves maintainability. Show what changed and why.`
   - `Review: act as a reviewer agent. Review src/ against docs/requirements.csv, security, accessibility and maintainability. Give numbered findings; I will accept, correct or reject each.`

   После ревью ты сам решаешь по каждому пункту: принять, исправить или отклонить. Гайд требует минимум 3 принятых, 1 исправленный и 1 отклонённый, и это должны быть твои решения.

Тестировщика оставляем на конец, как ты и сказал. Но ему нужно будет реально пройтись по сайту на телефоне, и в отчёт пойдут его имя и замечания.
```

## Output used

The whole first version of `src/` (snapshot: `docs/evidence/first-output/`) and `tools/check_i18n.py`.

## Problems found

- The "Completed subjects" list contained courses I am still taking this semester (Software Engineering, Basics of IS, Cybersecurity, Literature) — fixed in exchange 4 (defect D-00).
- Goodbridge details, subjects and LinkedIn were missing because I had not filled the bracket fields of the initial prompt; the assistant left them out instead of inventing them.
- The GitHub repository I created was named `tsis1-…` instead of `tsis01-…`; I renamed it.

## Changes made

- Commit `e8cceaa` "T4: first AI-generated version of the site from the initial prompt"; commit "T6: automated browser check script and first local run evidence".

## Verification sources

- `tools/check_i18n.py` output, Playwright run `docs/evidence/local-run-2026-12-04/e2e-results.json` and screenshots.
- Submission guide "Website rules for automated checks".
