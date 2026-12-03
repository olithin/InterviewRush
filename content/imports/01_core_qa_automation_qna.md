# Full Stack QA Automation — Core (language-agnostic)

Format for each question:
- English interview answer, Memory cue, Common trap, Possible follow-up questions
- Вопрос на русском, Ответ на русском, Подсказка для запоминания, Типичная ловушка, Уточняющие вопросы

`**Tracks**` under a block heading sets the coach tracks (csharp, java, python, oop) for every question in the block.

## Core 01. Testing Theory & Test Design

**Tracks** csharp, java, python

### What are test levels and test types?

**English interview answer**  
Test levels describe where in the system we test: unit, integration (component/contract), system (end-to-end) and acceptance. Test types describe what we check: functional, non-functional (performance, security, usability, accessibility), and change-related (regression, retest, smoke). A type can be run at any level — for example, performance can be checked for one API endpoint or for a whole user journey.

**Memory cue**  
Levels = where (unit → acceptance). Types = what (functional / non-functional / change-related).

**Common trap**  
Listing "smoke, regression, unit" as one list — mixing levels and types shows weak fundamentals.

**Possible follow-up questions**
- Which level gives the fastest feedback?
- Where does contract testing fit?

**Вопрос на русском**  
Что такое уровни и виды тестирования?

**Ответ на русском**  
Уровни тестирования отвечают на вопрос «где в системе мы тестируем»: модульный (unit), интеграционный (компонентный и контрактный), системный (сквозной, end-to-end) и приёмочный. Виды тестирования отвечают на вопрос «что мы проверяем»: функциональное, нефункциональное (производительность, безопасность, удобство использования, доступность) и связанное с изменениями (регрессионное, повторное, smoke). Любой вид можно запускать на любом уровне: например, производительность можно проверять и на одном API-методе, и на целом пользовательском сценарии.

**Подсказка для запоминания**  
Уровни = где (от unit до приёмочного). Виды = что (функциональное / нефункциональное / связанное с изменениями).

**Типичная ловушка**  
Перечислять «smoke, регрессия, unit» одним списком: смешение уровней и видов выдаёт слабую базу.

**Уточняющие вопросы**
- Какой уровень даёт самую быструю обратную связь?
- Где в этой схеме место контрактному тестированию?

### What is the test pyramid and how does it apply to a full stack product?

**English interview answer**  
The pyramid says to have many fast, cheap unit tests, fewer integration/API tests, and only a small number of slow end-to-end UI tests. For a full stack product I put most business-rule checks at API and service level, use contract tests between services, and keep UI tests for a few critical user journeys like login and payment. The goal is fast, stable feedback with the right risk coverage, not a fixed ratio.

**Memory cue**  
Wide bottom (unit/API), thin top (UI). Push checks down.

**Common trap**  
The "ice cream cone" — hundreds of UI tests and almost no API tests — is slow and flaky; do not describe it as a good strategy.

**Possible follow-up questions**
- What is the testing trophy?
- Which checks would you never put in UI tests?

**Вопрос на русском**  
Что такое пирамида тестирования и как она применяется к full stack продукту?

**Ответ на русском**  
Пирамида говорит: много быстрых и дешёвых unit-тестов, меньше интеграционных и API-тестов и совсем немного медленных сквозных UI-тестов. В full stack продукте я проверяю бизнес-правила в основном на уровне API и сервисов, между сервисами использую контрактные тесты, а UI-тестами закрываю несколько критичных пользовательских сценариев, например вход и оплату. Цель — быстрая и стабильная обратная связь и покрытие рисков, а не жёсткое соотношение тестов.

**Подсказка для запоминания**  
Широкое основание (unit/API), узкая вершина (UI). Проверки нужно опускать вниз.

**Типичная ловушка**  
«Рожок мороженого» (anti-pattern «ice cream cone»): сотни UI-тестов и почти нет API-тестов. Это медленно и нестабильно, хвалить такую стратегию нельзя.

**Уточняющие вопросы**
- Что такое «трофей тестирования» (testing trophy)?
- Какие проверки вы бы никогда не стали делать в UI-тестах?

### Explain equivalence partitioning and boundary value analysis with an example.

**English interview answer**  
Equivalence partitioning splits inputs into groups that the system should treat the same way, so one value per group is enough. Boundary value analysis tests the edges of those groups, because off-by-one bugs live there. For a transfer amount allowed from 1 to 10,000, partitions are below 1, 1–10,000 and above 10,000; boundaries are 0, 1, 2 and 9,999, 10,000, 10,001, plus invalid formats like negative, empty and too many decimals.

**Memory cue**  
Partitions = one value per group. Boundaries = min-1, min, min+1, max-1, max, max+1.

**Common trap**  
Forgetting invalid partitions (empty, null, wrong type, too many decimals) — most real bugs are there.

**Possible follow-up questions**
- How would you test a date range field?
- How many test cases does a 1–100 field need?

**Вопрос на русском**  
Объясните классы эквивалентности и анализ граничных значений на примере.

**Ответ на русском**  
Классы эквивалентности делят входные данные на группы, которые система должна обрабатывать одинаково, поэтому достаточно одного значения из каждой группы. Анализ граничных значений проверяет края этих групп, потому что ошибки «на единицу» живут именно там. Для суммы перевода от 1 до 10 000 классы такие: меньше 1, от 1 до 10 000 и больше 10 000. Границы: 0, 1, 2 и 9 999, 10 000, 10 001. Дополнительно проверяю неверные форматы: отрицательное число, пустое значение, слишком много знаков после запятой.

**Подсказка для запоминания**  
Классы = одно значение из группы. Границы = min−1, min, min+1, max−1, max, max+1.

**Типичная ловушка**  
Забыть невалидные классы (пусто, null, не тот тип, лишние знаки после запятой): большинство реальных багов именно там.

**Уточняющие вопросы**
- Как бы вы тестировали поле с диапазоном дат?
- Сколько тест-кейсов нужно для поля со значениями от 1 до 100?

### What are decision tables, state transition and pairwise testing?

**English interview answer**  
A decision table lists combinations of conditions and the expected action, which is useful for business rules like discounts or fees. State transition testing models statuses and allowed moves, for example a payment going Created → Authorized → Captured → Refunded, and checks that invalid moves are rejected. Pairwise testing covers every pair of parameter values instead of all combinations, which cuts the number of cases a lot while still catching most interaction bugs.

**Memory cue**  
Rules → decision table. Statuses → state transition. Many parameters → pairwise.

**Common trap**  
In state testing, checking only the happy path and not the forbidden transitions (refund before capture).

**Possible follow-up questions**
- Draw the state diagram for an order.
- Which tool would you use for pairwise?

**Вопрос на русском**  
Что такое таблицы решений, тестирование переходов состояний и pairwise-тестирование?

**Ответ на русском**  
Таблица решений перечисляет комбинации условий и ожидаемое действие; она удобна для бизнес-правил, например скидок или комиссий. Тестирование переходов состояний моделирует статусы и допустимые переходы, например платёж проходит Created → Authorized → Captured → Refunded, и проверяет, что недопустимые переходы отклоняются. Pairwise-тестирование покрывает каждую пару значений параметров вместо всех комбинаций: число кейсов сильно сокращается, а большинство багов взаимодействия всё равно находится.

**Подсказка для запоминания**  
Правила → таблица решений. Статусы → переходы состояний. Много параметров → pairwise.

**Типичная ловушка**  
В тестировании состояний проверять только «счастливый путь» и не проверять запрещённые переходы (возврат до списания).

**Уточняющие вопросы**
- Нарисуйте диаграмму состояний заказа.
- Каким инструментом вы бы пользовались для pairwise?

### What is the difference between severity and priority?

**English interview answer**  
Severity is how much the bug affects the system; priority is how urgently it must be fixed for the business. They are usually related but not always. A typo in the company name on the home page is low severity but high priority; a crash in a rarely used admin report can be high severity but low priority.

**Memory cue**  
Severity = impact (QA). Priority = urgency (business/PO).

**Common trap**  
Saying they are the same thing, or that QA alone sets priority.

**Possible follow-up questions**
- Who sets priority in your team?
- Give an example of a blocker.

**Вопрос на русском**  
В чём разница между severity и priority?

**Ответ на русском**  
Severity (серьёзность) показывает, насколько сильно баг влияет на систему. Priority (приоритет) показывает, насколько срочно его нужно исправить с точки зрения бизнеса. Обычно они связаны, но не всегда. Опечатка в названии компании на главной странице имеет низкую серьёзность, но высокий приоритет. Падение в редко используемом админском отчёте может иметь высокую серьёзность, но низкий приоритет.

**Подсказка для запоминания**  
Severity = влияние (оценивает QA). Priority = срочность (бизнес / владелец продукта).

**Типичная ловушка**  
Говорить, что это одно и то же, или что приоритет выставляет только QA.

**Уточняющие вопросы**
- Кто в вашей команде выставляет приоритет?
- Приведите пример блокера.

### What does a good bug report contain and what is the bug lifecycle?

**English interview answer**  
A good bug report has a clear title, environment and build, preconditions, exact steps, expected vs actual result, evidence (logs, request/response, screenshot or video), severity and any correlation ID. The lifecycle is usually New → Assigned → In Progress → Fixed → Ready for test → Verified/Closed, with Reopened, Rejected, Duplicate or Deferred as side paths. The key is that anyone can reproduce it without asking me.

**Memory cue**  
Title + steps + expected/actual + evidence + environment = reproducible.

**Common trap**  
Writing "does not work" without steps, data and the request ID from logs.

**Possible follow-up questions**
- How do you report a bug you cannot reproduce consistently?
- What do you do when a developer rejects your bug?

**Вопрос на русском**  
Что должен содержать хороший баг-репорт и каков жизненный цикл бага?

**Ответ на русском**  
В хорошем баг-репорте есть понятный заголовок, окружение и сборка, предусловия, точные шаги, ожидаемый и фактический результат, доказательства (логи, запрос и ответ, скриншот или видео), серьёзность и, если есть, correlation ID. Жизненный цикл обычно такой: New → Assigned → In Progress → Fixed → Ready for test → Verified/Closed, а боковые ветки — Reopened, Rejected, Duplicate, Deferred. Главное, чтобы любой человек смог воспроизвести баг, не задавая мне вопросов.

**Подсказка для запоминания**  
Заголовок + шаги + ожидаемое/фактическое + доказательства + окружение = воспроизводимость.

**Типичная ловушка**  
Написать «не работает» без шагов, данных и ID запроса из логов.

**Уточняющие вопросы**
- Как вы заводите баг, который воспроизводится не всегда?
- Что делаете, если разработчик отклонил ваш баг?

### What is the difference between smoke, sanity, regression and retesting?

**English interview answer**  
Smoke is a quick, broad check that the build is alive and the critical paths work, so it is worth testing further. Sanity is a narrow check of a specific area after a small change or fix. Retesting confirms that a particular fixed bug is really fixed, while regression checks that the change did not break anything that worked before.

**Memory cue**  
Smoke = alive? Sanity = this change ok? Retest = this bug fixed? Regression = nothing else broken?

**Common trap**  
Mixing retest and regression — they answer different questions.

**Possible follow-up questions**
- What goes into your smoke suite?
- How do you choose a regression scope for a hotfix?

**Вопрос на русском**  
В чём разница между smoke, sanity, регрессионным и повторным тестированием?

**Ответ на русском**  
Smoke — быстрая широкая проверка, что сборка «жива» и критичные пути работают, то есть её стоит тестировать дальше. Sanity — узкая проверка конкретной области после небольшого изменения или исправления. Повторное тестирование (ретест) подтверждает, что конкретный исправленный баг действительно исправлен. Регрессионное тестирование проверяет, что изменение не сломало то, что раньше работало.

**Подсказка для запоминания**  
Smoke = жива ли сборка? Sanity = это изменение в порядке? Ретест = баг исправлен? Регрессия = ничего больше не сломалось?

**Типичная ловушка**  
Путать ретест и регрессию: они отвечают на разные вопросы.

**Уточняющие вопросы**
- Что входит в ваш smoke-набор?
- Как вы выбираете объём регрессии для срочного исправления (hotfix)?

### How do you approach risk-based testing when time is limited?

**English interview answer**  
I estimate risk as probability of failure times business impact. High-risk areas are money flows, auth, data integrity, recently changed code and integrations with external providers. I test those first and deepest, cover medium risk with happy paths and key negatives, and clearly tell stakeholders what was not tested and why.

**Memory cue**  
Risk = probability × impact. Test money and change first.

**Common trap**  
Trying to test everything equally and silently skipping the rest.

**Possible follow-up questions**
- How do you communicate untested risk?
- What data helps you estimate risk?

**Вопрос на русском**  
Как вы подходите к тестированию на основе рисков, когда времени мало?

**Ответ на русском**  
Я оцениваю риск как вероятность отказа, умноженную на влияние на бизнес. Зоны высокого риска — денежные потоки, авторизация, целостность данных, недавно изменённый код и интеграции с внешними провайдерами. Их я тестирую первыми и глубже всего, средний риск закрываю основными сценариями и ключевыми негативными проверками, а заинтересованным сторонам честно говорю, что не протестировано и почему.

**Подсказка для запоминания**  
Риск = вероятность × влияние. Сначала деньги и изменения.

**Типичная ловушка**  
Пытаться тестировать всё одинаково и молча пропустить остальное.

**Уточняющие вопросы**
- Как вы сообщаете о нетестированных рисках?
- Какие данные помогают оценить риск?

### What is the difference between a test strategy and a test plan?

**English interview answer**  
A test strategy is the long-term approach for a product or organisation: test levels, types, tools, environments, automation approach, quality gates. A test plan is specific to a release or feature: scope, out of scope, schedule, resources, entry/exit criteria, risks and deliverables. Strategy answers how we test in general; plan answers what we test this time.

**Memory cue**  
Strategy = how we test (long-term). Plan = what and when (this release).

**Common trap**  
Describing a huge formal document nobody reads — show that you keep it lightweight and useful.

**Possible follow-up questions**
- What are entry and exit criteria?
- What would you put in a one-page test plan?

**Вопрос на русском**  
В чём разница между тест-стратегией и тест-планом?

**Ответ на русском**  
Тест-стратегия — долгосрочный подход для продукта или организации: уровни и виды тестирования, инструменты, окружения, подход к автоматизации, quality gates. Тест-план относится к конкретному релизу или фиче: объём и то, что вне объёма, сроки, ресурсы, критерии входа и выхода, риски и артефакты. Стратегия отвечает на вопрос «как мы вообще тестируем», план — «что тестируем в этот раз».

**Подсказка для запоминания**  
Стратегия = как мы тестируем (надолго). План = что и когда (этот релиз).

**Типичная ловушка**  
Описывать огромный формальный документ, который никто не читает; лучше показать, что вы держите его лёгким и полезным.

**Уточняющие вопросы**
- Что такое критерии входа и выхода?
- Что бы вы включили в одностраничный тест-план?

### What is shift-left testing and how does QA take part early?

**English interview answer**  
Shift-left means finding problems as early as possible, because a defect is cheapest to fix in requirements or design. In practice I review requirements and API contracts, ask questions about edge cases in refinement, agree on acceptance criteria, prepare test data and mocks before the code is ready, and pair with developers on unit and API tests. Shift-right complements it with monitoring and testing in production.

**Memory cue**  
Earlier bug = cheaper bug. Ask questions in refinement.

**Common trap**  
Saying QA only starts when the feature is "ready for test".

**Possible follow-up questions**
- What questions do you ask on a refinement?
- What is shift-right?

**Вопрос на русском**  
Что такое shift-left тестирование и как QA участвует на ранних этапах?

**Ответ на русском**  
Shift-left означает находить проблемы как можно раньше, потому что дефект дешевле всего исправить на этапе требований или дизайна. На практике я ревьюю требования и API-контракты, задаю вопросы про граничные случаи на refinement, согласую критерии приёмки, готовлю тестовые данные и моки до готовности кода и работаю в паре с разработчиками над unit- и API-тестами. Shift-right дополняет это мониторингом и тестированием в продакшене.

**Подсказка для запоминания**  
Чем раньше баг, тем он дешевле. Задавайте вопросы на refinement.

**Типичная ловушка**  
Говорить, что QA включается только когда фича «готова к тестированию».

**Уточняющие вопросы**
- Какие вопросы вы задаёте на refinement?
- Что такое shift-right?

### What is the difference between verification and validation?

**English interview answer**  
Verification checks that we built the product right — it matches the specification, through reviews, static analysis and tests. Validation checks that we built the right product — it actually solves the user's need. A feature can pass verification and still fail validation if the requirement itself was wrong.

**Memory cue**  
Verification = built it right. Validation = built the right thing.

**Common trap**  
Treating them as synonyms.

**Possible follow-up questions**
- Give an example where verification passed but validation failed.
- Who is involved in validation?

**Вопрос на русском**  
В чём разница между верификацией и валидацией?

**Ответ на русском**  
Верификация проверяет, что мы сделали продукт правильно: он соответствует спецификации, это ревью, статический анализ и тесты. Валидация проверяет, что мы сделали правильный продукт: он действительно решает потребность пользователя. Фича может пройти верификацию и провалить валидацию, если само требование было неверным.

**Подсказка для запоминания**  
Верификация = сделали правильно. Валидация = сделали правильную вещь.

**Типичная ловушка**  
Считать эти термины синонимами.

**Уточняющие вопросы**
- Приведите пример, где верификация прошла, а валидация нет.
- Кто участвует в валидации?

### What is the difference between black-box, white-box and grey-box testing?

**English interview answer**  
Black-box testing uses only inputs and outputs without knowing the code. White-box testing uses knowledge of the internal code, such as branches and paths, typical for unit tests. Grey-box is in between: I test from outside, but use knowledge of the architecture, database or logs — for example, checking the DB state or a Kafka message after an API call. Most API automation is grey-box.

**Memory cue**  
Black = outside, White = code, Grey = outside + internals knowledge.

**Common trap**  
Saying QA does only black-box testing — full stack QA is expected to look inside.

**Possible follow-up questions**
- What is code coverage and what does it not tell you?
- Which techniques are white-box?

**Вопрос на русском**  
В чём разница между тестированием чёрного, белого и серого ящика?

**Ответ на русском**  
Тестирование чёрного ящика использует только входы и выходы, не зная кода. Тестирование белого ящика опирается на знание внутреннего кода, например ветвлений и путей выполнения; это типично для unit-тестов. Серый ящик посередине: я тестирую снаружи, но использую знания об архитектуре, базе данных или логах. Например, после вызова API проверяю состояние в БД или сообщение в Kafka. Большая часть автоматизации API — это серый ящик.

**Подсказка для запоминания**  
Чёрный = снаружи, белый = код, серый = снаружи + знание внутренностей.

**Типичная ловушка**  
Говорить, что QA делает только тестирование чёрного ящика: от full stack QA ждут, что он заглядывает внутрь.

**Уточняющие вопросы**
- Что такое покрытие кода и о чём оно не говорит?
- Какие техники относятся к белому ящику?

### How would you test a payment form?

**English interview answer**  
I start by clarifying requirements: card types, currencies, limits, 3-D Secure, error messages. Then I cover functional checks (valid payment, declined card, expired card, wrong CVV), field validation with boundaries, UI and accessibility, idempotency on double click, timeouts and provider errors, security (no card data in logs or URLs, HTTPS, masked PAN), and the backend side — correct status in DB, events sent, email or webhook triggered. Most of it I automate at API level and keep one or two UI end-to-end flows.

**Memory cue**  
Requirements → functional → validation → negative/provider errors → security → backend state.

**Common trap**  
Jumping straight into a long list of cases without asking any clarifying questions.

**Possible follow-up questions**
- How do you test 3-D Secure in a test environment?
- Which of these cases would you automate first?

**Вопрос на русском**  
Как бы вы тестировали платёжную форму?

**Ответ на русском**  
Сначала я уточняю требования: типы карт, валюты, лимиты, 3-D Secure, тексты ошибок. Затем покрываю функциональные проверки (успешный платёж, отклонённая карта, просроченная карта, неверный CVV), валидацию полей с границами, UI и доступность, идемпотентность при двойном клике, таймауты и ошибки провайдера, безопасность (нет данных карты в логах и URL, HTTPS, маскированный PAN) и серверную часть: корректный статус в БД, отправленные события, письмо или вебхук. Большую часть автоматизирую на уровне API и оставляю один-два сквозных UI-сценария.

**Подсказка для запоминания**  
Требования → функциональное → валидация → негативные сценарии и ошибки провайдера → безопасность → состояние бэкенда.

**Типичная ловушка**  
Сразу начать длинный список кейсов, не задав ни одного уточняющего вопроса.

**Уточняющие вопросы**
- Как вы тестируете 3-D Secure в тестовом окружении?
- Какие из этих кейсов вы бы автоматизировали в первую очередь?

### What is exploratory testing and when is it useful?

**English interview answer**  
Exploratory testing is simultaneous learning, test design and execution, guided by a charter and time-box rather than written scripts. It is useful for new features, unclear requirements, complex flows and finding bugs that scripted tests miss. I document the charter, what I covered and what I found, so it is still traceable.

**Memory cue**  
Charter + time-box + notes.

**Common trap**  
Describing it as "random clicking" — it is structured.

**Possible follow-up questions**
- What is a test charter?
- How do you combine exploratory testing with automation?

**Вопрос на русском**  
Что такое исследовательское тестирование и когда оно полезно?

**Ответ на русском**  
Исследовательское (exploratory) тестирование — это одновременное изучение, проектирование тестов и их выполнение, которое направляется чартером и ограничением по времени, а не написанными скриптами. Оно полезно для новых фич, неясных требований, сложных потоков и поиска багов, которые скриптовые тесты пропускают. Я фиксирую чартер, что покрыл и что нашёл, чтобы результат был прослеживаемым.

**Подсказка для запоминания**  
Чартер + ограничение по времени + заметки.

**Типичная ловушка**  
Называть это «случайным кликаньем»: у него есть структура.

**Уточняющие вопросы**
- Что такое тестовый чартер?
- Как вы сочетаете исследовательское тестирование с автоматизацией?

### What is the definition of done for a feature from a QA point of view?

**English interview answer**  
From QA side a feature is done when acceptance criteria are met, critical and major bugs are fixed, automated tests for the new behaviour are added and green in CI, regression is passed, and monitoring or logs exist for the new flow. Known minor issues are documented and agreed with the product owner.

**Memory cue**  
AC met + no critical bugs + automated + green CI + agreed leftovers.

**Common trap**  
Saying "done when I tested it manually" — automation and CI are part of done.

**Possible follow-up questions**
- What do you do if the release date comes and there are open bugs?
- Who decides to release with known bugs?

**Вопрос на русском**  
Что такое «готово» (definition of done) для фичи с точки зрения QA?

**Ответ на русском**  
С точки зрения QA фича готова, когда выполнены критерии приёмки, исправлены критичные и серьёзные баги, добавлены автотесты на новое поведение и они зелёные в CI, пройдена регрессия, а для нового потока есть мониторинг или логи. Известные мелкие проблемы задокументированы и согласованы с владельцем продукта.

**Подсказка для запоминания**  
Критерии приёмки + нет критичных багов + автоматизация + зелёный CI + согласованные остатки.

**Типичная ловушка**  
Говорить «готово, когда я вручную проверил»: автоматизация и CI — часть «готово».

**Уточняющие вопросы**
- Что вы делаете, если наступила дата релиза, а открытые баги остались?
- Кто решает выпускать релиз с известными багами?

### What is the difference between functional and non-functional requirements and how do you test them?

**English interview answer**  
Functional requirements describe what the system does, like "a user can refund a payment". Non-functional requirements describe how well it does it: performance, security, reliability, usability, accessibility, compatibility. I test functional ones with scenario-based tests, and non-functional ones with dedicated approaches — load tests with p95 targets, security scans, accessibility audits — and they need measurable acceptance criteria.

**Memory cue**  
Functional = what. Non-functional = how well, and it must be measurable.

**Common trap**  
Accepting "the system must be fast" without a number.

**Possible follow-up questions**
- How do you make a non-functional requirement testable?
- Which non-functional checks run in CI?

**Вопрос на русском**  
В чём разница между функциональными и нефункциональными требованиями и как их тестировать?

**Ответ на русском**  
Функциональные требования описывают, что делает система, например «пользователь может вернуть платёж». Нефункциональные описывают, насколько хорошо она это делает: производительность, безопасность, надёжность, удобство, доступность, совместимость. Функциональные я проверяю сценарными тестами, а нефункциональные — отдельными подходами: нагрузочные тесты с целевыми значениями p95, сканирование безопасности, аудит доступности. Для них нужны измеримые критерии приёмки.

**Подсказка для запоминания**  
Функциональные = что. Нефункциональные = насколько хорошо, и это нужно измерить.

**Типичная ловушка**  
Принять требование «система должна быть быстрой» без конкретного числа.

**Уточняющие вопросы**
- Как сделать нефункциональное требование тестируемым?
- Какие нефункциональные проверки запускаются в CI?

## Core 02. OOP Principles

**Tracks** csharp, java, python, oop

### What are the four pillars of OOP?

**English interview answer**  
The four pillars are encapsulation, abstraction, inheritance and polymorphism. Encapsulation hides internal state behind a public API, abstraction exposes only what matters, inheritance reuses and extends behaviour, and polymorphism lets code work with a base type while different implementations run. In automation, a Page Object hides locators (encapsulation), a driver interface hides the browser (abstraction), and different auth strategies can be swapped (polymorphism).

**Memory cue**  
Encapsulation, Abstraction, Inheritance, Polymorphism — each with one automation example.

**Common trap**  
Listing four words without examples — interviewers immediately ask "show me in your framework".

**Possible follow-up questions**
- Which pillar do you use most in your framework?
- Is inheritance required for polymorphism?

**Вопрос на русском**  
Назовите четыре столпа ООП.

**Ответ на русском**  
Четыре столпа: инкапсуляция, абстракция, наследование и полиморфизм. Инкапсуляция скрывает внутреннее состояние за публичным API, абстракция показывает только важное, наследование переиспользует и расширяет поведение, а полиморфизм позволяет коду работать с базовым типом, пока выполняются разные реализации. В автоматизации Page Object прячет локаторы (инкапсуляция), интерфейс драйвера скрывает браузер (абстракция), а разные стратегии авторизации можно подменять (полиморфизм).

**Подсказка для запоминания**  
Инкапсуляция, абстракция, наследование, полиморфизм: к каждому нужен пример из автоматизации.

**Типичная ловушка**  
Назвать четыре слова без примеров: интервьюер сразу спросит «покажите это в вашем фреймворке».

**Уточняющие вопросы**
- Какой столп вы чаще всего используете в своём фреймворке?
- Обязательно ли наследование для полиморфизма?

### What are encapsulation, contract, and invariants?

**English interview answer**  
Encapsulation means an object keeps its data private and exposes behaviour through methods, so it can protect its invariants — rules that must always be true, like "balance is never negative". The contract is the public API plus its promises: inputs, outputs, exceptions. Callers depend on the contract, not on internals, so internals can change safely.

**Memory cue**  
Private state + public behaviour = protected invariants.

**Common trap**  
Saying encapsulation is "just getters and setters" — public setters for everything break encapsulation.

**Possible follow-up questions**
- How does a Page Object use encapsulation?
- What is an invariant in a test data builder?

**Вопрос на русском**  
Что такое инкапсуляция, контракт и инварианты?

**Ответ на русском**  
Инкапсуляция означает, что объект держит данные приватными и открывает поведение через методы, поэтому может защищать свои инварианты — правила, которые всегда должны выполняться, например «баланс никогда не отрицательный». Контракт — это публичный API вместе с его обещаниями: входы, выходы, исключения. Вызывающий код зависит от контракта, а не от внутренностей, поэтому внутренности можно безопасно менять.

**Подсказка для запоминания**  
Приватное состояние + публичное поведение = защищённые инварианты.

**Типичная ловушка**  
Говорить, что инкапсуляция — это «просто геттеры и сеттеры»: публичные сеттеры для всего ломают инкапсуляцию.

**Уточняющие вопросы**
- Как Page Object использует инкапсуляцию?
- Что такое инвариант в билдере тестовых данных?

### What is abstraction?

**English interview answer**  
Abstraction means showing only the essential behaviour and hiding the details. An interface like `IPaymentClient.Pay(request)` lets tests use payments without knowing whether it is REST, gRPC or a mock. It reduces coupling and makes the code easier to change and to test.

**Memory cue**  
Show what, hide how.

**Common trap**  
Confusing abstraction with encapsulation: abstraction is about the design view, encapsulation is about protecting data.

**Possible follow-up questions**
- What is the difference between abstraction and encapsulation?
- Can too much abstraction hurt?

**Вопрос на русском**  
Что такое абстракция?

**Ответ на русском**  
Абстракция — это показывать только существенное поведение и скрывать детали. Интерфейс вроде `IPaymentClient.Pay(request)` позволяет тестам работать с платежами, не зная, это REST, gRPC или мок. Абстракция снижает связанность, облегчает изменения и тестирование.

**Подсказка для запоминания**  
Показать «что», скрыть «как».

**Типичная ловушка**  
Путать абстракцию с инкапсуляцией: абстракция про взгляд на дизайн, инкапсуляция про защиту данных.

**Уточняющие вопросы**
- В чём разница между абстракцией и инкапсуляцией?
- Может ли избыточная абстракция навредить?

### What is inheritance and when is it a bad choice?

**English interview answer**  
Inheritance lets a class reuse and extend another class through an "is-a" relationship. It is fine for a true is-a relation with a small, stable base. It becomes bad when it is used only for code reuse — deep hierarchies, a giant BaseTest or BasePage with dozens of helpers, and fragile base classes where one change breaks many children.

**Memory cue**  
Inheritance for is-a, not for "I need these helpers".

**Common trap**  
Building BaseTest → BaseUiTest → BaseLoginTest → … five levels deep.

**Possible follow-up questions**
- How would you refactor a giant BaseTest?
- What is the fragile base class problem?

**Вопрос на русском**  
Что такое наследование и когда оно плохой выбор?

**Ответ на русском**  
Наследование позволяет классу переиспользовать и расширять другой класс через отношение «является» (is-a). Оно уместно для настоящего is-a с небольшим стабильным базовым классом. Оно становится плохим, когда используется только ради повторного использования кода: глубокие иерархии, гигантский BaseTest или BasePage с десятками хелперов и проблема хрупкого базового класса, когда одно изменение ломает много наследников.

**Подсказка для запоминания**  
Наследование для is-a, а не для «мне нужны эти хелперы».

**Типичная ловушка**  
Строить BaseTest → BaseUiTest → BaseLoginTest → … на пять уровней вглубь.

**Уточняющие вопросы**
- Как бы вы рефакторили гигантский BaseTest?
- Что такое проблема хрупкого базового класса?

### Polymorphism — what callers rely on

**English interview answer**  
Polymorphism means the caller works with a base type or interface, and the actual implementation is chosen at runtime. The caller relies only on the contract — method signature and promised behaviour. Overriding gives runtime polymorphism; overloading is sometimes called compile-time polymorphism. Example: `IDriverFactory.Create()` returns Chrome, Firefox or a remote driver, and tests do not change.

**Memory cue**  
One interface, many implementations, caller unchanged.

**Common trap**  
Giving only an animal/dog example and no real one from your code.

**Possible follow-up questions**
- What is the difference between runtime and compile-time polymorphism?
- How does polymorphism help with test environments?

**Вопрос на русском**  
Полиморфизм: на что рассчитывает вызывающий код

**Ответ на русском**  
Полиморфизм означает, что вызывающий код работает с базовым типом или интерфейсом, а конкретная реализация выбирается во время выполнения. Вызывающий код полагается только на контракт: сигнатуру метода и обещанное поведение. Переопределение даёт полиморфизм времени выполнения, а перегрузку иногда называют полиморфизмом времени компиляции. Пример: `IDriverFactory.Create()` возвращает Chrome, Firefox или удалённый драйвер, а тесты не меняются.

**Подсказка для запоминания**  
Один интерфейс, много реализаций, вызывающий код не меняется.

**Типичная ловушка**  
Привести только пример с животными и собакой и не привести ни одного примера из своего кода.

**Уточняющие вопросы**
- В чём разница между полиморфизмом времени выполнения и времени компиляции?
- Как полиморфизм помогает с тестовыми окружениями?

### What is the difference between class and object?

**English interview answer**  
A class is a blueprint: it defines fields, properties and methods. An object is a concrete instance of that class in memory with its own state. For example, `LoginPage` is a class, and each test creates its own `LoginPage` object bound to its own driver.

**Memory cue**  
Class = blueprint. Object = instance with state.

**Common trap**  
Saying they are the same thing.

**Possible follow-up questions**
- What is a static member?
- Why should each parallel test have its own page object?

**Вопрос на русском**  
В чём разница между классом и объектом?

**Ответ на русском**  
Класс — это чертёж: он определяет поля, свойства и методы. Объект — конкретный экземпляр этого класса в памяти со своим состоянием. Например, `LoginPage` — класс, а каждый тест создаёт собственный объект `LoginPage`, привязанный к своему драйверу.

**Подсказка для запоминания**  
Класс = чертёж. Объект = экземпляр со своим состоянием.

**Типичная ловушка**  
Говорить, что это одно и то же.

**Уточняющие вопросы**
- Что такое статический член класса?
- Почему у каждого параллельного теста должен быть свой page object?

### Abstract class vs interface — when to choose which?

**English interview answer**  
An interface defines a contract with no state, and a class can implement many interfaces. An abstract class can have state, constructors and shared implementation, but a class can inherit only one. I use an interface for capabilities and swapping implementations (API client, driver, auth strategy), and an abstract class when several closely related classes share real code and state. Modern C# and Java allow default methods in interfaces, but that does not make them a replacement for an abstract class.

**Memory cue**  
Interface = can-do contract, many. Abstract class = shared code + state, one.

**Common trap**  
Saying "interfaces cannot have any implementation" — default methods exist in both Java 8+ and C# 8+.

**Possible follow-up questions**
- Why prefer interfaces for dependency injection?
- Give an example of an abstract class in your framework.

**Вопрос на русском**  
Абстрактный класс или интерфейс: что и когда выбирать?

**Ответ на русском**  
Интерфейс задаёт контракт без состояния, и класс может реализовать много интерфейсов. Абстрактный класс может иметь состояние, конструкторы и общую реализацию, но наследовать можно только один. Интерфейс я использую для возможностей и подмены реализаций (API-клиент, драйвер, стратегия авторизации), а абстрактный класс — когда несколько тесно связанных классов делят настоящий код и состояние. Современные C# и Java допускают методы по умолчанию в интерфейсах, но это не делает их заменой абстрактному классу.

**Подсказка для запоминания**  
Интерфейс = контракт «умеет», можно много. Абстрактный класс = общий код + состояние, только один.

**Типичная ловушка**  
Говорить «в интерфейсах не может быть реализации»: методы по умолчанию есть и в Java 8+, и в C# 8+.

**Уточняющие вопросы**
- Почему для внедрения зависимостей лучше интерфейсы?
- Приведите пример абстрактного класса в вашем фреймворке.

### What is the difference between method overloading and overriding?

**English interview answer**  
Overloading means several methods with the same name but different parameters in the same class; the compiler chooses which one to call. Overriding means a subclass provides a new implementation of a virtual or inherited method with the same signature; the runtime chooses it based on the actual object type. Overloading is about convenience, overriding is about polymorphism.

**Memory cue**  
Overload = same name, different params, compile time. Override = same signature, subclass, runtime.

**Common trap**  
Thinking a different return type alone is enough for overloading — it is not.

**Possible follow-up questions**
- Can you overload by return type?
- Can you override a static method?

**Вопрос на русском**  
В чём разница между перегрузкой и переопределением методов?

**Ответ на русском**  
Перегрузка — несколько методов с одним именем, но разными параметрами в одном классе; компилятор выбирает, какой вызвать. Переопределение — подкласс даёт новую реализацию виртуального или унаследованного метода с той же сигнатурой; во время выполнения выбор делается по фактическому типу объекта. Перегрузка нужна для удобства, переопределение — для полиморфизма.

**Подсказка для запоминания**  
Перегрузка = то же имя, другие параметры, время компиляции. Переопределение = та же сигнатура, подкласс, время выполнения.

**Типичная ловушка**  
Думать, что для перегрузки достаточно другого возвращаемого типа: этого недостаточно.

**Уточняющие вопросы**
- Можно ли перегрузить метод по возвращаемому типу?
- Можно ли переопределить статический метод?

### What is the difference between composition and inheritance?

**English interview answer**  
Inheritance is an "is-a" relation: the child gets the parent's behaviour. Composition is a "has-a" relation: an object holds other objects and delegates to them. Composition is usually preferred because it is more flexible, avoids deep hierarchies and makes it easy to swap parts — for example, a page has a `HeaderComponent` and a `TableComponent` instead of inheriting from a `BasePageWithHeaderAndTable`.

**Memory cue**  
Favor composition over inheritance: has-a beats is-a for reuse.

**Common trap**  
Saying inheritance is always bad — it is fine for real, shallow is-a relations.

**Possible follow-up questions**
- How would you model a reusable table component?
- When is inheritance still the right choice?

**Вопрос на русском**  
В чём разница между композицией и наследованием?

**Ответ на русском**  
Наследование — отношение «является»: потомок получает поведение родителя. Композиция — отношение «содержит» (has-a): объект хранит другие объекты и делегирует им работу. Композицию обычно предпочитают: она гибче, избегает глубоких иерархий и позволяет легко заменять части. Например, у страницы есть `HeaderComponent` и `TableComponent`, а не наследование от `BasePageWithHeaderAndTable`.

**Подсказка для запоминания**  
Композиция лучше наследования: «содержит» побеждает «является» для переиспользования.

**Типичная ловушка**  
Говорить, что наследование всегда плохо: оно нормально для настоящих неглубоких is-a отношений.

**Уточняющие вопросы**
- Как бы вы смоделировали переиспользуемый компонент таблицы?
- Когда наследование всё же правильный выбор?

### What is the difference between static and instance members?

**English interview answer**  
Instance members belong to a specific object and each object has its own copy of instance state. Static members belong to the type itself and are shared by everyone. In test automation static mutable state — a static driver, static test data, static counters — is a classic cause of flaky tests in parallel runs.

**Memory cue**  
Static = shared by all. Shared + mutable + parallel = flaky.

**Common trap**  
Keeping the WebDriver in a static field and then turning on parallel execution.

**Possible follow-up questions**
- When is static fine?
- How do you keep a driver per test in parallel runs?

**Вопрос на русском**  
В чём разница между статическими и экземплярными членами?

**Ответ на русском**  
Экземплярные члены принадлежат конкретному объекту, и у каждого объекта своя копия состояния. Статические члены принадлежат самому типу и общие для всех. В автоматизации тестирования статическое изменяемое состояние (статический драйвер, статические тестовые данные, счётчики) — классическая причина нестабильных тестов при параллельном запуске.

**Подсказка для запоминания**  
Статическое = общее для всех. Общее + изменяемое + параллельное = нестабильные тесты.

**Типичная ловушка**  
Хранить WebDriver в статическом поле, а потом включить параллельное выполнение.

**Уточняющие вопросы**
- Когда статика допустима?
- Как держать отдельный драйвер на каждый тест при параллельных запусках?

### What are common bad OOP practices in test automation code?

**English interview answer**  
Typical problems are a God object like a giant BasePage or Utils class, deep inheritance used only for reuse, public mutable fields, static shared state, page objects that contain assertions and business flows at the same time, copy-pasted locators, and leaking driver details into tests. They make the framework hard to read, hard to change and flaky in parallel.

**Memory cue**  
God class, deep inheritance, static state, mixed responsibilities.

**Common trap**  
Naming problems without saying how you would fix them.

**Possible follow-up questions**
- How would you split a 2,000-line Utils class?
- Should page objects contain assertions?

**Вопрос на русском**  
Какие частые плохие ООП-практики встречаются в коде автоматизации?

**Ответ на русском**  
Типичные проблемы: «божественный объект» вроде гигантского BasePage или класса Utils, глубокое наследование только ради повторного использования, публичные изменяемые поля, статическое общее состояние, page object, в котором одновременно лежат проверки и бизнес-потоки, копипаста локаторов и утечка деталей драйвера в тесты. Из-за них фреймворк трудно читать, трудно менять, и он нестабилен при параллельном запуске.

**Подсказка для запоминания**  
Божественный класс, глубокое наследование, статическое состояние, смешанные ответственности.

**Типичная ловушка**  
Назвать проблемы и не сказать, как вы их исправите.

**Уточняющие вопросы**
- Как бы вы разделили класс Utils на 2 000 строк?
- Должны ли page object содержать проверки?

### How would you design a simple clean class for automation code?

**English interview answer**  
I keep one responsibility per class, make dependencies explicit through the constructor, keep fields private and immutable where possible, expose intent-revealing methods like `LoginAs(user)` instead of raw clicks, and avoid static state. The class should be easy to create in a test and easy to replace with a fake.

**Memory cue**  
One job, injected dependencies, private state, intent-revealing methods.

**Common trap**  
Creating dependencies inside the class with `new`, which makes it impossible to test or replace.

**Possible follow-up questions**
- How do you decide what is a separate class?
- What makes a method name intent-revealing?

**Вопрос на русском**  
Как бы вы спроектировали простой чистый класс для кода автоматизации?

**Ответ на русском**  
Я держу одну ответственность на класс, делаю зависимости явными через конструктор, оставляю поля приватными и по возможности неизменяемыми, предоставляю методы, раскрывающие намерение, например `LoginAs(user)` вместо сырых кликов, и избегаю статического состояния. Такой класс легко создать в тесте и легко заменить фейком.

**Подсказка для запоминания**  
Одна задача, внедряемые зависимости, приватное состояние, методы с понятным намерением.

**Типичная ловушка**  
Создавать зависимости внутри класса через `new`: так его невозможно протестировать или заменить.

**Уточняющие вопросы**
- Как вы решаете, что должно быть отдельным классом?
- Что делает имя метода выражающим намерение?

### What is coupling and cohesion?

**English interview answer**  
Cohesion is how closely the parts of one class or module belong together; high cohesion means it does one focused job. Coupling is how much a module depends on other modules; low coupling means changes do not spread. Good design aims for high cohesion and low coupling — for example, an API client knows only HTTP and serialization, and tests depend on its interface, not on HttpClient details.

**Memory cue**  
High cohesion, low coupling.

**Common trap**  
Mixing up the two terms.

**Possible follow-up questions**
- How does dependency injection reduce coupling?
- Give an example of low cohesion in a test framework.

**Вопрос на русском**  
Что такое связанность (coupling) и связность (cohesion)?

**Ответ на русском**  
Связность (cohesion) — насколько тесно части одного класса или модуля относятся друг к другу; высокая связность значит, что он делает одну сфокусированную работу. Связанность (coupling) — насколько модуль зависит от других модулей; низкая связанность значит, что изменения не расползаются. Хороший дизайн стремится к высокой связности и низкой связанности. Например, API-клиент знает только HTTP и сериализацию, а тесты зависят от его интерфейса, а не от деталей `HttpClient`.

**Подсказка для запоминания**  
Высокая связность, низкая связанность.

**Типичная ловушка**  
Путать эти два термина.

**Уточняющие вопросы**
- Как внедрение зависимостей снижает связанность?
- Приведите пример низкой связности в тестовом фреймворке.

### What are access modifiers and how do they support encapsulation?

**English interview answer**  
Access modifiers control who can see a member, and they are the tool that makes encapsulation real. Private means only the class itself, protected adds subclasses, public is the contract for everyone. C# also has internal (same assembly), Java has package-private as the default (same package), and Python has no real enforcement: a leading underscore is a convention and a double underscore only mangles the name. My default is the narrowest access that works: fields private, a small public API, protected only when a subclass really needs it. In a Page Object the locators are private and only business actions like `LoginAs(user)` are public.

**Memory cue**  
Narrowest access that works: private by default, public = contract.

**Common trap**  
Making everything public "for convenience" or using protected fields as a shortcut — every subclass then depends on your internals.

**Possible follow-up questions**
- What is the default access level in C# and in Java?
- Why are protected fields often worse than protected methods?

**Вопрос на русском**  
Что такое модификаторы доступа и как они поддерживают инкапсуляцию?

**Ответ на русском**  
Модификаторы доступа определяют, кто видит член класса, и именно они делают инкапсуляцию реальной. private — только сам класс, protected — ещё и наследники, public — контракт для всех. В C# есть ещё internal (в пределах сборки), в Java по умолчанию package-private (в пределах пакета), а в Python строгой защиты нет: одно подчёркивание — договорённость, а двойное только меняет имя. Моё правило — самый узкий доступ, который работает: поля приватные, публичный API маленький, protected только если наследнику это действительно нужно. В Page Object локаторы приватные, а наружу открыты только бизнес-действия вроде `LoginAs(user)`.

**Подсказка для запоминания**  
Самый узкий доступ, который работает: по умолчанию private, public = контракт.

**Типичная ловушка**  
Делать всё public «для удобства» или открывать поля через protected: тогда каждый наследник зависит от ваших внутренностей.

**Уточняющие вопросы**
- Какой уровень доступа по умолчанию в C# и в Java?
- Почему protected-поля часто хуже, чем protected-методы?

### What is the difference between compile-time and runtime polymorphism?

**English interview answer**  
Compile-time (static) polymorphism is method overloading: the compiler picks the method by the declared types of the arguments. Runtime (dynamic) polymorphism is overriding: the method is chosen by the real type of the object while the program runs, through virtual dispatch. In C# a method must be `virtual` or `abstract` to be overridden; in Java all instance methods are virtual unless they are `final`, `static` or `private`; in Python every method lookup is dynamic. Static and private methods are not overridden — a static method with the same name in a subclass only hides the parent one.

**Memory cue**  
Overload = compiler decides by declared types. Override = runtime decides by real object.

**Common trap**  
Saying you can override a static method — you can only hide it, and the call depends on the declared type.

**Possible follow-up questions**
- What does the `new` modifier do on a method in C#?
- Why is a call through a base-class reference still dispatched to the subclass?

**Вопрос на русском**  
Чем отличается полиморфизм времени компиляции от полиморфизма времени выполнения?

**Ответ на русском**  
Полиморфизм времени компиляции (статический) — это перегрузка методов: компилятор выбирает метод по объявленным типам аргументов. Полиморфизм времени выполнения (динамический) — это переопределение: метод выбирается по реальному типу объекта во время работы программы через виртуальный вызов. В C# метод должен быть `virtual` или `abstract`, чтобы его можно было переопределить; в Java все методы экземпляра виртуальные, кроме `final`, `static` и `private`; в Python поиск метода всегда динамический. Статические и приватные методы не переопределяются: статический метод с тем же именем в наследнике только скрывает родительский.

**Подсказка для запоминания**  
Перегрузка — решает компилятор по объявленным типам. Переопределение — решает среда выполнения по реальному объекту.

**Типичная ловушка**  
Сказать, что статический метод можно переопределить: его можно только скрыть, и вызов зависит от объявленного типа.

**Уточняющие вопросы**
- Что делает модификатор `new` у метода в C#?
- Почему вызов через ссылку базового класса всё равно попадает в метод наследника?

### What is multiple inheritance and the diamond problem? How do C#, Java and Python handle it?

**English interview answer**  
Multiple inheritance means a class has more than one parent class. The diamond problem appears when two parents inherit the same base and override the same method: which version should the child get? C# and Java avoid it by allowing only one base class but many interfaces; when two interfaces bring default methods with the same signature, the class must override and choose explicitly. Python allows multiple inheritance and resolves it with the MRO (method resolution order, C3 linearization), and `super()` follows that order. In automation I prefer interfaces plus composition over deep multi-parent hierarchies.

**Memory cue**  
C#/Java: one class, many interfaces. Python: many classes, MRO decides.

**Common trap**  
Claiming Java or C# "has no multiple inheritance at all" — they have multiple inheritance of type through interfaces, just not of state.

**Possible follow-up questions**
- What happens in Java when two interfaces have the same default method?
- How do you check the MRO of a Python class?

**Вопрос на русском**  
Что такое множественное наследование и проблема ромба? Как её решают C#, Java и Python?

**Ответ на русском**  
Множественное наследование — это когда у класса больше одного родительского класса. Проблема ромба возникает, когда два родителя наследуют одну базу и оба переопределяют один метод: какую версию получит потомок? C# и Java избегают этого: базовый класс только один, а интерфейсов много; если два интерфейса приносят методы по умолчанию с одинаковой сигнатурой, класс обязан переопределить метод и выбрать явно. Python разрешает множественное наследование и решает конфликт через MRO (порядок разрешения методов, линеаризация C3), а `super()` идёт по этому порядку. В автоматизации я предпочитаю интерфейсы и композицию, а не глубокие иерархии с несколькими родителями.

**Подсказка для запоминания**  
C#/Java: один класс, много интерфейсов. Python: много классов, решает MRO.

**Типичная ловушка**  
Утверждать, что в Java или C# «вообще нет множественного наследования»: есть множественное наследование типа через интерфейсы, нет только наследования состояния.

**Уточняющие вопросы**
- Что будет в Java, если в двух интерфейсах одинаковый метод по умолчанию?
- Как посмотреть MRO класса в Python?

### What is the difference between "is-a" and "has-a"? Explain association, aggregation and composition.

**English interview answer**  
"Is-a" is inheritance: a `CheckoutPage` is a `BasePage`. "Has-a" is a relationship between objects, and it has three strengths. Association: objects just know about each other, like a test that uses an `ApiClient`. Aggregation: a whole contains parts that can live without it, like a test suite that groups existing tests. Composition: the part's lifetime belongs to the whole, like a page that creates and owns its header component. If the sentence "X is a Y" sounds wrong in business terms, inheritance is the wrong tool.

**Memory cue**  
Is-a = inheritance. Has-a: association (knows) → aggregation (groups) → composition (owns).

**Common trap**  
Using inheritance just to reuse code when the real relationship is "has-a" — for example, `LoginTest extends ApiClient`.

**Possible follow-up questions**
- Which relationship do you use between a Page Object and its components?
- How do these relationships look in UML?

**Вопрос на русском**  
Чем отличается «является» (is-a) от «имеет» (has-a)? Объясните ассоциацию, агрегацию и композицию.

**Ответ на русском**  
«Является» — это наследование: `CheckoutPage` является `BasePage`. «Имеет» — это связь между объектами, и у неё три степени силы. Ассоциация: объекты просто знают друг о друге, например тест использует `ApiClient`. Агрегация: целое содержит части, которые могут жить без него, например тестовый набор группирует уже существующие тесты. Композиция: время жизни части принадлежит целому, например страница создаёт свой компонент шапки и владеет им. Если фраза «X является Y» звучит неправильно с точки зрения бизнеса, наследование — неверный инструмент.

**Подсказка для запоминания**  
Is-a = наследование. Has-a: ассоциация (знает) → агрегация (группирует) → композиция (владеет).

**Типичная ловушка**  
Наследоваться только ради переиспользования кода, когда на самом деле связь «имеет», например `LoginTest extends ApiClient`.

**Уточняющие вопросы**
- Какую связь вы используете между Page Object и его компонентами?
- Как эти связи выглядят в UML?

### What is the difference between object identity and equality? Why must equals and hashCode be overridden together?

**English interview answer**  
Identity means two references point to the same object in memory; equality means two objects represent the same value. For classes the default equals compares identity, so two `User` objects with the same email are not equal unless you override it. The contract: equal objects must return the same hash code, because hash-based collections like `HashSet` or `Dictionary`/`HashMap` first look in a bucket by hash and only then call equals. If you override only equals, "equal" objects land in different buckets and lookups fail. In C# the pair is `Equals`/`GetHashCode`, in Java `equals`/`hashCode`, in Python `__eq__`/`__hash__`; records and data classes generate them for you.

**Memory cue**  
Identity = same object. Equality = same value. Equal objects → equal hashes.

**Common trap**  
Overriding equals but not hashCode, or using mutable fields in hashCode — then an object "disappears" from a set after you change it.

**Possible follow-up questions**
- Why should hash codes be built only from immutable fields?
- How do you compare two DTOs in a test assertion without overriding equals?

**Вопрос на русском**  
Чем отличается идентичность объекта от равенства? Почему equals и hashCode нужно переопределять вместе?

**Ответ на русском**  
Идентичность значит, что две ссылки указывают на один и тот же объект в памяти; равенство значит, что два объекта представляют одно и то же значение. У классов equals по умолчанию сравнивает идентичность, поэтому два объекта `User` с одинаковым email не равны, пока вы не переопределите метод. Контракт такой: равные объекты обязаны возвращать одинаковый хеш-код, потому что хеш-коллекции вроде `HashSet` или `Dictionary`/`HashMap` сначала ищут корзину по хешу и только потом вызывают equals. Если переопределить только equals, «равные» объекты попадут в разные корзины и поиск не сработает. В C# это пара `Equals`/`GetHashCode`, в Java `equals`/`hashCode`, в Python `__eq__`/`__hash__`; records и data-классы генерируют их сами.

**Подсказка для запоминания**  
Идентичность = тот же объект. Равенство = то же значение. Равные объекты → равные хеши.

**Типичная ловушка**  
Переопределить equals без hashCode или строить хеш из изменяемых полей: тогда объект «пропадает» из множества после изменения.

**Уточняющие вопросы**
- Почему хеш-код стоит строить только из неизменяемых полей?
- Как сравнить два DTO в проверке теста, не переопределяя equals?

### What is the difference between shallow and deep copy, and why does it matter for test data?

**English interview answer**  
Assignment copies only the reference — both names point to one object. A shallow copy creates a new object but shares the nested objects, so changing a nested list in the copy changes the original. A deep copy recursively copies nested objects too. In tests this matters with shared test data: if one test takes a "copy" of a default order and adds an item to its nested list, the next test may see that item. I either build fresh data per test with a builder or factory, or use immutable data, instead of relying on copying.

**Memory cue**  
Assignment = same object. Shallow = new box, shared insides. Deep = everything new.

**Common trap**  
Thinking `MemberwiseClone()`, `clone()`, `list[:]` or `dict.copy()` give an independent copy — they are shallow.

**Possible follow-up questions**
- How would you make a deep copy in C#, Java and Python?
- Why is a builder usually better than copying a shared template object?

**Вопрос на русском**  
Чем отличается поверхностная копия от глубокой и почему это важно для тестовых данных?

**Ответ на русском**  
Присваивание копирует только ссылку: оба имени указывают на один объект. Поверхностная копия создаёт новый объект, но вложенные объекты остаются общими, поэтому изменение вложенного списка в копии меняет и оригинал. Глубокая копия рекурсивно копирует и вложенные объекты. В тестах это важно для общих тестовых данных: если один тест берёт «копию» заказа по умолчанию и добавляет товар во вложенный список, следующий тест может увидеть этот товар. Поэтому я либо собираю свежие данные для каждого теста через builder или фабрику, либо использую неизменяемые данные, а не полагаюсь на копирование.

**Подсказка для запоминания**  
Присваивание = тот же объект. Поверхностная = новая коробка, общее содержимое. Глубокая = всё новое.

**Типичная ловушка**  
Считать, что `MemberwiseClone()`, `clone()`, `list[:]` или `dict.copy()` дают независимую копию: все они поверхностные.

**Уточняющие вопросы**
- Как сделать глубокую копию в C#, Java и Python?
- Почему builder обычно лучше, чем копирование общего объекта-шаблона?

### What is an immutable object and why is it useful in test automation?

**English interview answer**  
An immutable object cannot change after it is created: all fields are set in the constructor and there are no setters; a "change" returns a new object. That makes it safe to share between tests and threads, easy to reason about, and a good key in hash collections. In automation I make configuration, test data DTOs and expected values immutable: C# `record` with `init`, Java `record` or final fields, Python `@dataclass(frozen=True)`. When a test needs a variation, it creates a modified copy, for example `user with { Role = "admin" }`, instead of mutating shared state.

**Memory cue**  
Set once in the constructor, never change; "change" = new object.

**Common trap**  
Calling a class immutable when it has a private field holding a mutable list that callers can still modify through a getter.

**Possible follow-up questions**
- How do you return a collection from an immutable object safely?
- What is the cost of immutability?

**Вопрос на русском**  
Что такое неизменяемый объект и чем он полезен в автоматизации тестирования?

**Ответ на русском**  
Неизменяемый объект нельзя изменить после создания: все поля задаются в конструкторе, сеттеров нет, а «изменение» возвращает новый объект. Поэтому его безопасно делить между тестами и потоками, о нём легко рассуждать, и он хорошо работает как ключ в хеш-коллекциях. В автоматизации я делаю неизменяемыми конфигурацию, DTO тестовых данных и ожидаемые значения: в C# это `record` с `init`, в Java `record` или final-поля, в Python `@dataclass(frozen=True)`. Если тесту нужен вариант, он создаёт изменённую копию, например `user with { Role = "admin" }`, а не меняет общее состояние.

**Подсказка для запоминания**  
Задать один раз в конструкторе и больше не менять; «изменение» = новый объект.

**Типичная ловушка**  
Называть класс неизменяемым, когда в нём приватное поле со списком, который можно изменить через геттер.

**Уточняющие вопросы**
- Как безопасно вернуть коллекцию из неизменяемого объекта?
- Какова цена неизменяемости?

### What are upcasting and downcasting, and why is frequent type checking a design smell?

**English interview answer**  
Upcasting is treating an object as its base type — it is always safe and happens implicitly, for example passing `ChromeDriver` where `IWebDriver` is expected. Downcasting goes the other way and can fail at runtime, so you check first with `is`/`as` in C#, `instanceof` in Java or `isinstance` in Python. If code keeps checking "if it is type A do this, if type B do that", the behaviour belongs in the types themselves: use polymorphism, a strategy or an overridden method. Frequent downcasts usually mean the abstraction is missing something.

**Memory cue**  
Up = safe and implicit. Down = risky and checked. Many type checks → move behaviour into the types.

**Common trap**  
Writing long if/else chains on the object type instead of using polymorphism — it breaks the Open/Closed Principle.

**Possible follow-up questions**
- What is the difference between `as` and a direct cast in C#?
- When is a type check acceptable?

**Вопрос на русском**  
Что такое восходящее и нисходящее приведение типов и почему частые проверки типа — признак плохого дизайна?

**Ответ на русском**  
Восходящее приведение (upcasting) — работа с объектом как с его базовым типом: оно всегда безопасно и происходит неявно, например когда `ChromeDriver` передаётся туда, где ожидается `IWebDriver`. Нисходящее приведение (downcasting) идёт в обратную сторону и может упасть во время выполнения, поэтому тип сначала проверяют: `is`/`as` в C#, `instanceof` в Java или `isinstance` в Python. Если код постоянно проверяет «если тип A — делай это, если тип B — то», это поведение должно жить в самих типах: используйте полиморфизм, стратегию или переопределённый метод. Частые нисходящие приведения обычно значат, что абстракции чего-то не хватает.

**Подсказка для запоминания**  
Вверх — безопасно и неявно. Вниз — рискованно и с проверкой. Много проверок типа → перенести поведение в типы.

**Типичная ловушка**  
Писать длинные цепочки if/else по типу объекта вместо полиморфизма: это нарушает принцип открытости/закрытости.

**Уточняющие вопросы**
- Чем `as` отличается от прямого приведения в C#?
- Когда проверка типа всё же допустима?

### Why should constructors be lightweight? What belongs in a Page Object constructor?

**English interview answer**  
A constructor should put the object into a valid state: take dependencies, check arguments, set fields. It should not do heavy or risky work like network calls, waits or clicks, because a failing constructor gives confusing errors, makes objects hard to create in tests and hides side effects. For a Page Object I pass the driver (and maybe a config) through the constructor and keep it at that. Waiting for the page to load goes into an explicit method like `WaitUntilLoaded()` or the navigation method that returns the page. If a class has many optional parameters, I use a builder instead of a long constructor or chained overloads.

**Memory cue**  
Constructor = valid state + dependencies. No I/O, no waits, no clicks.

**Common trap**  
Putting `driver.Navigate()` or long waits into the Page Object constructor — every `new` then has hidden side effects and slow failures.

**Possible follow-up questions**
- What is constructor chaining and when is it useful?
- When would you use a static factory method instead of a constructor?

**Вопрос на русском**  
Почему конструкторы должны быть лёгкими? Что должно быть в конструкторе Page Object?

**Ответ на русском**  
Конструктор должен привести объект в корректное состояние: принять зависимости, проверить аргументы, заполнить поля. В нём не должно быть тяжёлой или рискованной работы вроде сетевых вызовов, ожиданий или кликов: падение в конструкторе даёт непонятные ошибки, такие объекты трудно создавать в тестах, а побочные эффекты скрыты. В Page Object я передаю через конструктор драйвер (и, может быть, конфигурацию), и на этом всё. Ожидание загрузки страницы выносится в явный метод вроде `WaitUntilLoaded()` или в метод навигации, который возвращает страницу. Если у класса много необязательных параметров, я использую builder вместо длинного конструктора или цепочки перегрузок.

**Подсказка для запоминания**  
Конструктор = корректное состояние + зависимости. Без ввода-вывода, ожиданий и кликов.

**Типичная ловушка**  
Класть `driver.Navigate()` или долгие ожидания в конструктор Page Object: каждый `new` получает скрытые побочные эффекты и медленные падения.

**Уточняющие вопросы**
- Что такое цепочка конструкторов и когда она полезна?
- Когда лучше статический фабричный метод вместо конструктора?

### What are sealed/final classes and methods, and when should you prevent inheritance?

**English interview answer**  
`sealed` in C# and `final` in Java forbid inheriting from a class or overriding a method; Python has no hard rule, only the `@final` hint for type checkers. I prevent inheritance when a class is not designed for it: if subclasses could break its invariants, if it is a value object, or if a base method's behaviour must stay fixed. "Design for inheritance or prohibit it" is the rule: a class open for extension needs documented extension points such as virtual or abstract hooks. In test frameworks sealing helpers and DTOs keeps people from building fragile hierarchies on top of them.

**Memory cue**  
Design for inheritance or prohibit it.

**Common trap**  
Thinking sealed/final is only about performance — the main reason is protecting the class contract.

**Possible follow-up questions**
- What is the difference between `final` on a class, a method and a variable in Java?
- How do sealed hierarchies (Java sealed classes, C# pattern matching) help?

**Вопрос на русском**  
Что такое sealed/final классы и методы и когда стоит запрещать наследование?

**Ответ на русском**  
`sealed` в C# и `final` в Java запрещают наследоваться от класса или переопределять метод; в Python жёсткого запрета нет, есть только подсказка `@final` для проверки типов. Я запрещаю наследование, когда класс для него не спроектирован: если наследники могут сломать его инварианты, если это объект-значение или если поведение базового метода должно оставаться неизменным. Правило звучит так: «проектируй для наследования или запрещай его». Класс, открытый для расширения, должен иметь задокументированные точки расширения, например виртуальные или абстрактные методы-крючки. В тестовых фреймворках запечатанные хелперы и DTO не дают строить поверх них хрупкие иерархии.

**Подсказка для запоминания**  
Проектируй для наследования или запрещай его.

**Типичная ловушка**  
Считать, что sealed/final нужны только ради производительности: главная причина — защитить контракт класса.

**Уточняющие вопросы**
- Чем отличается `final` у класса, метода и переменной в Java?
- Чем полезны запечатанные иерархии (sealed classes в Java, pattern matching в C#)?

### What is the Law of Demeter ("Tell, don't ask") and how does it apply to Page Objects?

**English interview answer**  
The Law of Demeter says a method should talk only to its close collaborators — its own fields, its parameters and objects it creates — not reach through chains like `page.GetHeader().GetMenu().GetItem("Logout").Click()`. "Tell, don't ask" is the same idea from the other side: tell an object to do something instead of pulling its data out and deciding for it. In Page Objects that means a test calls `header.Logout()` rather than navigating the internal structure. Long chains couple the test to the page layout, so one UI change breaks many tests.

**Memory cue**  
Talk to friends, not to strangers. One dot is fine, a long chain is a smell.

**Common trap**  
Treating every chained call as a violation — fluent builders and LINQ/stream chains return the same kind of object and are fine.

**Possible follow-up questions**
- How would you refactor a long locator chain in a test?
- Why is a fluent builder not a Demeter violation?

**Вопрос на русском**  
Что такое закон Деметры («Говори, а не спрашивай») и как он применяется к Page Object?

**Ответ на русском**  
Закон Деметры говорит, что метод должен общаться только с близкими соседями — своими полями, параметрами и объектами, которые он сам создаёт, — а не тянуться через цепочки вроде `page.GetHeader().GetMenu().GetItem("Logout").Click()`. «Говори, а не спрашивай» — та же идея с другой стороны: попросите объект что-то сделать, вместо того чтобы вытаскивать его данные и решать за него. Для Page Object это значит, что тест вызывает `header.Logout()`, а не ходит по внутренней структуре страницы. Длинные цепочки привязывают тест к вёрстке, и одно изменение интерфейса ломает много тестов.

**Подсказка для запоминания**  
Общайся с друзьями, а не с незнакомцами. Одна точка — нормально, длинная цепочка — сигнал.

**Типичная ловушка**  
Считать нарушением любую цепочку вызовов: fluent-builder и цепочки LINQ/stream возвращают объект того же рода, и это нормально.

**Уточняющие вопросы**
- Как бы вы отрефакторили длинную цепочку локаторов в тесте?
- Почему fluent-builder не нарушает закон Деметры?

### DRY vs DAMP: how much duplication is acceptable in test code? (KISS, YAGNI)

**English interview answer**  
DRY (Don't Repeat Yourself) says each piece of knowledge should live in one place, and in framework code — locators, clients, builders — I follow it strictly. In test methods I prefer DAMP (Descriptive And Meaningful Phrases): a test should read top to bottom like a scenario, even if a few setup lines repeat, because hiding everything in shared helpers makes failures hard to understand. KISS (Keep It Simple) and YAGNI (You Aren't Gonna Need It) protect against overengineering: no generic engines or extra layers until a real second use case appears.

**Memory cue**  
Framework code: DRY. Test bodies: DAMP. Always: KISS and YAGNI.

**Common trap**  
Extracting every repeated line from tests into helpers with flags and parameters until no one can read what a test actually checks.

**Possible follow-up questions**
- How do you decide when to extract a helper from tests?
- Give an example of YAGNI in a test framework.

**Вопрос на русском**  
DRY против DAMP: сколько дублирования допустимо в тестовом коде? (KISS, YAGNI)

**Ответ на русском**  
DRY (не повторяйся) говорит, что каждое знание должно жить в одном месте, и в коде фреймворка — локаторах, клиентах, билдерах — я следую этому строго. В самих тестах я предпочитаю DAMP (описательные и осмысленные фразы): тест должен читаться сверху вниз как сценарий, даже если несколько строк подготовки повторяются, потому что если спрятать всё в общие хелперы, падения становится трудно понять. KISS (делай проще) и YAGNI (тебе это не понадобится) защищают от переусложнения: никаких универсальных движков и лишних слоёв, пока не появился реальный второй случай использования.

**Подсказка для запоминания**  
Код фреймворка: DRY. Тела тестов: DAMP. Всегда: KISS и YAGNI.

**Типичная ловушка**  
Выносить каждую повторяющуюся строку из тестов в хелперы с флагами и параметрами, пока никто не может понять, что тест на самом деле проверяет.

**Уточняющие вопросы**
- Как вы решаете, когда выносить хелпер из тестов?
- Приведите пример YAGNI в тестовом фреймворке.

## Core 03. SOLID for Automation

**Tracks** csharp, java, python, oop

### What is the Single Responsibility Principle? Give an automation example.

**English interview answer**  
SRP says a class should have only one reason to change. In automation, a Page Object should describe one page, an API client should only send requests, and a test data builder should only build data. If one class logs in, builds data, calls the API and asserts, any change in any area touches it.

**Memory cue**  
One class — one reason to change.

**Common trap**  
Interpreting it as "one method per class".

**Possible follow-up questions**
- Which class in your framework violates SRP most?
- Can SRP lead to too many tiny classes?

**Вопрос на русском**  
Что такое принцип единственной ответственности (SRP)? Приведите пример из автоматизации.

**Ответ на русском**  
SRP говорит, что у класса должна быть только одна причина для изменения. В автоматизации Page Object должен описывать одну страницу, API-клиент — только отправлять запросы, а билдер тестовых данных — только собирать данные. Если один класс и логинится, и собирает данные, и вызывает API, и проверяет результат, любое изменение в любой из областей затрагивает его.

**Подсказка для запоминания**  
Один класс — одна причина для изменения.

**Типичная ловушка**  
Понимать это как «один метод на класс».

**Уточняющие вопросы**
- Какой класс в вашем фреймворке сильнее всего нарушает SRP?
- Может ли SRP привести к слишком многим крошечным классам?

### What is the Open/Closed Principle? Give an automation example.

**English interview answer**  
OCP means code is open for extension but closed for modification: you add new behaviour by adding code, not by editing stable code. For example, a driver factory that uses a map of browser name to creator lets you add Edge or a remote grid by registering a new creator, instead of growing a switch statement that is edited every time.

**Memory cue**  
Add new code, do not edit old code.

**Common trap**  
Saying "never change existing code" — refactoring is still allowed.

**Possible follow-up questions**
- How do strategies help with OCP?
- Where would a switch statement still be acceptable?

**Вопрос на русском**  
Что такое принцип открытости/закрытости (OCP)? Приведите пример из автоматизации.

**Ответ на русском**  
OCP означает, что код открыт для расширения, но закрыт для изменения: новое поведение добавляется новым кодом, а не правкой стабильного. Например, фабрика драйверов, которая хранит соответствие «имя браузера → создатель», позволяет добавить Edge или удалённый grid регистрацией нового создателя, вместо того чтобы разрастался `switch`, который приходится править каждый раз.

**Подсказка для запоминания**  
Добавляй новый код, не правь старый.

**Типичная ловушка**  
Говорить «никогда не менять существующий код»: рефакторинг по-прежнему разрешён.

**Уточняющие вопросы**
- Как стратегии помогают соблюдать OCP?
- Где `switch` всё же допустим?

### What is the Liskov Substitution Principle and a real example of violating it?

**English interview answer**  
LSP says a subclass must be usable anywhere the base type is expected, without breaking behaviour. A violation in automation: a `ReadOnlyApiClient` that inherits `ApiClient` and throws NotSupported from `Post()`, or a mobile page that overrides `Click()` to do nothing. Code written for the base type suddenly breaks. The fix is usually a smaller interface or composition.

**Memory cue**  
If it throws "not supported", it is probably an LSP violation.

**Common trap**  
Only giving the rectangle/square example without a practical one.

**Possible follow-up questions**
- How would you fix that violation?
- How does ISP help with LSP?

**Вопрос на русском**  
Что такое принцип подстановки Лисков (LSP) и реальный пример его нарушения?

**Ответ на русском**  
LSP говорит, что подкласс должен быть пригоден везде, где ожидается базовый тип, без поломки поведения. Нарушение в автоматизации: `ReadOnlyApiClient` наследует `ApiClient` и бросает NotSupported в `Post()`, или мобильная страница переопределяет `Click()` так, что он ничего не делает. Код, написанный для базового типа, внезапно ломается. Исправление обычно в более узком интерфейсе или композиции.

**Подсказка для запоминания**  
Если метод бросает «not supported», это, скорее всего, нарушение LSP.

**Типичная ловушка**  
Приводить только пример с прямоугольником и квадратом и ни одного практического.

**Уточняющие вопросы**
- Как бы вы исправили это нарушение?
- Как ISP помогает соблюдать LSP?

### What is the Interface Segregation Principle and why are fat interfaces a problem?

**English interview answer**  
ISP says clients should not depend on methods they do not use. A fat `IBrowserHelper` with 40 methods forces every implementation and fake to implement all of them. Splitting it into `INavigation`, `IScreenshots`, `ICookies` makes fakes trivial and keeps changes local.

**Memory cue**  
Many small role interfaces beat one fat one.

**Common trap**  
Creating one interface per method "just in case" — that is over-engineering.

**Possible follow-up questions**
- How does ISP make mocking easier?
- How small should an interface be?

**Вопрос на русском**  
Что такое принцип разделения интерфейсов (ISP) и чем плохи «толстые» интерфейсы?

**Ответ на русском**  
ISP говорит, что клиенты не должны зависеть от методов, которыми не пользуются. «Толстый» `IBrowserHelper` с 40 методами заставляет каждую реализацию и каждый фейк реализовывать их все. Если разбить его на `INavigation`, `IScreenshots` и `ICookies`, фейки становятся тривиальными, а изменения остаются локальными.

**Подсказка для запоминания**  
Много маленьких ролевых интерфейсов лучше одного толстого.

**Типичная ловушка**  
Создавать по интерфейсу на каждый метод «на всякий случай»: это переусложнение.

**Уточняющие вопросы**
- Как ISP упрощает мокирование?
- Насколько маленьким должен быть интерфейс?

### What is the Dependency Inversion Principle and how does it help test framework architecture?

**English interview answer**  
DIP says high-level code should depend on abstractions, not on concrete low-level classes. Tests and steps depend on `IUserApi` or `IDriver`, and the concrete implementation is injected through a constructor or DI container. That lets you switch environments, use fakes or mocks, and change technology without rewriting tests.

**Memory cue**  
Depend on interfaces; inject implementations.

**Common trap**  
Confusing DIP (principle) with DI (technique) — DI is one way to achieve DIP.

**Possible follow-up questions**
- What is the difference between DIP, DI and IoC?
- Which DI container would you use in a test project?

**Вопрос на русском**  
Что такое принцип инверсии зависимостей (DIP) и как он помогает архитектуре тестового фреймворка?

**Ответ на русском**  
DIP говорит, что код верхнего уровня должен зависеть от абстракций, а не от конкретных классов нижнего уровня. Тесты и шаги зависят от `IUserApi` или `IDriver`, а конкретная реализация внедряется через конструктор или DI-контейнер. Так можно переключать окружения, использовать фейки или моки и менять технологии, не переписывая тесты.

**Подсказка для запоминания**  
Зависеть от интерфейсов, внедрять реализации.

**Типичная ловушка**  
Путать DIP (принцип) с DI (техникой): DI — один из способов реализовать DIP.

**Уточняющие вопросы**
- В чём разница между DIP, DI и IoC?
- Какой DI-контейнер вы бы использовали в тестовом проекте?

### Which SOLID principle is most often violated in Page Objects?

**English interview answer**  
Most often SRP: Page Objects grow into classes that hold locators, actions, business flows, waits, data generation and assertions. The second is OCP — every new variation of a page is added with if/else. I fix it by extracting components, moving flows to step or service classes, and moving assertions to tests or an assertion layer.

**Memory cue**  
Page Object = locators + page actions only.

**Common trap**  
Saying "none, our page objects are perfect".

**Possible follow-up questions**
- Where should waits live?
- Should a page object return another page object?

**Вопрос на русском**  
Какой принцип SOLID чаще всего нарушают в Page Object?

**Ответ на русском**  
Чаще всего SRP: Page Object разрастается в класс, где лежат локаторы, действия, бизнес-потоки, ожидания, генерация данных и проверки. Второе — OCP: каждый новый вариант страницы добавляется через if/else. Я исправляю это выделением компонентов, переносом потоков в классы шагов или сервисов и переносом проверок в тесты или слой проверок.

**Подсказка для запоминания**  
Page Object = только локаторы и действия страницы.

**Типичная ловушка**  
Говорить «никакие, у нас идеальные page object».

**Уточняющие вопросы**
- Где должны жить ожидания?
- Должен ли page object возвращать другой page object?

### What are the risks of overengineering with SOLID?

**English interview answer**  
Applying SOLID blindly creates too many tiny classes, interfaces with a single implementation, deep indirection and generic frameworks that nobody understands. Test code must be readable first — a new engineer should understand a test in a minute. I introduce an abstraction when there is real pain or a second implementation, not in advance.

**Memory cue**  
Abstraction on the second use, not the first.

**Common trap**  
Presenting more interfaces as always better.

**Possible follow-up questions**
- What is YAGNI?
- How do you balance readability and flexibility?

**Вопрос на русском**  
Каковы риски переусложнения при применении SOLID?

**Ответ на русском**  
Бездумное применение SOLID порождает слишком много крошечных классов, интерфейсы с единственной реализацией, глубокую косвенность и универсальные фреймворки, которых никто не понимает. Тестовый код в первую очередь должен быть читаемым: новый инженер должен понять тест за минуту. Абстракцию я ввожу, когда есть настоящая боль или вторая реализация, а не заранее.

**Подсказка для запоминания**  
Абстракция при втором использовании, а не при первом.

**Типичная ловушка**  
Подавать большее число интерфейсов как всегда лучшее.

**Уточняющие вопросы**
- Что такое YAGNI?
- Как вы балансируете читаемость и гибкость?

### How can SOLID reduce framework maintenance cost?

**English interview answer**  
SOLID keeps changes local: when a locator changes I touch one page object; when auth changes I swap one strategy; when the API client changes, tests do not change because they depend on an interface. Smaller focused classes are also easier to review and reuse, and dependencies are easy to fake for unit-testing framework code.

**Memory cue**  
Change in one place, not in fifty tests.

**Common trap**  
Claiming SOLID automatically makes tests stable — flakiness has other causes.

**Possible follow-up questions**
- Give an example of a change that was cheap thanks to good design.
- And one that was expensive?

**Вопрос на русском**  
Как SOLID снижает стоимость поддержки фреймворка?

**Ответ на русском**  
SOLID держит изменения локальными: когда меняется локатор, я правлю один page object; когда меняется авторизация, подменяю одну стратегию; когда меняется API-клиент, тесты не меняются, потому что зависят от интерфейса. Небольшие сфокусированные классы проще ревьюить и переиспользовать, а зависимости легко подменить фейками для unit-тестирования кода фреймворка.

**Подсказка для запоминания**  
Изменение в одном месте, а не в пятидесяти тестах.

**Типичная ловушка**  
Утверждать, что SOLID автоматически делает тесты стабильными: у нестабильности другие причины.

**Уточняющие вопросы**
- Приведите пример изменения, которое было дешёвым благодаря хорошему дизайну.
- А такого, которое оказалось дорогим?

### How would you explain SOLID simply in an interview?

**English interview answer**  
S — one class, one job. O — extend by adding code, not editing it. L — a subclass must not surprise code that uses the base type. I — small interfaces for specific clients. D — depend on abstractions and inject implementations. Then I give one example from my framework for at least two of them.

**Memory cue**  
One job / extend / substitute / small interfaces / abstractions.

**Common trap**  
Reciting definitions without a single example from real code.

**Possible follow-up questions**
- Which principle is the hardest to follow?
- Which do you violate on purpose sometimes?

**Вопрос на русском**  
Как бы вы просто объяснили SOLID на собеседовании?

**Ответ на русском**  
S — один класс, одна задача. O — расширяем добавлением кода, а не правкой. L — подкласс не должен удивлять код, который работает с базовым типом. I — маленькие интерфейсы под конкретных клиентов. D — зависеть от абстракций и внедрять реализации. Затем я привожу по крайней мере к двум принципам пример из своего фреймворка.

**Подсказка для запоминания**  
Одна задача / расширение / подстановка / малые интерфейсы / абстракции.

**Типичная ловушка**  
Пересказывать определения, не приведя ни одного примера из реального кода.

**Уточняющие вопросы**
- Какой принцип труднее всего соблюдать?
- Какой вы иногда нарушаете сознательно?

### How do you recognize a God Object in automation code and what refactoring would you apply?

**English interview answer**  
Signs are thousands of lines, dozens of unrelated methods, many dependencies, a name like BaseTest, Helper or Utils, and changes for every feature touching it. I refactor step by step: group methods by responsibility, extract components, services or builders, replace inheritance with composition, and cover the risky parts by running the suite after each step.

**Memory cue**  
Big + unrelated + everyone depends on it = God object.

**Common trap**  
Proposing a big-bang rewrite instead of incremental refactoring.

**Possible follow-up questions**
- How do you refactor safely without unit tests for the framework?
- How do you prevent it from growing again?

**Вопрос на русском**  
Как распознать God Object в коде автоматизации и какой рефакторинг применить?

**Ответ на русском**  
Признаки: тысячи строк, десятки не связанных между собой методов, много зависимостей, имя вроде BaseTest, Helper или Utils и то, что каждая фича требует правок в нём. Рефакторю шаг за шагом: группирую методы по ответственности, выделяю компоненты, сервисы или билдеры, заменяю наследование композицией и после каждого шага прогоняю набор тестов, чтобы прикрыть рискованные места.

**Подсказка для запоминания**  
Большой + несвязанный + от него все зависят = God object.

**Типичная ловушка**  
Предлагать переписать всё разом вместо постепенного рефакторинга.

**Уточняющие вопросы**
- Как безопасно рефакторить, если у фреймворка нет unit-тестов?
- Как не дать ему снова вырасти?

### How do SOLID principles apply to API clients?

**English interview answer**  
Each client covers one resource or service (SRP); auth, retries and logging are added as handlers or decorators, not by editing every method (OCP); tests depend on client interfaces so they can be faked (DIP); and clients are split by consumer needs instead of one giant ApiClient (ISP). Request building and response validation stay separate from transport.

**Memory cue**  
One client per resource; cross-cutting via handlers; depend on interfaces.

**Common trap**  
One ApiClient class with 300 methods for all services.

**Possible follow-up questions**
- How would you add request logging to all clients?
- Where should JSON schema validation live?

**Вопрос на русском**  
Как принципы SOLID применяются к API-клиентам?

**Ответ на русском**  
Каждый клиент отвечает за один ресурс или сервис (SRP). Авторизация, повторы и логирование добавляются как обработчики или декораторы, а не правкой каждого метода (OCP). Тесты зависят от интерфейсов клиентов, поэтому их можно подменять фейками (DIP). Клиенты делятся по потребностям потребителей, а не складываются в один огромный ApiClient (ISP). Построение запроса и проверка ответа остаются отдельно от транспорта.

**Подсказка для запоминания**  
Один клиент на ресурс, сквозная функциональность через обработчики, зависимость от интерфейсов.

**Типичная ловушка**  
Один класс ApiClient с 300 методами на все сервисы.

**Уточняющие вопросы**
- Как бы вы добавили логирование запросов во все клиенты?
- Где должна жить проверка по JSON Schema?

## Core 04. Design Patterns for QA Automation

**Tracks** csharp, java, python, oop

### What is the Page Object pattern and what are its strengths and weaknesses?

**English interview answer**  
Page Object wraps a page or component: it holds locators and exposes user-level actions like `Login(user, password)`. Strengths: locators in one place, readable tests, less duplication. Weaknesses: page objects grow into God objects, inheritance hierarchies get deep, and they model pages rather than user tasks; component objects and a steps layer on top help.

**Memory cue**  
Locators + actions in one class; tests talk business.

**Common trap**  
Putting assertions and test data creation inside page objects.

**Possible follow-up questions**
- What is a component object?
- Should page methods return the next page?

**Вопрос на русском**  
Что такое паттерн Page Object, каковы его сильные и слабые стороны?

**Ответ на русском**  
Page Object оборачивает страницу или компонент: хранит локаторы и предоставляет действия на уровне пользователя, например `Login(user, password)`. Сильные стороны: локаторы в одном месте, читаемые тесты, меньше дублирования. Слабые: page object разрастаются в God object, иерархии наследования становятся глубокими, а моделируются страницы, а не задачи пользователя. Помогают объекты-компоненты и слой шагов сверху.

**Подсказка для запоминания**  
Локаторы + действия в одном классе, тесты говорят на языке бизнеса.

**Типичная ловушка**  
Класть проверки и создание тестовых данных внутрь page object.

**Уточняющие вопросы**
- Что такое объект-компонент (component object)?
- Должны ли методы страницы возвращать следующую страницу?

### What is the Screenplay pattern and how does it compare to Page Object?

**English interview answer**  
Screenplay models tests around actors who have abilities (browse the web, call an API), perform tasks and ask questions. It follows SRP and composition better and scales well for large suites and mixed UI/API flows. It also has more classes and a steeper learning curve, so for small and medium projects Page Object plus a steps layer is often enough.

**Memory cue**  
Actor → Abilities → Tasks → Questions.

**Common trap**  
Calling Screenplay strictly better — it is a trade-off.

**Possible follow-up questions**
- Which tools support Screenplay?
- Have you used it in practice?

**Вопрос на русском**  
Что такое паттерн Screenplay и как он соотносится с Page Object?

**Ответ на русском**  
Screenplay строит тесты вокруг акторов, у которых есть способности (ходить по вебу, вызывать API), которые выполняют задачи и задают вопросы. Он лучше соблюдает SRP и композицию и хорошо масштабируется на большие наборы и смешанные UI/API-сценарии. Но классов больше и порог входа выше, поэтому для малых и средних проектов часто хватает Page Object и слоя шагов.

**Подсказка для запоминания**  
Актор → способности → задачи → вопросы.

**Типичная ловушка**  
Называть Screenplay однозначно лучше: это компромисс.

**Уточняющие вопросы**
- Какие инструменты поддерживают Screenplay?
- Использовали ли вы его на практике?

### What is the Factory pattern and where is it used in automation?

**English interview answer**  
A factory hides object creation behind a method, so callers ask for "a driver for this config" instead of creating it themselves. In automation it is used for WebDriver or browser creation by configuration, API clients per environment, and test users or payment methods by type. It removes `new` and if/else from tests.

**Memory cue**  
Factory = "give me the right object, I do not care how".

**Common trap**  
Building a factory for a class that has only one simple constructor.

**Possible follow-up questions**
- Factory Method vs Abstract Factory?
- How do you register a new browser in your factory?

**Вопрос на русском**  
Что такое паттерн Factory и где он применяется в автоматизации?

**Ответ на русском**  
Фабрика скрывает создание объекта за методом, поэтому вызывающий код просит «драйвер для этой конфигурации», а не создаёт его сам. В автоматизации её используют для создания WebDriver или браузера по конфигурации, API-клиентов под окружения, тестовых пользователей и способов оплаты по типу. Она убирает `new` и if/else из тестов.

**Подсказка для запоминания**  
Фабрика = «дай мне нужный объект, мне неважно как».

**Типичная ловушка**  
Делать фабрику для класса с одним простым конструктором.

**Уточняющие вопросы**
- Чем Factory Method отличается от Abstract Factory?
- Как вы регистрируете новый браузер в своей фабрике?

### What is the Builder pattern and why is it useful for test data setup?

**English interview answer**  
Builder creates complex objects step by step with readable, chainable methods and sensible defaults. For test data, `new PaymentBuilder().WithAmount(100).WithCurrency("EUR").Declined().Build()` shows only what matters for this test, while the builder fills valid defaults for everything else. Tests become shorter and stay valid when the model gets new required fields.

**Memory cue**  
Defaults for everything, override only what the test is about.

**Common trap**  
Builders with random defaults that make failures non-reproducible.

**Possible follow-up questions**
- How do you handle unique fields like email?
- Builder vs Object Mother?

**Вопрос на русском**  
Что такое паттерн Builder и чем он полезен для подготовки тестовых данных?

**Ответ на русском**  
Builder создаёт сложные объекты шаг за шагом читаемыми цепочками методов с разумными значениями по умолчанию. Для тестовых данных `new PaymentBuilder().WithAmount(100).WithCurrency("EUR").Declined().Build()` показывает только то, что важно для этого теста, а всё остальное билдер заполняет валидными значениями. Тесты становятся короче и остаются корректными, когда в модели появляются новые обязательные поля.

**Подсказка для запоминания**  
Значения по умолчанию для всего, переопределяем только то, о чём тест.

**Типичная ловушка**  
Билдеры со случайными значениями по умолчанию, из-за которых падения невозможно воспроизвести.

**Уточняющие вопросы**
- Как вы обрабатываете уникальные поля вроде email?
- Builder или Object Mother?

### What is the Strategy pattern and where can it be used for retries, waits or auth?

**English interview answer**  
Strategy puts interchangeable algorithms behind one interface and lets you choose one at runtime. In automation it fits auth (token, basic, OAuth client credentials), retry policies (none, fixed, exponential backoff), wait conditions, and data sources. Tests and clients use the interface, and configuration decides the strategy.

**Memory cue**  
Same interface, swappable algorithm, chosen by config.

**Common trap**  
Confusing Strategy with Factory: the factory creates, the strategy is the behaviour.

**Possible follow-up questions**
- How would you select a strategy per environment?
- Strategy vs Template Method?

**Вопрос на русском**  
Что такое паттерн Strategy и где его можно применить для повторов, ожиданий или авторизации?

**Ответ на русском**  
Strategy прячет взаимозаменяемые алгоритмы за одним интерфейсом и позволяет выбирать один из них во время выполнения. В автоматизации он подходит для авторизации (токен, basic, OAuth client credentials), политик повторов (без повторов, фиксированные, экспоненциальная задержка), условий ожидания и источников данных. Тесты и клиенты работают с интерфейсом, а стратегию выбирает конфигурация.

**Подсказка для запоминания**  
Один интерфейс, заменяемый алгоритм, выбор по конфигурации.

**Типичная ловушка**  
Путать Strategy с Factory: фабрика создаёт, стратегия — это поведение.

**Уточняющие вопросы**
- Как бы вы выбирали стратегию для каждого окружения?
- Strategy или Template Method?

### What is the Facade pattern and how does it simplify business flows in UI and API tests?

**English interview answer**  
Facade gives one simple interface over a complex subsystem. For example, `CheckoutFacade.PayWithCard(user, card)` hides five API calls: create user, add card, create order, authorize, capture. Tests read like business scenarios, and when the flow changes only the facade changes.

**Memory cue**  
One call hides many steps.

**Common trap**  
Letting the facade grow into a God object with every flow in the product.

**Possible follow-up questions**
- Facade vs steps layer?
- How do you keep facades small?

**Вопрос на русском**  
Что такое паттерн Facade и как он упрощает бизнес-потоки в UI- и API-тестах?

**Ответ на русском**  
Facade даёт один простой интерфейс поверх сложной подсистемы. Например, `CheckoutFacade.PayWithCard(user, card)` скрывает пять API-вызовов: создать пользователя, добавить карту, создать заказ, авторизовать, списать. Тесты читаются как бизнес-сценарии, а когда поток меняется, меняется только фасад.

**Подсказка для запоминания**  
Один вызов скрывает много шагов.

**Типичная ловушка**  
Дать фасаду вырасти в God object со всеми потоками продукта.

**Уточняющие вопросы**
- Facade или слой шагов?
- Как держать фасады небольшими?

### What is the Decorator pattern and how is it used for logging, screenshots, timing or retry?

**English interview answer**  
Decorator wraps an object with the same interface and adds behaviour before or after calls without changing the original class. Examples: a logging HTTP handler that records request/response, a WebDriver wrapper that takes a screenshot on exception, a timing decorator, or a retry wrapper around a flaky external call. Decorators can be stacked.

**Memory cue**  
Same interface, extra behaviour around the call.

**Common trap**  
Implementing the same thing with inheritance and ending up with LoggingRetryingScreenshotDriver.

**Possible follow-up questions**
- How does a DelegatingHandler or interceptor implement this?
- Decorator vs Proxy?

**Вопрос на русском**  
Что такое паттерн Decorator и как он используется для логирования, скриншотов, замера времени или повторов?

**Ответ на русском**  
Decorator оборачивает объект тем же интерфейсом и добавляет поведение до или после вызовов, не меняя исходный класс. Примеры: HTTP-обработчик с логированием запросов и ответов, обёртка над WebDriver, которая делает скриншот при исключении, декоратор замера времени или обёртка с повторами вокруг нестабильного внешнего вызова. Декораторы можно складывать друг на друга.

**Подсказка для запоминания**  
Тот же интерфейс, дополнительное поведение вокруг вызова.

**Типичная ловушка**  
Делать то же самое наследованием и получить LoggingRetryingScreenshotDriver.

**Уточняющие вопросы**
- Как это реализует DelegatingHandler или interceptor?
- Decorator или Proxy?

### What is the Adapter pattern and how can it help integrate third-party libraries or legacy helpers?

**English interview answer**  
Adapter converts one interface into another that your code expects. In automation it wraps a third-party library, for example an email testing service or a legacy helper, behind your own interface. If you change the library, only the adapter changes, not the tests.

**Memory cue**  
Their interface → your interface.

**Common trap**  
Spreading third-party library calls directly across hundreds of tests.

**Possible follow-up questions**
- Adapter vs Facade?
- Example from your project?

**Вопрос на русском**  
Что такое паттерн Adapter и как он помогает интегрировать сторонние библиотеки или унаследованные хелперы?

**Ответ на русском**  
Adapter преобразует один интерфейс в другой, которого ожидает ваш код. В автоматизации он оборачивает стороннюю библиотеку, например сервис для тестирования почты, или унаследованный хелпер за вашим собственным интерфейсом. Если вы меняете библиотеку, меняется только адаптер, а не тесты.

**Подсказка для запоминания**  
Их интерфейс → ваш интерфейс.

**Типичная ловушка**  
Размазывать вызовы сторонней библиотеки прямо по сотням тестов.

**Уточняющие вопросы**
- Adapter или Facade?
- Пример из вашего проекта?

### What is the Observer pattern and how is it used in reporting or test lifecycle hooks?

**English interview answer**  
Observer lets subscribers react to events from a subject without the subject knowing them. Test frameworks use it for lifecycle hooks and listeners: TestNG listeners, JUnit 5 extensions, NUnit/xUnit event listeners and Allure reporters subscribe to "test started / failed / finished" to attach logs, screenshots or send notifications.

**Memory cue**  
Subscribe to events; the subject does not care who listens.

**Common trap**  
Forgetting to unsubscribe and leaking memory or duplicating reports.

**Possible follow-up questions**
- How would you attach a screenshot on failure via a listener?
- What are the risks of many listeners?

**Вопрос на русском**  
Что такое паттерн Observer и как он используется в отчётности и хуках жизненного цикла тестов?

**Ответ на русском**  
Observer позволяет подписчикам реагировать на события субъекта, при этом субъект их не знает. Тестовые фреймворки используют его для хуков жизненного цикла и слушателей: слушатели TestNG, расширения JUnit 5, слушатели событий NUnit/xUnit и репортёры Allure подписываются на события «тест начался / упал / завершился», чтобы прикрепить логи или скриншоты либо отправить уведомления.

**Подсказка для запоминания**  
Подписываемся на события; субъекту всё равно, кто слушает.

**Типичная ловушка**  
Забыть отписаться и получить утечку памяти или дублирование отчётов.

**Уточняющие вопросы**
- Как через слушатель прикрепить скриншот при падении?
- Каковы риски множества слушателей?

### What is the Singleton pattern and why can it be dangerous in test automation?

**English interview answer**  
Singleton guarantees one instance with global access. In tests it is dangerous because it is shared global state: a singleton driver or test context breaks parallel execution, hides dependencies and leaks state between tests. Acceptable uses are immutable things like configuration; for per-test objects use DI scopes or thread-local storage.

**Memory cue**  
Singleton = global state. Fine for immutable config, bad for driver.

**Common trap**  
Answering "we use a singleton driver" without mentioning parallel runs.

**Possible follow-up questions**
- How do you get one driver per thread?
- Is a static class a singleton?

**Вопрос на русском**  
Что такое паттерн Singleton и чем он опасен в автоматизации тестирования?

**Ответ на русском**  
Singleton гарантирует один экземпляр с глобальным доступом. В тестах он опасен тем, что это общее глобальное состояние: singleton-драйвер или тестовый контекст ломает параллельное выполнение, скрывает зависимости и протекает состоянием между тестами. Допустимы неизменяемые вещи, например конфигурация. Для объектов на каждый тест используйте области видимости DI или хранение в потоке (thread-local).

**Подсказка для запоминания**  
Singleton = глобальное состояние. Подходит для неизменяемой конфигурации, плохо для драйвера.

**Типичная ловушка**  
Ответить «у нас singleton-драйвер», не упомянув параллельные запуски.

**Уточняющие вопросы**
- Как получить по одному драйверу на поток?
- Является ли статический класс singleton?

### What are the Proxy, Command and Chain of Responsibility patterns?

**English interview answer**  
Proxy stands in for another object to control access, for example lazy driver creation or a recording HTTP proxy. Command wraps an action as an object so it can be queued, logged or retried — useful for test steps. Chain of Responsibility passes a request through handlers until one handles it — like an HTTP handler pipeline for auth, logging and retry.

**Memory cue**  
Proxy = stand-in. Command = action as object. Chain = pipeline of handlers.

**Common trap**  
Mixing up Proxy and Decorator — decorator adds behaviour, proxy controls access.

**Possible follow-up questions**
- Where does your HTTP client use a chain of handlers?
- How could Command help with test reporting?

**Вопрос на русском**  
Что такое паттерны Proxy, Command и Chain of Responsibility?

**Ответ на русском**  
Proxy замещает другой объект, чтобы управлять доступом, например ленивое создание драйвера или записывающий HTTP-прокси. Command оборачивает действие в объект, чтобы его можно было ставить в очередь, логировать или повторять; это полезно для шагов тестов. Chain of Responsibility передаёт запрос по цепочке обработчиков, пока кто-то не обработает его, как конвейер HTTP-обработчиков для авторизации, логирования и повторов.

**Подсказка для запоминания**  
Proxy = замена. Command = действие как объект. Chain = конвейер обработчиков.

**Типичная ловушка**  
Путать Proxy и Decorator: декоратор добавляет поведение, прокси управляет доступом.

**Уточняющие вопросы**
- Где ваш HTTP-клиент использует цепочку обработчиков?
- Как Command мог бы помочь с отчётностью по тестам?

### What is the Template Method pattern and what are the risks of overusing it?

**English interview answer**  
Template Method defines the skeleton of an algorithm in a base class and lets subclasses fill specific steps, for example a base test with setup, act, verify, teardown hooks. The risk is that it relies on inheritance: hierarchies get deep, base classes grow, and changing the template affects all children. Often hooks or composition are simpler.

**Memory cue**  
Base class owns the order; subclasses fill in steps.

**Common trap**  
Using it to share helpers instead of to fix an algorithm's order.

**Possible follow-up questions**
- How do test framework hooks relate to Template Method?
- How would you replace it with composition?

**Вопрос на русском**  
Что такое паттерн Template Method и каковы риски его чрезмерного использования?

**Ответ на русском**  
Template Method задаёт каркас алгоритма в базовом классе, а подклассы заполняют конкретные шаги, например базовый тест с хуками setup, act, verify, teardown. Риск в том, что он опирается на наследование: иерархии углубляются, базовые классы разрастаются, а изменение шаблона затрагивает всех наследников. Часто проще хуки или композиция.

**Подсказка для запоминания**  
Базовый класс определяет порядок, подклассы заполняют шаги.

**Типичная ловушка**  
Использовать его ради общих хелперов, а не чтобы зафиксировать порядок алгоритма.

**Уточняющие вопросы**
- Как хуки тестового фреймворка связаны с Template Method?
- Как бы вы заменили его композицией?

### Which patterns are most useful in QA Automation and how would you explain them practically?

**English interview answer**  
The most useful are Page Object / component objects, Builder for test data, Factory for drivers and clients, Strategy for auth and retries, Decorator for logging and screenshots, and Facade for business flows. I explain each with the pain it solved: "we had 30 tests creating users in different ways, so we introduced a builder with defaults".

**Memory cue**  
Pattern follows pain: name the problem first.

**Common trap**  
Listing all 23 GoF patterns — interviewers want two or three with real examples.

**Possible follow-up questions**
- Which pattern did you introduce most recently and why?
- What are the trade-offs of using too many patterns?

**Вопрос на русском**  
Какие паттерны наиболее полезны в QA Automation и как бы вы объяснили их практически?

**Ответ на русском**  
Самые полезные: Page Object и объекты-компоненты, Builder для тестовых данных, Factory для драйверов и клиентов, Strategy для авторизации и повторов, Decorator для логирования и скриншотов и Facade для бизнес-потоков. Каждый я объясняю через боль, которую он решил: «у нас было 30 тестов, создававших пользователей по-разному, поэтому мы ввели билдер со значениями по умолчанию».

**Подсказка для запоминания**  
Паттерн следует за болью: сначала назови проблему.

**Типичная ловушка**  
Перечислять все 23 паттерна GoF: интервьюеры хотят два-три с реальными примерами.

**Уточняющие вопросы**
- Какой паттерн вы внедряли в последний раз и зачем?
- Каковы компромиссы слишком большого числа паттернов?

### What is a fluent interface (method chaining) in Page Objects, and what are its pros and cons?

**English interview answer**  
A fluent interface returns an object from each method so calls can be chained and read like a sentence: `loginPage.EnterEmail(email).EnterPassword(pwd).Submit()`. In Page Objects an action that leads to another page returns that page object, for example `Submit()` returns `DashboardPage`, so the type system documents the navigation flow. The upside is readable tests and discoverable steps. The downsides: the return type must change when the flow branches (success vs error page), chains get long and hard to debug, and returning `this` everywhere can hide that nothing was verified. I use it for short, linear flows and keep assertions outside the chain.

**Memory cue**  
Each step returns the next page; the types draw the user flow.

**Common trap**  
Returning `this` from an action that actually navigates to a different page — the test keeps "working" on a page that is no longer shown.

**Possible follow-up questions**
- How do you handle a method that can lead to two different pages?
- How is a fluent Page Object different from a fluent builder?

**Вопрос на русском**  
Что такое fluent-интерфейс (цепочка вызовов) в Page Object и какие у него плюсы и минусы?

**Ответ на русском**  
Fluent-интерфейс возвращает объект из каждого метода, поэтому вызовы можно связывать в цепочку, и они читаются как предложение: `loginPage.EnterEmail(email).EnterPassword(pwd).Submit()`. В Page Object действие, которое ведёт на другую страницу, возвращает объект этой страницы, например `Submit()` возвращает `DashboardPage`, и система типов сама описывает путь пользователя. Плюсы — читаемые тесты и шаги, которые легко найти подсказкой IDE. Минусы: тип возврата приходится менять, когда сценарий ветвится (успех или страница ошибки), длинные цепочки трудно отлаживать, а возврат `this` везде может скрыть, что ничего не проверено. Я использую такой стиль для коротких линейных сценариев, а проверки держу вне цепочки.

**Подсказка для запоминания**  
Каждый шаг возвращает следующую страницу; типы рисуют путь пользователя.

**Типичная ловушка**  
Возвращать `this` из действия, которое на самом деле переходит на другую страницу: тест продолжает «работать» со страницей, которой уже нет на экране.

**Уточняющие вопросы**
- Как быть с методом, который может привести на две разные страницы?
- Чем fluent Page Object отличается от fluent-builder?

### What is the Component Object (Page Component) pattern and why is it better than one huge Page Object?

**English interview answer**  
A Component Object models a reusable piece of UI — header, data table, date picker, modal — as its own class with a root element, and pages are composed from these components. Locators inside a component are searched relative to its root, so the same `TableComponent` works for every table on the site. This keeps Page Objects small (Single Responsibility), removes duplication of shared widgets and matches how modern frontends are built from components. A page then exposes components, for example `ordersPage.Table.RowCount()`, or wraps them in business methods.

**Memory cue**  
UI is built from components, so tests should be too: root element + relative locators.

**Common trap**  
Copying the same header or table locators into every Page Object — one UI change then means editing dozens of files.

**Possible follow-up questions**
- How do you scope locators to a component root in Selenium or Playwright?
- When should a component be exposed to tests directly versus hidden behind page methods?

**Вопрос на русском**  
Что такое паттерн Component Object (Page Component) и чем он лучше одного огромного Page Object?

**Ответ на русском**  
Component Object описывает переиспользуемую часть интерфейса — шапку, таблицу данных, выбор даты, модальное окно — как отдельный класс с корневым элементом, а страницы собираются из таких компонентов. Локаторы внутри компонента ищутся относительно его корня, поэтому один `TableComponent` работает для любой таблицы на сайте. Так Page Object остаются маленькими (принцип единственной ответственности), исчезает дублирование общих виджетов, а структура тестов совпадает с тем, как современный фронтенд собирается из компонентов. Страница при этом отдаёт компоненты наружу, например `ordersPage.Table.RowCount()`, или оборачивает их в бизнес-методы.

**Подсказка для запоминания**  
Интерфейс собран из компонентов, значит и тесты тоже: корневой элемент + относительные локаторы.

**Типичная ловушка**  
Копировать одни и те же локаторы шапки или таблицы в каждый Page Object: одно изменение интерфейса тогда означает правку десятков файлов.

**Уточняющие вопросы**
- Как ограничить поиск локаторов корнем компонента в Selenium или Playwright?
- Когда компонент стоит открывать тестам напрямую, а когда прятать за методами страницы?

## Core 05. Data Structures & Complexity

**Tracks** csharp, java, python

### What is Big-O notation and why does it matter in interviews?

**English interview answer**  
Big-O describes how time or memory grows as the input grows, ignoring constants. Typical classes: O(1) constant, O(log n) binary search, O(n) one pass, O(n log n) sorting, O(n²) nested loops. In coding interviews I always state the complexity of my solution and of the brute force, and explain the trade-off — usually trading memory for speed with a hash set or map.

**Memory cue**  
O(1) < O(log n) < O(n) < O(n log n) < O(n²).

**Common trap**  
Forgetting space complexity — a hash map solution is O(n) extra memory.

**Possible follow-up questions**
- What is the complexity of sorting?
- When is O(n²) acceptable?

**Вопрос на русском**  
Что такое нотация Big-O и почему она важна на собеседованиях?

**Ответ на русском**  
Big-O описывает, как растут время или память при росте входных данных, без учёта констант. Типичные классы: O(1) константа, O(log n) бинарный поиск, O(n) один проход, O(n log n) сортировка, O(n²) вложенные циклы. На coding-собеседованиях я всегда называю сложность своего решения и перебора и объясняю компромисс: обычно меняю память на скорость, используя хеш-множество или словарь.

**Подсказка для запоминания**  
O(1) < O(log n) < O(n) < O(n log n) < O(n²).

**Типичная ловушка**  
Забыть про сложность по памяти: решение с хеш-словарём требует O(n) дополнительной памяти.

**Уточняющие вопросы**
- Какая сложность у сортировки?
- Когда O(n²) допустимо?

### What is the difference between an array (dynamic list) and a linked list?

**English interview answer**  
An array or dynamic list stores elements contiguously, so access by index is O(1) and iteration is cache-friendly; inserting or removing in the middle is O(n) because elements shift. A linked list stores nodes with pointers: insert or remove at a known node is O(1), but access by index is O(n) and there is more memory overhead. In practice the dynamic array is the default choice.

**Memory cue**  
Array = fast index. Linked list = fast insert at known node.

**Common trap**  
Saying a linked list is faster for inserts in general — you still need O(n) to find the position.

**Possible follow-up questions**
- Why is List/ArrayList the default?
- When would you really use a linked list?

**Вопрос на русском**  
В чём разница между массивом (динамическим списком) и связным списком?

**Ответ на русском**  
Массив или динамический список хранит элементы подряд, поэтому доступ по индексу O(1), а обход дружелюбен к кешу; вставка или удаление в середине O(n), потому что элементы сдвигаются. Связный список хранит узлы с указателями: вставка или удаление в известном узле O(1), но доступ по индексу O(n) и больше накладных расходов на память. На практике динамический массив выбирают по умолчанию.

**Подсказка для запоминания**  
Массив = быстрый доступ по индексу. Связный список = быстрая вставка в известный узел.

**Типичная ловушка**  
Говорить, что связный список вообще быстрее для вставок: найти позицию всё равно нужно за O(n).

**Уточняющие вопросы**
- Почему List/ArrayList выбирают по умолчанию?
- Когда вы бы действительно использовали связный список?

### How does a hash table work and what is a hash collision?

**English interview answer**  
A hash table computes a hash code of the key, maps it to a bucket, and stores the entry there, giving average O(1) lookup, insert and delete. A collision happens when different keys land in the same bucket; it is handled by chaining (a list or tree in the bucket) or open addressing. When the table gets too full it resizes and rehashes. Many collisions degrade performance toward O(n).

**Memory cue**  
Hash → bucket → compare with equals. Average O(1), worst O(n).

**Common trap**  
Saying collisions mean data loss — they only cost performance.

**Possible follow-up questions**
- Why must equals and hashCode be consistent?
- What happens during resize?

**Вопрос на русском**  
Как работает хеш-таблица и что такое коллизия хешей?

**Ответ на русском**  
Хеш-таблица вычисляет хеш-код ключа, сопоставляет его с корзиной (bucket) и хранит запись там, обеспечивая в среднем O(1) для поиска, вставки и удаления. Коллизия возникает, когда разные ключи попадают в одну корзину; она решается цепочками (список или дерево в корзине) или открытой адресацией. Когда таблица переполняется, она увеличивается и пересчитывает хеши. Много коллизий ухудшают производительность до O(n).

**Подсказка для запоминания**  
Хеш → корзина → сравнение через equals. В среднем O(1), в худшем O(n).

**Типичная ловушка**  
Говорить, что коллизия означает потерю данных: она лишь стоит производительности.

**Уточняющие вопросы**
- Почему equals и hashCode должны быть согласованы?
- Что происходит при увеличении таблицы?

### Why must equality and hash code be consistent?

**English interview answer**  
Hash-based collections first use the hash code to find the bucket and then equality to find the exact key. If two objects are equal they must have the same hash code; otherwise the collection looks in the wrong bucket and "loses" the item. Also, fields used in the hash should not change while the object is a key in a set or map.

**Memory cue**  
Equal objects ⇒ equal hash codes (not the other way round).

**Common trap**  
Mutating a key after putting it into a set or map.

**Possible follow-up questions**
- Can two different objects have the same hash code?
- What breaks if you override only equals?

**Вопрос на русском**  
Почему равенство и хеш-код должны быть согласованы?

**Ответ на русском**  
Коллекции на основе хешей сначала используют хеш-код, чтобы найти корзину, а затем равенство, чтобы найти точный ключ. Если два объекта равны, у них должен быть одинаковый хеш-код; иначе коллекция заглянет не в ту корзину и «потеряет» элемент. Кроме того, поля, участвующие в хеше, не должны меняться, пока объект является ключом множества или словаря.

**Подсказка для запоминания**  
Равные объекты ⇒ равные хеш-коды (обратное неверно).

**Типичная ловушка**  
Изменить ключ после того, как он положен в множество или словарь.

**Уточняющие вопросы**
- Могут ли два разных объекта иметь одинаковый хеш-код?
- Что сломается, если переопределить только equals?

### What is the difference between a set, a list and a map, and how do you choose?

**English interview answer**  
A list keeps order and allows duplicates and index access. A set keeps unique elements with fast "contains". A map stores key-value pairs with fast lookup by key. I choose by the main operation: iterate in order → list; check uniqueness or membership → set; look up by id or count frequencies → map.

**Memory cue**  
Order → list. Unique/contains → set. Lookup/count → map.

**Common trap**  
Using list.Contains inside a loop and getting O(n²).

**Possible follow-up questions**
- What would you use to store unique failed test names?
- What would you use for fast lookup by test id?

**Вопрос на русском**  
В чём разница между множеством, списком и словарём и как выбирать?

**Ответ на русском**  
Список хранит порядок, допускает дубликаты и доступ по индексу. Множество хранит уникальные элементы и быстро отвечает на «содержит ли». Словарь хранит пары «ключ — значение» с быстрым поиском по ключу. Выбираю по главной операции: обход по порядку → список; проверка уникальности или принадлежности → множество; поиск по id или подсчёт частот → словарь.

**Подсказка для запоминания**  
Порядок → список. Уникальность/«содержит» → множество. Поиск/подсчёт → словарь.

**Типичная ловушка**  
Использовать `list.Contains` внутри цикла и получить O(n²).

**Уточняющие вопросы**
- Что вы бы использовали для хранения уникальных имён упавших тестов?
- Что бы использовали для быстрого поиска по id теста?

### What is the difference between a stack and a queue?

**English interview answer**  
A stack is LIFO — last in, first out — with push and pop; used for undo, recursion, and checking balanced brackets. A queue is FIFO — first in, first out — with enqueue and dequeue; used for task processing and BFS. Both have O(1) basic operations.

**Memory cue**  
Stack = plates (LIFO). Queue = line at a shop (FIFO).

**Common trap**  
Mixing up which end is used.

**Possible follow-up questions**
- How do you check valid brackets with a stack?
- What is a priority queue?

**Вопрос на русском**  
В чём разница между стеком и очередью?

**Ответ на русском**  
Стек — LIFO: последним вошёл, первым вышел, операции push и pop; применяется для отмены действий, рекурсии и проверки сбалансированных скобок. Очередь — FIFO: первым вошёл, первым вышел, операции enqueue и dequeue; применяется для обработки задач и обхода в ширину (BFS). Базовые операции у обоих O(1).

**Подсказка для запоминания**  
Стек = стопка тарелок (LIFO). Очередь = очередь в магазине (FIFO).

**Типичная ловушка**  
Путать, с какого конца берут элементы.

**Уточняющие вопросы**
- Как проверить валидность скобок с помощью стека?
- Что такое очередь с приоритетом?

### What is the difference between mutable and immutable collections and when should you use read-only ones?

**English interview answer**  
A mutable collection can be changed after creation; an immutable one cannot, and any change creates a new instance. Read-only interfaces or immutable collections are good for shared configuration and test data, because no test can accidentally change data used by another test, and they are safe to share between threads.

**Memory cue**  
Shared data → read-only or immutable.

**Common trap**  
Thinking a read-only view is the same as immutable — the underlying collection may still change.

**Possible follow-up questions**
- What is the difference between read-only and immutable?
- Where in a framework would you use immutable data?

**Вопрос на русском**  
В чём разница между изменяемыми и неизменяемыми коллекциями и когда стоит использовать «только для чтения»?

**Ответ на русском**  
Изменяемую коллекцию можно менять после создания; неизменяемую нельзя, и любое изменение создаёт новый экземпляр. Интерфейсы только для чтения или неизменяемые коллекции хороши для общей конфигурации и тестовых данных: ни один тест не изменит случайно данные другого, и их безопасно делить между потоками.

**Подсказка для запоминания**  
Общие данные → только чтение или неизменяемые.

**Типичная ловушка**  
Считать представление только для чтения тем же самым, что неизменяемое: исходная коллекция всё ещё может меняться.

**Уточняющие вопросы**
- В чём разница между «только для чтения» и неизменяемым?
- Где во фреймворке вы бы использовали неизменяемые данные?

### How do you approach a live coding task in an interview?

**English interview answer**  
I restate the problem and ask about inputs, edge cases and constraints; give a brute-force idea with its complexity; then improve it with the right pattern (hash map, two pointers, sliding window); write clean code while talking; walk through an example by hand; and list edge cases and tests — empty input, one element, duplicates, negatives, very large input.

**Memory cue**  
Clarify → brute force → optimize → code → dry run → edge cases.

**Common trap**  
Starting to code in silence immediately.

**Possible follow-up questions**
- How do you test your own solution?
- What do you do if you get stuck?

**Вопрос на русском**  
Как вы подходите к задаче на live coding на собеседовании?

**Ответ на русском**  
Я пересказываю задачу и уточняю входные данные, граничные случаи и ограничения; называю решение перебором и его сложность; затем улучшаю его подходящим приёмом (хеш-словарь, два указателя, скользящее окно); пишу чистый код, комментируя вслух; вручную прохожу пример и перечисляю граничные случаи и тесты: пустой вход, один элемент, дубликаты, отрицательные числа, очень большой вход.

**Подсказка для запоминания**  
Уточнить → перебор → оптимизация → код → прогон вручную → граничные случаи.

**Типичная ловушка**  
Сразу начать кодить молча.

**Уточняющие вопросы**
- Как вы тестируете собственное решение?
- Что делаете, если застряли?

### When do you use the two pointers and sliding window patterns?

**English interview answer**  
Two pointers fit sorted arrays or problems where you compare elements from both ends or move a slow and fast pointer — pair with a target sum, palindrome check, removing duplicates in place. Sliding window fits contiguous subarrays or substrings with a condition — max sum of k elements, longest substring without repeats. Both turn O(n²) into O(n).

**Memory cue**  
Sorted or both ends → two pointers. Contiguous range → sliding window.

**Common trap**  
Using two pointers on an unsorted array for a target-sum problem.

**Possible follow-up questions**
- What is the difference between fixed and variable windows?
- Why does two-sum on an unsorted array use a hash map?

**Вопрос на русском**  
Когда применяют паттерны «два указателя» и «скользящее окно»?

**Ответ на русском**  
Два указателя подходят для отсортированных массивов и задач, где сравнивают элементы с обоих концов или двигают медленный и быстрый указатель: пара с заданной суммой, проверка палиндрома, удаление дубликатов на месте. Скользящее окно подходит для непрерывных подмассивов или подстрок с условием: максимальная сумма k элементов, самая длинная подстрока без повторов. Оба приёма превращают O(n²) в O(n).

**Подсказка для запоминания**  
Отсортировано или оба конца → два указателя. Непрерывный диапазон → скользящее окно.

**Типичная ловушка**  
Применять два указателя к неотсортированному массиву в задаче на сумму.

**Уточняющие вопросы**
- В чём разница между окном фиксированного и переменного размера?
- Почему two-sum на неотсортированном массиве решают через хеш-словарь?

### What is binary search and what are its requirements?

**English interview answer**  
Binary search finds a value in a sorted collection by repeatedly halving the search range, giving O(log n). It requires sorted data and random access. Typical bugs are wrong loop conditions, infinite loops and integer overflow in `(low + high) / 2`, which is why `low + (high - low) / 2` is used.

**Memory cue**  
Sorted + halve each step = O(log n).

**Common trap**  
Forgetting that the input must be sorted.

**Possible follow-up questions**
- How would you find the first occurrence of a value?
- How do you find an insert position?

**Вопрос на русском**  
Что такое бинарный поиск и каковы его требования?

**Ответ на русском**  
Бинарный поиск находит значение в отсортированной коллекции, раз за разом деля диапазон пополам, и работает за O(log n). Ему нужны отсортированные данные и произвольный доступ. Типичные ошибки: неверные условия цикла, бесконечные циклы и переполнение целого в `(low + high) / 2`, поэтому используют `low + (high - low) / 2`.

**Подсказка для запоминания**  
Отсортировано + делим пополам на каждом шаге = O(log n).

**Типичная ловушка**  
Забыть, что вход должен быть отсортирован.

**Уточняющие вопросы**
- Как найти первое вхождение значения?
- Как найти позицию для вставки?

### What collection mistakes do candidates often make?

**English interview answer**  
Common mistakes: using a list for membership checks inside a loop (O(n²)), using a mutable object as a key, modifying a collection while iterating it, assuming a hash map keeps insertion order, ignoring null or empty input, and not knowing the complexity of the operations they use.

**Memory cue**  
Know the complexity of every operation you call.

**Common trap**  
Assuming a hash map preserves insertion order.

**Possible follow-up questions**
- How do you remove items while iterating?
- Which map keeps insertion order?

**Вопрос на русском**  
Какие ошибки с коллекциями чаще всего допускают кандидаты?

**Ответ на русском**  
Частые ошибки: использовать список для проверки принадлежности внутри цикла (O(n²)), использовать изменяемый объект как ключ, изменять коллекцию во время итерации, считать, что хеш-словарь хранит порядок вставки, игнорировать null или пустой вход и не знать сложности операций, которыми пользуешься.

**Подсказка для запоминания**  
Знай сложность каждой операции, которую вызываешь.

**Типичная ловушка**  
Считать, что хеш-словарь сохраняет порядок вставки.

**Уточняющие вопросы**
- Как удалять элементы во время итерации?
- Какой словарь сохраняет порядок вставки?

### What is recursion and what are its risks?

**English interview answer**  
Recursion is a function calling itself with a smaller input until it reaches a base case. It is natural for trees and divide-and-conquer. Risks are a missing or wrong base case, stack overflow on deep input, and repeated work (like naive Fibonacci), which can be fixed with memoization or an iterative version.

**Memory cue**  
Base case + smaller step. Watch the stack.

**Common trap**  
Writing naive recursive Fibonacci and calling it efficient.

**Possible follow-up questions**
- How would you rewrite it iteratively?
- What is memoization?

**Вопрос на русском**  
Что такое рекурсия и каковы её риски?

**Ответ на русском**  
Рекурсия — это функция, которая вызывает саму себя с меньшим входом, пока не дойдёт до базового случая. Она естественна для деревьев и принципа «разделяй и властвуй». Риски: отсутствующий или неверный базовый случай, переполнение стека на глубоком входе и повторная работа (как в наивном Фибоначчи), что лечится мемоизацией или итеративной версией.

**Подсказка для запоминания**  
Базовый случай + шаг к меньшему. Следи за стеком.

**Типичная ловушка**  
Написать наивный рекурсивный Фибоначчи и назвать его эффективным.

**Уточняющие вопросы**
- Как бы вы переписали это итеративно?
- Что такое мемоизация?

## Core 06. Concurrency & Parallel Test Execution

**Tracks** csharp, java, python

### What is the difference between concurrency and parallelism?

**English interview answer**  
Concurrency means several tasks make progress in overlapping time periods — they may interleave on one core. Parallelism means tasks literally run at the same time on multiple cores. Async I/O is mainly about concurrency; running test classes on several workers is parallelism.

**Memory cue**  
Concurrency = dealing with many things. Parallelism = doing many things at once.

**Common trap**  
Using the terms as synonyms.

**Possible follow-up questions**
- Is async code parallel?
- How do you run tests in parallel in your framework?

**Вопрос на русском**  
В чём разница между конкурентностью и параллелизмом?

**Ответ на русском**  
Конкурентность означает, что несколько задач продвигаются в пересекающиеся промежутки времени: они могут чередоваться на одном ядре. Параллелизм означает, что задачи буквально выполняются одновременно на нескольких ядрах. Асинхронный ввод-вывод — это в основном про конкурентность, а запуск тестовых классов на нескольких воркерах — это параллелизм.

**Подсказка для запоминания**  
Конкурентность = заниматься многим. Параллелизм = делать многое одновременно.

**Типичная ловушка**  
Использовать термины как синонимы.

**Уточняющие вопросы**
- Параллелен ли асинхронный код?
- Как вы запускаете тесты параллельно в своём фреймворке?

### What is a race condition?

**English interview answer**  
A race condition happens when the result depends on the timing of concurrent operations on shared state. Classic example: two threads read a counter, both add one, both write back — one increment is lost. In tests it shows up as random failures when tests share data, a static driver or the same test user.

**Memory cue**  
Shared + mutable + concurrent = race.

**Common trap**  
Trying to fix it with a sleep instead of removing shared state or synchronizing.

**Possible follow-up questions**
- How do you find a race condition?
- How do you prevent races between parallel tests?

**Вопрос на русском**  
Что такое состояние гонки (race condition)?

**Ответ на русском**  
Состояние гонки возникает, когда результат зависит от тайминга одновременных операций над общим состоянием. Классический пример: два потока читают счётчик, оба прибавляют единицу и оба записывают обратно: одно приращение теряется. В тестах это проявляется как случайные падения, когда тесты делят данные, статический драйвер или одного тестового пользователя.

**Подсказка для запоминания**  
Общее + изменяемое + одновременное = гонка.

**Типичная ловушка**  
Лечить это `sleep`, вместо того чтобы убрать общее состояние или синхронизировать.

**Уточняющие вопросы**
- Как найти состояние гонки?
- Как предотвратить гонки между параллельными тестами?

### What does thread-safe mean and how does immutability help?

**English interview answer**  
Thread-safe code behaves correctly when called from several threads at the same time. Ways to achieve it: no shared state, immutable objects, thread-confined state (one per thread), concurrent collections, or locks. Immutable objects are thread-safe by design because nobody can change them after creation.

**Memory cue**  
Best lock is no shared mutable state.

**Common trap**  
Thinking that a thread-safe collection makes the whole logic thread-safe (check-then-act is still a race).

**Possible follow-up questions**
- What is check-then-act?
- Are standard lists and maps thread-safe?

**Вопрос на русском**  
Что значит потокобезопасный (thread-safe) и как помогает неизменяемость?

**Ответ на русском**  
Потокобезопасный код корректно работает, когда его вызывают из нескольких потоков одновременно. Способы добиться этого: нет общего состояния, неизменяемые объекты, состояние, привязанное к потоку (по одному на поток), конкурентные коллекции или блокировки. Неизменяемые объекты потокобезопасны по построению, потому что никто не может изменить их после создания.

**Подсказка для запоминания**  
Лучшая блокировка — отсутствие общего изменяемого состояния.

**Типичная ловушка**  
Думать, что потокобезопасная коллекция делает потокобезопасной всю логику (check-then-act всё равно остаётся гонкой).

**Уточняющие вопросы**
- Что такое check-then-act?
- Потокобезопасны ли стандартные списки и словари?

### What is a deadlock and how do you avoid it?

**English interview answer**  
A deadlock is when two or more threads wait forever for resources held by each other — thread A holds lock 1 and waits for lock 2, thread B holds lock 2 and waits for lock 1. Avoid it by taking locks in a consistent order, holding them briefly, using timeouts, and avoiding blocking calls on async code.

**Memory cue**  
Circular wait = deadlock. Same lock order everywhere.

**Common trap**  
Confusing a deadlock with a slow test.

**Possible follow-up questions**
- How do you detect a deadlock?
- What is a livelock?

**Вопрос на русском**  
Что такое взаимная блокировка (deadlock) и как её избежать?

**Ответ на русском**  
Взаимная блокировка — это когда два или больше потоков вечно ждут ресурсы, которые удерживают друг у друга: поток A держит блокировку 1 и ждёт блокировку 2, а поток B держит блокировку 2 и ждёт блокировку 1. Избегать её можно, беря блокировки в одном и том же порядке, удерживая их недолго, используя таймауты и не блокируя поток в асинхронном коде.

**Подсказка для запоминания**  
Циклическое ожидание = взаимная блокировка. Везде один порядок блокировок.

**Типичная ловушка**  
Путать взаимную блокировку с медленным тестом.

**Уточняющие вопросы**
- Как обнаружить взаимную блокировку?
- Что такое livelock?

### What is the difference between mutual exclusion and limiting concurrency?

**English interview answer**  
Mutual exclusion lets only one thread enter a critical section at a time — a lock or mutex. Limiting concurrency lets up to N callers in at once — a semaphore. In automation, a semaphore is useful to limit parallel calls to a rate-limited API or the number of browser sessions on a grid.

**Memory cue**  
Lock = 1. Semaphore = N.

**Common trap**  
Using a lock where you only need to limit throughput.

**Possible follow-up questions**
- How would you limit parallel API calls to 5?
- What is a rate limiter?

**Вопрос на русском**  
В чём разница между взаимным исключением и ограничением конкурентности?

**Ответ на русском**  
Взаимное исключение пускает в критическую секцию только один поток за раз: это блокировка (lock) или мьютекс. Ограничение конкурентности пускает одновременно до N вызывающих: это семафор. В автоматизации семафор полезен, чтобы ограничить параллельные вызовы к API с лимитом запросов или число браузерных сессий на grid.

**Подсказка для запоминания**  
Блокировка = 1. Семафор = N.

**Типичная ловушка**  
Использовать блокировку там, где нужно только ограничить пропускную способность.

**Уточняющие вопросы**
- Как бы вы ограничили параллельные вызовы API пятью?
- Что такое rate limiter?

### When is parallel test execution useful and when can it become dangerous?

**English interview answer**  
Parallel execution cuts suite time and gives faster feedback, especially for large UI and API suites. It becomes dangerous when tests share state: the same user or account, static drivers, shared files, order-dependent data, or a shared environment with limited capacity. Tests must be isolated — own data, own driver, no order dependency.

**Memory cue**  
Parallel needs isolation: own data, own driver, no order.

**Common trap**  
Enabling parallelism on a suite that was never designed for it.

**Possible follow-up questions**
- What level of parallelism do you use?
- How do you find tests that depend on each other?

**Вопрос на русском**  
Когда параллельный запуск тестов полезен и когда он становится опасным?

**Ответ на русском**  
Параллельный запуск сокращает время набора и даёт более быструю обратную связь, особенно для больших UI- и API-наборов. Он становится опасным, когда тесты делят состояние: одного пользователя или аккаунт, статические драйверы, общие файлы, данные с зависимостью от порядка или общее окружение с ограниченной ёмкостью. Тесты должны быть изолированы: свои данные, свой драйвер, никакой зависимости от порядка.

**Подсказка для запоминания**  
Параллельность требует изоляции: свои данные, свой драйвер, без порядка.

**Типичная ловушка**  
Включить параллелизм на наборе, который никогда не проектировался для него.

**Уточняющие вопросы**
- Какой уровень параллелизма вы используете?
- Как найти тесты, зависящие друг от друга?

### How do you avoid flaky tests in parallel execution?

**English interview answer**  
Give each test unique data (unique ids, emails, accounts), one driver or HTTP context per test or thread, no static mutable state, no order dependencies, idempotent setup and cleanup, and resource limits for external systems. When a test fails only in parallel, I rerun it alone and with a fixed seed to confirm a shared-state problem.

**Memory cue**  
Unique data + own context + no static state.

**Common trap**  
Fixing parallel flakiness by marking tests as non-parallel forever.

**Possible follow-up questions**
- How do you generate unique test data?
- How do you clean up data after parallel tests?

**Вопрос на русском**  
Как избежать нестабильных тестов при параллельном запуске?

**Ответ на русском**  
Даю каждому тесту уникальные данные (уникальные id, email, аккаунты), один драйвер или HTTP-контекст на тест или поток, никакого статического изменяемого состояния, никаких зависимостей от порядка, идемпотентную подготовку и очистку и ограничения ресурсов для внешних систем. Когда тест падает только в параллельном режиме, я запускаю его отдельно и с фиксированным seed, чтобы подтвердить проблему общего состояния.

**Подсказка для запоминания**  
Уникальные данные + свой контекст + нет статического состояния.

**Типичная ловушка**  
Решать параллельную нестабильность, навсегда пометив тесты как непараллельные.

**Уточняющие вопросы**
- Как вы генерируете уникальные тестовые данные?
- Как очищаете данные после параллельных тестов?

### What are common concurrency mistakes in automation code?

**English interview answer**  
Shared static driver or context, a non-thread-safe collection collecting results from parallel tests, lazy initialisation without synchronization, blocking on async calls (deadlocks), shared test accounts, and timeouts that are too small under parallel load. Each of these gives "works alone, fails in CI".

**Memory cue**  
Works alone, fails in parallel → look for shared state.

**Common trap**  
Blaming the environment without checking for shared state first.

**Possible follow-up questions**
- How would you collect results from parallel tests safely?
- What is thread-local storage?

**Вопрос на русском**  
Какие частые ошибки конкурентности встречаются в коде автоматизации?

**Ответ на русском**  
Общий статический драйвер или контекст, непотокобезопасная коллекция, в которую параллельные тесты собирают результаты, ленивая инициализация без синхронизации, блокирующее ожидание асинхронных вызовов (взаимные блокировки), общие тестовые аккаунты и слишком маленькие таймауты под параллельной нагрузкой. Каждая из них даёт «по отдельности работает, в CI падает».

**Подсказка для запоминания**  
По отдельности работает, параллельно падает → ищи общее состояние.

**Типичная ловушка**  
Винить окружение, не проверив сначала общее состояние.

**Уточняющие вопросы**
- Как бы вы безопасно собирали результаты параллельных тестов?
- Что такое thread-local storage?

### What are contention and starvation?

**English interview answer**  
Contention is when many threads compete for the same lock or resource, so they spend time waiting instead of working — throughput drops. Starvation is when a thread rarely or never gets the resource because others keep taking it. Both are reasons to keep critical sections small and avoid global locks.

**Memory cue**  
Contention = queue at one door. Starvation = someone never gets in.

**Common trap**  
Adding more threads to a contended resource and expecting speed-up.

**Possible follow-up questions**
- How do you reduce lock contention?
- Can a thread pool cause starvation?

**Вопрос на русском**  
Что такое contention и starvation?

**Ответ на русском**  
Contention (конкуренция за ресурс) — это когда много потоков борются за одну блокировку или ресурс, поэтому тратят время на ожидание вместо работы, и пропускная способность падает. Starvation (голодание) — это когда поток редко или никогда не получает ресурс, потому что другие всё время забирают его. Оба случая — причина держать критические секции маленькими и избегать глобальных блокировок.

**Подсказка для запоминания**  
Contention = очередь у одной двери. Starvation = кто-то никогда не заходит.

**Типичная ловушка**  
Добавлять потоки к ресурсу с конкуренцией и ждать ускорения.

**Уточняющие вопросы**
- Как снизить конкуренцию за блокировку?
- Может ли пул потоков вызвать голодание?

### What are the synchronization trade-offs?

**English interview answer**  
Locks give correctness but add waiting, complexity and deadlock risk. Concurrent collections are simpler but cover only single operations. Immutability avoids locks but may create more allocations. The best option in test code is usually to avoid sharing state at all.

**Memory cue**  
Avoid sharing > immutable > concurrent collection > lock.

**Common trap**  
Wrapping everything in a global lock "to be safe".

**Possible follow-up questions**
- What is a lock-free structure?
- Why are atomic operations useful?

**Вопрос на русском**  
Каковы компромиссы синхронизации?

**Ответ на русском**  
Блокировки дают корректность, но добавляют ожидание, сложность и риск взаимной блокировки. Конкурентные коллекции проще, но покрывают только одиночные операции. Неизменяемость избавляет от блокировок, но может создавать больше аллокаций. Лучший вариант в тестовом коде обычно — вообще не делить состояние.

**Подсказка для запоминания**  
Не делить > неизменяемое > конкурентная коллекция > блокировка.

**Типичная ловушка**  
Обернуть всё в глобальную блокировку «для надёжности».

**Уточняющие вопросы**
- Что такое структура без блокировок (lock-free)?
- Чем полезны атомарные операции?

## Core 07. Test Framework Architecture

**Tracks** csharp, java, python

### How would you design a test automation framework from scratch?

**English interview answer**  
I start from goals: what we test (UI, API, both), who writes tests, how they run in CI. Then I design layers: tests (readable scenarios) → steps or business flows → page objects and API clients → core (driver, HTTP, config, logging) → reporting. I add test data builders, environment config, parallel-safe setup and teardown, and reporting with logs and artifacts from day one, and I start small with a vertical slice before scaling.

**Memory cue**  
Goals → layers → data → config → parallel → reporting → CI.

**Common trap**  
Starting with a list of tools instead of goals and structure.

**Possible follow-up questions**
- What would you not build at the start?
- How do you onboard others to the framework?

**Вопрос на русском**  
Как бы вы спроектировали фреймворк автоматизации тестирования с нуля?

**Ответ на русском**  
Я начинаю с целей: что тестируем (UI, API или оба), кто пишет тесты, как они запускаются в CI. Затем проектирую слои: тесты (читаемые сценарии) → шаги или бизнес-потоки → page object и API-клиенты → ядро (драйвер, HTTP, конфигурация, логирование) → отчётность. С первого дня добавляю билдеры тестовых данных, конфигурацию окружений, параллельно-безопасные подготовку и очистку, отчёты с логами и артефактами и начинаю с малого «вертикального среза», прежде чем масштабировать.

**Подсказка для запоминания**  
Цели → слои → данные → конфигурация → параллельность → отчётность → CI.

**Типичная ловушка**  
Начинать со списка инструментов, а не с целей и структуры.

**Уточняющие вопросы**
- Что бы вы не стали строить в начале?
- Как вы вводите других в работу с фреймворком?

### What layers would you include in a UI automation framework?

**English interview answer**  
Test layer with scenarios and assertions; steps or flows layer for business actions; page and component objects with locators and actions; a core layer with driver factory, waits, configuration and logging; and a reporting layer with screenshots, traces and videos. Test data and API helpers sit beside it so UI tests can set up state through the API.

**Memory cue**  
Tests → Steps → Pages/Components → Core → Reporting.

**Common trap**  
Mixing locators and assertions in the same layer.

**Possible follow-up questions**
- Where do waits belong?
- How do UI tests use API helpers?

**Вопрос на русском**  
Какие слои вы включили бы во фреймворк UI-автоматизации?

**Ответ на русском**  
Слой тестов со сценариями и проверками; слой шагов или потоков для бизнес-действий; page object и объекты-компоненты с локаторами и действиями; слой ядра с фабрикой драйверов, ожиданиями, конфигурацией и логированием; слой отчётности со скриншотами, трассировками и видео. Тестовые данные и API-хелперы лежат рядом, чтобы UI-тесты могли готовить состояние через API.

**Подсказка для запоминания**  
Тесты → шаги → страницы/компоненты → ядро → отчётность.

**Типичная ловушка**  
Смешивать локаторы и проверки в одном слое.

**Уточняющие вопросы**
- Где должны быть ожидания?
- Как UI-тесты используют API-хелперы?

### What layers would you include in an API automation framework?

**English interview answer**  
Tests with scenarios and assertions; service clients per API with typed methods; models (DTOs) for requests and responses; a transport layer with base URL, auth, serialization, retries and logging; test data builders; schema or contract validation; and configuration for environments and secrets. Tests never build raw HTTP requests themselves.

**Memory cue**  
Tests → Clients → Models → Transport → Data → Config.

**Common trap**  
Writing raw URLs and JSON strings inside every test.

**Possible follow-up questions**
- How do you handle auth tokens?
- Where do you validate the schema?

**Вопрос на русском**  
Какие слои вы включили бы во фреймворк API-автоматизации?

**Ответ на русском**  
Тесты со сценариями и проверками; сервисные клиенты по каждому API с типизированными методами; модели (DTO) запросов и ответов; транспортный слой с базовым URL, авторизацией, сериализацией, повторами и логированием; билдеры тестовых данных; валидация схемы или контракта; конфигурация окружений и секретов. Сами тесты никогда не собирают сырые HTTP-запросы.

**Подсказка для запоминания**  
Тесты → клиенты → модели → транспорт → данные → конфигурация.

**Типичная ловушка**  
Писать сырые URL и JSON-строки в каждом тесте.

**Уточняющие вопросы**
- Как вы работаете с токенами авторизации?
- Где вы проверяете схему?

### How should test data creation be organized?

**English interview answer**  
Each test creates the data it needs, preferably through the API or directly in the DB, using builders with valid defaults and unique values. Static reference data is versioned in files. Data is cleaned up after the test or created in an isolated namespace or tenant. Tests must not depend on data created by other tests or by hand.

**Memory cue**  
Own data, created via API, unique, cleaned up.

**Common trap**  
Relying on a shared "test user 1" that someone changed manually.

**Possible follow-up questions**
- API vs DB for data setup — which and why?
- How do you clean up data?

**Вопрос на русском**  
Как нужно организовать создание тестовых данных?

**Ответ на русском**  
Каждый тест создаёт нужные ему данные, предпочтительно через API или напрямую в БД, используя билдеры с валидными значениями по умолчанию и уникальными значениями. Статические справочные данные версионируются в файлах. Данные очищаются после теста или создаются в изолированном пространстве имён или тенанте. Тесты не должны зависеть от данных, созданных другими тестами или вручную.

**Подсказка для запоминания**  
Свои данные, создаются через API, уникальные, очищаются.

**Типичная ловушка**  
Полагаться на общего «test user 1», которого кто-то вручную изменил.

**Уточняющие вопросы**
- API или БД для подготовки данных: что и почему?
- Как вы очищаете данные?

### How would you design reusable API clients?

**English interview answer**  
One client per service or resource with methods named after operations (`CreatePayment`, `GetPayment`), typed request and response models, a shared transport with base URL, auth, serialization and logging, and the ability to get the raw response for negative tests. Clients do not assert business rules; tests do.

**Memory cue**  
Typed methods + raw response access + no assertions inside.

**Common trap**  
Clients that throw on any non-200 response, which makes negative testing impossible.

**Possible follow-up questions**
- How do you test a 400 response with a typed client?
- How do you share auth across clients?

**Вопрос на русском**  
Как бы вы проектировали переиспользуемые API-клиенты?

**Ответ на русском**  
Один клиент на сервис или ресурс с методами, названными по операциям (`CreatePayment`, `GetPayment`), типизированные модели запросов и ответов, общий транспорт с базовым URL, авторизацией, сериализацией и логированием и возможность получить сырой ответ для негативных тестов. Клиенты не проверяют бизнес-правила: это делают тесты.

**Подсказка для запоминания**  
Типизированные методы + доступ к сырому ответу + без проверок внутри.

**Типичная ловушка**  
Клиенты, которые бросают исключение на любой ответ, кроме 200, из-за чего негативное тестирование невозможно.

**Уточняющие вопросы**
- Как проверить ответ 400 с типизированным клиентом?
- Как делить авторизацию между клиентами?

### How would you organize configuration across environments?

**English interview answer**  
Configuration comes from layered sources: a default file, an environment-specific file (dev, stage), then environment variables and CI parameters on top. It is loaded once into a typed config object. Tests select the environment with one variable, and nothing environment-specific is hard-coded in tests.

**Memory cue**  
Defaults → env file → env variables. Typed, loaded once.

**Common trap**  
Hard-coded URLs and credentials inside tests.

**Possible follow-up questions**
- How do you run the same suite on two environments?
- Where do feature flags go?

**Вопрос на русском**  
Как бы вы организовали конфигурацию для разных окружений?

**Ответ на русском**  
Конфигурация собирается из слоёв: файл по умолчанию, файл конкретного окружения (dev, stage), а поверх — переменные окружения и параметры CI. Она один раз загружается в типизированный объект. Окружение в тестах выбирается одной переменной, и ничего специфичного для окружения не зашито в тесты.

**Подсказка для запоминания**  
Значения по умолчанию → файл окружения → переменные окружения. Типизировано, загружается один раз.

**Типичная ловушка**  
Зашитые URL и учётные данные в тестах.

**Уточняющие вопросы**
- Как запустить один и тот же набор на двух окружениях?
- Куда девать feature flags?

### How would you manage secrets safely?

**English interview answer**  
Secrets never go into git. Locally they come from user secrets or a local env file that is git-ignored; in CI from the CI secret store or a vault (GitHub/GitLab secrets, Azure Key Vault, HashiCorp Vault). They are masked in logs, and request/response logging must redact tokens, passwords and card data.

**Memory cue**  
Not in git, from vault/CI, masked in logs.

**Common trap**  
Logging full request headers with the bearer token.

**Possible follow-up questions**
- What do you do if a secret was committed?
- How do you mask secrets in reports?

**Вопрос на русском**  
Как бы вы безопасно управляли секретами?

**Ответ на русском**  
Секреты никогда не попадают в git. Локально они берутся из user secrets или локального env-файла, который игнорируется git; в CI — из хранилища секретов CI или из vault (секреты GitHub/GitLab, Azure Key Vault, HashiCorp Vault). В логах они маскируются, а логирование запросов и ответов должно скрывать токены, пароли и данные карт.

**Подсказка для запоминания**  
Не в git, из vault/CI, маскируем в логах.

**Типичная ловушка**  
Логировать полные заголовки запроса вместе с bearer-токеном.

**Уточняющие вопросы**
- Что делать, если секрет закоммитили?
- Как маскировать секреты в отчётах?

### How would you structure waits in a UI framework and why are hard sleeps dangerous?

**English interview answer**  
I use explicit, condition-based waits — element visible, clickable, text present, network idle — with a sensible timeout, wrapped in reusable helpers or relying on the tool's auto-waiting. Hard sleeps are dangerous because they are either too short (flaky on a slow environment) or too long (wasting time on every run) and they hide the real synchronization problem.

**Memory cue**  
Wait for a condition, never for time.

**Common trap**  
Mixing implicit and explicit waits in Selenium, which gives unpredictable timeouts.

**Possible follow-up questions**
- What condition would you wait for after clicking Save?
- How do you wait for an async backend process?

**Вопрос на русском**  
Как бы вы организовали ожидания во фреймворке UI и чем опасны жёсткие `sleep`?

**Ответ на русском**  
Я использую явные ожидания по условию: элемент виден, кликабелен, текст появился, сеть простаивает, с разумным таймаутом, в виде переиспользуемых хелперов или опираясь на автоожидание инструмента. Жёсткие `sleep` опасны тем, что либо слишком короткие (нестабильно на медленном окружении), либо слишком длинные (зря тратят время в каждом запуске) и скрывают настоящую проблему синхронизации.

**Подсказка для запоминания**  
Жди условия, а не времени.

**Типичная ловушка**  
Смешивать неявные и явные ожидания в Selenium: таймауты становятся непредсказуемыми.

**Уточняющие вопросы**
- Какое условие вы бы ждали после клика на «Сохранить»?
- Как ждать асинхронный процесс на бэкенде?

### How would you reduce flaky tests?

**English interview answer**  
First I measure: track flaky tests, failure reasons and frequency. Then I fix root causes: bad waits, unstable locators, shared or leftover data, order dependency, environment instability, and real race conditions in the product. I quarantine flaky tests with an owner and a deadline instead of ignoring them, and I collect artifacts (logs, screenshots, traces) so each failure can be analysed.

**Memory cue**  
Measure → root cause → fix → quarantine with owner.

**Common trap**  
Answering "we add retries" as the main solution.

**Possible follow-up questions**
- How do you tell a flaky test from a flaky product?
- What is your flaky rate target?

**Вопрос на русском**  
Как бы вы снижали количество нестабильных тестов?

**Ответ на русском**  
Сначала измеряю: отслеживаю нестабильные тесты, причины падений и частоту. Затем устраняю корневые причины: плохие ожидания, нестабильные локаторы, общие или оставшиеся данные, зависимость от порядка, нестабильность окружения и настоящие состояния гонки в самом продукте. Нестабильные тесты я помещаю в карантин с владельцем и сроком, а не игнорирую, и собираю артефакты (логи, скриншоты, трассировки), чтобы каждое падение можно было разобрать.

**Подсказка для запоминания**  
Измерить → корневая причина → исправить → карантин с владельцем.

**Типичная ловушка**  
Отвечать «добавляем повторы» как основное решение.

**Уточняющие вопросы**
- Как отличить нестабильный тест от нестабильного продукта?
- Какой у вас целевой показатель нестабильности?

### How would you implement retries safely and when should they not be used?

**English interview answer**  
Retries are fine for known transient issues — network glitches, eventual consistency polling, a 503 from a dependency — with a limit, backoff and logging of every attempt. They should not be used to hide product bugs, for non-idempotent operations like payments without an idempotency key, or as a blanket rerun of every failed test, because they hide flakiness that needs fixing.

**Memory cue**  
Retry transient, never hide bugs, never on non-idempotent calls.

**Common trap**  
Global "rerun failed tests 3 times" with no tracking.

**Possible follow-up questions**
- How would you track tests that pass only on retry?
- What is exponential backoff?

**Вопрос на русском**  
Как безопасно реализовать повторы (retries) и когда их нельзя использовать?

**Ответ на русском**  
Повторы подходят для известных временных проблем: сетевые сбои, опрос при eventual consistency, 503 от зависимости. Нужны лимит, задержка с нарастанием и логирование каждой попытки. Их нельзя использовать, чтобы скрывать баги продукта, для неидемпотентных операций вроде платежей без ключа идемпотентности или как общий перезапуск каждого упавшего теста, потому что так скрывается нестабильность, которую нужно чинить.

**Подсказка для запоминания**  
Повторяем временное, не скрываем баги, не повторяем неидемпотентное.

**Типичная ловушка**  
Глобальное «перезапускать упавшие тесты 3 раза» без отслеживания.

**Уточняющие вопросы**
- Как отслеживать тесты, проходящие только с повтора?
- Что такое экспоненциальная задержка (exponential backoff)?

### How would you separate business logic from technical interaction code?

**English interview answer**  
Tests and steps speak business language — "create a merchant", "pay with a declined card" — while page objects and clients handle technical details like locators, HTTP and serialization. A test should read like a scenario and survive a UI redesign with changes only in the lower layers.

**Memory cue**  
Tests say what, lower layers know how.

**Common trap**  
Tests full of XPath and raw HTTP calls.

**Possible follow-up questions**
- How do you name step methods?
- Is BDD/Gherkin needed for this?

**Вопрос на русском**  
Как бы вы отделили бизнес-логику от кода технического взаимодействия?

**Ответ на русском**  
Тесты и шаги говорят на бизнес-языке («создать мерчанта», «оплатить отклонённой картой»), а page object и клиенты занимаются техническими деталями: локаторами, HTTP, сериализацией. Тест должен читаться как сценарий и переживать редизайн UI с изменениями только в нижних слоях.

**Подсказка для запоминания**  
Тесты говорят «что», нижние слои знают «как».

**Типичная ловушка**  
Тесты, полные XPath и сырых HTTP-вызовов.

**Уточняющие вопросы**
- Как вы называете методы шагов?
- Нужен ли для этого BDD/Gherkin?

### How would you design reporting and logging?

**English interview answer**  
Each test produces a structured log with steps, request/response for API calls (with secrets masked), and environment and build info. On failure I attach screenshots, a trace or video and the browser console. Results go into a report like Allure with history and trends, and failures are categorized into product bug, test bug or environment.

**Memory cue**  
Steps + requests + artifacts on failure + history.

**Common trap**  
Reports that only say "Expected true but was false".

**Possible follow-up questions**
- How do you attach request/response to a report?
- What is a failure category?

**Вопрос на русском**  
Как бы вы спроектировали отчётность и логирование?

**Ответ на русском**  
Каждый тест выдаёт структурированный лог с шагами, запросом и ответом для API-вызовов (с замаскированными секретами) и информацией об окружении и сборке. При падении я прикрепляю скриншот, трассировку или видео и консоль браузера. Результаты попадают в отчёт вроде Allure с историей и трендами, а падения классифицируются: баг продукта, баг теста или окружение.

**Подсказка для запоминания**  
Шаги + запросы + артефакты при падении + история.

**Типичная ловушка**  
Отчёты, в которых написано только «Expected true but was false».

**Уточняющие вопросы**
- Как прикрепить запрос и ответ к отчёту?
- Что такое категория падения?

### How would you add screenshots and trace capture on failure?

**English interview answer**  
I hook into the test framework's teardown or a listener/extension: when a test fails, take a screenshot, save the page source and browser console, stop and save the Playwright trace or video, and attach them to the report. For API tests I attach the last requests and responses. Artifacts are uploaded from CI.

**Memory cue**  
On failure: screenshot + DOM + console + trace → report.

**Common trap**  
Taking screenshots in every step, which slows tests and bloats reports.

**Possible follow-up questions**
- Where do artifacts go in CI?
- How long do you keep them?

**Вопрос на русском**  
Как бы вы добавили снятие скриншотов и трассировки при падении?

**Ответ на русском**  
Я подключаюсь к teardown тестового фреймворка или к слушателю/расширению: когда тест падает, делаю скриншот, сохраняю исходный код страницы и консоль браузера, останавливаю и сохраняю трассировку Playwright или видео и прикрепляю всё это к отчёту. Для API-тестов прикрепляю последние запросы и ответы. Артефакты выгружаются из CI.

**Подсказка для запоминания**  
При падении: скриншот + DOM + консоль + трассировка → отчёт.

**Типичная ловушка**  
Делать скриншоты на каждом шаге: тесты замедляются, а отчёты раздуваются.

**Уточняющие вопросы**
- Куда деваются артефакты в CI?
- Как долго вы их храните?

### How would you support parallel test execution in a framework?

**English interview answer**  
One driver or browser context per test or thread (thread-local storage or DI scope), no static mutable state, unique test data per test, thread-safe logging and reporting, parallelism configured in the runner, and limits for shared external resources. I start with parallelism by class and increase once tests are proven isolated.

**Memory cue**  
Own driver, own data, no static, thread-safe logs.

**Common trap**  
Turning on parallelism and adding retries to hide collisions.

**Possible follow-up questions**
- Parallel by method or by class?
- How do you share an auth token safely?

**Вопрос на русском**  
Как бы вы обеспечили поддержку параллельного запуска тестов во фреймворке?

**Ответ на русском**  
Один драйвер или браузерный контекст на тест или поток (thread-local storage или область DI), никакого статического изменяемого состояния, уникальные тестовые данные на каждый тест, потокобезопасные логирование и отчётность, параллелизм, настроенный в раннере, и лимиты для общих внешних ресурсов. Я начинаю с параллелизма по классам и увеличиваю его, когда изолированность тестов доказана.

**Подсказка для запоминания**  
Свой драйвер, свои данные, без статики, потокобезопасные логи.

**Типичная ловушка**  
Включить параллелизм и добавить повторы, чтобы скрыть коллизии.

**Уточняющие вопросы**
- Параллельно по методам или по классам?
- Как безопасно делить токен авторизации?

### How would you design a clean assertion layer?

**English interview answer**  
Assertions stay in tests or in dedicated assertion helpers, not in page objects or clients. I use fluent assertions with clear messages, soft assertions to report several field mismatches at once, and domain helpers like `AssertPaymentCaptured(payment)`. Each test checks the behaviour it is about, not everything on the page.

**Memory cue**  
Assertions in tests, clear messages, soft where many fields.

**Common trap**  
One test with 50 unrelated assertions.

**Possible follow-up questions**
- When are soft assertions a bad idea?
- How do you compare big JSON responses?

**Вопрос на русском**  
Как бы вы спроектировали чистый слой проверок (assertions)?

**Ответ на русском**  
Проверки остаются в тестах или в специальных хелперах для проверок, а не в page object или клиентах. Я использую fluent-проверки с понятными сообщениями, мягкие проверки (soft assertions), чтобы сообщить сразу о нескольких несовпадающих полях, и доменные хелперы вроде `AssertPaymentCaptured(payment)`. Каждый тест проверяет то поведение, о котором он, а не всё подряд на странице.

**Подсказка для запоминания**  
Проверки в тестах, понятные сообщения, мягкие для многих полей.

**Типичная ловушка**  
Один тест с 50 несвязанными проверками.

**Уточняющие вопросы**
- Когда мягкие проверки — плохая идея?
- Как сравнивать большие JSON-ответы?

### How would you structure test hooks, setup and teardown?

**English interview answer**  
Global setup prepares shared, read-only resources (config, auth token, environment check). Per-test setup creates the driver and data the test needs. Teardown always runs, even on failure: collect artifacts, close the driver, delete or archive data. Hooks stay short; complex logic lives in services.

**Memory cue**  
Global = shared read-only. Per test = own stuff. Teardown always.

**Common trap**  
Putting test logic and assertions into setup hooks.

**Possible follow-up questions**
- What happens if setup fails?
- Should cleanup be in teardown or done before each test?

**Вопрос на русском**  
Как бы вы организовали хуки, подготовку (setup) и очистку (teardown) тестов?

**Ответ на русском**  
Глобальная подготовка готовит общие ресурсы только для чтения: конфигурацию, токен авторизации, проверку окружения. Подготовка на каждый тест создаёт драйвер и данные, нужные тесту. Очистка выполняется всегда, даже при падении: собрать артефакты, закрыть драйвер, удалить или заархивировать данные. Хуки остаются короткими, сложная логика живёт в сервисах.

**Подсказка для запоминания**  
Глобально = общее, только чтение. На тест = своё. Очистка всегда.

**Типичная ловушка**  
Класть логику тестов и проверки в хуки подготовки.

**Уточняющие вопросы**
- Что происходит, если подготовка упала?
- Очистку лучше делать в teardown или перед каждым тестом?

### How do you avoid a giant BasePage or BaseTest?

**English interview answer**  
I keep base classes tiny — lifecycle only — and move features into composed components and services: a `ScreenshotService`, a `DataFactory`, a `Navigation` helper. Tests get what they need through constructor injection or fixtures. New helpers go to the class that owns that responsibility, not to the base class.

**Memory cue**  
Base class = lifecycle only. Features = composition.

**Common trap**  
Answering "we add a new helper to BaseTest" as a normal practice.

**Possible follow-up questions**
- How do fixtures help?
- How do you migrate away from a big base class?

**Вопрос на русском**  
Как избежать гигантского BasePage или BaseTest?

**Ответ на русском**  
Базовые классы я держу крошечными: только жизненный цикл, а функциональность выношу в составные компоненты и сервисы: `ScreenshotService`, `DataFactory`, хелпер `Navigation`. Тесты получают нужное через внедрение в конструктор или фикстуры. Новые хелперы идут в класс, который владеет этой ответственностью, а не в базовый.

**Подсказка для запоминания**  
Базовый класс = только жизненный цикл. Функциональность = композиция.

**Типичная ловушка**  
Отвечать «мы добавляем новый хелпер в BaseTest» как обычную практику.

**Уточняющие вопросы**
- Чем помогают фикстуры?
- Как мигрировать с большого базового класса?

### What makes a framework hard to maintain?

**English interview answer**  
Duplicated locators and flows, God classes, deep inheritance, hard-coded data and environments, unclear naming, tests depending on each other, hidden magic, no reporting, no code review standards and flaky tests left unfixed. The result is that every product change breaks many tests and nobody trusts the results.

**Memory cue**  
Duplication + coupling + flakiness = no trust.

**Common trap**  
Blaming only the product's changes.

**Possible follow-up questions**
- How do you measure maintainability?
- What would you refactor first?

**Вопрос на русском**  
Что делает фреймворк трудным в поддержке?

**Ответ на русском**  
Дублирование локаторов и потоков, God-классы, глубокое наследование, зашитые данные и окружения, неясные имена, тесты, зависящие друг от друга, скрытая «магия», отсутствие отчётности, отсутствие стандартов код-ревью и неисправленные нестабильные тесты. В итоге каждое изменение продукта ломает много тестов, и никто не доверяет результатам.

**Подсказка для запоминания**  
Дублирование + связанность + нестабильность = нет доверия.

**Типичная ловушка**  
Винить только изменения продукта.

**Уточняющие вопросы**
- Как измерить поддерживаемость?
- Что бы вы рефакторили в первую очередь?

### How would you refactor an old brittle automation framework?

**English interview answer**  
I first measure where the pain is: flaky rate, slowest tests, most frequent changes. Then I refactor incrementally: stabilize locators and waits, introduce data builders and API setup, extract components, remove static state, and move suitable UI tests down to API level. New tests follow the new structure, old ones move over time, and the suite stays green in CI the whole way.

**Memory cue**  
Measure → stabilize → restructure → push down → incremental.

**Common trap**  
Proposing to rewrite everything from scratch in a new tool.

**Possible follow-up questions**
- How do you justify refactoring time to management?
- How do you avoid breaking existing tests?

**Вопрос на русском**  
Как бы вы рефакторили старый хрупкий фреймворк автоматизации?

**Ответ на русском**  
Сначала измеряю, где боль: доля нестабильных тестов, самые медленные тесты, самые частые изменения. Затем рефакторю постепенно: стабилизирую локаторы и ожидания, вношу билдеры данных и подготовку через API, выделяю компоненты, убираю статическое состояние и переношу подходящие UI-тесты на уровень API. Новые тесты следуют новой структуре, старые переезжают со временем, а набор всё это время остаётся зелёным в CI.

**Подсказка для запоминания**  
Измерить → стабилизировать → перестроить → опустить вниз → постепенно.

**Типичная ловушка**  
Предлагать переписать всё с нуля на новом инструменте.

**Уточняющие вопросы**
- Как вы обосновываете время на рефакторинг перед руководством?
- Как не сломать существующие тесты?

### How do you decide what to automate?

**English interview answer**  
I automate stable, repeatable, high-value checks: critical business flows, regression of money and auth, data-heavy combinations, API contracts and smoke checks for every build. I do not automate one-off checks, very unstable UI, exploratory and usability testing. The decision weighs risk, run frequency, cost to build and maintain, and the testability of the feature.

**Memory cue**  
Automate: critical + repeated + stable. Do not: one-off + exploratory + unstable.

**Common trap**  
Saying "automate everything" or "100% coverage" as a goal.

**Possible follow-up questions**
- How do you measure automation ROI?
- What would you automate first in a new project?

**Вопрос на русском**  
Как вы решаете, что автоматизировать?

**Ответ на русском**  
Я автоматизирую стабильные, повторяемые проверки с высокой ценностью: критичные бизнес-потоки, регрессию по деньгам и авторизации, комбинации с большим объёмом данных, API-контракты и smoke-проверки для каждой сборки. Не автоматизирую разовые проверки, очень нестабильный UI, исследовательское тестирование и проверку удобства. Решение взвешивает риск, частоту запусков, стоимость создания и поддержки и тестируемость фичи.

**Подсказка для запоминания**  
Автоматизировать: критичное + повторяющееся + стабильное. Не автоматизировать: разовое + исследовательское + нестабильное.

**Типичная ловушка**  
Говорить «автоматизировать всё» или ставить целью «100% покрытие».

**Уточняющие вопросы**
- Как вы измеряете ROI автоматизации?
- Что бы вы автоматизировали первым в новом проекте?

### How do you measure automation ROI and health?

**English interview answer**  
ROI is time saved on manual regression plus faster feedback and bugs caught earlier, minus build and maintenance cost. Health metrics: pass rate, flaky rate, suite duration, time to analyze failures, bugs found by automation, and coverage of critical flows. A cheap suite that nobody trusts has negative ROI.

**Memory cue**  
Saved time + faster feedback − maintenance. Trust is the real metric.

**Common trap**  
Measuring only the number of tests.

**Possible follow-up questions**
- What is a good flaky rate?
- How do you show automation value to management?

**Вопрос на русском**  
Как измерять ROI и «здоровье» автоматизации?

**Ответ на русском**  
ROI — это время, сэкономленное на ручной регрессии, плюс более быстрая обратная связь и баги, пойманные раньше, минус затраты на создание и поддержку. Метрики здоровья: доля прошедших тестов, доля нестабильных, длительность набора, время разбора падений, баги, найденные автоматизацией, и покрытие критичных потоков. Дешёвый набор, которому никто не доверяет, имеет отрицательный ROI.

**Подсказка для запоминания**  
Сэкономленное время + быстрая обратная связь − поддержка. Реальная метрика — доверие.

**Типичная ловушка**  
Измерять только количество тестов.

**Уточняющие вопросы**
- Какая доля нестабильных тестов считается хорошей?
- Как показать ценность автоматизации руководству?

### What is BDD and when is Gherkin worth it?

**English interview answer**  
BDD is a collaboration practice: business, dev and QA agree on behaviour with concrete examples, often written as Given/When/Then. Gherkin with Cucumber, SpecFlow/Reqnroll or Behave is worth it when non-technical people really read or write scenarios. If only engineers read them, it adds an extra layer of glue code and plain code-level tests are simpler.

**Memory cue**  
BDD = conversation first, Gherkin second.

**Common trap**  
Calling any Given/When/Then test BDD even when nobody outside QA reads it.

**Possible follow-up questions**
- What tools have you used for BDD?
- What makes a good scenario?

**Вопрос на русском**  
Что такое BDD и когда оправдан Gherkin?

**Ответ на русском**  
BDD — практика сотрудничества: бизнес, разработка и QA договариваются о поведении на конкретных примерах, часто записанных как Given/When/Then. Gherkin с Cucumber, SpecFlow/Reqnroll или Behave оправдан, когда нетехнические люди действительно читают или пишут сценарии. Если их читают только инженеры, он добавляет лишний слой связующего кода, и обычные тесты на уровне кода проще.

**Подсказка для запоминания**  
BDD = сначала разговор, потом Gherkin.

**Типичная ловушка**  
Называть BDD любой тест в формате Given/When/Then, даже если его не читает никто вне QA.

**Уточняющие вопросы**
- Какие инструменты для BDD вы использовали?
- Что делает сценарий хорошим?

## Core 08. API & Backend Testing

**Tracks** csharp, java, python

### What is HTTP and what is the structure of a request and response?

**English interview answer**  
HTTP is an application-level request/response protocol. A request has a method, URL with path and query parameters, headers (auth, content type, correlation id) and an optional body. A response has a status code, headers and an optional body. HTTP itself is stateless; state is kept in tokens, cookies or the server.

**Memory cue**  
Request = method + URL + headers + body. Response = status + headers + body.

**Common trap**  
Forgetting headers when asked what to check in a response.

**Possible follow-up questions**
- What is the difference between HTTP and HTTPS?
- What does stateless mean?

**Вопрос на русском**  
Что такое HTTP и какова структура запроса и ответа?

**Ответ на русском**  
HTTP — протокол прикладного уровня «запрос — ответ». В запросе есть метод, URL с путём и параметрами запроса, заголовки (авторизация, тип содержимого, correlation id) и необязательное тело. В ответе есть код состояния, заголовки и необязательное тело. Сам HTTP не хранит состояние (stateless); состояние хранится в токенах, куках или на сервере.

**Подсказка для запоминания**  
Запрос = метод + URL + заголовки + тело. Ответ = статус + заголовки + тело.

**Типичная ловушка**  
Забыть про заголовки, когда спрашивают, что проверять в ответе.

**Уточняющие вопросы**
- В чём разница между HTTP и HTTPS?
- Что значит stateless?

### What is the difference between GET, POST, PUT, PATCH and DELETE?

**English interview answer**  
GET reads a resource and must not change state. POST creates a resource or triggers an action. PUT replaces the whole resource at a known URL. PATCH partially updates it. DELETE removes it. GET, PUT and DELETE are idempotent by definition, POST is not, and PATCH may or may not be.

**Memory cue**  
GET read, POST create, PUT replace, PATCH partial, DELETE remove.

**Common trap**  
Saying PUT and PATCH are the same.

**Possible follow-up questions**
- Can GET have a body?
- What should a second DELETE return?

**Вопрос на русском**  
В чём разница между GET, POST, PUT, PATCH и DELETE?

**Ответ на русском**  
GET читает ресурс и не должен менять состояние. POST создаёт ресурс или запускает действие. PUT заменяет ресурс целиком по известному URL. PATCH обновляет его частично. DELETE удаляет. GET, PUT и DELETE идемпотентны по определению, POST — нет, а PATCH может быть, а может не быть.

**Подсказка для запоминания**  
GET — читать, POST — создать, PUT — заменить, PATCH — частично, DELETE — удалить.

**Типичная ловушка**  
Говорить, что PUT и PATCH — это одно и то же.

**Уточняющие вопросы**
- Может ли у GET быть тело?
- Что должен вернуть второй DELETE?

### What is the difference between idempotent and safe methods, and how do you test idempotency?

**English interview answer**  
A safe method does not change server state (GET, HEAD). An idempotent method gives the same server state no matter how many times it is called (GET, PUT, DELETE). To test idempotency I send the same request twice — or the same POST with the same idempotency key — and check that only one resource or charge exists and the second response is consistent.

**Memory cue**  
Safe = no change. Idempotent = repeat gives the same state.

**Common trap**  
Checking only that both responses are 200, not the server state.

**Possible follow-up questions**
- What is an idempotency key?
- Why is idempotency critical for payments?

**Вопрос на русском**  
В чём разница между идемпотентными и безопасными методами и как проверять идемпотентность?

**Ответ на русском**  
Безопасный метод не меняет состояние сервера (GET, HEAD). Идемпотентный метод даёт одно и то же состояние сервера независимо от числа вызовов (GET, PUT, DELETE). Чтобы проверить идемпотентность, я отправляю один и тот же запрос дважды (или один и тот же POST с одним ключом идемпотентности) и проверяю, что существует только один ресурс или одно списание, а второй ответ согласован с первым.

**Подсказка для запоминания**  
Безопасный = без изменений. Идемпотентный = повтор даёт то же состояние.

**Типичная ловушка**  
Проверять только то, что оба ответа 200, а не состояние сервера.

**Уточняющие вопросы**
- Что такое ключ идемпотентности?
- Почему идемпотентность критична для платежей?

### What are common HTTP status codes and what is the difference between 400, 401, 403, 404, 409 and 422?

**English interview answer**  
2xx is success (200 OK, 201 Created, 204 No Content), 3xx redirect, 4xx client error, 5xx server error. 400 means a malformed or invalid request; 401 means not authenticated (no or invalid token); 403 means authenticated but not allowed; 404 means the resource is not found (sometimes used to hide existence); 409 means a conflict with the current state, like a duplicate; 422 means the syntax is fine but business validation failed.

**Memory cue**  
401 who are you? 403 not allowed. 409 conflict. 422 valid JSON, invalid business.

**Common trap**  
Mixing up 401 and 403.

**Possible follow-up questions**
- What is the difference between 500, 502, 503 and 504?
- When would an API return 404 instead of 403?

**Вопрос на русском**  
Какие HTTP-коды состояния часто встречаются и чем отличаются 400, 401, 403, 404, 409 и 422?

**Ответ на русском**  
2xx — успех (200 OK, 201 Created, 204 No Content), 3xx — перенаправление, 4xx — ошибка клиента, 5xx — ошибка сервера. 400 — некорректный или невалидный запрос; 401 — не аутентифицирован (нет токена или он неверный); 403 — аутентифицирован, но доступ запрещён; 404 — ресурс не найден (иногда используется, чтобы скрыть существование); 409 — конфликт с текущим состоянием, например дубликат; 422 — синтаксис верный, но бизнес-валидация не прошла.

**Подсказка для запоминания**  
401 — кто вы? 403 — нельзя. 409 — конфликт. 422 — JSON валидный, бизнес-данные нет.

**Типичная ловушка**  
Путать 401 и 403.

**Уточняющие вопросы**
- В чём разница между 500, 502, 503 и 504?
- Когда API вернёт 404 вместо 403?

### What should be validated in API tests besides the status code?

**English interview answer**  
The response body (fields, values, types, nullability), the schema or contract, headers (content type, caching, correlation id), business side effects (DB state, events published, emails, webhooks), error format and messages for negative cases, performance within an agreed limit, and that sensitive data is not leaked.

**Memory cue**  
Status is the first check, not the only one.

**Common trap**  
Treating 200 OK as proof of correct behaviour.

**Possible follow-up questions**
- How do you check side effects?
- How strict should field checks be?

**Вопрос на русском**  
Что нужно проверять в API-тестах, кроме кода состояния?

**Ответ на русском**  
Тело ответа (поля, значения, типы, допустимость null), схему или контракт, заголовки (тип содержимого, кеширование, correlation id), бизнес-побочные эффекты (состояние БД, опубликованные события, письма, вебхуки), формат и тексты ошибок в негативных случаях, производительность в рамках согласованного лимита и то, что чувствительные данные не утекают.

**Подсказка для запоминания**  
Статус — первая проверка, а не единственная.

**Типичная ловушка**  
Считать 200 OK доказательством корректного поведения.

**Уточняющие вопросы**
- Как вы проверяете побочные эффекты?
- Насколько строгими должны быть проверки полей?

### How would you validate headers and the response schema?

**English interview answer**  
For headers I check content type, cache control, security headers, correlation or trace id, and pagination or rate-limit headers when relevant. For schema I validate the body against a JSON Schema or OpenAPI spec — types, required fields, enums, formats — and additionally assert key business values. Schema checks catch contract breaks; value checks catch logic bugs.

**Memory cue**  
Schema catches contract breaks; value asserts catch logic bugs.

**Common trap**  
Validating only the schema and never the actual values.

**Possible follow-up questions**
- Where do you get the schema from?
- How do you handle new optional fields?

**Вопрос на русском**  
Как бы вы проверяли заголовки и схему ответа?

**Ответ на русском**  
Для заголовков проверяю тип содержимого, cache-control, заголовки безопасности, correlation или trace id, а при необходимости заголовки пагинации и ограничения запросов. Для схемы валидирую тело по JSON Schema или спецификации OpenAPI: типы, обязательные поля, enum, форматы, и дополнительно проверяю ключевые бизнес-значения. Проверки схемы ловят нарушения контракта, проверки значений ловят баги логики.

**Подсказка для запоминания**  
Схема ловит нарушения контракта; проверки значений ловят баги логики.

**Типичная ловушка**  
Валидировать только схему и никогда не проверять сами значения.

**Уточняющие вопросы**
- Откуда вы берёте схему?
- Как вы обрабатываете новые необязательные поля?

### What is the difference between REST and gRPC and how do you test gRPC?

**English interview answer**  
REST usually uses JSON over HTTP/1.1 with resource URLs and verbs. gRPC uses Protocol Buffers over HTTP/2 with a strict contract in .proto files, generated clients, binary messages and streaming (server, client, bidirectional). To test gRPC I use generated stubs in code, or tools like grpcurl, Postman or BloomRPC for manual checks, and I check gRPC status codes (OK, INVALID_ARGUMENT, NOT_FOUND, UNAVAILABLE, DEADLINE_EXCEEDED) and deadlines.

**Memory cue**  
REST = JSON + resources. gRPC = protobuf + contract + HTTP/2 + streaming.

**Common trap**  
Expecting HTTP status codes in gRPC — it has its own status codes.

**Possible follow-up questions**
- What is a deadline in gRPC?
- How do you test a streaming method?

**Вопрос на русском**  
В чём разница между REST и gRPC и как тестировать gRPC?

**Ответ на русском**  
REST обычно использует JSON поверх HTTP/1.1 с URL ресурсов и глаголами. gRPC использует Protocol Buffers поверх HTTP/2 со строгим контрактом в `.proto`-файлах, сгенерированными клиентами, бинарными сообщениями и потоковой передачей (серверной, клиентской, двунаправленной). Для тестирования gRPC я использую сгенерированные заглушки (stubs) в коде, а для ручных проверок — grpcurl, Postman или BloomRPC; проверяю коды состояния gRPC (OK, INVALID_ARGUMENT, NOT_FOUND, UNAVAILABLE, DEADLINE_EXCEEDED) и дедлайны.

**Подсказка для запоминания**  
REST = JSON + ресурсы. gRPC = protobuf + контракт + HTTP/2 + потоки.

**Типичная ловушка**  
Ожидать HTTP-коды в gRPC: у него свои коды состояния.

**Уточняющие вопросы**
- Что такое дедлайн (deadline) в gRPC?
- Как тестировать потоковый метод?

### How would you test authentication and authorization?

**English interview answer**  
Authentication: valid login, invalid credentials, expired, malformed or tampered token, missing token, token refresh, logout and token revocation. Authorization: each role can do only what it should, and user A cannot read or change user B's resources by changing an id (IDOR). I build a role × endpoint matrix and automate negative cases at API level.

**Memory cue**  
AuthN = who you are. AuthZ = what you may do. Matrix of roles × endpoints.

**Common trap**  
Testing only the happy path with an admin token.

**Possible follow-up questions**
- What is IDOR?
- How do you get tokens for different roles in tests?

**Вопрос на русском**  
Как бы вы тестировали аутентификацию и авторизацию?

**Ответ на русском**  
Аутентификация: валидный вход, неверные учётные данные, просроченный, искажённый или подделанный токен, отсутствие токена, обновление токена, выход и отзыв токена. Авторизация: каждая роль может делать только то, что положено, и пользователь A не может читать или менять ресурсы пользователя B, подставив чужой id (IDOR). Я строю матрицу «роль × эндпоинт» и автоматизирую негативные случаи на уровне API.

**Подсказка для запоминания**  
Аутентификация = кто вы. Авторизация = что вам можно. Матрица ролей × эндпоинтов.

**Типичная ловушка**  
Тестировать только «счастливый путь» с токеном администратора.

**Уточняющие вопросы**
- Что такое IDOR?
- Как получать токены для разных ролей в тестах?

### What is a JWT and how would you test it?

**English interview answer**  
A JWT is a signed token with three base64url parts: header, payload with claims (sub, roles, exp, iat, iss, aud) and signature. The server verifies the signature and claims without storing a session. Tests: expired token, wrong signature, changed payload, algorithm "none", wrong audience or issuer, missing claims, and that no sensitive data is stored in the payload, because it is only encoded, not encrypted.

**Memory cue**  
Header.Payload.Signature — encoded, not encrypted.

**Common trap**  
Saying JWT is encrypted.

**Possible follow-up questions**
- What is the difference between access and refresh tokens?
- What is OAuth 2.0 client credentials flow?

**Вопрос на русском**  
Что такое JWT и как бы вы его тестировали?

**Ответ на русском**  
JWT — подписанный токен из трёх частей в base64url: заголовок, полезная нагрузка с claims (sub, roles, exp, iat, iss, aud) и подпись. Сервер проверяет подпись и claims, не храня сессию. Тесты: просроченный токен, неверная подпись, изменённая нагрузка, алгоритм «none», неверные audience или issuer, отсутствующие claims, а также то, что в нагрузке не хранятся чувствительные данные, потому что она только закодирована, а не зашифрована.

**Подсказка для запоминания**  
Header.Payload.Signature: закодировано, но не зашифровано.

**Типичная ловушка**  
Говорить, что JWT зашифрован.

**Уточняющие вопросы**
- В чём разница между access- и refresh-токенами?
- Что такое поток client credentials в OAuth 2.0?

### What is OAuth 2.0 at a high level?

**English interview answer**  
OAuth 2.0 is an authorization framework that lets a client get an access token from an authorization server to call a resource server on behalf of a user or itself. Common flows: authorization code (with PKCE) for user login, and client credentials for service-to-service. In tests I usually get tokens via the client credentials flow or a test-only endpoint rather than through the UI login.

**Memory cue**  
Client → auth server → token → resource server.

**Common trap**  
Confusing OAuth (authorization) with OpenID Connect (authentication on top of it).

**Possible follow-up questions**
- How do you avoid logging in through the UI in every test?
- What is a scope?

**Вопрос на русском**  
Что такое OAuth 2.0 в общих чертах?

**Ответ на русском**  
OAuth 2.0 — фреймворк авторизации, который позволяет клиенту получить access-токен от сервера авторизации, чтобы вызывать сервер ресурсов от имени пользователя или самого себя. Распространённые потоки: authorization code (с PKCE) для входа пользователя и client credentials для взаимодействия сервисов. В тестах я обычно получаю токены через поток client credentials или специальный тестовый эндпоинт, а не через вход в UI.

**Подсказка для запоминания**  
Клиент → сервер авторизации → токен → сервер ресурсов.

**Типичная ловушка**  
Путать OAuth (авторизация) с OpenID Connect (аутентификация поверх него).

**Уточняющие вопросы**
- Как избежать входа через UI в каждом тесте?
- Что такое scope?

### How would you test pagination, filtering and sorting?

**English interview answer**  
Pagination: first, middle and last page, page size boundaries (0, 1, max, max+1), total count, no duplicates or missing items between pages, behaviour when data changes between calls, and invalid page values. Filtering and sorting: each filter alone and in combination, case sensitivity, empty results, invalid values, sort asc and desc, stable order for equal values, and correct default order.

**Memory cue**  
Pages: edges, totals, no gaps, no duplicates. Filters: alone, combined, empty, invalid.

**Common trap**  
Checking only page 1 with default parameters.

**Possible follow-up questions**
- What is cursor vs offset pagination?
- How do you test sorting by date with equal values?

**Вопрос на русском**  
Как бы вы тестировали пагинацию, фильтрацию и сортировку?

**Ответ на русском**  
Пагинация: первая, средняя и последняя страницы, границы размера страницы (0, 1, максимум, максимум+1), общее количество, отсутствие дубликатов и пропусков между страницами, поведение при изменении данных между вызовами и невалидные значения страницы. Фильтрация и сортировка: каждый фильтр отдельно и в комбинации, чувствительность к регистру, пустые результаты, невалидные значения, сортировка по возрастанию и убыванию, стабильный порядок для равных значений и корректный порядок по умолчанию.

**Подсказка для запоминания**  
Страницы: края, итоги, без пропусков, без дубликатов. Фильтры: отдельно, вместе, пусто, невалидно.

**Типичная ловушка**  
Проверить только страницу 1 с параметрами по умолчанию.

**Уточняющие вопросы**
- Чем отличается пагинация по курсору от пагинации со смещением (offset)?
- Как тестировать сортировку по дате при равных значениях?

### What are positive and negative API tests and what negative cases do you cover?

**English interview answer**  
Positive tests use valid input and check the expected success. Negative tests use invalid input or state and check the API fails safely: missing required fields, wrong types, boundary violations, invalid enum values, too long strings, wrong content type, invalid auth, forbidden access, duplicate requests and invalid state transitions. The response must have the right status, a clear error and no side effects.

**Memory cue**  
Negative = fails safely: right status, clear error, no side effects.

**Common trap**  
Forgetting to check that a failed request did not change anything.

**Possible follow-up questions**
- How do you generate negative cases systematically?
- Should 500 ever be an expected result?

**Вопрос на русском**  
Что такое позитивные и негативные API-тесты и какие негативные случаи вы покрываете?

**Ответ на русском**  
Позитивные тесты используют валидный вход и проверяют ожидаемый успех. Негативные тесты используют невалидный вход или состояние и проверяют, что API безопасно отказывает: отсутствующие обязательные поля, неверные типы, нарушения границ, невалидные значения enum, слишком длинные строки, неверный тип содержимого, неверная авторизация, запрещённый доступ, повторные запросы и недопустимые переходы состояний. Ответ должен иметь правильный статус, понятную ошибку и не иметь побочных эффектов.

**Подсказка для запоминания**  
Негативный = безопасно отказывает: верный статус, понятная ошибка, нет побочных эффектов.

**Типичная ловушка**  
Забыть проверить, что неудачный запрос ничего не изменил.

**Уточняющие вопросы**
- Как систематически генерировать негативные случаи?
- Может ли 500 быть ожидаемым результатом?

### What are contract tests and when are they better than end-to-end tests?

**English interview answer**  
Contract tests check that a consumer and provider agree on the API — requests and responses — without deploying the whole system. In consumer-driven contract testing (Pact) the consumer records expectations and the provider verifies them in its CI. They are faster and more stable than end-to-end tests and catch breaking changes between microservices early; e2e tests are still needed for a few critical flows.

**Memory cue**  
Consumer expectations verified by the provider, no full environment.

**Common trap**  
Thinking contract tests check business logic — they check the shape of the interaction.

**Possible follow-up questions**
- What is Pact Broker?
- How is it different from schema validation?

**Вопрос на русском**  
Что такое контрактные тесты и когда они лучше сквозных?

**Ответ на русском**  
Контрактные тесты проверяют, что потребитель и поставщик согласны по API (запросы и ответы), не разворачивая всю систему. В consumer-driven contract testing (Pact) потребитель записывает ожидания, а поставщик проверяет их в своём CI. Они быстрее и стабильнее сквозных тестов и рано ловят ломающие изменения между микросервисами; сквозные тесты всё равно нужны для нескольких критичных потоков.

**Подсказка для запоминания**  
Ожидания потребителя проверяет поставщик, без полного окружения.

**Типичная ловушка**  
Думать, что контрактные тесты проверяют бизнес-логику: они проверяют форму взаимодействия.

**Уточняющие вопросы**
- Что такое Pact Broker?
- Чем это отличается от валидации схемы?

### How would you test a service that depends on another service that is down or slow?

**English interview answer**  
I isolate the service with a stub or mock server (WireMock, MockServer, Testcontainers with a fake) and simulate dependency behaviour: timeouts, 500s, 503s, slow responses, malformed responses and retries. I check that the service times out correctly, retries with limits, uses a circuit breaker or fallback, returns a clear error and does not leave inconsistent data.

**Memory cue**  
Stub the dependency, inject failures, check graceful degradation.

**Common trap**  
Only testing when every dependency is up.

**Possible follow-up questions**
- What is a circuit breaker?
- What is the difference between a mock and a stub?

**Вопрос на русском**  
Как бы вы тестировали сервис, который зависит от другого сервиса, недоступного или медленного?

**Ответ на русском**  
Я изолирую сервис с помощью заглушки или мок-сервера (WireMock, MockServer, Testcontainers с фейком) и имитирую поведение зависимости: таймауты, 500 и 503, медленные ответы, некорректные ответы и повторы. Проверяю, что сервис корректно обрывает по таймауту, повторяет с ограничениями, использует circuit breaker или запасной вариант, возвращает понятную ошибку и не оставляет несогласованных данных.

**Подсказка для запоминания**  
Подменить зависимость, внедрить сбои, проверить плавную деградацию.

**Типичная ловушка**  
Тестировать только когда все зависимости работают.

**Уточняющие вопросы**
- Что такое circuit breaker?
- В чём разница между моком и стабом?

### How would you test an asynchronous flow with a message queue (Kafka, RabbitMQ)?

**English interview answer**  
I trigger the action via API, then consume from the topic or queue with a test consumer and check the message: key, payload, schema, headers, correlation id. Then I poll the downstream effect (DB row, status, API) with a timeout instead of a fixed sleep. I also test duplicates (consumers should be idempotent), wrong order, poison messages going to a dead-letter queue, and a consumer being down for a while.

**Memory cue**  
Trigger → consume → assert message → poll effect. Plus duplicates, order, DLQ.

**Common trap**  
Using a fixed sleep and hoping the message has been processed.

**Possible follow-up questions**
- What is a dead-letter queue?
- What does at-least-once delivery mean for consumers?

**Вопрос на русском**  
Как бы вы тестировали асинхронный поток с очередью сообщений (Kafka, RabbitMQ)?

**Ответ на русском**  
Я запускаю действие через API, затем читаю из топика или очереди тестовым потребителем и проверяю сообщение: ключ, нагрузку, схему, заголовки, correlation id. Затем опрашиваю последующий эффект (строка в БД, статус, API) с таймаутом вместо фиксированного `sleep`. Также тестирую дубликаты (потребители должны быть идемпотентными), неверный порядок, «ядовитые» сообщения, уходящие в dead-letter queue, и недоступность потребителя на какое-то время.

**Подсказка для запоминания**  
Запустить → прочитать → проверить сообщение → опросить эффект. Плюс дубликаты, порядок, DLQ.

**Типичная ловушка**  
Использовать фиксированный `sleep` и надеяться, что сообщение обработано.

**Уточняющие вопросы**
- Что такое dead-letter queue?
- Что значит доставка at-least-once для потребителей?

### How do you validate eventual consistency in tests?

**English interview answer**  
Instead of a fixed sleep I poll the expected state with a timeout and interval — for example, check every 500 ms for up to 30 s that the payment status became CAPTURED — and fail with a clear message showing the last observed state. Timeouts come from the agreed SLA of the process, not from guessing.

**Memory cue**  
Poll with timeout, report the last observed state.

**Common trap**  
Thread.sleep(10000) before every assertion.

**Possible follow-up questions**
- Which library do you use for polling (Awaitility, Polly)?
- How do you choose the timeout?

**Вопрос на русском**  
Как проверять eventual consistency (итоговую согласованность) в тестах?

**Ответ на русском**  
Вместо фиксированного `sleep` я опрашиваю ожидаемое состояние с таймаутом и интервалом: например, проверяю каждые 500 мс до 30 с, что статус платежа стал CAPTURED, и падаю с понятным сообщением, показывающим последнее наблюдавшееся состояние. Таймауты берутся из согласованного SLA процесса, а не из догадок.

**Подсказка для запоминания**  
Опрашивать с таймаутом, сообщать последнее наблюдавшееся состояние.

**Типичная ловушка**  
`Thread.sleep(10000)` перед каждой проверкой.

**Уточняющие вопросы**
- Какую библиотеку для опроса вы используете (Awaitility, Polly)?
- Как выбрать таймаут?

### What makes API tests flaky?

**English interview answer**  
Shared or leftover data, order dependency, unstable test environments, dependence on external services, eventual consistency handled with sleeps, time-dependent logic (time zones, midnight), rate limiting, and assertions on non-deterministic fields like timestamps or generated ids.

**Memory cue**  
Data, order, environment, time, async.

**Common trap**  
Assuming API tests are never flaky because there is no UI.

**Possible follow-up questions**
- How do you test time-dependent logic?
- How do you isolate tests from external providers?

**Вопрос на русском**  
Что делает API-тесты нестабильными?

**Ответ на русском**  
Общие или оставшиеся данные, зависимость от порядка, нестабильные тестовые окружения, зависимость от внешних сервисов, eventual consistency, обработанная через `sleep`, логика, зависящая от времени (часовые пояса, полночь), ограничение частоты запросов и проверки недетерминированных полей вроде временных меток или сгенерированных id.

**Подсказка для запоминания**  
Данные, порядок, окружение, время, асинхронность.

**Типичная ловушка**  
Считать, что API-тесты никогда не бывают нестабильными, потому что нет UI.

**Уточняющие вопросы**
- Как тестировать логику, зависящую от времени?
- Как изолировать тесты от внешних провайдеров?

### How would you debug a failing API test or a 500 error?

**English interview answer**  
I reproduce the exact request (from the test log or as curl/Postman), check whether it is a test, data or product problem, take the correlation or trace id from the response and search the service logs in Kibana or Grafana Loki, find the stack trace and the failing dependency, then check recent deployments and DB state. I report the bug with the request, response, trace id and log excerpt.

**Memory cue**  
Reproduce → trace id → logs → stack trace → dependency → report.

**Common trap**  
Reporting "API returns 500" without the request and trace id.

**Possible follow-up questions**
- How do you find logs for a request across microservices?
- What is distributed tracing?

**Вопрос на русском**  
Как бы вы отлаживали упавший API-тест или ошибку 500?

**Ответ на русском**  
Я воспроизвожу точный запрос (из лога теста или как curl/Postman), определяю, проблема в тесте, данных или продукте, беру correlation или trace id из ответа и ищу по логам сервиса в Kibana или Grafana Loki, нахожу стек-трейс и упавшую зависимость, затем проверяю недавние деплои и состояние БД. Баг я оформляю с запросом, ответом, trace id и фрагментом лога.

**Подсказка для запоминания**  
Воспроизвести → trace id → логи → стек-трейс → зависимость → отчёт.

**Типичная ловушка**  
Написать «API возвращает 500» без запроса и trace id.

**Уточняющие вопросы**
- Как найти логи одного запроса по нескольким микросервисам?
- Что такое распределённая трассировка (distributed tracing)?

### How do you log requests and responses safely?

**English interview answer**  
I log method, URL, status, duration, important headers and bodies for every API call, attached to the test report, but I mask secrets and personal or payment data: tokens, passwords, card numbers, CVV, personal identifiers. Large bodies are truncated, and logs are kept only as long as needed.

**Memory cue**  
Log everything useful, mask everything sensitive.

**Common trap**  
Saving full card numbers or bearer tokens in CI artifacts.

**Possible follow-up questions**
- How do you implement masking?
- Which data is considered sensitive in payments?

**Вопрос на русском**  
Как безопасно логировать запросы и ответы?

**Ответ на русском**  
Я логирую метод, URL, статус, длительность, важные заголовки и тела для каждого API-вызова и прикрепляю к отчёту теста, но маскирую секреты и персональные или платёжные данные: токены, пароли, номера карт, CVV, персональные идентификаторы. Большие тела обрезаются, а логи хранятся только столько, сколько нужно.

**Подсказка для запоминания**  
Логируем всё полезное, маскируем всё чувствительное.

**Типичная ловушка**  
Сохранять полные номера карт или bearer-токены в артефактах CI.

**Уточняющие вопросы**
- Как реализовать маскирование?
- Какие данные считаются чувствительными в платежах?

### How would you test webhooks and callbacks?

**English interview answer**  
I point the webhook URL to a test receiver (a mock server, WireMock or a request bin) and trigger the event. I check the payload, headers and signature (HMAC), the retry behaviour when the receiver returns 500 or times out, duplicate deliveries handled idempotently, ordering, and that an invalid signature is rejected.

**Memory cue**  
Receiver + payload + signature + retries + duplicates.

**Common trap**  
Not testing what happens when the receiver is down.

**Possible follow-up questions**
- How do you verify an HMAC signature?
- How would you test webhook retries in CI?

**Вопрос на русском**  
Как бы вы тестировали вебхуки и callback-и?

**Ответ на русском**  
Я направляю URL вебхука на тестовый приёмник (мок-сервер, WireMock или request bin) и запускаю событие. Проверяю нагрузку, заголовки и подпись (HMAC), поведение повторов, когда приёмник возвращает 500 или не отвечает, идемпотентную обработку дубликатов доставки, порядок и то, что неверная подпись отклоняется.

**Подсказка для запоминания**  
Приёмник + нагрузка + подпись + повторы + дубликаты.

**Типичная ловушка**  
Не проверять, что происходит, когда приёмник недоступен.

**Уточняющие вопросы**
- Как проверить подпись HMAC?
- Как бы вы тестировали повторы вебхуков в CI?

### How would you test rate limiting?

**English interview answer**  
I send requests above the configured limit in the time window and check that the API returns 429 with Retry-After or rate-limit headers, that requests within the limit succeed, that the counter resets after the window, and that limits are applied per user, key or IP as designed. I run it against an isolated environment so other tests are not affected.

**Memory cue**  
Over limit → 429 + Retry-After; window resets.

**Common trap**  
Running rate-limit tests in the shared suite and breaking other tests.

**Possible follow-up questions**
- What is the token bucket algorithm?
- How should clients handle 429?

**Вопрос на русском**  
Как бы вы тестировали ограничение частоты запросов (rate limiting)?

**Ответ на русском**  
Я отправляю запросы сверх настроенного лимита в окне времени и проверяю, что API возвращает 429 с Retry-After или заголовками лимита, что запросы в пределах лимита проходят, что счётчик сбрасывается после окна и что лимиты применяются по пользователю, ключу или IP, как задумано. Запускаю это на изолированном окружении, чтобы не затронуть остальные тесты.

**Подсказка для запоминания**  
Сверх лимита → 429 + Retry-After; окно сбрасывается.

**Типичная ловушка**  
Запускать тесты лимитов в общем наборе и ломать другие тесты.

**Уточняющие вопросы**
- Что такое алгоритм token bucket?
- Как клиенты должны обрабатывать 429?

### How would you design reusable request builders and manage API test data?

**English interview answer**  
A request builder gives valid defaults and fluent overrides (`ValidPayment().WithAmount(-1)`), so negative tests change only one field. Test data is created through the API in setup with unique values, cleaned up after, and reference data lives in versioned files. Each test owns its data.

**Memory cue**  
Valid by default, override one field for negatives.

**Common trap**  
Building request JSON as strings in each test.

**Possible follow-up questions**
- How do you send an intentionally invalid JSON type with a typed model?
- How do you clean data created through the API?

**Вопрос на русском**  
Как бы вы проектировали переиспользуемые билдеры запросов и управляли тестовыми данными API?

**Ответ на русском**  
Билдер запросов даёт валидные значения по умолчанию и fluent-переопределения (`ValidPayment().WithAmount(-1)`), поэтому негативные тесты меняют только одно поле. Тестовые данные создаются через API при подготовке с уникальными значениями и очищаются после, а справочные данные лежат в версионируемых файлах. У каждого теста свои данные.

**Подсказка для запоминания**  
По умолчанию валидно, для негативных переопределяем одно поле.

**Типичная ловушка**  
Собирать JSON запроса строками в каждом тесте.

**Уточняющие вопросы**
- Как отправить намеренно неверный тип в JSON при типизированной модели?
- Как очищать данные, созданные через API?

### What is the difference between API smoke and regression tests, and when should they run in CI?

**English interview answer**  
API smoke tests are a small set of critical checks — service is up, auth works, main endpoints respond — run on every deployment in minutes. Regression is the full set of functional and negative tests, run on pull requests for affected services and nightly for everything. Contract tests run in the provider's pipeline.

**Memory cue**  
Smoke on every deploy; regression on PR + nightly.

**Common trap**  
Running the full regression on every commit and blocking developers for an hour.

**Possible follow-up questions**
- What blocks a merge in your pipeline?
- How long should smoke take?

**Вопрос на русском**  
В чём разница между API smoke- и регрессионными тестами и когда запускать их в CI?

**Ответ на русском**  
API smoke-тесты — небольшой набор критичных проверок: сервис работает, авторизация работает, основные эндпоинты отвечают; запускаются при каждом деплое за минуты. Регрессия — полный набор функциональных и негативных тестов; запускается на pull request для затронутых сервисов и ночью для всего. Контрактные тесты запускаются в пайплайне поставщика.

**Подсказка для запоминания**  
Smoke при каждом деплое; регрессия на PR + ночью.

**Типичная ловушка**  
Запускать полную регрессию на каждый коммит и блокировать разработчиков на час.

**Уточняющие вопросы**
- Что блокирует слияние в вашем пайплайне?
- Сколько должен длиться smoke?

### What tools do you use for API testing besides code?

**English interview answer**  
Postman for exploratory checks and collections, with Newman to run collections in CI; curl for quick reproductions; Swagger/OpenAPI UI to read contracts; grpcurl for gRPC; Charles or Fiddler or browser DevTools to inspect traffic; Kibana and Grafana for logs and metrics; and DB clients for checking state. Code-based tests are the main regression suite.

**Memory cue**  
Postman to explore, code to regress, Kibana to debug.

**Common trap**  
Saying Postman collections alone are a full automation framework.

**Possible follow-up questions**
- How do you use environments and variables in Postman?
- What are Postman pre-request scripts?

**Вопрос на русском**  
Какие инструменты для тестирования API вы используете, кроме кода?

**Ответ на русском**  
Postman для исследовательских проверок и коллекций, а Newman — чтобы запускать коллекции в CI; curl для быстрого воспроизведения; интерфейс Swagger/OpenAPI, чтобы читать контракты; grpcurl для gRPC; Charles, Fiddler или DevTools браузера, чтобы смотреть трафик; Kibana и Grafana для логов и метрик; клиенты БД для проверки состояния. Основной регрессионный набор — тесты в коде.

**Подсказка для запоминания**  
Postman — исследовать, код — для регрессии, Kibana — для отладки.

**Типичная ловушка**  
Говорить, что одних коллекций Postman достаточно как полноценного фреймворка автоматизации.

**Уточняющие вопросы**
- Как вы используете окружения и переменные в Postman?
- Что такое pre-request скрипты в Postman?

### What are common mistakes in API automation?

**English interview answer**  
Checking only status codes, hard-coding data and URLs, tests depending on each other, ignoring negative and security cases, sleeps instead of polling, not logging requests, clients that hide raw responses, not validating the schema, and not cleaning up data.

**Memory cue**  
Status-only, hard-coded, dependent, no negatives, sleeps.

**Common trap**  
Not mentioning negative testing at all.

**Possible follow-up questions**
- Which of these have you fixed in a real project?
- How do you review API test code?

**Вопрос на русском**  
Какие распространённые ошибки встречаются в автоматизации API?

**Ответ на русском**  
Проверка только кодов состояния, зашитые данные и URL, тесты, зависящие друг от друга, игнорирование негативных случаев и безопасности, `sleep` вместо опроса, отсутствие логирования запросов, клиенты, скрывающие сырые ответы, отсутствие валидации схемы и отсутствие очистки данных.

**Подсказка для запоминания**  
Только статус, зашито, зависимо, без негативных, `sleep`.

**Типичная ловушка**  
Не упомянуть негативное тестирование вообще.

**Уточняющие вопросы**
- Какие из этих проблем вы исправляли в реальном проекте?
- Как вы ревьюите код API-тестов?

### How would you explain your API testing strategy in an interview?

**English interview answer**  
I test most business logic at API level because it is fast and stable. For each endpoint I cover positive, negative, boundary, auth and authorization cases; validate schema, values and side effects in the DB and events; use contract tests between services and mocks for external providers; run smoke on every deploy and regression on PR and nightly; and keep a few UI end-to-end tests on top.

**Memory cue**  
API-first: cases → contract → side effects → mocks → CI cadence.

**Common trap**  
Describing only tools instead of a strategy.

**Possible follow-up questions**
- How do you decide between API and UI coverage?
- How do you test third-party providers?

**Вопрос на русском**  
Как бы вы объяснили свою стратегию тестирования API на собеседовании?

**Ответ на русском**  
Большую часть бизнес-логики я тестирую на уровне API, потому что это быстро и стабильно. Для каждого эндпоинта покрываю позитивные, негативные, граничные случаи, а также авторизацию и права доступа; проверяю схему, значения и побочные эффекты в БД и событиях; использую контрактные тесты между сервисами и моки для внешних провайдеров; запускаю smoke при каждом деплое, а регрессию на PR и ночью; сверху оставляю несколько сквозных UI-тестов.

**Подсказка для запоминания**  
API-first: кейсы → контракт → побочные эффекты → моки → ритм в CI.

**Типичная ловушка**  
Описывать только инструменты вместо стратегии.

**Уточняющие вопросы**
- Как вы решаете, что покрывать на API, а что в UI?
- Как вы тестируете сторонних провайдеров?

## Core 09. Web & Frontend for QA

**Tracks** csharp, java, python

### How do you use browser DevTools when testing?

**English interview answer**  
The Network tab shows every request with status, timing, headers, payload and response — the first place to check if a bug is frontend or backend. Console shows JavaScript errors and warnings. Application shows cookies, localStorage, sessionStorage and cache. Elements lets me inspect the DOM and build locators. I also use throttling, device emulation, Lighthouse and "copy as cURL" to reproduce requests.

**Memory cue**  
Network → Console → Application → Elements.

**Common trap**  
Reporting a UI bug without checking the Network tab first.

**Possible follow-up questions**
- How do you reproduce a request outside the browser?
- How do you simulate a slow network?

**Вопрос на русском**  
Как вы используете DevTools браузера при тестировании?

**Ответ на русском**  
Вкладка Network показывает каждый запрос со статусом, временем, заголовками, нагрузкой и ответом: это первое место, где проверяют, баг на фронтенде или на бэкенде. Console показывает ошибки и предупреждения JavaScript. Application показывает куки, localStorage, sessionStorage и кеш. Elements позволяет изучать DOM и строить локаторы. Также я использую троттлинг, эмуляцию устройств, Lighthouse и «Copy as cURL» для воспроизведения запросов.

**Подсказка для запоминания**  
Network → Console → Application → Elements.

**Типичная ловушка**  
Заводить UI-баг, не проверив сначала вкладку Network.

**Уточняющие вопросы**
- Как воспроизвести запрос вне браузера?
- Как имитировать медленную сеть?

### How do you decide whether a bug is on the frontend or the backend?

**English interview answer**  
I open the Network tab and look at the request and response. If the request is wrong (wrong payload, missing field, wrong endpoint) — frontend. If the request is correct but the response is wrong or an error — backend. If the response is correct but the UI shows it wrongly — frontend rendering. I confirm by repeating the request with curl or Postman and attach both to the bug.

**Memory cue**  
Bad request → FE. Bad response → BE. Good response, bad screen → FE.

**Common trap**  
Assigning the bug by guessing without looking at the traffic.

**Possible follow-up questions**
- What if the request never leaves the browser?
- How do you check caching issues?

**Вопрос на русском**  
Как понять, баг на фронтенде или на бэкенде?

**Ответ на русском**  
Я открываю вкладку Network и смотрю запрос и ответ. Если запрос неверный (не та нагрузка, нет поля, не тот эндпоинт), это фронтенд. Если запрос верный, но ответ неверный или ошибка, это бэкенд. Если ответ верный, но UI показывает его неправильно, это фронтенд-отрисовка. Подтверждаю повтором запроса через curl или Postman и прикладываю оба результата к багу.

**Подсказка для запоминания**  
Плохой запрос → фронтенд. Плохой ответ → бэкенд. Хороший ответ, плохой экран → фронтенд.

**Типичная ловушка**  
Назначать баг наугад, не посмотрев на трафик.

**Уточняющие вопросы**
- Что, если запрос вообще не уходит из браузера?
- Как проверить проблемы с кешированием?

### What is the difference between cookies, localStorage and sessionStorage?

**English interview answer**  
Cookies are small key-value pairs sent automatically with every request to their domain; they have expiry, domain, path and flags like HttpOnly, Secure and SameSite, and are typically used for sessions. localStorage keeps data in the browser with no expiry and is not sent to the server. sessionStorage is the same but per tab and cleared when the tab closes. Both storages are readable by JavaScript, so tokens there are exposed to XSS.

**Memory cue**  
Cookie = sent with requests. Local = forever. Session = per tab.

**Common trap**  
Saying localStorage data is sent to the server.

**Possible follow-up questions**
- What does HttpOnly protect against?
- How do you set a cookie in a UI test to skip login?

**Вопрос на русском**  
В чём разница между cookies, localStorage и sessionStorage?

**Ответ на русском**  
Cookies — небольшие пары «ключ — значение», которые автоматически отправляются с каждым запросом на свой домен; у них есть срок действия, домен, путь и флаги вроде HttpOnly, Secure и SameSite, и обычно их используют для сессий. localStorage хранит данные в браузере без срока действия и не отправляется на сервер. sessionStorage такой же, но на вкладку, и очищается при её закрытии. Оба хранилища доступны из JavaScript, поэтому токены в них подвержены XSS.

**Подсказка для запоминания**  
Cookie = уходит с запросами. Local = навсегда. Session = на вкладку.

**Типичная ловушка**  
Говорить, что данные localStorage отправляются на сервер.

**Уточняющие вопросы**
- От чего защищает HttpOnly?
- Как установить cookie в UI-тесте, чтобы пропустить вход?

### What is CORS and how do you recognize a CORS error?

**English interview answer**  
CORS is a browser mechanism that controls whether JavaScript from one origin can call an API on another origin. The server must return headers like Access-Control-Allow-Origin; for non-simple requests the browser first sends an OPTIONS preflight. A CORS error appears in the browser console, the request often shows as blocked, and the same call works from Postman or curl because CORS is enforced only by browsers.

**Memory cue**  
Browser-only rule; fixed on the server with Allow-Origin headers.

**Common trap**  
Reporting a CORS error as "the API is down".

**Possible follow-up questions**
- What is a preflight request?
- Why does it work in Postman?

**Вопрос на русском**  
Что такое CORS и как распознать ошибку CORS?

**Ответ на русском**  
CORS — механизм браузера, который решает, может ли JavaScript с одного источника (origin) вызывать API на другом. Сервер должен вернуть заголовки вроде Access-Control-Allow-Origin; для непростых запросов браузер сначала отправляет предварительный запрос OPTIONS (preflight). Ошибка CORS видна в консоли браузера, запрос часто показан как заблокированный, а тот же вызов из Postman или curl работает, потому что CORS проверяют только браузеры.

**Подсказка для запоминания**  
Правило только браузера; исправляется на сервере заголовками Allow-Origin.

**Типичная ловушка**  
Заводить ошибку CORS как «API недоступно».

**Уточняющие вопросы**
- Что такое preflight-запрос?
- Почему в Postman это работает?

### What is the difference between client-side and server-side validation and why test both?

**English interview answer**  
Client-side validation gives quick feedback in the UI but can be bypassed easily — by DevTools, by calling the API directly or with a script. Server-side validation is the real protection. So I test UI validation for user experience and test the same rules directly on the API with invalid data to make sure the backend rejects it.

**Memory cue**  
UI validation = UX. API validation = security.

**Common trap**  
Testing validation only through the UI.

**Possible follow-up questions**
- Give an example of a bug where only the frontend validated.
- How would you bypass client validation?

**Вопрос на русском**  
В чём разница между клиентской и серверной валидацией и почему тестировать нужно обе?

**Ответ на русском**  
Клиентская валидация даёт быструю обратную связь в UI, но её легко обойти: через DevTools, прямым вызовом API или скриптом. Серверная валидация — настоящая защита. Поэтому я тестирую валидацию в UI для пользовательского опыта и те же правила напрямую на API с невалидными данными, чтобы убедиться, что бэкенд их отклоняет.

**Подсказка для запоминания**  
Валидация в UI = UX. Валидация в API = безопасность.

**Типичная ловушка**  
Тестировать валидацию только через UI.

**Уточняющие вопросы**
- Приведите пример бага, где валидировал только фронтенд.
- Как бы вы обошли клиентскую валидацию?

### How does browser caching affect testing?

**English interview answer**  
The browser and CDNs cache static files and some API responses based on headers like Cache-Control, ETag and Expires. Caching can hide a new deployment (old JS bundle), show stale data, or leak private data if private responses are cached publicly. I test with a hard reload or incognito, check cache headers on sensitive endpoints, and verify the cache is invalidated after updates.

**Memory cue**  
Check Cache-Control on private data; hard reload after deploy.

**Common trap**  
Reporting "the fix does not work" while looking at a cached old bundle.

**Possible follow-up questions**
- What does Cache-Control: no-store mean?
- What is an ETag?

**Вопрос на русском**  
Как кеширование в браузере влияет на тестирование?

**Ответ на русском**  
Браузер и CDN кешируют статические файлы и некоторые ответы API по заголовкам вроде Cache-Control, ETag и Expires. Кеширование может скрыть новый деплой (старый JS-бандл), показывать устаревшие данные или раскрыть приватные данные, если приватные ответы кешируются публично. Я тестирую с жёсткой перезагрузкой или в режиме инкогнито, проверяю заголовки кеша на чувствительных эндпоинтах и убеждаюсь, что кеш инвалидируется после обновлений.

**Подсказка для запоминания**  
Проверять Cache-Control на приватных данных; жёсткая перезагрузка после деплоя.

**Типичная ловушка**  
Заводить «исправление не работает», глядя на закешированный старый бандл.

**Уточняющие вопросы**
- Что значит Cache-Control: no-store?
- Что такое ETag?

### What happens when you type a URL into the browser and press Enter?

**English interview answer**  
The browser parses the URL, resolves the domain via DNS, opens a TCP connection and a TLS handshake for HTTPS, sends the HTTP request, the server or load balancer routes it to a service that returns HTML. The browser parses the HTML, downloads CSS, JS and images, builds the DOM and CSSOM, runs scripts and renders the page; then JavaScript makes further API calls.

**Memory cue**  
DNS → TCP/TLS → HTTP → server → HTML → assets → render → API calls.

**Common trap**  
Skipping DNS and TLS completely.

**Possible follow-up questions**
- Where can latency appear in this chain?
- What is a CDN?

**Вопрос на русском**  
Что происходит, когда вводишь URL в браузер и нажимаешь Enter?

**Ответ на русском**  
Браузер разбирает URL, разрешает домен через DNS, открывает TCP-соединение и для HTTPS выполняет TLS-рукопожатие, отправляет HTTP-запрос; сервер или балансировщик направляет его сервису, который возвращает HTML. Браузер разбирает HTML, загружает CSS, JS и изображения, строит DOM и CSSOM, выполняет скрипты и рисует страницу; затем JavaScript делает дальнейшие вызовы API.

**Подсказка для запоминания**  
DNS → TCP/TLS → HTTP → сервер → HTML → ресурсы → отрисовка → вызовы API.

**Типичная ловушка**  
Полностью пропустить DNS и TLS.

**Уточняющие вопросы**
- Где в этой цепочке может появиться задержка?
- Что такое CDN?

### What is accessibility testing and what basics do you check?

**English interview answer**  
Accessibility testing checks that people with disabilities can use the product, usually against WCAG. Basics: keyboard-only navigation and visible focus, labels for inputs, alt text for images, sufficient colour contrast, correct headings and ARIA roles, screen-reader announcements for errors, and no information conveyed by colour alone. Tools like axe or Lighthouse automate part of it, and manual checks cover the rest.

**Memory cue**  
Keyboard, labels, alt, contrast, ARIA.

**Common trap**  
Thinking an automated scan alone proves accessibility.

**Possible follow-up questions**
- How do you add axe checks to UI tests?
- What is WCAG AA?

**Вопрос на русском**  
Что такое тестирование доступности (accessibility) и что вы проверяете в первую очередь?

**Ответ на русском**  
Тестирование доступности проверяет, что продуктом могут пользоваться люди с ограниченными возможностями, обычно по стандарту WCAG. Основное: навигация только с клавиатуры и видимый фокус, подписи к полям, alt-текст у изображений, достаточный цветовой контраст, корректные заголовки и роли ARIA, озвучивание ошибок скринридером и отсутствие информации, передаваемой только цветом. Инструменты вроде axe или Lighthouse автоматизируют часть проверок, остальное покрывают ручные проверки.

**Подсказка для запоминания**  
Клавиатура, подписи, alt, контраст, ARIA.

**Типичная ловушка**  
Думать, что одного автоматического сканирования достаточно для доказательства доступности.

**Уточняющие вопросы**
- Как добавить проверки axe в UI-тесты?
- Что такое WCAG AA?

### How do you test responsive design and cross-browser compatibility?

**English interview answer**  
I define a matrix from real analytics: main browsers (Chrome, Safari, Firefox, Edge), mobile vs desktop, and key breakpoints. Automated tests run critical flows on several browsers through Playwright projects or a Selenium Grid or cloud provider; layout is checked with device emulation plus a few real devices, and visual regression tools can catch layout shifts.

**Memory cue**  
Matrix from analytics, critical flows on all, layout by breakpoints.

**Common trap**  
Testing every test on every browser — expensive and slow.

**Possible follow-up questions**
- What is visual regression testing?
- Is emulation enough for Safari on iOS?

**Вопрос на русском**  
Как тестировать адаптивный дизайн и кросс-браузерную совместимость?

**Ответ на русском**  
Я определяю матрицу по реальной аналитике: основные браузеры (Chrome, Safari, Firefox, Edge), мобильные и десктоп, ключевые точки перелома (breakpoints). Автоматические тесты гоняют критичные потоки в нескольких браузерах через проекты Playwright, Selenium Grid или облачного провайдера; вёрстку проверяю эмуляцией устройств и несколькими реальными устройствами, а инструменты визуальной регрессии помогают ловить сдвиги раскладки.

**Подсказка для запоминания**  
Матрица из аналитики, критичные потоки везде, вёрстка по breakpoints.

**Типичная ловушка**  
Гонять каждый тест на каждом браузере: дорого и медленно.

**Уточняющие вопросы**
- Что такое тестирование визуальной регрессии?
- Достаточно ли эмуляции для Safari на iOS?

### What is the difference between a single-page application and a traditional multi-page app, and why does it matter for automation?

**English interview answer**  
In a multi-page app each navigation loads a new HTML page from the server. In an SPA (React, Angular, Vue) the page loads once and JavaScript updates the DOM and calls APIs in the background. For automation this means elements appear asynchronously, the URL can change without a page load, and you must wait for specific conditions or network responses rather than page load events.

**Memory cue**  
SPA = one load, async DOM — wait for conditions.

**Common trap**  
Waiting for "page loaded" in an SPA and getting flaky tests.

**Possible follow-up questions**
- How do you wait for an API response in Playwright?
- What is hydration?

**Вопрос на русском**  
В чём разница между одностраничным приложением (SPA) и традиционным многостраничным и почему это важно для автоматизации?

**Ответ на русском**  
В многостраничном приложении каждая навигация загружает с сервера новую HTML-страницу. В SPA (React, Angular, Vue) страница загружается один раз, а JavaScript обновляет DOM и вызывает API в фоне. Для автоматизации это значит, что элементы появляются асинхронно, URL может меняться без загрузки страницы, и ждать нужно конкретных условий или сетевых ответов, а не событий загрузки страницы.

**Подсказка для запоминания**  
SPA = одна загрузка, асинхронный DOM: жди условий.

**Типичная ловушка**  
Ждать «страница загружена» в SPA и получать нестабильные тесты.

**Уточняющие вопросы**
- Как ждать ответа API в Playwright?
- Что такое hydration (гидратация)?

### How do you test file upload and download?

**English interview answer**  
Upload: valid file types and sizes, boundaries (max size, max+1), empty file, wrong extension and wrong content type, special characters in the name, and malicious files; in automation I set the file on the input element instead of using the OS dialog. Download: check the response headers and content, or save the file to a temp folder and verify name, size and content, then clean up.

**Memory cue**  
Upload via input element; download into temp folder and verify.

**Common trap**  
Trying to automate the OS file dialog.

**Possible follow-up questions**
- How do you verify a downloaded PDF or CSV?
- How do you test a virus file upload safely?

**Вопрос на русском**  
Как тестировать загрузку и скачивание файлов?

**Ответ на русском**  
Загрузка: допустимые типы и размеры файлов, границы (максимальный размер, максимум+1), пустой файл, неверное расширение и неверный тип содержимого, специальные символы в имени и вредоносные файлы; в автоматизации я устанавливаю файл прямо в элемент input, а не пользуюсь диалогом ОС. Скачивание: проверяю заголовки ответа и содержимое либо сохраняю файл во временную папку и проверяю имя, размер и содержимое, затем очищаю.

**Подсказка для запоминания**  
Загрузка через элемент input; скачивание во временную папку и проверка.

**Типичная ловушка**  
Пытаться автоматизировать файловый диалог ОС.

**Уточняющие вопросы**
- Как проверить скачанный PDF или CSV?
- Как безопасно тестировать загрузку вирусного файла?

### What should a QA engineer know about frontend performance?

**English interview answer**  
Core Web Vitals: LCP (largest content render), INP (interaction responsiveness) and CLS (layout shift), plus bundle size, number of requests, image optimization and caching. I measure with Lighthouse or WebPageTest and watch for regressions after releases, especially on slow devices and networks.

**Memory cue**  
LCP, INP, CLS — measured on slow devices.

**Common trap**  
Testing performance only on a fast developer laptop.

**Possible follow-up questions**
- How would you add a Lighthouse check to CI?
- What causes layout shift?

**Вопрос на русском**  
Что QA-инженер должен знать о производительности фронтенда?

**Ответ на русском**  
Core Web Vitals: LCP (отрисовка самого крупного контента), INP (отзывчивость на взаимодействие) и CLS (сдвиг раскладки), а также размер бандла, число запросов, оптимизацию изображений и кеширование. Я измеряю через Lighthouse или WebPageTest и слежу за регрессиями после релизов, особенно на медленных устройствах и сетях.

**Подсказка для запоминания**  
LCP, INP, CLS: измерять на медленных устройствах.

**Типичная ловушка**  
Тестировать производительность только на быстром ноутбуке разработчика.

**Уточняющие вопросы**
- Как добавить проверку Lighthouse в CI?
- Что вызывает сдвиг раскладки?

## Core 10. UI Automation

**Tracks** csharp, java, python

### What is the difference between Selenium and Playwright?

**English interview answer**  
Selenium uses the W3C WebDriver protocol through browser drivers, supports many languages and browsers, and has a huge ecosystem and Grid; waits are mostly explicit. Playwright talks to browsers over its own protocol, has built-in auto-waiting, browser contexts for fast isolation, network interception, tracing and parallelism out of the box. For a new web project I usually prefer Playwright; Selenium is still common in existing projects and on real-device grids.

**Memory cue**  
Selenium = standard + ecosystem. Playwright = auto-wait + contexts + tracing.

**Common trap**  
Saying one is simply "better" without trade-offs.

**Possible follow-up questions**
- What is a browser context?
- How does Playwright handle waits?

**Вопрос на русском**  
В чём разница между Selenium и Playwright?

**Ответ на русском**  
Selenium использует протокол W3C WebDriver через драйверы браузеров, поддерживает много языков и браузеров, имеет огромную экосистему и Grid; ожидания в основном явные. Playwright общается с браузерами по собственному протоколу, имеет встроенное автоожидание, браузерные контексты для быстрой изоляции, перехват сети, трассировку и параллелизм из коробки. Для нового веб-проекта я обычно предпочитаю Playwright; Selenium по-прежнему распространён в существующих проектах и на гридах реальных устройств.

**Подсказка для запоминания**  
Selenium = стандарт + экосистема. Playwright = автоожидание + контексты + трассировка.

**Типичная ловушка**  
Говорить, что один просто «лучше», не называя компромиссов.

**Уточняющие вопросы**
- Что такое браузерный контекст?
- Как Playwright обрабатывает ожидания?

### How do you choose good locators?

**English interview answer**  
Priority: dedicated test ids (data-testid), then accessible roles and labels (getByRole, getByLabel), then stable ids or names, then short CSS selectors. I avoid long XPath chains, indexes, generated class names and text that changes with translations. If there are no stable attributes, I ask developers to add test ids.

**Memory cue**  
test-id > role/label > id > short CSS > XPath.

**Common trap**  
Copying the full XPath from DevTools.

**Possible follow-up questions**
- When is XPath still useful?
- How do you convince developers to add test ids?

**Вопрос на русском**  
Как выбирать хорошие локаторы?

**Ответ на русском**  
Приоритет: специальные тестовые id (`data-testid`), затем доступные роли и подписи (`getByRole`, `getByLabel`), затем стабильные id или имена, затем короткие CSS-селекторы. Я избегаю длинных цепочек XPath, индексов, сгенерированных имён классов и текста, который меняется с переводами. Если стабильных атрибутов нет, прошу разработчиков добавить тестовые id.

**Подсказка для запоминания**  
test-id > роль/подпись > id > короткий CSS > XPath.

**Типичная ловушка**  
Копировать полный XPath из DevTools.

**Уточняющие вопросы**
- Когда XPath всё ещё полезен?
- Как убедить разработчиков добавлять тестовые id?

### Why are brittle locators dangerous and how do you stabilize a flaky selector strategy?

**English interview answer**  
Brittle locators break on every small UI change, create false failures and slow down the team, so people stop trusting tests. To stabilize: move to test ids or role-based locators, keep locators in one place (page or component objects), make them relative to a stable container, and review locators in code review.

**Memory cue**  
Stable attribute + one place + relative to container.

**Common trap**  
Fixing each broken locator with another absolute XPath.

**Possible follow-up questions**
- How do you find all tests affected by a locator change?
- What is a component-scoped locator?

**Вопрос на русском**  
Чем опасны хрупкие локаторы и как стабилизировать нестабильную стратегию селекторов?

**Ответ на русском**  
Хрупкие локаторы ломаются от каждого небольшого изменения UI, создают ложные падения и замедляют команду, поэтому люди перестают доверять тестам. Чтобы стабилизировать: перейти на тестовые id или локаторы на основе ролей, держать локаторы в одном месте (page object или объекты-компоненты), делать их относительными от стабильного контейнера и проверять локаторы на код-ревью.

**Подсказка для запоминания**  
Стабильный атрибут + одно место + относительно контейнера.

**Типичная ловушка**  
Чинить каждый сломанный локатор очередным абсолютным XPath.

**Уточняющие вопросы**
- Как найти все тесты, затронутые изменением локатора?
- Что такое локатор в пределах компонента?

### What is an explicit wait and what is synchronization in UI automation?

**English interview answer**  
Synchronization means making the test wait until the application is in the expected state before acting or asserting. An explicit wait polls for a specific condition (visible, clickable, text, URL, network response) with a timeout. Implicit waits apply a global timeout to element lookup only and can make timing unpredictable; Playwright's auto-waiting and web-first assertions do this for you.

**Memory cue**  
Wait for state, not for time.

**Common trap**  
Mixing implicit and explicit waits in Selenium.

**Possible follow-up questions**
- What condition do you wait for after a form submit?
- What are web-first assertions?

**Вопрос на русском**  
Что такое явное ожидание и что такое синхронизация в UI-автоматизации?

**Ответ на русском**  
Синхронизация означает, что тест ждёт, пока приложение окажется в ожидаемом состоянии, прежде чем действовать или проверять. Явное ожидание опрашивает конкретное условие (виден, кликабелен, текст, URL, сетевой ответ) с таймаутом. Неявные ожидания применяют глобальный таймаут только к поиску элемента и могут сделать тайминг непредсказуемым; автоожидание Playwright и web-first проверки делают это за вас.

**Подсказка для запоминания**  
Жди состояния, а не времени.

**Типичная ловушка**  
Смешивать неявные и явные ожидания в Selenium.

**Уточняющие вопросы**
- Какое условие вы ждёте после отправки формы?
- Что такое web-first проверки?

### What causes flaky UI tests?

**English interview answer**  
Bad synchronization (sleeps, waiting for the wrong condition), brittle locators, shared or dirty data, test order dependency, animations and overlays, environment slowness, third-party scripts, viewport differences, and real race conditions in the app. I collect traces and screenshots to find which one it is before changing anything.

**Memory cue**  
Sync, locators, data, order, environment.

**Common trap**  
Adding a longer sleep as the fix.

**Possible follow-up questions**
- How do you handle animations?
- How do you find the cause of an intermittent failure?

**Вопрос на русском**  
Что вызывает нестабильность UI-тестов?

**Ответ на русском**  
Плохая синхронизация (`sleep`, ожидание не того условия), хрупкие локаторы, общие или «грязные» данные, зависимость тестов от порядка, анимации и оверлеи, медленное окружение, сторонние скрипты, различия viewport и настоящие состояния гонки в приложении. Я собираю трассировки и скриншоты, чтобы понять причину, прежде чем что-то менять.

**Подсказка для запоминания**  
Синхронизация, локаторы, данные, порядок, окружение.

**Типичная ловушка**  
Добавить более длинный `sleep` как исправление.

**Уточняющие вопросы**
- Как вы справляетесь с анимациями?
- Как найти причину периодического падения?

### How do you handle stale elements and dynamic elements?

**English interview answer**  
A stale element happens when the DOM node you saved was re-rendered, so the reference is no longer valid. The fix is to locate the element again right before using it (lazy locators, Playwright locators are re-evaluated automatically) and to wait for the re-render to finish. For dynamic ids or lists, I use stable attributes and locate by content within a container.

**Memory cue**  
Do not keep element references — keep locators.

**Common trap**  
Catching StaleElementReferenceException and retrying blindly everywhere.

**Possible follow-up questions**
- Why do Playwright locators avoid this problem?
- How do you click a row by its text?

**Вопрос на русском**  
Как справляться с устаревшими (stale) и динамическими элементами?

**Ответ на русском**  
Устаревший элемент возникает, когда сохранённый узел DOM был перерисован, и ссылка стала недействительной. Решение — искать элемент заново прямо перед использованием (ленивые локаторы; локаторы Playwright переоцениваются автоматически) и дожидаться окончания перерисовки. Для динамических id или списков я использую стабильные атрибуты и ищу по содержимому внутри контейнера.

**Подсказка для запоминания**  
Не храни ссылки на элементы, храни локаторы.

**Типичная ловушка**  
Ловить StaleElementReferenceException и вслепую повторять везде.

**Уточняющие вопросы**
- Почему локаторы Playwright избегают этой проблемы?
- Как кликнуть по строке по её тексту?

### How would you handle popups, iframes and multiple tabs?

**English interview answer**  
For iframes I switch the context to the frame (Selenium switchTo().frame, Playwright frameLocator) and back afterwards. For new tabs or windows I wait for the new page or window handle, switch to it and close it at the end. For JavaScript alerts I accept or dismiss through the alert API or register a dialog handler; HTML modals are normal elements.

**Memory cue**  
Frame → switch. Tab → wait for new page. Alert → dialog handler.

**Common trap**  
Forgetting to switch back from the iframe.

**Possible follow-up questions**
- How do you handle a 3-D Secure iframe?
- How do you test a link that opens a new tab?

**Вопрос на русском**  
Как бы вы работали со всплывающими окнами, iframe и несколькими вкладками?

**Ответ на русском**  
Для iframe я переключаю контекст на фрейм (Selenium `switchTo().frame`, Playwright `frameLocator`) и затем обратно. Для новых вкладок или окон жду новую страницу или дескриптор окна, переключаюсь на него и в конце закрываю. Для JavaScript-алертов принимаю или отклоняю через API алертов или регистрирую обработчик диалога; HTML-модалки — обычные элементы.

**Подсказка для запоминания**  
Фрейм → переключить. Вкладка → дождаться новой страницы. Алерт → обработчик диалога.

**Типичная ловушка**  
Забыть переключиться обратно из iframe.

**Уточняющие вопросы**
- Как работать с iframe 3-D Secure?
- Как тестировать ссылку, открывающую новую вкладку?

### How do you know whether a failure is a product bug or a test bug?

**English interview answer**  
I look at the artifacts: screenshot, trace, logs and the network calls. I rerun the test locally and manually reproduce the scenario. If the product behaves wrongly manually or the API returns wrong data, it is a product bug. If the scenario works manually but the test failed because of timing, locators, data or environment, it is a test or environment issue, and I fix or classify it.

**Memory cue**  
Reproduce manually: broken by hand = product; works by hand = test/env.

**Common trap**  
Marking every failure as "flaky" without investigation.

**Possible follow-up questions**
- How do you classify failures in reports?
- How do you prevent environment failures from hiding real bugs?

**Вопрос на русском**  
Как понять, что падение — баг продукта или баг теста?

**Ответ на русском**  
Я смотрю артефакты: скриншот, трассировку, логи и сетевые вызовы. Перезапускаю тест локально и воспроизвожу сценарий вручную. Если продукт ведёт себя неправильно вручную или API возвращает неверные данные, это баг продукта. Если сценарий вручную работает, а тест упал из-за тайминга, локаторов, данных или окружения, это проблема теста или окружения, и я исправляю её или классифицирую.

**Подсказка для запоминания**  
Воспроизвести вручную: сломано руками = продукт; руками работает = тест/окружение.

**Типичная ловушка**  
Помечать каждое падение как «flaky» без разбора.

**Уточняющие вопросы**
- Как вы классифицируете падения в отчётах?
- Как не дать падениям окружения скрыть настоящие баги?

### How much should UI tests validate and what belongs in Page Object versus tests?

**English interview answer**  
UI tests should validate user-visible behaviour for critical journeys — the flow works and the key result is shown. Detailed business rules and field combinations belong at API or unit level. Page objects contain locators and user actions; tests contain the scenario, test data and assertions.

**Memory cue**  
UI checks the journey; API checks the rules.

**Common trap**  
Testing all validation combinations through the UI.

**Possible follow-up questions**
- Which assertions would you keep in a checkout UI test?
- Should a page object return data for assertions?

**Вопрос на русском**  
Сколько должны проверять UI-тесты и что относится к Page Object, а что к тестам?

**Ответ на русском**  
UI-тесты должны проверять видимое пользователю поведение критичных путей: поток работает и ключевой результат показан. Подробные бизнес-правила и комбинации полей относятся к уровню API или unit. Page object содержат локаторы и действия пользователя; тесты содержат сценарий, тестовые данные и проверки.

**Подсказка для запоминания**  
UI проверяет путь; API проверяет правила.

**Типичная ловушка**  
Тестировать все комбинации валидации через UI.

**Уточняющие вопросы**
- Какие проверки вы оставили бы в UI-тесте оформления заказа?
- Должен ли page object возвращать данные для проверок?

### How do you keep UI tests fast?

**English interview answer**  
Set up state through the API or DB instead of clicking, reuse authentication state (saved cookies or storage state), run in parallel with isolated browser contexts, run headless in CI, avoid sleeps, mock slow third parties when they are not under test, and keep the UI suite small by pushing checks down to the API level.

**Memory cue**  
API setup + saved auth + parallel + no sleeps + small suite.

**Common trap**  
Logging in through the UI in every test.

**Possible follow-up questions**
- How do you reuse login state in Playwright?
- Which part of a UI test is usually the slowest?

**Вопрос на русском**  
Как держать UI-тесты быстрыми?

**Ответ на русском**  
Готовить состояние через API или БД вместо кликов, переиспользовать состояние авторизации (сохранённые cookies или storage state), запускать параллельно с изолированными браузерными контекстами, в CI использовать headless, избегать `sleep`, подменять медленные сторонние сервисы моками, когда они не тестируются, и держать UI-набор небольшим, опуская проверки на уровень API.

**Подсказка для запоминания**  
Подготовка через API + сохранённая авторизация + параллельность + без `sleep` + небольшой набор.

**Типичная ловушка**  
Входить через UI в каждом тесте.

**Уточняющие вопросы**
- Как переиспользовать состояние входа в Playwright?
- Какая часть UI-теста обычно самая медленная?

### How do screenshots, videos and traces help debugging?

**English interview answer**  
A screenshot shows the final state at failure; a video shows the sequence; a Playwright trace shows each action with DOM snapshots, network calls and console logs, so I can often find the cause without rerunning. In CI I record them only on failure or first retry to save time and storage.

**Memory cue**  
Screenshot = what, video = how, trace = why.

**Common trap**  
Recording video for all tests all the time.

**Possible follow-up questions**
- How do you open a Playwright trace?
- How long do you keep artifacts?

**Вопрос на русском**  
Как скриншоты, видео и трассировки помогают отладке?

**Ответ на русском**  
Скриншот показывает итоговое состояние при падении; видео показывает последовательность; трассировка Playwright показывает каждое действие со снимками DOM, сетевыми вызовами и логами консоли, поэтому причину часто можно найти без перезапуска. В CI я записываю их только при падении или первом повторе, чтобы экономить время и место.

**Подсказка для запоминания**  
Скриншот = что, видео = как, трассировка = почему.

**Типичная ловушка**  
Записывать видео для всех тестов всегда.

**Уточняющие вопросы**
- Как открыть трассировку Playwright?
- Как долго вы храните артефакты?

### What should go into a UI smoke suite and what should never be automated at UI level first?

**English interview answer**  
Smoke: login, main navigation, one critical business flow end-to-end (for example a payment or checkout), and a key page per module — a few minutes total. Not first at UI level: validation matrices, calculations, permissions per role and data combinations — they are faster and more stable at API or unit level. Visual design details and exploratory checks stay manual or go to visual testing.

**Memory cue**  
UI smoke = few critical journeys; rules go to API.

**Common trap**  
A UI smoke suite that runs for an hour.

**Possible follow-up questions**
- How do you choose the critical journeys?
- When would you add a UI test for a bug?

**Вопрос на русском**  
Что должно входить в UI smoke-набор и что никогда не стоит автоматизировать на уровне UI в первую очередь?

**Ответ на русском**  
Smoke: вход, основная навигация, один критичный бизнес-поток от начала до конца (например, оплата или оформление заказа) и ключевая страница каждого модуля: всего несколько минут. Не в первую очередь на уровне UI: матрицы валидации, расчёты, права по ролям и комбинации данных; они быстрее и стабильнее на уровне API или unit. Детали визуального дизайна и исследовательские проверки остаются ручными или уходят в визуальное тестирование.

**Подсказка для запоминания**  
UI smoke = несколько критичных путей; правила уходят в API.

**Типичная ловушка**  
UI smoke-набор, который идёт час.

**Уточняющие вопросы**
- Как вы выбираете критичные пути?
- Когда вы добавили бы UI-тест на баг?

### How do you design reusable UI actions and components?

**English interview answer**  
I create component objects for repeated widgets — tables, date pickers, dropdowns, modals — scoped to a root locator, with methods like `SelectRowByText`. Pages compose components. Actions are user-level and return meaningful results, and waiting is built into the actions so tests do not repeat it.

**Memory cue**  
Component = root locator + user-level actions.

**Common trap**  
Copy-pasting the same table logic into every page object.

**Possible follow-up questions**
- How do you handle two identical components on one page?
- How do you test a custom dropdown?

**Вопрос на русском**  
Как вы проектируете переиспользуемые UI-действия и компоненты?

**Ответ на русском**  
Я создаю объекты-компоненты для повторяющихся виджетов (таблицы, выбор даты, выпадающие списки, модальные окна), привязанные к корневому локатору, с методами вроде `SelectRowByText`. Страницы собираются из компонентов. Действия работают на уровне пользователя и возвращают осмысленные результаты, а ожидание встроено в действия, чтобы тесты не повторяли его.

**Подсказка для запоминания**  
Компонент = корневой локатор + действия уровня пользователя.

**Типичная ловушка**  
Копировать одну и ту же логику таблицы в каждый page object.

**Уточняющие вопросы**
- Как работать с двумя одинаковыми компонентами на странице?
- Как тестировать кастомный выпадающий список?

### How do you test mobile web or native mobile apps at a high level?

**English interview answer**  
For mobile web I use device emulation for layout and real devices or cloud farms (BrowserStack, Sauce Labs) for critical flows. For native apps the common tool is Appium (on top of XCUITest and UiAutomator2) or platform tools like Espresso and XCUITest. Specific checks: interruptions (calls, push), network changes, permissions, orientation, app backgrounding and install or upgrade.

**Memory cue**  
Emulate for layout, real devices for confidence.

**Common trap**  
Assuming desktop browser emulation covers iOS Safari behaviour.

**Possible follow-up questions**
- What is the difference between Appium and Espresso?
- What is a device farm?

**Вопрос на русском**  
Как в общих чертах тестировать мобильный веб или нативные мобильные приложения?

**Ответ на русском**  
Для мобильного веба я использую эмуляцию устройств для вёрстки и реальные устройства или облачные фермы (BrowserStack, Sauce Labs) для критичных потоков. Для нативных приложений обычный инструмент — Appium (поверх XCUITest и UiAutomator2) или платформенные Espresso и XCUITest. Специфические проверки: прерывания (звонки, push), смена сети, разрешения, ориентация, уход приложения в фон, установка и обновление.

**Подсказка для запоминания**  
Эмуляция для вёрстки, реальные устройства для уверенности.

**Типичная ловушка**  
Считать, что эмуляция десктопного браузера покрывает поведение iOS Safari.

**Уточняющие вопросы**
- В чём разница между Appium и Espresso?
- Что такое ферма устройств (device farm)?

### How do you review UI automation code?

**English interview answer**  
I check that tests are readable as scenarios, locators are stable and live in page or component objects, there are no sleeps, data is created per test, assertions are meaningful, there is no duplication, tests are independent and parallel-safe, and failures will produce useful artifacts and messages.

**Memory cue**  
Readable, stable, no sleeps, own data, independent.

**Common trap**  
Reviewing only formatting and naming.

**Possible follow-up questions**
- What is your most common review comment?
- How do you review a test you cannot run locally?

**Вопрос на русском**  
Как вы проводите ревью кода UI-автоматизации?

**Ответ на русском**  
Я проверяю, что тесты читаются как сценарии, локаторы стабильны и лежат в page object или объектах-компонентах, нет `sleep`, данные создаются на каждый тест, проверки осмысленны, нет дублирования, тесты независимы и безопасны для параллельного запуска, а падения дадут полезные артефакты и сообщения.

**Подсказка для запоминания**  
Читаемо, стабильно, без `sleep`, свои данные, независимо.

**Типичная ловушка**  
Ревьюить только форматирование и имена.

**Уточняющие вопросы**
- Какой ваш самый частый комментарий на ревью?
- Как ревьюить тест, который нельзя запустить локально?

### How would you explain your UI automation strategy in an interview?

**English interview answer**  
I keep the UI suite small and focused on critical user journeys, with most checks at API level. I use Playwright or Selenium with page and component objects, test-id locators, condition-based waits, API-based setup and reused auth state, parallel runs with isolated contexts, and traces and screenshots on failure. Smoke runs on every deploy, the rest nightly or on relevant PRs.

**Memory cue**  
Few journeys, stable locators, API setup, parallel, artifacts.

**Common trap**  
Saying "we automate every manual test case through the UI".

**Possible follow-up questions**
- How many UI tests do you have and how long do they run?
- What do you do with a flaky UI test?

**Вопрос на русском**  
Как бы вы объяснили свою стратегию UI-автоматизации на собеседовании?

**Ответ на русском**  
Я держу UI-набор небольшим и сфокусированным на критичных пользовательских путях, а большинство проверок делаю на уровне API. Использую Playwright или Selenium с page object и объектами-компонентами, локаторами по тестовым id, ожиданиями по условиям, подготовкой через API и переиспользованием состояния авторизации, параллельными запусками с изолированными контекстами и трассировками со скриншотами при падении. Smoke идёт при каждом деплое, остальное ночью или на соответствующих PR.

**Подсказка для запоминания**  
Мало путей, стабильные локаторы, подготовка через API, параллельность, артефакты.

**Типичная ловушка**  
Говорить «мы автоматизируем каждый ручной тест-кейс через UI».

**Уточняющие вопросы**
- Сколько у вас UI-тестов и как долго они идут?
- Что вы делаете с нестабильным UI-тестом?

## Core 11. SQL & Databases

**Tracks** csharp, java, python

### What is the difference between INNER JOIN, LEFT JOIN, RIGHT JOIN and FULL JOIN?

**English interview answer**  
INNER JOIN returns only rows with matches in both tables. LEFT JOIN returns all rows from the left table and matched rows from the right, with NULLs where there is no match. RIGHT JOIN is the mirror image. FULL JOIN returns all rows from both sides with NULLs where there is no match. A classic trap: a WHERE condition on the right table after a LEFT JOIN removes the NULL rows and turns it into an inner join; put such conditions into ON.

**Memory cue**  
INNER = both. LEFT = all left. FULL = all.

**Common trap**  
Filtering the right table in WHERE after a LEFT JOIN.

**Possible follow-up questions**
- How do you find customers without orders?
- What is a CROSS JOIN?

**Вопрос на русском**  
В чём разница между INNER JOIN, LEFT JOIN, RIGHT JOIN и FULL JOIN?

**Ответ на русском**  
INNER JOIN возвращает только строки, у которых есть совпадение в обеих таблицах. LEFT JOIN возвращает все строки левой таблицы и совпавшие строки правой, а там, где совпадения нет, — NULL. RIGHT JOIN — зеркальный. FULL JOIN возвращает все строки с обеих сторон с NULL там, где совпадения нет. Классическая ловушка: условие в WHERE по правой таблице после LEFT JOIN убирает строки с NULL и превращает его во внутреннее соединение; такие условия нужно класть в ON.

**Подсказка для запоминания**  
INNER = обе. LEFT = все левые. FULL = все.

**Типичная ловушка**  
Фильтровать правую таблицу в WHERE после LEFT JOIN.

**Уточняющие вопросы**
- Как найти клиентов без заказов?
- Что такое CROSS JOIN?

### What is the difference between WHERE and HAVING, and how does GROUP BY work?

**English interview answer**  
GROUP BY groups rows with the same values so aggregate functions (COUNT, SUM, AVG, MIN, MAX) are calculated per group. WHERE filters rows before grouping; HAVING filters groups after aggregation. Example: `SELECT merchant_id, COUNT(*) FROM payments WHERE status = 'FAILED' GROUP BY merchant_id HAVING COUNT(*) > 10`.

**Memory cue**  
WHERE before grouping, HAVING after.

**Common trap**  
Using an aggregate inside WHERE.

**Possible follow-up questions**
- What is the logical order of SQL clauses?
- Can you use HAVING without GROUP BY?

**Вопрос на русском**  
В чём разница между WHERE и HAVING и как работает GROUP BY?

**Ответ на русском**  
GROUP BY группирует строки с одинаковыми значениями, чтобы агрегатные функции (COUNT, SUM, AVG, MIN, MAX) считались по каждой группе. WHERE фильтрует строки до группировки; HAVING фильтрует группы после агрегации. Пример: `SELECT merchant_id, COUNT(*) FROM payments WHERE status = 'FAILED' GROUP BY merchant_id HAVING COUNT(*) > 10`.

**Подсказка для запоминания**  
WHERE до группировки, HAVING после.

**Типичная ловушка**  
Использовать агрегатную функцию внутри WHERE.

**Уточняющие вопросы**
- Каков логический порядок выполнения частей SQL-запроса?
- Можно ли использовать HAVING без GROUP BY?

### How do you find duplicate records with SQL?

**English interview answer**  
Group by the columns that should be unique and keep groups with more than one row: `SELECT email, COUNT(*) FROM users GROUP BY email HAVING COUNT(*) > 1`. To see the full duplicate rows, join back to the table or use a window function: `ROW_NUMBER() OVER (PARTITION BY email ORDER BY created_at)` and take rows where the number is greater than 1.

**Memory cue**  
GROUP BY + HAVING COUNT(*) > 1.

**Common trap**  
Forgetting case and whitespace differences ("A@x.com" vs "a@x.com ").

**Possible follow-up questions**
- How would you delete duplicates and keep the oldest row?
- How do you prevent duplicates at DB level?

**Вопрос на русском**  
Как найти дубликаты записей с помощью SQL?

**Ответ на русском**  
Группирую по столбцам, которые должны быть уникальными, и оставляю группы больше чем с одной строкой: `SELECT email, COUNT(*) FROM users GROUP BY email HAVING COUNT(*) > 1`. Чтобы увидеть полные строки дубликатов, соединяю обратно с таблицей или использую оконную функцию: `ROW_NUMBER() OVER (PARTITION BY email ORDER BY created_at)` и беру строки с номером больше 1.

**Подсказка для запоминания**  
GROUP BY + HAVING COUNT(*) > 1.

**Типичная ловушка**  
Забыть про различия в регистре и пробелах («A@x.com» и «a@x.com »).

**Уточняющие вопросы**
- Как удалить дубликаты, оставив самую старую строку?
- Как предотвратить дубликаты на уровне БД?

### How do you find the second highest value or the top N per group?

**English interview answer**  
Second highest: `SELECT MAX(amount) FROM payments WHERE amount < (SELECT MAX(amount) FROM payments)`, or `DENSE_RANK() OVER (ORDER BY amount DESC)` and filter rank = 2. Top N per group: `ROW_NUMBER() OVER (PARTITION BY merchant_id ORDER BY amount DESC)` in a subquery or CTE, then filter `rn <= N`.

**Memory cue**  
Window functions: ROW_NUMBER, RANK, DENSE_RANK with PARTITION BY.

**Common trap**  
Using LIMIT 1 OFFSET 1 without handling equal values.

**Possible follow-up questions**
- What is the difference between RANK and DENSE_RANK?
- What is a CTE?

**Вопрос на русском**  
Как найти второе по величине значение или топ N в каждой группе?

**Ответ на русском**  
Второе по величине: `SELECT MAX(amount) FROM payments WHERE amount < (SELECT MAX(amount) FROM payments)` или `DENSE_RANK() OVER (ORDER BY amount DESC)` и фильтр по рангу 2. Топ N в каждой группе: `ROW_NUMBER() OVER (PARTITION BY merchant_id ORDER BY amount DESC)` в подзапросе или CTE, затем фильтр `rn <= N`.

**Подсказка для запоминания**  
Оконные функции: ROW_NUMBER, RANK, DENSE_RANK с PARTITION BY.

**Типичная ловушка**  
Использовать `LIMIT 1 OFFSET 1`, не учитывая одинаковые значения.

**Уточняющие вопросы**
- В чём разница между RANK и DENSE_RANK?
- Что такое CTE?

### How do you find orphan records?

**English interview answer**  
Orphans are child rows without a parent, for example payments that reference a non-existent order. Use a LEFT JOIN and check for NULL on the parent side: `SELECT p.* FROM payments p LEFT JOIN orders o ON o.id = p.order_id WHERE o.id IS NULL`, or `NOT EXISTS`. They usually point to missing foreign keys or broken delete logic.

**Memory cue**  
LEFT JOIN … WHERE parent.id IS NULL.

**Common trap**  
Using NOT IN with a subquery that may contain NULL, which returns nothing.

**Possible follow-up questions**
- Why can NOT IN behave unexpectedly with NULLs?
- What is a foreign key constraint?

**Вопрос на русском**  
Как найти «осиротевшие» записи (orphans)?

**Ответ на русском**  
Осиротевшие — это дочерние строки без родителя, например платежи, ссылающиеся на несуществующий заказ. Использую LEFT JOIN и проверяю NULL на стороне родителя: `SELECT p.* FROM payments p LEFT JOIN orders o ON o.id = p.order_id WHERE o.id IS NULL` или `NOT EXISTS`. Обычно они указывают на отсутствующие внешние ключи или сломанную логику удаления.

**Подсказка для запоминания**  
LEFT JOIN … WHERE parent.id IS NULL.

**Типичная ловушка**  
Использовать NOT IN с подзапросом, который может содержать NULL: он ничего не вернёт.

**Уточняющие вопросы**
- Почему NOT IN может неожиданно вести себя с NULL?
- Что такое ограничение внешнего ключа?

### What is the difference between DELETE, TRUNCATE and DROP?

**English interview answer**  
DELETE removes selected rows (with WHERE), is logged per row, fires triggers and can be rolled back in a transaction. TRUNCATE removes all rows quickly, usually resets identity counters and has limited logging. DROP removes the whole table with its structure. In test data cleanup I use DELETE with a precise WHERE or recreate the test schema.

**Memory cue**  
DELETE rows, TRUNCATE all rows, DROP the table.

**Common trap**  
Running DELETE without WHERE on a shared environment.

**Possible follow-up questions**
- Can TRUNCATE be rolled back?
- How do you clean test data safely?

**Вопрос на русском**  
В чём разница между DELETE, TRUNCATE и DROP?

**Ответ на русском**  
DELETE удаляет выбранные строки (с WHERE), логируется построчно, запускает триггеры и может быть откачен в транзакции. TRUNCATE быстро удаляет все строки, обычно сбрасывает счётчики идентификаторов и имеет ограниченное логирование. DROP удаляет таблицу целиком вместе со структурой. При очистке тестовых данных я использую DELETE с точным WHERE или пересоздаю тестовую схему.

**Подсказка для запоминания**  
DELETE — строки, TRUNCATE — все строки, DROP — таблицу.

**Типичная ловушка**  
Запустить DELETE без WHERE на общем окружении.

**Уточняющие вопросы**
- Можно ли откатить TRUNCATE?
- Как безопасно очищать тестовые данные?

### What is a transaction and what does ACID mean?

**English interview answer**  
A transaction is a group of operations executed as one unit: either all are committed or all are rolled back. ACID: Atomicity (all or nothing), Consistency (constraints remain valid), Isolation (concurrent transactions do not see each other's partial work, depending on the isolation level), Durability (committed data survives crashes). For payments this guarantees, for example, that a debit and a credit happen together.

**Memory cue**  
All or nothing; commit or rollback.

**Common trap**  
Thinking isolation always means full serial execution.

**Possible follow-up questions**
- What are isolation levels?
- What are dirty reads and phantom reads?

**Вопрос на русском**  
Что такое транзакция и что означает ACID?

**Ответ на русском**  
Транзакция — это группа операций, выполняемых как единое целое: либо фиксируются все, либо откатываются все. ACID: Atomicity (всё или ничего), Consistency (ограничения остаются корректными), Isolation (параллельные транзакции не видят незавершённой работы друг друга, в зависимости от уровня изоляции), Durability (зафиксированные данные переживают сбои). Для платежей это гарантирует, например, что списание и зачисление происходят вместе.

**Подсказка для запоминания**  
Всё или ничего; commit или rollback.

**Типичная ловушка**  
Думать, что изоляция всегда означает полностью последовательное выполнение.

**Уточняющие вопросы**
- Что такое уровни изоляции?
- Что такое грязное чтение и фантомное чтение?

### What are transaction isolation levels at a high level?

**English interview answer**  
Read Uncommitted allows dirty reads. Read Committed (a common default) shows only committed data but allows non-repeatable reads. Repeatable Read keeps rows you read stable inside the transaction. Serializable behaves as if transactions ran one after another. Higher isolation means fewer anomalies but more locking or conflicts.

**Memory cue**  
Higher isolation = fewer anomalies, more contention.

**Common trap**  
Not knowing which anomaly each level prevents.

**Possible follow-up questions**
- What is a lost update?
- How would you test a race between two payments on one account?

**Вопрос на русском**  
Что такое уровни изоляции транзакций в общих чертах?

**Ответ на русском**  
Read Uncommitted допускает грязные чтения. Read Committed (частое значение по умолчанию) показывает только зафиксированные данные, но допускает неповторяющиеся чтения. Repeatable Read держит прочитанные внутри транзакции строки стабильными. Serializable ведёт себя так, как будто транзакции выполняются одна за другой. Более высокая изоляция даёт меньше аномалий, но больше блокировок или конфликтов.

**Подсказка для запоминания**  
Выше изоляция = меньше аномалий, больше конкуренции.

**Типичная ловушка**  
Не знать, какую аномалию предотвращает каждый уровень.

**Уточняющие вопросы**
- Что такое потерянное обновление (lost update)?
- Как бы вы тестировали гонку двух платежей на одном счёте?

### What is an index and why is it useful? What does it slow down?

**English interview answer**  
An index is a data structure (usually a B-tree) that lets the database find rows by a column without scanning the whole table, which speeds up WHERE, JOIN and ORDER BY. It slows down INSERT, UPDATE and DELETE because the index must be updated, and it uses storage. Too many or wrong indexes hurt; I check slow queries with EXPLAIN.

**Memory cue**  
Index = faster reads, slower writes.

**Common trap**  
Saying indexes always make the database faster.

**Possible follow-up questions**
- What is a composite index and does column order matter?
- What does EXPLAIN show?

**Вопрос на русском**  
Что такое индекс и чем он полезен? Что он замедляет?

**Ответ на русском**  
Индекс — структура данных (обычно B-дерево), которая позволяет базе находить строки по столбцу без сканирования всей таблицы; он ускоряет WHERE, JOIN и ORDER BY. Он замедляет INSERT, UPDATE и DELETE, потому что индекс нужно обновлять, и занимает место. Слишком много или неправильные индексы вредят; медленные запросы я проверяю через EXPLAIN.

**Подсказка для запоминания**  
Индекс = быстрее чтение, медленнее запись.

**Типичная ловушка**  
Говорить, что индексы всегда ускоряют базу.

**Уточняющие вопросы**
- Что такое составной индекс и важен ли порядок столбцов?
- Что показывает EXPLAIN?

### What is normalization at a high level?

**English interview answer**  
Normalization organizes data to reduce duplication and update anomalies: each fact is stored once, and tables are linked by keys. First normal form: atomic values; second: no partial dependency on a composite key; third: no dependency on non-key columns. Denormalization is sometimes done on purpose for read performance or reporting.

**Memory cue**  
Store each fact once.

**Common trap**  
Reciting normal forms without explaining why they matter.

**Possible follow-up questions**
- What anomalies does normalization prevent?
- When is denormalization reasonable?

**Вопрос на русском**  
Что такое нормализация в общих чертах?

**Ответ на русском**  
Нормализация организует данные так, чтобы уменьшить дублирование и аномалии обновления: каждый факт хранится один раз, а таблицы связаны ключами. Первая нормальная форма: атомарные значения; вторая: нет частичной зависимости от составного ключа; третья: нет зависимости от неключевых столбцов. Денормализацию иногда делают намеренно ради скорости чтения или отчётности.

**Подсказка для запоминания**  
Каждый факт хранится один раз.

**Типичная ловушка**  
Пересказывать нормальные формы, не объясняя, зачем они нужны.

**Уточняющие вопросы**
- Какие аномалии предотвращает нормализация?
- Когда денормализация оправданна?

### How do you prepare test data in a database?

**English interview answer**  
Preferably through the application API so business rules are applied. When direct DB setup is needed — large volumes or hard-to-reach states — I use SQL scripts or migrations, Testcontainers with a fresh database, or transactions that are rolled back after the test. Data has unique keys per test and is cleaned up.

**Memory cue**  
API first; DB inserts for volume or hard states.

**Common trap**  
Inserting rows directly and skipping fields that the app normally fills.

**Possible follow-up questions**
- What are the risks of inserting data directly into the DB?
- How does Testcontainers help?

**Вопрос на русском**  
Как вы готовите тестовые данные в базе данных?

**Ответ на русском**  
Предпочтительно через API приложения, чтобы применялись бизнес-правила. Когда нужна прямая подготовка в БД (большие объёмы или труднодостижимые состояния), использую SQL-скрипты или миграции, Testcontainers со свежей базой либо транзакции, откатываемые после теста. Данные имеют уникальные ключи на каждый тест и очищаются.

**Подсказка для запоминания**  
Сначала API; вставки в БД для объёма или трудных состояний.

**Типичная ловушка**  
Вставлять строки напрямую и пропускать поля, которые приложение обычно заполняет.

**Уточняющие вопросы**
- Каковы риски прямой вставки данных в БД?
- Чем помогает Testcontainers?

### How do you validate DB state after API operations without making tests brittle?

**English interview answer**  
I check only the fields that matter for the scenario — status, amount, foreign keys — through a small query helper or repository, not by comparing whole rows. When there is a public API to read the state, I prefer it and use DB checks for things the API does not expose, like audit records or internal statuses.

**Memory cue**  
Check what matters; prefer the API when it exposes the state.

**Common trap**  
Asserting on every column including timestamps and generated ids.

**Possible follow-up questions**
- How do you handle schema changes in tests?
- Should tests have write access to production-like DBs?

**Вопрос на русском**  
Как проверять состояние БД после API-операций, не делая тесты хрупкими?

**Ответ на русском**  
Я проверяю только поля, важные для сценария (статус, сумма, внешние ключи), через небольшой хелпер запросов или репозиторий, а не сравнивая строки целиком. Если есть публичный API для чтения состояния, предпочитаю его, а проверки в БД использую для того, чего API не раскрывает, например записей аудита или внутренних статусов.

**Подсказка для запоминания**  
Проверять то, что важно; предпочитать API, если он отдаёт состояние.

**Типичная ловушка**  
Проверять каждый столбец, включая временные метки и сгенерированные id.

**Уточняющие вопросы**
- Как вы справляетесь с изменениями схемы в тестах?
- Должны ли у тестов быть права на запись в БД, похожие на продакшен?

### What are common DB checks in test automation?

**English interview answer**  
Record created with correct values and status, no duplicates, correct relations and no orphans, audit or history rows written, correct rounding and currency of amounts, soft-delete flags, transaction rolled back on error with no partial data, and data migrations applied correctly.

**Memory cue**  
Created, correct, unique, related, audited, no partial writes.

**Common trap**  
Checking only that a row exists.

**Possible follow-up questions**
- How do you test a DB migration?
- How do you test rollback on failure?

**Вопрос на русском**  
Какие частые проверки БД бывают в автоматизации тестирования?

**Ответ на русском**  
Запись создана с правильными значениями и статусом, нет дубликатов, правильные связи и нет «сирот», записаны строки аудита или истории, корректные округление и валюта сумм, флаги мягкого удаления, транзакция откатывается при ошибке без частичных данных и миграции данных применены правильно.

**Подсказка для запоминания**  
Создано, верно, уникально, связано, аудируется, нет частичных записей.

**Типичная ловушка**  
Проверять только, что строка существует.

**Уточняющие вопросы**
- Как тестировать миграцию БД?
- Как тестировать откат при сбое?

### What is the difference between SQL and NoSQL databases?

**English interview answer**  
SQL databases (PostgreSQL, MySQL, SQL Server) have a fixed schema, relations, joins and strong transactions. NoSQL databases include document stores (MongoDB), key-value (Redis), wide-column (Cassandra) and search (Elasticsearch); they have flexible schemas and scale horizontally, often with weaker or tunable consistency. For testing I need to know the query language and consistency model of the store I check.

**Memory cue**  
SQL = schema + joins + ACID. NoSQL = flexible + scalable + tunable consistency.

**Common trap**  
Saying NoSQL has no schema at all — the schema moves into the application.

**Possible follow-up questions**
- How would you check data in MongoDB?
- What is Redis used for in your system?

**Вопрос на русском**  
В чём разница между SQL- и NoSQL-базами данных?

**Ответ на русском**  
SQL-базы (PostgreSQL, MySQL, SQL Server) имеют фиксированную схему, связи, соединения и сильные транзакции. NoSQL включает документные хранилища (MongoDB), ключ-значение (Redis), широкостолбцовые (Cassandra) и поисковые (Elasticsearch); у них гибкая схема и горизонтальное масштабирование, часто со слабой или настраиваемой согласованностью. Для тестирования мне нужно знать язык запросов и модель согласованности проверяемого хранилища.

**Подсказка для запоминания**  
SQL = схема + соединения + ACID. NoSQL = гибкость + масштабирование + настраиваемая согласованность.

**Типичная ловушка**  
Говорить, что в NoSQL схемы нет вообще: схема переезжает в приложение.

**Уточняющие вопросы**
- Как бы вы проверяли данные в MongoDB?
- Для чего в вашей системе используется Redis?

## Core 12. Git, CI/CD, Docker, Observability

**Tracks** csharp, java, python

### What is the difference between git merge and git rebase?

**English interview answer**  
Merge combines branches with a merge commit and keeps the real history. Rebase moves your commits on top of the target branch and rewrites them, giving a linear history. I rebase my own feature branch to keep it up to date, and never rebase shared branches that others have pulled, because it rewrites their history.

**Memory cue**  
Merge keeps history; rebase rewrites it — never on shared branches.

**Common trap**  
Force-pushing a rebased shared branch.

**Possible follow-up questions**
- What is a squash merge?
- What is cherry-pick?

**Вопрос на русском**  
В чём разница между `git merge` и `git rebase`?

**Ответ на русском**  
Merge объединяет ветки коммитом слияния и сохраняет реальную историю. Rebase переносит ваши коммиты поверх целевой ветки и переписывает их, давая линейную историю. Я делаю rebase своей feature-ветки, чтобы держать её актуальной, и никогда не делаю rebase общих веток, которые уже забрали другие, потому что это переписывает их историю.

**Подсказка для запоминания**  
Merge сохраняет историю; rebase переписывает её: никогда на общих ветках.

**Типичная ловушка**  
Сделать force-push перебазированной общей ветки.

**Уточняющие вопросы**
- Что такое squash merge?
- Что такое cherry-pick?

### How do you handle conflicts in Git and what is a pull request workflow?

**English interview answer**  
In a PR workflow I create a feature branch, commit small logical changes, push, open a pull request, CI runs tests, reviewers comment, I fix and then merge into main. On a conflict I update from main, open the conflicting files, understand both changes, resolve, run the tests locally and push. Small PRs reduce conflicts.

**Memory cue**  
Branch → PR → CI → review → merge. Conflict: understand both sides, run tests.

**Common trap**  
Resolving a conflict by blindly taking "mine".

**Possible follow-up questions**
- What makes a good commit message?
- How big should a PR be?

**Вопрос на русском**  
Как вы разрешаете конфликты в Git и что такое процесс работы через pull request?

**Ответ на русском**  
В процессе с PR я создаю feature-ветку, делаю небольшие логичные коммиты, пушу, открываю pull request, CI запускает тесты, ревьюеры комментируют, я исправляю и затем сливаю в main. При конфликте я обновляюсь из main, открываю конфликтующие файлы, понимаю оба изменения, разрешаю, запускаю тесты локально и пушу. Небольшие PR снижают число конфликтов.

**Подсказка для запоминания**  
Ветка → PR → CI → ревью → слияние. Конфликт: понять обе стороны, запустить тесты.

**Типичная ловушка**  
Разрешать конфликт, вслепую выбирая «моё».

**Уточняющие вопросы**
- Что делает сообщение коммита хорошим?
- Какого размера должен быть PR?

### What should be checked in a code review of test code?

**English interview answer**  
Correctness of the test (does it really check the requirement, can it fail), readability, independence and parallel safety, stable locators and no sleeps, proper data setup and cleanup, no duplication, meaningful assertion messages, no secrets, and that it runs green in CI. I give specific, kind comments and separate blocking issues from suggestions.

**Memory cue**  
Can it fail? Is it readable, independent, clean?

**Common trap**  
Approving a test that can never fail.

**Possible follow-up questions**
- How do you check that a test can fail?
- How do you handle disagreements in review?

**Вопрос на русском**  
Что нужно проверять при код-ревью тестового кода?

**Ответ на русском**  
Корректность теста (действительно ли он проверяет требование, может ли он упасть), читаемость, независимость и безопасность для параллельного запуска, стабильные локаторы и отсутствие `sleep`, правильные подготовку и очистку данных, отсутствие дублирования, осмысленные сообщения проверок, отсутствие секретов и то, что тест зелёный в CI. Я даю конкретные доброжелательные комментарии и отделяю блокирующие замечания от предложений.

**Подсказка для запоминания**  
Может ли упасть? Читаем, независим, чист?

**Типичная ловушка**  
Одобрить тест, который никогда не может упасть.

**Уточняющие вопросы**
- Как проверить, что тест может упасть?
- Как вы решаете разногласия на ревью?

### What are CI and CD?

**English interview answer**  
Continuous Integration means every change is merged often and automatically built and tested, so problems are found within minutes. Continuous Delivery means every validated build can be released to production at any time with a button; Continuous Deployment releases it automatically. Automated tests are the quality gates in this pipeline.

**Memory cue**  
CI = merge + build + test often. CD = always releasable.

**Common trap**  
Mixing up continuous delivery and continuous deployment.

**Possible follow-up questions**
- What are quality gates?
- What is a deployment pipeline?

**Вопрос на русском**  
Что такое CI и CD?

**Ответ на русском**  
Continuous Integration (непрерывная интеграция) означает, что каждое изменение часто сливается и автоматически собирается и тестируется, поэтому проблемы находятся за минуты. Continuous Delivery (непрерывная доставка) означает, что каждую проверенную сборку можно в любой момент выпустить в продакшен по кнопке; Continuous Deployment (непрерывное развёртывание) выпускает её автоматически. Автотесты в этом пайплайне — это quality gates.

**Подсказка для запоминания**  
CI = часто сливать + собирать + тестировать. CD = всегда готово к выпуску.

**Типичная ловушка**  
Путать continuous delivery и continuous deployment.

**Уточняющие вопросы**
- Что такое quality gates?
- Что такое пайплайн развёртывания?

### What should happen in a test automation CI pipeline?

**English interview answer**  
Checkout, build and static checks, unit tests, then deploy to a test environment or start services in Docker, run API smoke and contract tests, then API regression and a small UI suite, publish reports and artifacts (Allure, traces, logs), notify the team and block the merge if gates fail. Heavy suites run nightly or in parallel shards.

**Memory cue**  
Build → unit → deploy → smoke → regression → report → gate.

**Common trap**  
Pipelines where test failures do not block anything.

**Possible follow-up questions**
- How do you shard tests?
- Where do you store test reports?

**Вопрос на русском**  
Что должно происходить в CI-пайплайне автоматизации тестирования?

**Ответ на русском**  
Checkout, сборка и статические проверки, unit-тесты, затем деплой в тестовое окружение или запуск сервисов в Docker, запуск API smoke и контрактных тестов, затем API-регрессия и небольшой UI-набор, публикация отчётов и артефактов (Allure, трассировки, логи), уведомление команды и блокировка слияния, если ворота не пройдены. Тяжёлые наборы идут ночью или параллельными шардами.

**Подсказка для запоминания**  
Сборка → unit → деплой → smoke → регрессия → отчёт → ворота.

**Типичная ловушка**  
Пайплайны, где падения тестов ничего не блокируют.

**Уточняющие вопросы**
- Как шардировать тесты?
- Где вы храните отчёты тестов?

### How do you decide what runs on every commit versus nightly?

**English interview answer**  
On every commit or PR: fast, reliable checks — unit, contract, API smoke and tests for the changed area — within about 10–15 minutes. Nightly: full API regression, full UI suite, cross-browser, long data and performance tests. Before a release: the full set plus exploratory testing.

**Memory cue**  
PR = fast and reliable. Nightly = full and slow.

**Common trap**  
Making every PR wait for an hour-long UI suite.

**Possible follow-up questions**
- How do you select tests for the changed area?
- What happens when the nightly run fails?

**Вопрос на русском**  
Как вы решаете, что запускать на каждый коммит, а что ночью?

**Ответ на русском**  
На каждый коммит или PR: быстрые и надёжные проверки: unit, контрактные, API smoke и тесты затронутой области, примерно за 10–15 минут. Ночью: полная API-регрессия, полный UI-набор, кросс-браузерные, долгие и нагрузочные тесты. Перед релизом: полный набор плюс исследовательское тестирование.

**Подсказка для запоминания**  
PR = быстро и надёжно. Ночью = полно и медленно.

**Типичная ловушка**  
Заставить каждый PR ждать часовой UI-набор.

**Уточняющие вопросы**
- Как выбирать тесты для затронутой области?
- Что происходит, когда ночной запуск падает?

### How do you deal with flaky tests in CI?

**English interview answer**  
I make flakiness visible: track pass/fail history per test and tests that pass only on retry. A flaky test gets a ticket and an owner, is quarantined from blocking gates but still runs, and is fixed or deleted within an agreed time. Retries are limited and reported, never silent.

**Memory cue**  
Visible, owned, quarantined, fixed or deleted.

**Common trap**  
Silent automatic reruns until green.

**Possible follow-up questions**
- How do you detect flaky tests automatically?
- What is your quarantine policy?

**Вопрос на русском**  
Как вы справляетесь с нестабильными тестами в CI?

**Ответ на русском**  
Я делаю нестабильность видимой: отслеживаю историю прохождений и падений по каждому тесту и тесты, проходящие только с повтора. У нестабильного теста есть тикет и владелец, его выводят из блокирующих ворот в карантин, но он продолжает запускаться, и его исправляют или удаляют за согласованный срок. Повторы ограничены и отражаются в отчётах, а не скрыты.

**Подсказка для запоминания**  
Видимо, с владельцем, в карантине, исправить или удалить.

**Типичная ловушка**  
Тихие автоматические перезапуски до зелёного.

**Уточняющие вопросы**
- Как автоматически обнаруживать нестабильные тесты?
- Какова ваша политика карантина?

### What is Docker and why is it useful for testing?

**English interview answer**  
Docker packages an application with its dependencies into a container that runs the same everywhere. For testing it gives reproducible environments: databases, queues and mock servers started with docker-compose or Testcontainers, browsers for UI tests in containers, and the test runner itself in a container in CI, so "works on my machine" problems disappear.

**Memory cue**  
Same container everywhere = reproducible tests.

**Common trap**  
Saying Docker is a virtual machine.

**Possible follow-up questions**
- What is the difference between a container and a VM?
- What is docker-compose used for?

**Вопрос на русском**  
Что такое Docker и чем он полезен для тестирования?

**Ответ на русском**  
Docker упаковывает приложение с зависимостями в контейнер, который везде работает одинаково. Для тестирования он даёт воспроизводимые окружения: базы данных, очереди и мок-серверы, запускаемые через docker-compose или Testcontainers, браузеры для UI-тестов в контейнерах и сам тестовый раннер в контейнере в CI, поэтому проблемы «у меня работает» исчезают.

**Подсказка для запоминания**  
Один и тот же контейнер везде = воспроизводимые тесты.

**Типичная ловушка**  
Говорить, что Docker — это виртуальная машина.

**Уточняющие вопросы**
- В чём разница между контейнером и виртуальной машиной?
- Для чего используется docker-compose?

### What is the difference between a Docker image and a container?

**English interview answer**  
An image is a read-only template built from a Dockerfile in layers — the application and everything it needs. A container is a running instance of an image with its own writable layer, network and process. One image can run as many containers; data in a container is lost when it is removed unless volumes are used.

**Memory cue**  
Image = class. Container = object.

**Common trap**  
Expecting data written inside a container to survive its removal.

**Possible follow-up questions**
- What is a volume?
- What is a multi-stage build?

**Вопрос на русском**  
В чём разница между образом (image) и контейнером Docker?

**Ответ на русском**  
Образ — это шаблон только для чтения, собранный из Dockerfile слоями: приложение и всё, что ему нужно. Контейнер — запущенный экземпляр образа со своим записываемым слоем, сетью и процессом. Из одного образа можно запустить сколько угодно контейнеров; данные в контейнере теряются при его удалении, если не использовать тома (volumes).

**Подсказка для запоминания**  
Образ = класс. Контейнер = объект.

**Типичная ловушка**  
Ожидать, что данные, записанные внутри контейнера, переживут его удаление.

**Уточняющие вопросы**
- Что такое volume?
- Что такое многоэтапная сборка (multi-stage build)?

### What logs would you collect when tests fail and how do you debug "works locally, fails in CI"?

**English interview answer**  
I collect test logs with steps, API requests and responses, screenshots, traces and console logs, service logs for the time window (through the trace id), environment and build version, and container logs. For "works locally, fails in CI" I compare differences: environment variables and config, data, timing and resources (CI is slower, headless), browser and OS versions, parallelism, time zone and locale, network access and secrets. Then I reproduce with the CI Docker image locally.

**Memory cue**  
Diff the environments: config, data, timing, versions, parallel, timezone.

**Common trap**  
Rerunning until it passes and moving on.

**Possible follow-up questions**
- How do you run the CI container locally?
- How do time zones break tests?

**Вопрос на русском**  
Какие логи вы собираете при падении тестов и как отлаживать «локально работает, в CI падает»?

**Ответ на русском**  
Я собираю логи тестов с шагами, API-запросами и ответами, скриншоты, трассировки и логи консоли, логи сервисов за нужное окно времени (через trace id), версию окружения и сборки и логи контейнеров. При «локально работает, в CI падает» сравниваю различия: переменные окружения и конфигурацию, данные, тайминг и ресурсы (CI медленнее, headless), версии браузера и ОС, параллелизм, часовой пояс и локаль, доступ к сети и секреты. Затем воспроизвожу локально на Docker-образе CI.

**Подсказка для запоминания**  
Сравнить окружения: конфигурация, данные, тайминг, версии, параллельность, часовой пояс.

**Типичная ловушка**  
Перезапускать, пока не пройдёт, и идти дальше.

**Уточняющие вопросы**
- Как запустить контейнер CI локально?
- Как часовые пояса ломают тесты?

### What is observability and how do you use logs, metrics and traces in testing?

**English interview answer**  
Observability is the ability to understand the system's internal state from its outputs: logs (events with context), metrics (numbers over time — error rate, latency, throughput) and traces (a request's path through services). In testing I use Kibana or Grafana Loki to find logs by trace id, Grafana or Prometheus dashboards to check error rates and latency after a deployment, and Jaeger or Zipkin traces to see which service slowed down or failed.

**Memory cue**  
Logs = what happened, metrics = how much, traces = where.

**Common trap**  
Saying observability is the same as monitoring.

**Possible follow-up questions**
- How do you search logs in Kibana (KQL)?
- What is a correlation id?

**Вопрос на русском**  
Что такое observability (наблюдаемость) и как использовать логи, метрики и трассировки в тестировании?

**Ответ на русском**  
Наблюдаемость — это способность понимать внутреннее состояние системы по её выходным данным: логи (события с контекстом), метрики (числа во времени: доля ошибок, задержка, пропускная способность) и трассировки (путь запроса через сервисы). В тестировании я использую Kibana или Grafana Loki, чтобы находить логи по trace id, дашборды Grafana или Prometheus, чтобы проверять долю ошибок и задержку после деплоя, а трассировки Jaeger или Zipkin — чтобы увидеть, какой сервис замедлился или упал.

**Подсказка для запоминания**  
Логи = что случилось, метрики = сколько, трассировки = где.

**Типичная ловушка**  
Говорить, что наблюдаемость — то же самое, что мониторинг.

**Уточняющие вопросы**
- Как искать логи в Kibana (KQL)?
- Что такое correlation id?

### How do you use Kibana or another log tool to investigate a problem?

**English interview answer**  
I select the right index and time range, filter by service, environment, level (ERROR) and the correlation or trace id from the failing response, then read the log lines around the error, find the exception and stack trace, and follow the same trace id into other services. I save a link to the query and attach it to the bug.

**Memory cue**  
Time range → service → level → trace id → stack trace → next service.

**Common trap**  
Searching the whole day of logs by keyword without a time range or trace id.

**Possible follow-up questions**
- What is KQL?
- What would you do if there is no trace id?

**Вопрос на русском**  
Как вы используете Kibana или другой инструмент для логов, чтобы расследовать проблему?

**Ответ на русском**  
Я выбираю нужный индекс и диапазон времени, фильтрую по сервису, окружению, уровню (ERROR) и correlation или trace id из упавшего ответа, затем читаю строки логов вокруг ошибки, нахожу исключение и стек-трейс и прослеживаю тот же trace id в других сервисах. Ссылку на запрос я сохраняю и прикладываю к багу.

**Подсказка для запоминания**  
Диапазон времени → сервис → уровень → trace id → стек-трейс → следующий сервис.

**Типичная ловушка**  
Искать по ключевому слову во всех логах за день без диапазона времени и trace id.

**Уточняющие вопросы**
- Что такое KQL?
- Что делать, если trace id нет?

### What metrics would you track for automation health and how do you reduce CI feedback time?

**English interview answer**  
Metrics: pass rate, flaky rate, suite duration, time to triage a failure, number of bugs found by automation, and coverage of critical flows. To reduce feedback time: parallelize and shard, run tests by impacted area, move UI checks to API, reuse auth and data setup, cache dependencies and Docker layers, and fail fast on smoke.

**Memory cue**  
Measure duration and flakiness; parallelize and push down.

**Common trap**  
Measuring success by the number of tests.

**Possible follow-up questions**
- What is test impact analysis?
- How would you cut a 60-minute suite to 15?

**Вопрос на русском**  
Какие метрики вы отслеживаете для «здоровья» автоматизации и как сократить время обратной связи в CI?

**Ответ на русском**  
Метрики: доля прошедших тестов, доля нестабильных, длительность набора, время разбора падения, число багов, найденных автоматизацией, и покрытие критичных потоков. Чтобы сократить время обратной связи: распараллелить и шардировать, запускать тесты по затронутой области, переносить UI-проверки в API, переиспользовать авторизацию и подготовку данных, кешировать зависимости и слои Docker и падать быстро на smoke.

**Подсказка для запоминания**  
Измерять длительность и нестабильность; распараллеливать и опускать вниз.

**Типичная ловушка**  
Измерять успех количеством тестов.

**Уточняющие вопросы**
- Что такое анализ влияния изменений на тесты (test impact analysis)?
- Как бы вы сократили набор с 60 минут до 15?

### What are common CI anti-patterns?

**English interview answer**  
Ignored red builds, silent retries, long pipelines that block everyone, tests depending on a shared long-lived environment with manual data, secrets in the repo, no artifacts on failure, everything in one giant job, and nobody owning test failures.

**Memory cue**  
Red is normal = CI is dead.

**Common trap**  
Accepting "it's always red, just ignore it".

**Possible follow-up questions**
- How do you get the team to care about red builds?
- Who owns a failing test?

**Вопрос на русском**  
Какие частые антипаттерны CI бывают?

**Ответ на русском**  
Игнорируемые красные сборки, тихие повторы, длинные пайплайны, блокирующие всех, тесты, зависящие от общего долгоживущего окружения с данными, созданными вручную, секреты в репозитории, отсутствие артефактов при падении, всё в одной гигантской задаче и отсутствие владельца у падений тестов.

**Подсказка для запоминания**  
Красное — это норма = CI мёртв.

**Типичная ловушка**  
Принять «оно всегда красное, просто игнорируй».

**Уточняющие вопросы**
- Как заставить команду заботиться о красных сборках?
- Кто владеет падающим тестом?

### What are environments in the delivery process and how do they affect testing?

**English interview answer**  
Typical environments are local, dev, test or QA, staging (pre-prod, as close to production as possible) and production. Differences between them — config, data, versions of dependencies, feature flags, scale — are a common source of bugs and flaky tests. I keep environment config explicit and check the deployed version before testing.

**Memory cue**  
Know which version is deployed where before you test.

**Common trap**  
Testing on an environment without checking which build is deployed.

**Possible follow-up questions**
- What are feature flags and how do you test them?
- What do you test in production?

**Вопрос на русском**  
Какие окружения есть в процессе поставки и как они влияют на тестирование?

**Ответ на русском**  
Типичные окружения: локальное, dev, test или QA, staging (pre-prod, максимально близкое к продакшену) и production. Различия между ними (конфигурация, данные, версии зависимостей, feature flags, масштаб) — частый источник багов и нестабильных тестов. Я держу конфигурацию окружения явной и перед тестированием проверяю развёрнутую версию.

**Подсказка для запоминания**  
Знай, какая версия где развёрнута, прежде чем тестировать.

**Типичная ловушка**  
Тестировать на окружении, не проверив, какая сборка развёрнута.

**Уточняющие вопросы**
- Что такое feature flags и как их тестировать?
- Что вы тестируете в продакшене?

### How do you test feature flags?

**English interview answer**  
I test both states of the flag (on and off), the transition when the flag changes at runtime, targeting rules (per user, merchant or percentage), and the default when the flag service is unavailable. Tests control the flag explicitly through the flag service API or config, never depending on its current value.

**Memory cue**  
Both states + switch + targeting + fallback.

**Common trap**  
Tests that silently depend on the current flag value in the environment.

**Possible follow-up questions**
- How do you avoid testing every combination of flags?
- When should old flags be removed?

**Вопрос на русском**  
Как вы тестируете feature flags?

**Ответ на русском**  
Я тестирую оба состояния флага (включён и выключен), переход при изменении флага во время работы, правила таргетинга (по пользователю, мерчанту или проценту) и значение по умолчанию, когда сервис флагов недоступен. Тесты управляют флагом явно через API сервиса флагов или конфигурацию и никогда не зависят от его текущего значения.

**Подсказка для запоминания**  
Оба состояния + переключение + таргетинг + запасное значение.

**Типичная ловушка**  
Тесты, которые молча зависят от текущего значения флага в окружении.

**Уточняющие вопросы**
- Как не тестировать все комбинации флагов?
- Когда нужно удалять старые флаги?

## Core 13. Payments & Fintech Domain

**Tracks** csharp, java, python

### What is the lifecycle of a card payment?

**English interview answer**  
Authorization: the issuer checks the card and funds and reserves the amount. Capture: the merchant confirms the charge, either immediately (sale) or later, for example on shipping; an uncaptured authorization can be voided or expires. Clearing and settlement: money moves between banks through the card network to the acquirer and then to the merchant. After that a refund can return money, and a chargeback is a dispute initiated by the cardholder through the issuer.

**Memory cue**  
Auth → Capture/Void → Settlement → Refund/Chargeback.

**Common trap**  
Mixing up refund (merchant returns money) and chargeback (cardholder disputes).

**Possible follow-up questions**
- What is the difference between void and refund?
- What is a partial capture?

**Вопрос на русском**  
Каков жизненный цикл платежа по карте?

**Ответ на русском**  
Авторизация (authorization): эмитент проверяет карту и средства и резервирует сумму. Списание (capture): мерчант подтверждает списание сразу (продажа) или позже, например при отправке заказа; неподтверждённую авторизацию можно отменить (void), или она истечёт. Клиринг и расчёты (settlement): деньги движутся между банками через карточную сеть к эквайреру и затем к мерчанту. После этого возврат (refund) может вернуть деньги, а чарджбэк (chargeback) — это спор, который инициирует держатель карты через эмитента.

**Подсказка для запоминания**  
Авторизация → списание/отмена → расчёты → возврат/чарджбэк.

**Типичная ловушка**  
Путать возврат (мерчант возвращает деньги) и чарджбэк (держатель карты оспаривает).

**Уточняющие вопросы**
- В чём разница между void и refund?
- Что такое частичное списание (partial capture)?

### Who are the participants in card payments?

**English interview answer**  
The cardholder pays, the merchant sells, the payment gateway or PSP accepts and routes the payment, the acquirer is the merchant's bank, the card network (Visa, Mastercard) connects acquirers and issuers, and the issuer is the cardholder's bank that approves or declines. Knowing who returns which error helps to test decline scenarios correctly.

**Memory cue**  
Cardholder → Merchant → Gateway → Acquirer → Network → Issuer.

**Common trap**  
Thinking the gateway decides whether there is enough money.

**Possible follow-up questions**
- What is a decline code?
- What does a PSP do?

**Вопрос на русском**  
Кто участвует в платежах по картам?

**Ответ на русском**  
Держатель карты платит, мерчант продаёт, платёжный шлюз или PSP принимает и маршрутизирует платёж, эквайрер — банк мерчанта, карточная сеть (Visa, Mastercard) соединяет эквайреров и эмитентов, а эмитент — банк держателя карты, который одобряет или отклоняет. Знание того, кто возвращает какую ошибку, помогает правильно тестировать сценарии отказа.

**Подсказка для запоминания**  
Держатель → мерчант → шлюз → эквайрер → сеть → эмитент.

**Типичная ловушка**  
Думать, что шлюз решает, достаточно ли денег.

**Уточняющие вопросы**
- Что такое код отказа (decline code)?
- Что делает PSP?

### How do you test idempotency in payments?

**English interview answer**  
Every create-payment request carries an idempotency key. I send the same request twice with the same key — sequentially and in parallel — and check only one payment and one charge exist and both responses describe the same payment. Then the same key with a different body should be rejected, and a different key should create a new payment. I also test retries after a timeout, the most realistic double-charge scenario.

**Memory cue**  
Same key = same payment, one charge — even in parallel.

**Common trap**  
Testing only sequential repeats and not concurrent ones.

**Possible follow-up questions**
- How long should idempotency keys be stored?
- What should happen with the same key and a different amount?

**Вопрос на русском**  
Как тестировать идемпотентность в платежах?

**Ответ на русском**  
Каждый запрос на создание платежа несёт ключ идемпотентности. Я отправляю один и тот же запрос дважды с одним ключом, последовательно и параллельно, и проверяю, что существует только один платёж и одно списание, а оба ответа описывают один и тот же платёж. Затем тот же ключ с другим телом должен быть отклонён, а другой ключ должен создавать новый платёж. Также тестирую повторы после таймаута: это самый реалистичный сценарий двойного списания.

**Подсказка для запоминания**  
Один ключ = один платёж, одно списание, даже параллельно.

**Типичная ловушка**  
Тестировать только последовательные повторы и не тестировать одновременные.

**Уточняющие вопросы**
- Как долго нужно хранить ключи идемпотентности?
- Что должно произойти при том же ключе и другой сумме?

### Why should money not be stored in floating-point types and how do you test amounts?

**English interview answer**  
Binary floating point cannot represent values like 0.1 exactly, so sums and rounding drift. Money is stored as a decimal type or as an integer in minor units (cents), together with the currency. I test rounding rules (half-up, banker's), currencies with 0 decimals (JPY), 2 decimals (EUR) and 3 decimals (KWD, BHD), very small and very large amounts, currency conversion and that totals of parts equal the whole.

**Memory cue**  
Money = decimal or minor units + currency. Never double.

**Common trap**  
Assuming every currency has two decimal places.

**Possible follow-up questions**
- How would you test a split of 100 into three parts?
- What is banker's rounding?

**Вопрос на русском**  
Почему нельзя хранить деньги в типах с плавающей точкой и как тестировать суммы?

**Ответ на русском**  
Двоичная плавающая точка не может точно представить значения вроде 0,1, поэтому суммы и округление «плывут». Деньги хранят в десятичном типе или как целое число в минимальных единицах (центах) вместе с валютой. Я тестирую правила округления (half-up, банковское), валюты с 0 знаков (JPY), 2 знаками (EUR) и 3 знаками (KWD, BHD), очень маленькие и очень большие суммы, конвертацию валют и то, что сумма частей равна целому.

**Подсказка для запоминания**  
Деньги = decimal или минимальные единицы + валюта. Никогда double.

**Типичная ловушка**  
Считать, что у каждой валюты два знака после запятой.

**Уточняющие вопросы**
- Как бы вы тестировали разделение 100 на три части?
- Что такое банковское округление?

### What is 3-D Secure and how do you test it?

**English interview answer**  
3-D Secure is an extra authentication step by the issuer (one-time code, bank app approval); version 2 uses risk-based frictionless or challenge flows. It shifts chargeback liability for fraud to the issuer. In test environments providers give special test cards for frictionless success, challenge success, challenge failure, timeout and not enrolled. I check each outcome, the redirect or iframe flow, cancellation, and the final payment status.

**Memory cue**  
Frictionless vs challenge; test every outcome with provider test cards.

**Common trap**  
Testing only the success path of 3DS.

**Possible follow-up questions**
- What is liability shift?
- How do you automate a 3DS challenge iframe?

**Вопрос на русском**  
Что такое 3-D Secure и как его тестировать?

**Ответ на русском**  
3-D Secure — дополнительный шаг аутентификации со стороны эмитента (одноразовый код, подтверждение в приложении банка); версия 2 использует потоки на основе риска: без трения (frictionless) или с вызовом (challenge). Он переносит ответственность за мошеннические чарджбэки на эмитента. В тестовых окружениях провайдеры дают специальные тестовые карты для успеха без трения, успеха с вызовом, провала вызова, таймаута и «не подключена». Я проверяю каждый исход, поток с редиректом или iframe, отмену и итоговый статус платежа.

**Подсказка для запоминания**  
Frictionless или challenge; каждый исход проверяем тестовыми картами провайдера.

**Типичная ловушка**  
Тестировать только успешный путь 3DS.

**Уточняющие вопросы**
- Что такое перенос ответственности (liability shift)?
- Как автоматизировать iframe с вызовом 3DS?

### How do you test payment provider integrations safely?

**English interview answer**  
I use the provider's sandbox and its documented test cards and scenario triggers (special amounts or card numbers for decline, insufficient funds, fraud, timeout). For CI I stub the provider with WireMock to simulate errors, timeouts and webhooks deterministically. I never use real cards in tests and never run destructive tests in production; production checks are limited to monitoring and safe smoke with dedicated accounts.

**Memory cue**  
Sandbox for realism, stubs for determinism, never real cards.

**Common trap**  
Saying "we test with a real card for a small amount".

**Possible follow-up questions**
- How do you simulate a provider timeout?
- What do you check after a provider outage?

**Вопрос на русском**  
Как безопасно тестировать интеграции с платёжными провайдерами?

**Ответ на русском**  
Я использую песочницу провайдера и его документированные тестовые карты и триггеры сценариев (специальные суммы или номера карт для отказа, недостатка средств, мошенничества, таймаута). В CI я подменяю провайдера через WireMock, чтобы детерминированно имитировать ошибки, таймауты и вебхуки. Я никогда не использую реальные карты в тестах и никогда не запускаю разрушающие тесты в продакшене; проверки в продакшене ограничены мониторингом и безопасным smoke на выделенных аккаунтах.

**Подсказка для запоминания**  
Песочница для реалистичности, заглушки для детерминизма, никогда реальные карты.

**Типичная ловушка**  
Говорить «мы тестируем реальной картой на небольшую сумму».

**Уточняющие вопросы**
- Как имитировать таймаут провайдера?
- Что вы проверяете после сбоя провайдера?

### What is PCI DSS and what does it mean for testing?

**English interview answer**  
PCI DSS is the security standard for systems that store, process or transmit card data. For testing it means: never log or store full card numbers (PAN) or CVV, mask PAN (first six and last four digits at most), encrypt data in transit and at rest, use only test cards, keep test environments out of real card data scope, and check that logs, reports, URLs and error messages do not leak card data.

**Memory cue**  
No PAN or CVV in logs, URLs or reports.

**Common trap**  
Attaching full request logs with card data to CI reports.

**Possible follow-up questions**
- Where can card data leak in a system?
- What is tokenization?

**Вопрос на русском**  
Что такое PCI DSS и что он значит для тестирования?

**Ответ на русском**  
PCI DSS — стандарт безопасности для систем, которые хранят, обрабатывают или передают данные карт. Для тестирования это значит: никогда не логировать и не хранить полные номера карт (PAN) или CVV, маскировать PAN (максимум первые шесть и последние четыре цифры), шифровать данные при передаче и хранении, использовать только тестовые карты, держать тестовые окружения вне области реальных данных карт и проверять, что логи, отчёты, URL и сообщения об ошибках не раскрывают данные карт.

**Подсказка для запоминания**  
Никаких PAN и CVV в логах, URL и отчётах.

**Типичная ловушка**  
Прикладывать к отчётам CI полные логи запросов с данными карты.

**Уточняющие вопросы**
- Где в системе могут утечь данные карты?
- Что такое токенизация?

### How do you test refunds and chargebacks?

**English interview answer**  
Refunds: full and partial, several partials up to the captured amount, refund above the captured amount rejected, refund of an uncaptured or already refunded payment, currency and rounding, statuses and notifications, and the effect on merchant balance and reports. Chargebacks: incoming dispute notification creates a case, funds are held, evidence submission, won and lost outcomes, and correct balance and fee updates.

**Memory cue**  
Refund ≤ captured; chargeback = case + hold + outcome.

**Common trap**  
Not testing the sum of partial refunds against the captured amount.

**Possible follow-up questions**
- What is the difference between refund and reversal?
- How do chargebacks affect merchant balance?

**Вопрос на русском**  
Как тестировать возвраты и чарджбэки?

**Ответ на русском**  
Возвраты: полные и частичные, несколько частичных до суммы списания, возврат больше списанной суммы отклоняется, возврат неподтверждённого или уже возвращённого платежа, валюта и округление, статусы и уведомления, влияние на баланс мерчанта и отчёты. Чарджбэки: входящее уведомление о споре создаёт кейс, средства блокируются, подача доказательств, исходы «выиграно» и «проиграно» и корректное обновление баланса и комиссий.

**Подсказка для запоминания**  
Возврат ≤ списанного; чарджбэк = кейс + блокировка + исход.

**Типичная ловушка**  
Не проверять сумму частичных возвратов против списанной суммы.

**Уточняющие вопросы**
- В чём разница между refund и reversal?
- Как чарджбэки влияют на баланс мерчанта?

### What is reconciliation and how do you test it?

**English interview answer**  
Reconciliation compares our records with external sources — provider or bank settlement reports — to find mismatches in amount, currency, status or missing transactions. I test matching rules, tolerance for rounding, handling of missing or extra records, different time zones and cut-off times, duplicates, and that mismatches create clear reports or alerts.

**Memory cue**  
Ours vs theirs: amount, currency, status, missing, extra.

**Common trap**  
Ignoring time zone and cut-off time differences.

**Possible follow-up questions**
- What is a settlement file?
- How would you generate test data for reconciliation?

**Вопрос на русском**  
Что такое сверка (reconciliation) и как её тестировать?

**Ответ на русском**  
Сверка сравнивает наши записи с внешними источниками (отчётами расчётов провайдера или банка), чтобы найти расхождения по сумме, валюте, статусу или пропавшие транзакции. Я тестирую правила сопоставления, допуск на округление, обработку отсутствующих или лишних записей, разные часовые пояса и время закрытия дня, дубликаты и то, что расхождения создают понятные отчёты или оповещения.

**Подсказка для запоминания**  
Наше против их: сумма, валюта, статус, пропущено, лишнее.

**Типичная ловушка**  
Игнорировать различия часовых поясов и времени закрытия дня.

**Уточняющие вопросы**
- Что такое файл расчётов (settlement file)?
- Как бы вы генерировали тестовые данные для сверки?

### What payment statuses and transitions would you test?

**English interview answer**  
Typical statuses: created, pending, authorized, captured, settled, failed or declined, voided, refunded, partially refunded, chargeback. I test valid transitions, rejection of invalid ones (refund before capture, capture after void), behaviour on duplicate or out-of-order provider notifications, timeouts that leave a payment pending, and the final status consistency between our system and the provider.

**Memory cue**  
Valid moves, forbidden moves, duplicates, out-of-order, stuck pending.

**Common trap**  
Checking only the happy path created → captured.

**Possible follow-up questions**
- What should happen to a payment stuck in pending?
- How do you handle a late success after a timeout?

**Вопрос на русском**  
Какие статусы платежей и переходы между ними вы бы тестировали?

**Ответ на русском**  
Типичные статусы: created, pending, authorized, captured, settled, failed или declined, voided, refunded, partially refunded, chargeback. Я тестирую допустимые переходы, отклонение недопустимых (возврат до списания, списание после отмены), поведение при дублирующихся или пришедших не по порядку уведомлениях провайдера, таймауты, оставляющие платёж в pending, и согласованность итогового статуса между нашей системой и провайдером.

**Подсказка для запоминания**  
Допустимые переходы, запрещённые, дубликаты, не по порядку, застрявший pending.

**Типичная ловушка**  
Проверять только «счастливый путь» created → captured.

**Уточняющие вопросы**
- Что должно произойти с платежом, застрявшим в pending?
- Как обработать позднее подтверждение успеха после таймаута?

### What fraud and risk checks might a payment system have and how do you test them?

**English interview answer**  
Velocity limits (too many payments per card or IP in a time window), amount limits, blacklists, country or BIN rules, 3DS triggering on risk, and device fingerprinting. I test that each rule triggers at its threshold and not below, that whitelisted merchants or users bypass rules as designed, that decisions are logged with a reason, and that false positives can be reviewed.

**Memory cue**  
Threshold, threshold − 1, bypass, reason logged.

**Common trap**  
Testing only that a "fraud" payment is blocked, not that normal ones pass.

**Possible follow-up questions**
- What is a BIN?
- How do you test velocity rules without waiting for real time?

**Вопрос на русском**  
Какие проверки на мошенничество и риски могут быть в платёжной системе и как их тестировать?

**Ответ на русском**  
Лимиты скорости (слишком много платежей по карте или IP за период), лимиты сумм, чёрные списки, правила по стране или BIN, запуск 3DS по риску и отпечатки устройств. Я проверяю, что каждое правило срабатывает на пороге и не срабатывает ниже, что мерчанты или пользователи из белого списка обходят правила по замыслу, что решения логируются с причиной и что ложные срабатывания можно разобрать.

**Подсказка для запоминания**  
Порог, порог − 1, обход, причина в логе.

**Типичная ловушка**  
Проверять только, что «мошеннический» платёж заблокирован, но не то, что обычные проходят.

**Уточняющие вопросы**
- Что такое BIN?
- Как тестировать правила скорости, не дожидаясь реального времени?

### What should a QA engineer check for multi-currency payments?

**English interview answer**  
Correct currency codes (ISO 4217) and minor units, conversion rates and their source and timestamp, rounding on conversion, display formatting per locale, fees in the right currency, settlement currency vs transaction currency, and consistency of amounts across API, DB, reports and emails.

**Memory cue**  
ISO code, minor units, rate + timestamp, rounding, locale format.

**Common trap**  
Comparing formatted strings like "1,000.00" instead of numeric values.

**Possible follow-up questions**
- How do you test exchange rates that change daily?
- What is DCC?

**Вопрос на русском**  
Что QA-инженер должен проверять для мультивалютных платежей?

**Ответ на русском**  
Правильные коды валют (ISO 4217) и минимальные единицы, курсы конвертации, их источник и временную метку, округление при конвертации, форматирование для отображения по локали, комиссии в правильной валюте, валюту расчётов и валюту транзакции, а также согласованность сумм между API, БД, отчётами и письмами.

**Подсказка для запоминания**  
Код ISO, минимальные единицы, курс + временная метка, округление, формат по локали.

**Типичная ловушка**  
Сравнивать отформатированные строки вроде «1,000.00» вместо числовых значений.

**Уточняющие вопросы**
- Как тестировать курсы, которые меняются ежедневно?
- Что такое DCC?

## Core 14. Performance & Security Testing

**Tracks** csharp, java, python

### What is the difference between load, stress, spike, soak and scalability testing?

**English interview answer**  
Load testing checks behaviour at the expected normal and peak load. Stress testing goes beyond the limits to find the breaking point and see how the system fails and recovers. Spike testing applies sudden jumps in load. Soak or endurance testing keeps load for hours to find memory leaks and degradation. Scalability testing checks how performance changes when resources or instances are added.

**Memory cue**  
Load = expected. Stress = beyond. Spike = sudden. Soak = long.

**Common trap**  
Calling every performance test a "load test".

**Possible follow-up questions**
- How do you choose the target load?
- What do you look for in a soak test?

**Вопрос на русском**  
В чём разница между нагрузочным, стресс-, пиковым (spike), soak- и масштабируемым тестированием?

**Ответ на русском**  
Нагрузочное тестирование (load) проверяет поведение при ожидаемой обычной и пиковой нагрузке. Стресс-тестирование выходит за пределы, чтобы найти точку отказа и посмотреть, как система падает и восстанавливается. Spike-тестирование подаёт внезапные скачки нагрузки. Soak, или тест на выносливость, держит нагрузку часами, чтобы найти утечки памяти и деградацию. Тестирование масштабируемости проверяет, как меняется производительность при добавлении ресурсов или экземпляров.

**Подсказка для запоминания**  
Load = ожидаемое. Stress = сверх. Spike = внезапно. Soak = долго.

**Типичная ловушка**  
Называть любой тест производительности «нагрузочным».

**Уточняющие вопросы**
- Как выбрать целевую нагрузку?
- Что вы ищете в soak-тесте?

### Which performance metrics matter and why is the average misleading?

**English interview answer**  
Key metrics: throughput (requests per second), latency percentiles (p50, p95, p99), error rate, and resource usage (CPU, memory, DB connections, queue lag). The average hides tail latency: if 95% of requests take 100 ms and 5% take 5 seconds, the average looks fine while many users suffer. SLAs are usually defined on p95 or p99.

**Memory cue**  
Percentiles, not averages. Throughput + latency + errors + resources.

**Common trap**  
Reporting only the average response time.

**Possible follow-up questions**
- What is p99?
- What is the relationship between throughput and latency?

**Вопрос на русском**  
Какие метрики производительности важны и почему среднее значение вводит в заблуждение?

**Ответ на русском**  
Ключевые метрики: пропускная способность (запросов в секунду), перцентили задержки (p50, p95, p99), доля ошибок и использование ресурсов (CPU, память, подключения к БД, отставание очереди). Среднее скрывает «хвост» задержек: если 95% запросов занимают 100 мс, а 5% — 5 секунд, среднее выглядит нормально, хотя многие пользователи страдают. SLA обычно задают по p95 или p99.

**Подсказка для запоминания**  
Перцентили, а не среднее. Пропускная способность + задержка + ошибки + ресурсы.

**Типичная ловушка**  
Сообщать только среднее время ответа.

**Уточняющие вопросы**
- Что такое p99?
- Как связаны пропускная способность и задержка?

### Which tools would you use for performance testing and how would you start?

**English interview answer**  
Common tools: k6 (JavaScript scripts, good for CI), JMeter (GUI, widespread), Gatling (Scala/Java DSL), Locust (Python) and NBomber (.NET). I start by agreeing goals and SLAs, picking critical endpoints and realistic user scenarios and data, preparing a production-like environment and monitoring, then running a baseline, then load and stress, and comparing results between releases.

**Memory cue**  
Goals → scenarios → environment + monitoring → baseline → load → compare.

**Common trap**  
Running a load test against a tiny test environment and drawing production conclusions.

**Possible follow-up questions**
- How would you add a performance check to CI?
- How do you generate realistic test data for load?

**Вопрос на русском**  
Какие инструменты вы использовали бы для тестирования производительности и с чего бы начали?

**Ответ на русском**  
Распространённые инструменты: k6 (скрипты на JavaScript, хорош для CI), JMeter (с графическим интерфейсом, широко распространён), Gatling (DSL на Scala/Java), Locust (Python) и NBomber (.NET). Я начинаю с согласования целей и SLA, выбираю критичные эндпоинты и реалистичные пользовательские сценарии и данные, готовлю окружение, похожее на продакшен, и мониторинг, затем делаю базовый замер, потом нагрузочный и стресс-тесты и сравниваю результаты между релизами.

**Подсказка для запоминания**  
Цели → сценарии → окружение + мониторинг → базовый замер → нагрузка → сравнение.

**Типичная ловушка**  
Запустить нагрузочный тест на крошечном тестовом окружении и делать выводы о продакшене.

**Уточняющие вопросы**
- Как бы вы добавили проверку производительности в CI?
- Как генерировать реалистичные тестовые данные для нагрузки?

### How do you find the bottleneck when performance degrades?

**English interview answer**  
I correlate load test results with monitoring: which endpoint got slower, at what load; then CPU, memory and GC, DB slow queries and connection pool usage, thread pools, queue lag, external dependency latency and locks. Traces show which span takes the time. I change one thing at a time and re-measure.

**Memory cue**  
Correlate load with metrics and traces; change one thing at a time.

**Common trap**  
Guessing at the cause without data.

**Possible follow-up questions**
- What is a connection pool exhaustion?
- How do traces help find bottlenecks?

**Вопрос на русском**  
Как найти узкое место, когда производительность падает?

**Ответ на русском**  
Я сопоставляю результаты нагрузочного теста с мониторингом: какой эндпоинт замедлился и при какой нагрузке; затем CPU, память и GC, медленные запросы БД и использование пула соединений, пулы потоков, отставание очередей, задержку внешних зависимостей и блокировки. Трассировки показывают, какой span отнимает время. Я меняю что-то одно и заново измеряю.

**Подсказка для запоминания**  
Сопоставлять нагрузку с метриками и трассировками; менять одно за раз.

**Типичная ловушка**  
Гадать о причине без данных.

**Уточняющие вопросы**
- Что такое исчерпание пула соединений?
- Как трассировки помогают найти узкие места?

### What are the OWASP Top 10 and which issues can QA check?

**English interview answer**  
The OWASP Top 10 lists the most common web application risks, such as broken access control, cryptographic failures, injection, insecure design, security misconfiguration, vulnerable components, authentication failures, data integrity failures, logging and monitoring failures, and SSRF. QA can check access control (IDOR, role matrix), input validation and injection, auth and session handling, error messages that leak details, security headers, sensitive data in logs and responses, and dependency scan results.

**Memory cue**  
Access control first: change the id, change the role.

**Common trap**  
Thinking security testing is only for a separate pentest team.

**Possible follow-up questions**
- What is broken access control?
- Which security checks can be automated in CI?

**Вопрос на русском**  
Что такое OWASP Top 10 и какие проблемы может проверять QA?

**Ответ на русском**  
OWASP Top 10 — список самых распространённых рисков веб-приложений: нарушенный контроль доступа, криптографические сбои, инъекции, небезопасный дизайн, неверная конфигурация безопасности, уязвимые компоненты, сбои аутентификации, сбои целостности данных, сбои логирования и мониторинга и SSRF. QA может проверять контроль доступа (IDOR, матрица ролей), валидацию входных данных и инъекции, аутентификацию и работу с сессиями, сообщения об ошибках, раскрывающие детали, заголовки безопасности, чувствительные данные в логах и ответах и результаты сканирования зависимостей.

**Подсказка для запоминания**  
Сначала контроль доступа: сменить id, сменить роль.

**Типичная ловушка**  
Думать, что тестирование безопасности — дело только отдельной команды пентеста.

**Уточняющие вопросы**
- Что такое нарушенный контроль доступа (broken access control)?
- Какие проверки безопасности можно автоматизировать в CI?

### What are SQL injection and XSS and how do you test for them?

**English interview answer**  
SQL injection happens when user input is concatenated into a SQL query so it can change the query; the fix is parameterized queries. XSS happens when user input is rendered as HTML or JavaScript in a page; the fix is output encoding and a content security policy. I test with typical payloads like `' OR '1'='1` and `<script>alert(1)</script>` in fields, query params and headers, check that they are stored and shown as plain text, and use scanners like OWASP ZAP for broader coverage.

**Memory cue**  
Injection → parameters. XSS → encode output.

**Common trap**  
Testing only the UI fields and not API parameters and headers.

**Possible follow-up questions**
- What is stored vs reflected XSS?
- What is CSRF?

**Вопрос на русском**  
Что такое SQL-инъекция и XSS и как их тестировать?

**Ответ на русском**  
SQL-инъекция возникает, когда пользовательский ввод склеивается в SQL-запрос и может его изменить; исправление — параметризованные запросы. XSS возникает, когда пользовательский ввод отображается на странице как HTML или JavaScript; исправление — кодирование вывода и политика безопасности контента (CSP). Я тестирую типичными нагрузками вроде `' OR '1'='1` и `<script>alert(1)</script>` в полях, параметрах запроса и заголовках, проверяю, что они сохраняются и показываются как обычный текст, и использую сканеры вроде OWASP ZAP для более широкого покрытия.

**Подсказка для запоминания**  
Инъекция → параметры. XSS → кодировать вывод.

**Типичная ловушка**  
Тестировать только поля UI, а не параметры API и заголовки.

**Уточняющие вопросы**
- Чем отличаются stored и reflected XSS?
- Что такое CSRF?

### What is IDOR and how do you test authorization between users?

**English interview answer**  
IDOR (insecure direct object reference) is when an API returns or changes a resource just by its id without checking ownership — user A changes /payments/123 to /payments/124 and sees user B's payment. I test by creating resources as user A and accessing, updating and deleting them as user B and as other roles, for every endpoint with an id, and expect 403 or 404 without data leakage.

**Memory cue**  
Create as A, access as B.

**Common trap**  
Testing permissions only with one user.

**Possible follow-up questions**
- How would you automate an authorization matrix?
- Should the API return 403 or 404 here?

**Вопрос на русском**  
Что такое IDOR и как тестировать авторизацию между пользователями?

**Ответ на русском**  
IDOR (небезопасная прямая ссылка на объект) — это когда API возвращает или меняет ресурс только по id, не проверяя владельца: пользователь A меняет `/payments/123` на `/payments/124` и видит платёж пользователя B. Я тестирую так: создаю ресурсы от имени пользователя A и обращаюсь к ним, обновляю и удаляю от имени пользователя B и других ролей для каждого эндпоинта с id, ожидая 403 или 404 без утечки данных.

**Подсказка для запоминания**  
Создать от A, обратиться от B.

**Типичная ловушка**  
Тестировать права только одним пользователем.

**Уточняющие вопросы**
- Как бы вы автоматизировали матрицу авторизации?
- Должен ли здесь API вернуть 403 или 404?

### What security checks can be part of a CI pipeline?

**English interview answer**  
Static analysis (SAST), dependency vulnerability scanning (SCA — Dependabot, Snyk, OWASP Dependency-Check), secret scanning, container image scanning, dynamic scanning (DAST) with OWASP ZAP against a test environment, and automated authorization and negative security tests in the API suite.

**Memory cue**  
SAST, SCA, secrets, images, DAST, authZ tests.

**Common trap**  
Thinking a passing scanner means the app is secure.

**Possible follow-up questions**
- What is the difference between SAST and DAST?
- What do you do with a critical dependency vulnerability?

**Вопрос на русском**  
Какие проверки безопасности могут быть частью CI-пайплайна?

**Ответ на русском**  
Статический анализ (SAST), сканирование уязвимостей зависимостей (SCA: Dependabot, Snyk, OWASP Dependency-Check), поиск секретов, сканирование образов контейнеров, динамическое сканирование (DAST) через OWASP ZAP на тестовом окружении, а также автоматические тесты авторизации и негативные тесты безопасности в API-наборе.

**Подсказка для запоминания**  
SAST, SCA, секреты, образы, DAST, тесты авторизации.

**Типичная ловушка**  
Думать, что прошедший сканер означает безопасность приложения.

**Уточняющие вопросы**
- В чём разница между SAST и DAST?
- Что делать с критичной уязвимостью зависимости?

### How do you test sessions and logout?

**English interview answer**  
Check that the session or token expires after the configured time and after logout, that the old token cannot be reused, that session ids change after login (session fixation), cookies have HttpOnly, Secure and SameSite flags, concurrent sessions follow the rules, and password change or account lock invalidates existing sessions.

**Memory cue**  
Expire, revoke, rotate, flags.

**Common trap**  
Checking only that the UI shows the login page after logout.

**Possible follow-up questions**
- What is session fixation?
- How do you revoke a JWT?

**Вопрос на русском**  
Как тестировать сессии и выход из системы?

**Ответ на русском**  
Проверяю, что сессия или токен истекают по настроенному времени и после выхода, что старый токен нельзя использовать повторно, что id сессии меняется после входа (фиксация сессии), что у cookie есть флаги HttpOnly, Secure и SameSite, что параллельные сессии подчиняются правилам, а смена пароля или блокировка аккаунта делает существующие сессии недействительными.

**Подсказка для запоминания**  
Истечение, отзыв, ротация, флаги.

**Типичная ловушка**  
Проверять только, что после выхода UI показывает страницу входа.

**Уточняющие вопросы**
- Что такое фиксация сессии (session fixation)?
- Как отозвать JWT?

### What do you check in error messages and logs from a security point of view?

**English interview answer**  
Error responses must not expose stack traces, SQL, internal hostnames, framework versions or whether a username exists (for login and password reset). Logs must not contain passwords, tokens, card data or personal data in clear text, but must contain enough context — user id, trace id, action — for investigation.

**Memory cue**  
Errors reveal nothing internal; logs reveal nothing secret.

**Common trap**  
Returning "user not found" vs "wrong password", which allows user enumeration.

**Possible follow-up questions**
- What is user enumeration?
- How do you verify logs do not contain secrets?

**Вопрос на русском**  
Что вы проверяете в сообщениях об ошибках и логах с точки зрения безопасности?

**Ответ на русском**  
Ответы с ошибками не должны раскрывать стек-трейсы, SQL, внутренние имена хостов, версии фреймворков или то, существует ли имя пользователя (при входе и сбросе пароля). В логах не должно быть паролей, токенов, данных карт или персональных данных в открытом виде, но должно быть достаточно контекста (id пользователя, trace id, действие) для расследования.

**Подсказка для запоминания**  
Ошибки не раскрывают внутреннего; логи не раскрывают секретов.

**Типичная ловушка**  
Возвращать «пользователь не найден» и «неверный пароль» по-разному: это позволяет перебор пользователей.

**Уточняющие вопросы**
- Что такое перебор пользователей (user enumeration)?
- Как проверить, что в логах нет секретов?

## Core 15. Behavioral & Senior Mindset

**Tracks** csharp, java, python

### Tell me about yourself (self-presentation for a QA role).

**English interview answer**  
I keep it to about two minutes: current role and domain, main stack, two or three concrete achievements with numbers (for example, "moved 300 regression checks to API level and cut the run from 2 hours to 25 minutes"), what I enjoy, and why this company and role fit. I end with what I want to do next, connected to the job description.

**Memory cue**  
Role → stack → 2-3 wins with numbers → why you.

**Common trap**  
Retelling the whole CV in chronological order.

**Possible follow-up questions**
- What is your strongest technical skill?
- Why are you leaving your current job?

**Вопрос на русском**  
Расскажите о себе (самопрезентация для роли QA).

**Ответ на русском**  
Я укладываюсь примерно в две минуты: текущая роль и предметная область, основной стек, два-три конкретных достижения с цифрами (например, «перенёс 300 регрессионных проверок на уровень API и сократил прогон с 2 часов до 25 минут»), что мне нравится и почему мне подходят эта компания и роль. Заканчиваю тем, что хочу делать дальше, связав это с описанием вакансии.

**Подсказка для запоминания**  
Роль → стек → 2–3 победы с цифрами → почему вы.

**Типичная ловушка**  
Пересказывать всё резюме в хронологическом порядке.

**Уточняющие вопросы**
- Какой ваш самый сильный технический навык?
- Почему вы уходите с текущей работы?

### Tell me about a time you stabilized flaky tests.

**English interview answer**  
STAR: Situation — the nightly suite had around 15% flaky failures and nobody trusted it. Task — I owned stabilizing it. Action — I added tracking of failures per test, classified causes (waits, shared data, environment), replaced sleeps with condition waits, made test data unique per test and quarantined the rest with tickets. Result — flaky rate dropped below 2% in a month and the team started using the results for release decisions. Use your own real numbers.

**Memory cue**  
STAR + numbers + what you personally did.

**Common trap**  
Saying "we" all the time and never "I".

**Possible follow-up questions**
- What was the hardest flaky test?
- How did you prevent new flakiness?

**Вопрос на русском**  
Расскажите о случае, когда вы стабилизировали нестабильные тесты.

**Ответ на русском**  
Формат STAR: Ситуация — в ночном наборе было около 15% нестабильных падений, и никто ему не доверял. Задача — я отвечал за его стабилизацию. Действия — я добавил учёт падений по каждому тесту, классифицировал причины (ожидания, общие данные, окружение), заменил `sleep` на ожидания по условию, сделал тестовые данные уникальными на каждый тест, а остальное поместил в карантин с тикетами. Результат — доля нестабильных упала ниже 2% за месяц, и команда начала использовать результаты для решений о релизе. Подставьте свои реальные цифры.

**Подсказка для запоминания**  
STAR + цифры + что лично сделали вы.

**Типичная ловушка**  
Всё время говорить «мы» и ни разу «я».

**Уточняющие вопросы**
- Какой нестабильный тест был самым сложным?
- Как вы предотвращали новую нестабильность?

### Tell me about a difficult bug you helped isolate.

**English interview answer**  
Pick a bug that shows investigation skills: a rare issue that appeared only in certain conditions. Describe how you reproduced it, narrowed down the conditions (data, timing, environment), used logs, trace ids and DB queries, found the root cause together with developers, and what changed afterwards — a fix plus a regression test or monitoring.

**Memory cue**  
Reproduce → narrow → evidence → root cause → prevent.

**Common trap**  
Picking a trivial bug that anyone would find.

**Possible follow-up questions**
- How did you prove it was not a test problem?
- What did you learn from it?

**Вопрос на русском**  
Расскажите о сложном баге, который вы помогли локализовать.

**Ответ на русском**  
Выберите баг, показывающий навыки расследования: редкая проблема, появлявшаяся только при определённых условиях. Опишите, как вы воспроизвели её, сузили условия (данные, тайминг, окружение), использовали логи, trace id и запросы к БД, нашли корневую причину вместе с разработчиками и что изменилось после: исправление плюс регрессионный тест или мониторинг.

**Подсказка для запоминания**  
Воспроизвести → сузить → доказательства → корневая причина → предотвратить.

**Типичная ловушка**  
Выбрать тривиальный баг, который нашёл бы любой.

**Уточняющие вопросы**
- Как вы доказали, что это не проблема теста?
- Чему вы научились на этом случае?

### Tell me about a disagreement with a developer or in code review.

**English interview answer**  
Show that you disagree with arguments and data, not emotions. Example: a developer rejected a bug as "works as designed"; I clarified the requirement with the product owner, showed the user impact and a reproduction, and we agreed on a fix or a documented decision. Highlight listening, a shared goal and the outcome.

**Memory cue**  
Data + shared goal + agreed outcome.

**Common trap**  
Telling a story where you were simply right and the developer was wrong.

**Possible follow-up questions**
- What would you do if you still disagreed?
- Have you ever changed your mind after a discussion?

**Вопрос на русском**  
Расскажите о разногласии с разработчиком или на код-ревью.

**Ответ на русском**  
Покажите, что вы не соглашаетесь с аргументами и данными, а не с эмоциями. Пример: разработчик отклонил баг как «работает по дизайну»; я уточнил требование у владельца продукта, показал влияние на пользователя и воспроизведение, и мы договорились об исправлении или задокументированном решении. Подчеркните умение слушать, общую цель и результат.

**Подсказка для запоминания**  
Данные + общая цель + согласованный итог.

**Типичная ловушка**  
Рассказать историю, где вы просто были правы, а разработчик ошибался.

**Уточняющие вопросы**
- Что вы сделаете, если всё равно не согласны?
- Менялось ли у вас мнение после обсуждения?

### Tell me about a time you had to prioritize under pressure or almost missed a deadline.

**English interview answer**  
Describe the situation (release date fixed, scope larger than time), how you assessed risk, focused testing on critical areas, communicated early what would not be covered, automated or parallelized what you could, and the result. Mention what you would do differently next time, like involving QA earlier.

**Memory cue**  
Risk-based focus + early communication.

**Common trap**  
Saying you just worked overtime until it was done.

**Possible follow-up questions**
- What did you decide not to test?
- How did stakeholders react?

**Вопрос на русском**  
Расскажите о случае, когда вам пришлось расставлять приоритеты под давлением или вы чуть не сорвали срок.

**Ответ на русском**  
Опишите ситуацию (дата релиза зафиксирована, объём больше времени), как вы оценили риск, сфокусировали тестирование на критичных областях, заранее сообщили, что не будет покрыто, автоматизировали или распараллелили, что смогли, и результат. Упомяните, что сделали бы иначе в следующий раз, например привлекли бы QA раньше.

**Подсказка для запоминания**  
Фокус на рисках + раннее информирование.

**Типичная ловушка**  
Говорить, что вы просто работали сверхурочно, пока не закончили.

**Уточняющие вопросы**
- Что вы решили не тестировать?
- Как отреагировали заинтересованные стороны?

### Tell me about a time you improved a test framework or reduced CI duration.

**English interview answer**  
Describe the pain (slow or unstable suite), the options you considered, what you changed (parallelism, API setup instead of UI, test selection by impact, better waits or data builders), how you rolled it out without breaking the team, and measurable results — duration, flaky rate or time saved per week.

**Memory cue**  
Pain → change → rollout → numbers.

**Common trap**  
Describing technology without any result.

**Possible follow-up questions**
- What would you improve next?
- How did you get buy-in from the team?

**Вопрос на русском**  
Расскажите о случае, когда вы улучшили тестовый фреймворк или сократили длительность CI.

**Ответ на русском**  
Опишите проблему (медленный или нестабильный набор), варианты, которые вы рассматривали, что изменили (параллелизм, подготовку через API вместо UI, выбор тестов по влиянию, лучшие ожидания или билдеры данных), как внедрили изменение, не сломав работу команды, и измеримые результаты: длительность, доля нестабильных тестов или сэкономленное время в неделю.

**Подсказка для запоминания**  
Боль → изменение → внедрение → цифры.

**Типичная ловушка**  
Описывать технологии без какого-либо результата.

**Уточняющие вопросы**
- Что бы вы улучшили дальше?
- Как вы получили поддержку команды?

### Tell me about a time you introduced better logging or observability for tests.

**English interview answer**  
For example: failures were hard to analyze, so I added request and response logging with masking, trace ids in reports, screenshots and traces on failure, and links from the report to Kibana. Triage time went down and developers started fixing bugs directly from reports.

**Memory cue**  
Faster triage = better logging.

**Common trap**  
Only saying "I added Allure".

**Possible follow-up questions**
- What did developers say about it?
- What did you mask in logs?

**Вопрос на русском**  
Расскажите о случае, когда вы внедрили лучшее логирование или наблюдаемость для тестов.

**Ответ на русском**  
Например: падения было трудно анализировать, поэтому я добавил логирование запросов и ответов с маскированием, trace id в отчётах, скриншоты и трассировки при падении и ссылки из отчёта на Kibana. Время разбора сократилось, а разработчики начали исправлять баги прямо по отчётам.

**Подсказка для запоминания**  
Быстрее разбор = лучше логирование.

**Типичная ловушка**  
Говорить только «я добавил Allure».

**Уточняющие вопросы**
- Что сказали разработчики?
- Что вы маскировали в логах?

### Tell me about a time you mentored someone or onboarded a new QA engineer.

**English interview answer**  
Describe how you prepared: documentation or a short guide to the framework, a first small task with a clear result, pairing sessions, code reviews with explanations, and regular check-ins. Mention the outcome — the person started writing independent tests within a couple of weeks.

**Memory cue**  
Guide + first task + pairing + reviews.

**Common trap**  
Saying "I just answered questions when asked".

**Possible follow-up questions**
- What is the most common mistake of new automation engineers?
- How do you give feedback?

**Вопрос на русском**  
Расскажите о случае, когда вы наставляли кого-то или вводили в работу нового QA-инженера.

**Ответ на русском**  
Опишите, как вы готовились: документация или короткое руководство по фреймворку, первая небольшая задача с понятным результатом, парные сессии, код-ревью с объяснениями и регулярные созвоны. Упомяните итог: человек начал писать самостоятельные тесты за пару недель.

**Подсказка для запоминания**  
Руководство + первая задача + парная работа + ревью.

**Типичная ловушка**  
Говорить «я просто отвечал на вопросы, когда спрашивали».

**Уточняющие вопросы**
- Какая самая частая ошибка у новых инженеров по автоматизации?
- Как вы даёте обратную связь?

### Tell me about a time you pushed back on a bad automation idea.

**English interview answer**  
Example: management wanted to automate all manual test cases through the UI. I showed data — estimated maintenance cost, expected flakiness and run time — and proposed an alternative: automate critical flows through the API, a small UI smoke, and keep exploratory testing manual. We agreed on a pilot and measured results.

**Memory cue**  
Say no with data and an alternative.

**Common trap**  
Just refusing without proposing anything.

**Possible follow-up questions**
- How do you convince managers?
- What if they insisted anyway?

**Вопрос на русском**  
Расскажите о случае, когда вы возразили против плохой идеи по автоматизации.

**Ответ на русском**  
Пример: руководство хотело автоматизировать все ручные тест-кейсы через UI. Я показал данные: оценку стоимости поддержки, ожидаемую нестабильность и время прогона, и предложил альтернативу: автоматизировать критичные потоки через API, сделать небольшой UI smoke и оставить исследовательское тестирование ручным. Мы договорились о пилоте и измерили результаты.

**Подсказка для запоминания**  
Говорить «нет» с данными и альтернативой.

**Типичная ловушка**  
Просто отказаться, ничего не предложив.

**Уточняющие вопросы**
- Как вы убеждаете менеджеров?
- Что, если они всё равно настаивали?

### How do you decide between UI and API coverage?

**English interview answer**  
If the risk is in business logic, validation or data, I test it at API level — faster, more stable, easier to cover combinations. If the risk is in the user journey, rendering, client-side logic or integration of frontend and backend, I need a UI test. Usually one UI test per critical journey and many API tests underneath.

**Memory cue**  
Logic → API. Journey → UI.

**Common trap**  
Duplicating the same checks at both levels.

**Possible follow-up questions**
- Give an example of a check that must be in UI.
- How do you avoid duplication?

**Вопрос на русском**  
Как вы решаете, что покрывать на уровне UI, а что на уровне API?

**Ответ на русском**  
Если риск в бизнес-логике, валидации или данных, я тестирую это на уровне API: быстрее, стабильнее, проще покрыть комбинации. Если риск в пользовательском пути, отрисовке, клиентской логике или интеграции фронтенда и бэкенда, нужен UI-тест. Обычно один UI-тест на каждый критичный путь и много API-тестов под ним.

**Подсказка для запоминания**  
Логика → API. Путь → UI.

**Типичная ловушка**  
Дублировать одни и те же проверки на обоих уровнях.

**Уточняющие вопросы**
- Приведите пример проверки, которая обязательно должна быть в UI.
- Как избежать дублирования?

### How do you communicate quality risks to stakeholders?

**English interview answer**  
I translate technical findings into business impact: what can go wrong, how likely, who is affected and what it costs. I give a clear status — what was tested, what was not, open bugs by severity — and options with trade-offs (release with known issue plus monitoring, delay, feature flag off). The decision is theirs, but they make it with full information.

**Memory cue**  
Impact + likelihood + options; they decide.

**Common trap**  
Saying "it's not ready" without explaining the impact.

**Possible follow-up questions**
- How do you report test status to non-technical people?
- What do you do if they release anyway?

**Вопрос на русском**  
Как вы сообщаете о рисках качества заинтересованным сторонам?

**Ответ на русском**  
Я перевожу технические находки на язык влияния на бизнес: что может пойти не так, насколько вероятно, кого затронет и сколько это стоит. Даю чёткий статус: что протестировано, что нет, открытые баги по серьёзности, и варианты с компромиссами (выпустить с известной проблемой и мониторингом, отложить, выключить feature flag). Решение остаётся за ними, но они принимают его, располагая полной информацией.

**Подсказка для запоминания**  
Влияние + вероятность + варианты; решают они.

**Типичная ловушка**  
Говорить «не готово», не объяснив влияние.

**Уточняющие вопросы**
- Как вы докладываете о статусе тестирования нетехническим людям?
- Что вы делаете, если всё равно выпустили?

### How do you handle unstable test environments?

**English interview answer**  
I make environment problems visible: health checks before the run, separate classification of environment failures in reports, and data on how much time it costs. Then I push for fixes: containerized dependencies, stubs for unstable third parties, dedicated or ephemeral environments, and an environment owner. Meanwhile tests fail fast with a clear "environment unavailable" message.

**Memory cue**  
Health check, classify, measure, fix the root.

**Common trap**  
Accepting a broken environment as normal.

**Possible follow-up questions**
- What is an ephemeral environment?
- How do you prove the environment costs time?

**Вопрос на русском**  
Как вы справляетесь с нестабильными тестовыми окружениями?

**Ответ на русском**  
Я делаю проблемы окружения видимыми: проверки работоспособности перед запуском, отдельная классификация падений окружения в отчётах и данные о том, сколько времени это стоит. Затем добиваюсь исправлений: контейнеризованные зависимости, заглушки для нестабильных сторонних сервисов, выделенные или эфемерные окружения и владелец окружения. Пока этого нет, тесты падают быстро с понятным сообщением «окружение недоступно».

**Подсказка для запоминания**  
Health check, классифицировать, измерять, чинить корень.

**Типичная ловушка**  
Принимать сломанное окружение как норму.

**Уточняющие вопросы**
- Что такое эфемерное окружение?
- Как доказать, что окружение стоит времени?

### How do you separate product bugs from test framework issues and classify failures?

**English interview answer**  
I classify every failure as product bug, test bug, environment or data, and known flaky. Evidence decides: logs, traces, manual reproduction and whether the API response is wrong. Reports show these categories so the team sees where problems come from, and each category has an owner and a process.

**Memory cue**  
Product / test / environment / flaky — with evidence.

**Common trap**  
Treating every red test as a product bug or every one as flaky.

**Possible follow-up questions**
- How do you automate failure classification?
- Who fixes environment failures?

**Вопрос на русском**  
Как отделять баги продукта от проблем тестового фреймворка и классифицировать падения?

**Ответ на русском**  
Я классифицирую каждое падение как баг продукта, баг теста, окружение или данные и известный нестабильный тест. Решают доказательства: логи, трассировки, ручное воспроизведение и то, неверен ли ответ API. Отчёты показывают эти категории, чтобы команда видела, откуда берутся проблемы, и у каждой категории есть владелец и процесс.

**Подсказка для запоминания**  
Продукт / тест / окружение / нестабильный: с доказательствами.

**Типичная ловушка**  
Считать каждый красный тест багом продукта или каждый — нестабильным.

**Уточняющие вопросы**
- Как автоматизировать классификацию падений?
- Кто чинит падения окружения?

### What does "good quality test code" mean to you?

**English interview answer**  
Readable like a specification, independent and repeatable, fast, gives a clear failure message, tests one behaviour, has no hard-coded environment data, follows the same standards as production code (reviews, linters, no duplication), and is easy to change when the product changes.

**Memory cue**  
Readable, independent, fast, clear failures, maintainable.

**Common trap**  
Thinking test code can be lower quality than production code.

**Possible follow-up questions**
- How do you enforce standards in test code?
- What is a test smell?

**Вопрос на русском**  
Что для вас значит «качественный тестовый код»?

**Ответ на русском**  
Читается как спецификация, независим и повторяем, быстр, даёт понятное сообщение при падении, проверяет одно поведение, не содержит зашитых данных окружения, следует тем же стандартам, что и продакшен-код (ревью, линтеры, никакого дублирования), и легко меняется, когда меняется продукт.

**Подсказка для запоминания**  
Читаемый, независимый, быстрый, понятные падения, поддерживаемый.

**Типичная ловушка**  
Думать, что тестовый код может быть хуже по качеству, чем продакшен-код.

**Уточняющие вопросы**
- Как обеспечивать соблюдение стандартов в тестовом коде?
- Что такое test smell?

### How do you balance speed and reliability of testing?

**English interview answer**  
I make the fast checks reliable first, because a fast but flaky suite is useless. Then I speed up with parallelism, API setup and pushing checks down. For releases I agree on the risk level with the team: critical paths are always fully tested, lower-risk areas can rely on automated regression and monitoring.

**Memory cue**  
Reliable first, then fast.

**Common trap**  
Choosing speed and accepting flaky results.

**Possible follow-up questions**
- What would you cut to release faster?
- How do you measure reliability?

**Вопрос на русском**  
Как вы балансируете скорость и надёжность тестирования?

**Ответ на русском**  
Сначала я делаю надёжными быстрые проверки, потому что быстрый, но нестабильный набор бесполезен. Затем ускоряю параллелизмом, подготовкой через API и опусканием проверок вниз. Для релизов согласую уровень риска с командой: критичные пути всегда тестируются полностью, области с меньшим риском могут опираться на автоматическую регрессию и мониторинг.

**Подсказка для запоминания**  
Сначала надёжно, потом быстро.

**Типичная ловушка**  
Выбрать скорость и смириться с нестабильными результатами.

**Уточняющие вопросы**
- Что бы вы урезали, чтобы выпустить быстрее?
- Как измерять надёжность?

### What makes a strong Middle versus Senior QA Automation engineer?

**English interview answer**  
A middle engineer independently writes and maintains good tests in an existing framework, debugs failures and knows the tools well. A senior engineer designs the framework and test strategy, chooses tools with trade-offs, improves CI and quality processes, mentors others, influences developers and product on testability and risk, and measures results.

**Memory cue**  
Middle executes well; Senior designs, decides and influences.

**Common trap**  
Defining seniority only by years of experience.

**Possible follow-up questions**
- Which senior skills do you already have?
- What are you working on to grow?

**Вопрос на русском**  
Что отличает сильного Middle от Senior QA Automation инженера?

**Ответ на русском**  
Middle-инженер самостоятельно пишет и поддерживает хорошие тесты в существующем фреймворке, разбирает падения и хорошо знает инструменты. Senior-инженер проектирует фреймворк и тестовую стратегию, выбирает инструменты, понимая компромиссы, улучшает CI и процессы качества, наставляет других, влияет на разработчиков и продукт в вопросах тестируемости и рисков и измеряет результаты.

**Подсказка для запоминания**  
Middle хорошо исполняет; Senior проектирует, решает и влияет.

**Типичная ловушка**  
Определять уровень только годами опыта.

**Уточняющие вопросы**
- Какие навыки Senior у вас уже есть?
- Над чем вы работаете, чтобы расти?

### What questions would you ask the interviewer at the end?

**English interview answer**  
Good questions show interest in quality and the team: How is QA organized — embedded in teams or separate? What is the ratio of QA to developers? How do tests run in CI and who owns failures? What is the biggest quality problem right now? What would success look like for me after three and six months? How are releases done?

**Memory cue**  
Ask about team, CI, biggest problem, success criteria.

**Common trap**  
Having no questions, or asking only about vacation days.

**Possible follow-up questions**
- What would make you decline an offer?
- How do you evaluate a team's quality culture?

**Вопрос на русском**  
Какие вопросы вы задали бы интервьюеру в конце?

**Ответ на русском**  
Хорошие вопросы показывают интерес к качеству и команде: как организован QA: встроен в команды или отдельный? Каково соотношение QA и разработчиков? Как тесты запускаются в CI и кто отвечает за падения? Какая самая большая проблема качества сейчас? Как выглядел бы мой успех через три и шесть месяцев? Как делаются релизы?

**Подсказка для запоминания**  
Спросить про команду, CI, главную проблему, критерии успеха.

**Типичная ловушка**  
Не иметь вопросов или спрашивать только про отпуск.

**Уточняющие вопросы**
- Что заставило бы вас отказаться от оффера?
- Как вы оцениваете культуру качества в команде?

### Why do you want to work in payments or fintech?

**English interview answer**  
Connect your experience and interest: in payments, quality directly affects money and trust, so testing is critical and technically interesting — idempotency, integrations with banks and providers, security, reconciliation. Mention relevant experience (for example, banking or cashback systems) and what you want to learn.

**Memory cue**  
Money + trust + complex integrations + my experience.

**Common trap**  
A generic answer that fits any company.

**Possible follow-up questions**
- What was the most interesting fintech problem you tested?
- What do you know about our product?

**Вопрос на русском**  
Почему вы хотите работать в платежах или финтехе?

**Ответ на русском**  
Свяжите свой опыт и интерес: в платежах качество напрямую влияет на деньги и доверие, поэтому тестирование здесь критично и технически интересно: идемпотентность, интеграции с банками и провайдерами, безопасность, сверка. Упомяните релевантный опыт (например, банковские системы или системы кешбэка) и то, чему хотите научиться.

**Подсказка для запоминания**  
Деньги + доверие + сложные интеграции + мой опыт.

**Типичная ловушка**  
Общий ответ, подходящий для любой компании.

**Уточняющие вопросы**
- Какая самая интересная финтех-проблема была в ваших тестах?
- Что вы знаете о нашем продукте?

### What is your biggest framework design lesson?

**English interview answer**  
For example: "Design for change and debugging, not for elegance". Frameworks fail when they hide too much magic, so I keep layers simple, logs rich and tests readable, and I add abstractions only when they remove real duplication or pain. Share a concrete moment that taught you this.

**Memory cue**  
Simple layers, rich logs, abstraction on real pain.

**Common trap**  
Giving a generic principle without a story.

**Possible follow-up questions**
- What would you do differently in your last framework?
- What is the worst framework decision you have seen?

**Вопрос на русском**  
Какой ваш главный урок по проектированию фреймворка?

**Ответ на русском**  
Например: «проектируй под изменения и отладку, а не ради изящества». Фреймворки проваливаются, когда прячут слишком много «магии», поэтому я держу слои простыми, логи богатыми, а тесты читаемыми, и добавляю абстракции только тогда, когда они убирают реальное дублирование или боль. Приведите конкретный момент, который вас этому научил.

**Подсказка для запоминания**  
Простые слои, богатые логи, абстракция при реальной боли.

**Типичная ловушка**  
Назвать общий принцип без истории.

**Уточняющие вопросы**
- Что бы вы сделали иначе в своём последнем фреймворке?
- Какое худшее решение по фреймворку вы видели?
