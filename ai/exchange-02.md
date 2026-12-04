---
id: 2
date: 2026-12-04
tool: Claude (claude.ai agent session with file tools, shell and browser)
model: Claude Opus 5.5
stage: planning
---
## Prompt summary

I chose Claude in this chat as the vibe-coding tool and gave the facts for the site (major, schools, hobbies, STEP diploma, startup, internship, projects, plans, contacts). The assistant created the requirements baseline, privacy assessment, design and UML, and wrote the initial implementation prompt for me to review.

## Exact prompt

Three messages sent within one turn (my birth date is redacted here because it must not be published):

```
1. а
2. Information Systems, 2024, 3rd course, 1-8 school-гимназия 22, 9-11 134 лицей, оба в алматы, да давай игра на пианино, игра на гитаре и электро в том числе литература, у меня есть диплом об окончании малой академии ШАГ (STEP), предметы я тебе скину скриншоты попозже, да упомяни стартапп и стажка в Goodbridge, в проектах напиши и стартап и вот смарт кампус рум, 

насчет планов на будущее, планирую закончить университет в 28, поехать на магистратуру за границу преимущественно америка канада европа, а потом остаться там жить и завести семью
контакты да публикуй и линкедин есть c моим именем, пока без фото

3. я не знаю
4. аккаунта нету, для гитхаба я могу дать тебе доступ через браузер, и я не знаю что за чекпоинты я не понял про что ты
```

```
28 год окончания*
```

```
а у меня др [birth date — redacted]
```

## Complete response

(During this turn the assistant created the repository from the template and made 5 commits: T1 requirements, T2 privacy, T3 design + diagrams, AGENTS.md + LICENSES.md. Its reply, verbatim:)

````
Первая часть готова. В репозитории `tsis01-24B031697` уже 6 осмысленных коммитов:
- **T1**: требования (`requirements.csv`: 11 FR, 8 NFR, 8 US, 11 AC, две итерации), аудитория, риски, бэклог.
- **T2**: инвентарь контента и что публично, что скрыто. Дату рождения, как и телефон, адрес, ID и оценки, я **на сайт не ставлю**: это персональные данные, курс требует их не публиковать.
- **T3**: sitemap, вайрфреймы для десктопа и мобилки, sequence- и class-диаграммы в Mermaid, 3 дизайн-решения с trade-offs.
- **AGENTS.md** и **LICENSES.md**.

Сайт пока не генерировал, и это сделано специально. Задание требует, чтобы код появился из твоего «exact initial prompt» по готовым требованиям и дизайну, а промпт и первый результат сохраняются как доказательство. Поэтому следующий шаг за тобой.

**Про чекпоинты.** TSIS расшифровывается как «Teacher Supervised», и в лекции 5 точек, где преподаватель должен посмотреть твой прогресс: утверждение требований, дизайна, прототипа, тестов и запуска. Обычно это происходит на парах. Если ты ничего ему не показывал, в `08_checkpoints.md` я честно так и напишу: гайд прямо запрещает выдумывать. Можно получить хотя бы один настоящий чекпоинт: до воскресенья скинь ему в Teams ссылку на сайт или репозиторий и спроси, всё ли ок. Его ответ мы задокументируем.

**Что нужно от тебя:**
1. **GitHub:** создай на своём аккаунте **пустой публичный** репозиторий `tsis01-24B031697`, без README. Напиши, когда будет готов: я подключу его к сессии и запушу всё сам, браузер не понадобится.
2. **InfinityFree:** зарегистрируйся сам (пароли за тебя я не ввожу) и создай бесплатный поддомен. Советую по имени, например `deniyel-bedelov`, а не по студенческому ID.
3. **Group для формы:** посмотри название класса или группы в Teams, где висит это задание, или спроси у одногруппников, что они пишут.
4. **Ручной тестировщик:** кто протестирует сайт (достаточно имени) и сможет ли он сделать это сегодня или завтра?

**Дальше просто отправь мне следующее сообщение.** Заполни квадратные скобки и приложи скриншоты предметов. Это и будет твой initial prompt:

[the full initial prompt — reproduced exactly in docs/evidence/initial-prompt.md]

Последний пункт в «Plans» (про семью) оставил, раз ты сам этого хотел. Если передумаешь, просто удали из промпта.
````

## Output used

- `docs/01_requirements.md`, `docs/requirements.csv`, `docs/02_content_privacy.md`, `docs/03_design.md`, `docs/diagrams/*`, `AGENTS.md`, `LICENSES.md`.
- The initial prompt (`docs/evidence/initial-prompt.md`), which I approved in exchange 3.

## Problems found

- The assistant first wrote that PHP `mail()` "is not available" on InfinityFree; it then checked InfinityFree's own forum documentation and corrected the wording to "heavily restricted, most messages are rejected".
- The birth date I sent is personal data; it was kept out of the site and is redacted here.

## Changes made

- Commits `5095325` (T1), `cddbfb4` (T2), `3112693` (T3), `863c5ac` (AGENTS/LICENSES).

## Verification sources

- InfinityFree forum article "Sending email from your website (PHP mail)": https://forum.infinityfree.com/t/sending-email-from-your-website-php-mail/49242
- Course brief and submission guide (required IDs, file formats, test markers).
