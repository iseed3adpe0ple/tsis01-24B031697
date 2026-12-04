---
id: 1
date: 2026-12-04
tool: Claude (claude.ai agent session with file tools, shell and browser)
model: Claude Opus 5.5
stage: planning
---
## Prompt summary

I gave the assistant the course template (zip), the TSIS #01 brief (Lesson 14 PDF) and the submission guide PDF, plus the MS Forms link, and asked it to complete the assignment according to the brief and format it according to the submission guide.

## Exact prompt

Attachments: `tsis01-template.zip`, `Lesson_14_-_Software_Engineering_-_TSIS_01.pdf`, `TSIS_01_Submission_Guide.pdf`.

```
[MS Forms link of the TSIS assignment — redacted: personal submission link]


You must complete the form provided via the MS Forms link. This is MANDATORY.
Failure to do so will result in a score of 0.
All assignments are graded exclusively based on this form.
First, complete the assignment as described in "Lesson 14 - Software Engineering - TSIS 01.pdf," then format it according to the "TSIS #01 Submission Guide.pdf" for submission and grading.

Read the instructions in the file "TSIS #01 Submission Guide.pdf" carefully.
```

## Complete response

(Before answering, the assistant read both PDFs and unpacked the template. Its reply, verbatim:)

```
Задание большое, а до дедлайна (6 декабря, 23:59) осталось меньше трёх дней. Нужно собрать сайт на трёх языках, репозиторий `tsis01-24B031697` по точной структуре из гайда, 8 md-документов, два CSV, диаграммы, 6 AI-обменов, отчёт и AI Evidence в PDF, презентацию .pptx, `submission.json`, а потом залить всё на InfinityFree и заполнить форму. Большую часть могу сделать я. Но гайд прямо требует, чтобы тесты, AI-обмены и чекпоинты были настоящими и всё было правдой. Поэтому сначала несколько вопросов: на них можешь ответить только ты.

**1. Платформа и инструмент**
- Где делаем vibe coding? Вариант А: я генерирую сайт здесь, в этом чате (Claude Opus 5.5). Тогда эти обмены и станут настоящими exchange-01…06, а в `vibe_project_url` пойдёт ссылка на расшаренный чат. Вариант Б: Bolt.new на бесплатных токенах. Тогда промпты в Bolt вставляешь ты, а я их пишу и проверяю результат. Я советую А: быстрее, и всю переписку можно честно задокументировать.

**2. Контент сайта.** Пиши как есть, я переведу на kk/ru/en и отполирую.
- Твоя специальность (major) в KBTU и год поступления.
- Школа, которую ты окончил: название и город.
- Интересы. Могу взять то, что знаю: пианино (вещи из Silent Hill, «Idea 10»), инди-рок 2000-х, книги (Гессе, Джек Лондон, Лавкрафт), зал. Что из этого публикуем?
- Достижения: олимпиады, сертификаты (например, Netacad Cybersecurity), что-то ещё?
- Пройденные предметы. Сейчас у меня есть Software Engineering (AI-Driven SE), Basics of Information Systems, Cybersecurity Essentials (Netacad), литература. Допиши остальные.
- Внеучебное: упоминаем стартап AID? Если да, то только в общих словах, без клиента.
- Проекты: Smart Campus room checker (групповой, с Акежаном и Искандером), AID, что-то своё?
- Планы на будущее: учёба, карьера, направление.
- Контакт: можно ли публиковать `d_bedelov@kbtu.kz` и GitHub `iseed3adpe0ple`? Есть LinkedIn?
- Фото: будет своё или делаем без фото?

**3. Данные для формы.** Что вписывать в поле «group»? Номер группы или секции, как в Teams.

**4. Что можешь сделать только ты** (пароли и создание аккаунтов я за тебя не ввожу):
- InfinityFree: аккаунт уже есть? Если нет, зарегистрируйся и создай бесплатный поддомен, например `24b031697.freedev.app`. После этого я могу через встроенный браузер залить файлы в File Manager, когда ты будешь залогинен.
- GitHub: ты сам создаёшь публичный репозиторий `tsis01-24B031697`, а я готовлю его содержимое с нормальной историей коммитов. Или подключи папку на компьютере, и я всё положу туда.
- Ручное тестирование с другим человеком: кто это будет (достаточно имени) и когда? Например, девушка или кто-то из одногруппников.
- Чекпоинты с преподавателем (5 штук): какие-то уже были на парах во вторник? Если нет, я так и напишу в `08_checkpoints.md`, без выдумок.

Пока ждём ответов, могу заготовить структуру репозитория, требования, дизайн и UML. Ссылка на форму сохранена: заполняем её в самом конце, когда будут готовы SHA тега v1.0 и `submission.json`.
```

## Output used

- The list of deliverables and the decision to use Claude in this chat as the vibe-coding tool (I answered "а" = option A in exchange 2).
- The questions became my checklist of facts to provide.

## Problems found

- The assistant suggested publishing hobbies it already knew about from earlier chats (e.g. gym, specific bands). I chose only piano, guitar and literature.
- It suggested a student-ID subdomain; I used a name-based one instead (`deniyel-bedelov.xo.je`) because the student ID is a private identifier.

## Changes made

None to files — planning only.

## Verification sources

- `Lesson_14_-_Software_Engineering_-_TSIS_01.pdf` (tasks T1–T8, required content, submission package)
- `TSIS_01_Submission_Guide.pdf` (repository structure, file formats, website rules)
