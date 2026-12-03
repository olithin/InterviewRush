# Full Stack QA Automation — Core (language-agnostic)

Format for each question:
- English interview answer
- Простое объяснение на русском
- Memory cue
- Common trap
- Possible follow-up questions

`**Tracks**` under a block heading sets the coach tracks (csharp, java, python, oop) for every question in the block.

## Core 01. Testing Theory & Test Design

**Tracks** csharp, java, python

### What are test levels and test types?

**English interview answer**  
Test levels describe where in the system we test: unit, integration (component/contract), system (end-to-end) and acceptance. Test types describe what we check: functional, non-functional (performance, security, usability, accessibility), and change-related (regression, retest, smoke). A type can be run at any level — for example, performance can be checked for one API endpoint or for a whole user journey.

**Простое объяснение на русском**  
Уровни — это «где» тестируем: unit, интеграция, система, приёмка. Типы — это «что» проверяем: функциональность, нагрузку, безопасность, регресс. Это две разные оси, их нельзя смешивать.

**Memory cue**  
Levels = where (unit → acceptance). Types = what (functional / non-functional / change-related).

**Common trap**  
Listing "smoke, regression, unit" as one list — mixing levels and types shows weak fundamentals.

**Possible follow-up questions**
- Which level gives the fastest feedback?
- Where does contract testing fit?

### What is the test pyramid and how does it apply to a full stack product?

**English interview answer**  
The pyramid says to have many fast, cheap unit tests, fewer integration/API tests, and only a small number of slow end-to-end UI tests. For a full stack product I put most business-rule checks at API and service level, use contract tests between services, and keep UI tests for a few critical user journeys like login and payment. The goal is fast, stable feedback with the right risk coverage, not a fixed ratio.

**Простое объяснение на русском**  
Много быстрых unit и API-тестов, мало медленных UI. Бизнес-логику проверяем через API, а UI — только ключевые сценарии. Пропорция — не догма, главное — быстрая и стабильная обратная связь.

**Memory cue**  
Wide bottom (unit/API), thin top (UI). Push checks down.

**Common trap**  
The "ice cream cone" — hundreds of UI tests and almost no API tests — is slow and flaky; do not describe it as a good strategy.

**Possible follow-up questions**
- What is the testing trophy?
- Which checks would you never put in UI tests?

### Explain equivalence partitioning and boundary value analysis with an example.

**English interview answer**  
Equivalence partitioning splits inputs into groups that the system should treat the same way, so one value per group is enough. Boundary value analysis tests the edges of those groups, because off-by-one bugs live there. For a transfer amount allowed from 1 to 10,000, partitions are below 1, 1–10,000 and above 10,000; boundaries are 0, 1, 2 and 9,999, 10,000, 10,001, plus invalid formats like negative, empty and too many decimals.

**Простое объяснение на русском**  
Разбиваем входные данные на классы с одинаковым поведением и берём по одному значению из класса. Отдельно проверяем границы: на них чаще всего ошибаются (≤ вместо <).

**Memory cue**  
Partitions = one value per group. Boundaries = min-1, min, min+1, max-1, max, max+1.

**Common trap**  
Forgetting invalid partitions (empty, null, wrong type, too many decimals) — most real bugs are there.

**Possible follow-up questions**
- How would you test a date range field?
- How many test cases does a 1–100 field need?

### What are decision tables, state transition and pairwise testing?

**English interview answer**  
A decision table lists combinations of conditions and the expected action, which is useful for business rules like discounts or fees. State transition testing models statuses and allowed moves, for example a payment going Created → Authorized → Captured → Refunded, and checks that invalid moves are rejected. Pairwise testing covers every pair of parameter values instead of all combinations, which cuts the number of cases a lot while still catching most interaction bugs.

**Простое объяснение на русском**  
Таблица решений — для комбинаций условий. Переходы состояний — для статусов (платёж, заказ), включая запрещённые переходы. Pairwise — покрываем все пары значений вместо всех комбинаций.

**Memory cue**  
Rules → decision table. Statuses → state transition. Many parameters → pairwise.

**Common trap**  
In state testing, checking only the happy path and not the forbidden transitions (refund before capture).

**Possible follow-up questions**
- Draw the state diagram for an order.
- Which tool would you use for pairwise?

### What is the difference between severity and priority?

**English interview answer**  
Severity is how much the bug affects the system; priority is how urgently it must be fixed for the business. They are usually related but not always. A typo in the company name on the home page is low severity but high priority; a crash in a rarely used admin report can be high severity but low priority.

**Простое объяснение на русском**  
Severity — насколько сильно сломано. Priority — как срочно чинить. Пример: опечатка в логотипе — низкая серьёзность, высокий приоритет.

**Memory cue**  
Severity = impact (QA). Priority = urgency (business/PO).

**Common trap**  
Saying they are the same thing, or that QA alone sets priority.

**Possible follow-up questions**
- Who sets priority in your team?
- Give an example of a blocker.

### What does a good bug report contain and what is the bug lifecycle?

**English interview answer**  
A good bug report has a clear title, environment and build, preconditions, exact steps, expected vs actual result, evidence (logs, request/response, screenshot or video), severity and any correlation ID. The lifecycle is usually New → Assigned → In Progress → Fixed → Ready for test → Verified/Closed, with Reopened, Rejected, Duplicate or Deferred as side paths. The key is that anyone can reproduce it without asking me.

**Простое объяснение на русском**  
Хороший баг-репорт можно воспроизвести без вопросов: шаги, ожидаемый и фактический результат, окружение, логи и traceId. Жизненный цикл: новый → в работе → исправлен → проверен/закрыт или переоткрыт.

**Memory cue**  
Title + steps + expected/actual + evidence + environment = reproducible.

**Common trap**  
Writing "does not work" without steps, data and the request ID from logs.

**Possible follow-up questions**
- How do you report a bug you cannot reproduce consistently?
- What do you do when a developer rejects your bug?

### What is the difference between smoke, sanity, regression and retesting?

**English interview answer**  
Smoke is a quick, broad check that the build is alive and the critical paths work, so it is worth testing further. Sanity is a narrow check of a specific area after a small change or fix. Retesting confirms that a particular fixed bug is really fixed, while regression checks that the change did not break anything that worked before.

**Простое объяснение на русском**  
Smoke — «живо ли вообще». Sanity — быстрая точечная проверка изменения. Retest — проверка конкретного фикса. Regression — не сломали ли то, что работало.

**Memory cue**  
Smoke = alive? Sanity = this change ok? Retest = this bug fixed? Regression = nothing else broken?

**Common trap**  
Mixing retest and regression — they answer different questions.

**Possible follow-up questions**
- What goes into your smoke suite?
- How do you choose a regression scope for a hotfix?

### How do you approach risk-based testing when time is limited?

**English interview answer**  
I estimate risk as probability of failure times business impact. High-risk areas are money flows, auth, data integrity, recently changed code and integrations with external providers. I test those first and deepest, cover medium risk with happy paths and key negatives, and clearly tell stakeholders what was not tested and why.

**Простое объяснение на русском**  
Риск = вероятность × влияние. Сначала деньги, авторизация, данные, свежие изменения и интеграции. Главное — честно сказать, что осталось непротестированным.

**Memory cue**  
Risk = probability × impact. Test money and change first.

**Common trap**  
Trying to test everything equally and silently skipping the rest.

**Possible follow-up questions**
- How do you communicate untested risk?
- What data helps you estimate risk?

### What is the difference between a test strategy and a test plan?

**English interview answer**  
A test strategy is the long-term approach for a product or organisation: test levels, types, tools, environments, automation approach, quality gates. A test plan is specific to a release or feature: scope, out of scope, schedule, resources, entry/exit criteria, risks and deliverables. Strategy answers how we test in general; plan answers what we test this time.

**Простое объяснение на русском**  
Стратегия — общий подход к тестированию продукта. План — конкретика на релиз: что в скоупе, сроки, риски, критерии входа и выхода.

**Memory cue**  
Strategy = how we test (long-term). Plan = what and when (this release).

**Common trap**  
Describing a huge formal document nobody reads — show that you keep it lightweight and useful.

**Possible follow-up questions**
- What are entry and exit criteria?
- What would you put in a one-page test plan?

### What is shift-left testing and how does QA take part early?

**English interview answer**  
Shift-left means finding problems as early as possible, because a defect is cheapest to fix in requirements or design. In practice I review requirements and API contracts, ask questions about edge cases in refinement, agree on acceptance criteria, prepare test data and mocks before the code is ready, and pair with developers on unit and API tests. Shift-right complements it with monitoring and testing in production.

**Простое объяснение на русском**  
Shift-left — участвовать с самого начала: ревью требований и контрактов, критерии приёмки, тест-кейсы до кода. Shift-right — мониторинг и проверки на проде.

**Memory cue**  
Earlier bug = cheaper bug. Ask questions in refinement.

**Common trap**  
Saying QA only starts when the feature is "ready for test".

**Possible follow-up questions**
- What questions do you ask on a refinement?
- What is shift-right?

### What is the difference between verification and validation?

**English interview answer**  
Verification checks that we built the product right — it matches the specification, through reviews, static analysis and tests. Validation checks that we built the right product — it actually solves the user's need. A feature can pass verification and still fail validation if the requirement itself was wrong.

**Простое объяснение на русском**  
Верификация — соответствует ли продукт спецификации. Валидация — нужен ли он пользователю в таком виде.

**Memory cue**  
Verification = built it right. Validation = built the right thing.

**Common trap**  
Treating them as synonyms.

**Possible follow-up questions**
- Give an example where verification passed but validation failed.
- Who is involved in validation?

### What is the difference between black-box, white-box and grey-box testing?

**English interview answer**  
Black-box testing uses only inputs and outputs without knowing the code. White-box testing uses knowledge of the internal code, such as branches and paths, typical for unit tests. Grey-box is in between: I test from outside, but use knowledge of the architecture, database or logs — for example, checking the DB state or a Kafka message after an API call. Most API automation is grey-box.

**Простое объяснение на русском**  
Чёрный ящик — только вход и выход. Белый — знаем код. Серый — тестируем снаружи, но смотрим в БД, логи, очереди. Почти вся API-автоматизация — серый ящик.

**Memory cue**  
Black = outside, White = code, Grey = outside + internals knowledge.

**Common trap**  
Saying QA does only black-box testing — full stack QA is expected to look inside.

**Possible follow-up questions**
- What is code coverage and what does it not tell you?
- Which techniques are white-box?

### How would you test a payment form?

**English interview answer**  
I start by clarifying requirements: card types, currencies, limits, 3-D Secure, error messages. Then I cover functional checks (valid payment, declined card, expired card, wrong CVV), field validation with boundaries, UI and accessibility, idempotency on double click, timeouts and provider errors, security (no card data in logs or URLs, HTTPS, masked PAN), and the backend side — correct status in DB, events sent, email or webhook triggered. Most of it I automate at API level and keep one or two UI end-to-end flows.

**Простое объяснение на русском**  
Сначала уточняю требования. Дальше: позитив и негатив, границы полей, двойной клик, таймауты провайдера, безопасность (данные карты не в логах), состояние в БД и события. Большую часть — через API, в UI — 1–2 сквозных сценария.

**Memory cue**  
Requirements → functional → validation → negative/provider errors → security → backend state.

**Common trap**  
Jumping straight into a long list of cases without asking any clarifying questions.

**Possible follow-up questions**
- How do you test 3-D Secure in a test environment?
- Which of these cases would you automate first?

### What is exploratory testing and when is it useful?

**English interview answer**  
Exploratory testing is simultaneous learning, test design and execution, guided by a charter and time-box rather than written scripts. It is useful for new features, unclear requirements, complex flows and finding bugs that scripted tests miss. I document the charter, what I covered and what I found, so it is still traceable.

**Простое объяснение на русском**  
Исследовательское тестирование — изучаем, придумываем и выполняем тесты одновременно, по чартеру и с ограничением по времени. Хорошо находит то, что не ловят скрипты.

**Memory cue**  
Charter + time-box + notes.

**Common trap**  
Describing it as "random clicking" — it is structured.

**Possible follow-up questions**
- What is a test charter?
- How do you combine exploratory testing with automation?

### What is the definition of done for a feature from a QA point of view?

**English interview answer**  
From QA side a feature is done when acceptance criteria are met, critical and major bugs are fixed, automated tests for the new behaviour are added and green in CI, regression is passed, and monitoring or logs exist for the new flow. Known minor issues are documented and agreed with the product owner.

**Простое объяснение на русском**  
Для QA «готово» — это выполненные критерии приёмки, закрытые критичные баги, новые автотесты зелёные в CI, регресс пройден, остаток согласован с PO.

**Memory cue**  
AC met + no critical bugs + automated + green CI + agreed leftovers.

**Common trap**  
Saying "done when I tested it manually" — automation and CI are part of done.

**Possible follow-up questions**
- What do you do if the release date comes and there are open bugs?
- Who decides to release with known bugs?

### What is the difference between functional and non-functional requirements and how do you test them?

**English interview answer**  
Functional requirements describe what the system does, like "a user can refund a payment". Non-functional requirements describe how well it does it: performance, security, reliability, usability, accessibility, compatibility. I test functional ones with scenario-based tests, and non-functional ones with dedicated approaches — load tests with p95 targets, security scans, accessibility audits — and they need measurable acceptance criteria.

**Простое объяснение на русском**  
Функциональные — что система делает. Нефункциональные — насколько хорошо: скорость, безопасность, надёжность. Для нефункциональных нужны измеримые критерии, например p95 < 300 мс.

**Memory cue**  
Functional = what. Non-functional = how well, and it must be measurable.

**Common trap**  
Accepting "the system must be fast" without a number.

**Possible follow-up questions**
- How do you make a non-functional requirement testable?
- Which non-functional checks run in CI?

## Core 02. OOP Principles

**Tracks** csharp, java, python, oop

### What are the four pillars of OOP?

**English interview answer**  
The four pillars are encapsulation, abstraction, inheritance and polymorphism. Encapsulation hides internal state behind a public API, abstraction exposes only what matters, inheritance reuses and extends behaviour, and polymorphism lets code work with a base type while different implementations run. In automation, a Page Object hides locators (encapsulation), a driver interface hides the browser (abstraction), and different auth strategies can be swapped (polymorphism).

**Простое объяснение на русском**  
Инкапсуляция, абстракция, наследование, полиморфизм. Лучше сразу дать пример из автотестов: Page Object прячет локаторы, интерфейс драйвера скрывает браузер.

**Memory cue**  
Encapsulation, Abstraction, Inheritance, Polymorphism — each with one automation example.

**Common trap**  
Listing four words without examples — interviewers immediately ask "show me in your framework".

**Possible follow-up questions**
- Which pillar do you use most in your framework?
- Is inheritance required for polymorphism?

### What are encapsulation, contract, and invariants?

**English interview answer**  
Encapsulation means an object keeps its data private and exposes behaviour through methods, so it can protect its invariants — rules that must always be true, like "balance is never negative". The contract is the public API plus its promises: inputs, outputs, exceptions. Callers depend on the contract, not on internals, so internals can change safely.

**Простое объяснение на русском**  
Инкапсуляция защищает внутреннее состояние объекта. Инвариант — правило, которое всегда верно (баланс не отрицательный). Контракт — публичный API и его обещания.

**Memory cue**  
Private state + public behaviour = protected invariants.

**Common trap**  
Saying encapsulation is "just getters and setters" — public setters for everything break encapsulation.

**Possible follow-up questions**
- How does a Page Object use encapsulation?
- What is an invariant in a test data builder?

### What is abstraction?

**English interview answer**  
Abstraction means showing only the essential behaviour and hiding the details. An interface like `IPaymentClient.Pay(request)` lets tests use payments without knowing whether it is REST, gRPC or a mock. It reduces coupling and makes the code easier to change and to test.

**Простое объяснение на русском**  
Абстракция — показываем только суть и прячем детали. Тест вызывает Pay(), не зная, REST там или gRPC.

**Memory cue**  
Show what, hide how.

**Common trap**  
Confusing abstraction with encapsulation: abstraction is about the design view, encapsulation is about protecting data.

**Possible follow-up questions**
- What is the difference between abstraction and encapsulation?
- Can too much abstraction hurt?

### What is inheritance and when is it a bad choice?

**English interview answer**  
Inheritance lets a class reuse and extend another class through an "is-a" relationship. It is fine for a true is-a relation with a small, stable base. It becomes bad when it is used only for code reuse — deep hierarchies, a giant BaseTest or BasePage with dozens of helpers, and fragile base classes where one change breaks many children.

**Простое объяснение на русском**  
Наследование — отношение «является». Плохо, когда его используют только ради переиспользования кода: огромный BaseTest, глубокие иерархии, хрупкий базовый класс.

**Memory cue**  
Inheritance for is-a, not for "I need these helpers".

**Common trap**  
Building BaseTest → BaseUiTest → BaseLoginTest → … five levels deep.

**Possible follow-up questions**
- How would you refactor a giant BaseTest?
- What is the fragile base class problem?

### Polymorphism — what callers rely on

**English interview answer**  
Polymorphism means the caller works with a base type or interface, and the actual implementation is chosen at runtime. The caller relies only on the contract — method signature and promised behaviour. Overriding gives runtime polymorphism; overloading is sometimes called compile-time polymorphism. Example: `IDriverFactory.Create()` returns Chrome, Firefox or a remote driver, and tests do not change.

**Простое объяснение на русском**  
Полиморфизм — вызывающий код работает с интерфейсом, а реализация подставляется в рантайме. Пример: фабрика драйверов отдаёт Chrome или Remote, а тесты не меняются.

**Memory cue**  
One interface, many implementations, caller unchanged.

**Common trap**  
Giving only an animal/dog example and no real one from your code.

**Possible follow-up questions**
- What is the difference between runtime and compile-time polymorphism?
- How does polymorphism help with test environments?

### What is the difference between class and object?

**English interview answer**  
A class is a blueprint: it defines fields, properties and methods. An object is a concrete instance of that class in memory with its own state. For example, `LoginPage` is a class, and each test creates its own `LoginPage` object bound to its own driver.

**Простое объяснение на русском**  
Класс — чертёж, объект — конкретный экземпляр с собственным состоянием.

**Memory cue**  
Class = blueprint. Object = instance with state.

**Common trap**  
Saying they are the same thing.

**Possible follow-up questions**
- What is a static member?
- Why should each parallel test have its own page object?

### Abstract class vs interface — when to choose which?

**English interview answer**  
An interface defines a contract with no state, and a class can implement many interfaces. An abstract class can have state, constructors and shared implementation, but a class can inherit only one. I use an interface for capabilities and swapping implementations (API client, driver, auth strategy), and an abstract class when several closely related classes share real code and state. Modern C# and Java allow default methods in interfaces, but that does not make them a replacement for an abstract class.

**Простое объяснение на русском**  
Интерфейс — контракт без состояния, можно реализовать несколько. Абстрактный класс — общий код и состояние, наследоваться можно только от одного. Интерфейс — для подмены реализаций, абстрактный класс — для общей логики родственных классов.

**Memory cue**  
Interface = can-do contract, many. Abstract class = shared code + state, one.

**Common trap**  
Saying "interfaces cannot have any implementation" — default methods exist in both Java 8+ and C# 8+.

**Possible follow-up questions**
- Why prefer interfaces for dependency injection?
- Give an example of an abstract class in your framework.

### What is the difference between method overloading and overriding?

**English interview answer**  
Overloading means several methods with the same name but different parameters in the same class; the compiler chooses which one to call. Overriding means a subclass provides a new implementation of a virtual or inherited method with the same signature; the runtime chooses it based on the actual object type. Overloading is about convenience, overriding is about polymorphism.

**Простое объяснение на русском**  
Перегрузка — одно имя, разные параметры, выбор при компиляции. Переопределение — подкласс меняет реализацию метода, выбор в рантайме.

**Memory cue**  
Overload = same name, different params, compile time. Override = same signature, subclass, runtime.

**Common trap**  
Thinking a different return type alone is enough for overloading — it is not.

**Possible follow-up questions**
- Can you overload by return type?
- Can you override a static method?

### What is the difference between composition and inheritance?

**English interview answer**  
Inheritance is an "is-a" relation: the child gets the parent's behaviour. Composition is a "has-a" relation: an object holds other objects and delegates to them. Composition is usually preferred because it is more flexible, avoids deep hierarchies and makes it easy to swap parts — for example, a page has a `HeaderComponent` and a `TableComponent` instead of inheriting from a `BasePageWithHeaderAndTable`.

**Простое объяснение на русском**  
Наследование — «является», композиция — «содержит». Композиция гибче: страница содержит компоненты Header и Table, а не наследуется от огромного базового класса.

**Memory cue**  
Favor composition over inheritance: has-a beats is-a for reuse.

**Common trap**  
Saying inheritance is always bad — it is fine for real, shallow is-a relations.

**Possible follow-up questions**
- How would you model a reusable table component?
- When is inheritance still the right choice?

### What is the difference between static and instance members?

**English interview answer**  
Instance members belong to a specific object and each object has its own copy of instance state. Static members belong to the type itself and are shared by everyone. In test automation static mutable state — a static driver, static test data, static counters — is a classic cause of flaky tests in parallel runs.

**Простое объяснение на русском**  
Экземплярные члены принадлежат объекту, статические — типу и общие для всех. Статическое изменяемое состояние ломает параллельный запуск тестов.

**Memory cue**  
Static = shared by all. Shared + mutable + parallel = flaky.

**Common trap**  
Keeping the WebDriver in a static field and then turning on parallel execution.

**Possible follow-up questions**
- When is static fine?
- How do you keep a driver per test in parallel runs?

### What are common bad OOP practices in test automation code?

**English interview answer**  
Typical problems are a God object like a giant BasePage or Utils class, deep inheritance used only for reuse, public mutable fields, static shared state, page objects that contain assertions and business flows at the same time, copy-pasted locators, and leaking driver details into tests. They make the framework hard to read, hard to change and flaky in parallel.

**Простое объяснение на русском**  
Типичные проблемы: огромный BasePage или Utils, глубокое наследование ради переиспользования, статическое состояние, ассерты и бизнес-логика внутри Page Object, копипаста локаторов.

**Memory cue**  
God class, deep inheritance, static state, mixed responsibilities.

**Common trap**  
Naming problems without saying how you would fix them.

**Possible follow-up questions**
- How would you split a 2,000-line Utils class?
- Should page objects contain assertions?

### How would you design a simple clean class for automation code?

**English interview answer**  
I keep one responsibility per class, make dependencies explicit through the constructor, keep fields private and immutable where possible, expose intent-revealing methods like `LoginAs(user)` instead of raw clicks, and avoid static state. The class should be easy to create in a test and easy to replace with a fake.

**Простое объяснение на русском**  
Одна ответственность, зависимости через конструктор, приватные неизменяемые поля, методы с понятными именами (LoginAs, а не ClickButton3), никакого статического состояния.

**Memory cue**  
One job, injected dependencies, private state, intent-revealing methods.

**Common trap**  
Creating dependencies inside the class with `new`, which makes it impossible to test or replace.

**Possible follow-up questions**
- How do you decide what is a separate class?
- What makes a method name intent-revealing?

### What is coupling and cohesion?

**English interview answer**  
Cohesion is how closely the parts of one class or module belong together; high cohesion means it does one focused job. Coupling is how much a module depends on other modules; low coupling means changes do not spread. Good design aims for high cohesion and low coupling — for example, an API client knows only HTTP and serialization, and tests depend on its interface, not on HttpClient details.

**Простое объяснение на русском**  
Связность (cohesion) — насколько части модуля относятся к одной задаче; должна быть высокой. Зацепление (coupling) — насколько модуль зависит от других; должно быть низким.

**Memory cue**  
High cohesion, low coupling.

**Common trap**  
Mixing up the two terms.

**Possible follow-up questions**
- How does dependency injection reduce coupling?
- Give an example of low cohesion in a test framework.

## Core 03. SOLID for Automation

**Tracks** csharp, java, python, oop

### What is the Single Responsibility Principle? Give an automation example.

**English interview answer**  
SRP says a class should have only one reason to change. In automation, a Page Object should describe one page, an API client should only send requests, and a test data builder should only build data. If one class logs in, builds data, calls the API and asserts, any change in any area touches it.

**Простое объяснение на русском**  
У класса одна причина для изменения. Page Object описывает страницу, API-клиент шлёт запросы, билдер строит данные — и ничего больше.

**Memory cue**  
One class — one reason to change.

**Common trap**  
Interpreting it as "one method per class".

**Possible follow-up questions**
- Which class in your framework violates SRP most?
- Can SRP lead to too many tiny classes?

### What is the Open/Closed Principle? Give an automation example.

**English interview answer**  
OCP means code is open for extension but closed for modification: you add new behaviour by adding code, not by editing stable code. For example, a driver factory that uses a map of browser name to creator lets you add Edge or a remote grid by registering a new creator, instead of growing a switch statement that is edited every time.

**Простое объяснение на русском**  
Открыт для расширения, закрыт для изменения. Новый браузер добавляем новой реализацией, а не правкой огромного switch.

**Memory cue**  
Add new code, do not edit old code.

**Common trap**  
Saying "never change existing code" — refactoring is still allowed.

**Possible follow-up questions**
- How do strategies help with OCP?
- Where would a switch statement still be acceptable?

### What is the Liskov Substitution Principle and a real example of violating it?

**English interview answer**  
LSP says a subclass must be usable anywhere the base type is expected, without breaking behaviour. A violation in automation: a `ReadOnlyApiClient` that inherits `ApiClient` and throws NotSupported from `Post()`, or a mobile page that overrides `Click()` to do nothing. Code written for the base type suddenly breaks. The fix is usually a smaller interface or composition.

**Простое объяснение на русском**  
Подкласс должен заменять базовый тип без сюрпризов. Нарушение: наследник бросает NotSupportedException из метода базового класса.

**Memory cue**  
If it throws "not supported", it is probably an LSP violation.

**Common trap**  
Only giving the rectangle/square example without a practical one.

**Possible follow-up questions**
- How would you fix that violation?
- How does ISP help with LSP?

### What is the Interface Segregation Principle and why are fat interfaces a problem?

**English interview answer**  
ISP says clients should not depend on methods they do not use. A fat `IBrowserHelper` with 40 methods forces every implementation and fake to implement all of them. Splitting it into `INavigation`, `IScreenshots`, `ICookies` makes fakes trivial and keeps changes local.

**Простое объяснение на русском**  
Клиент не должен зависеть от методов, которые ему не нужны. Толстый интерфейс на 40 методов делим на маленькие по ролям.

**Memory cue**  
Many small role interfaces beat one fat one.

**Common trap**  
Creating one interface per method "just in case" — that is over-engineering.

**Possible follow-up questions**
- How does ISP make mocking easier?
- How small should an interface be?

### What is the Dependency Inversion Principle and how does it help test framework architecture?

**English interview answer**  
DIP says high-level code should depend on abstractions, not on concrete low-level classes. Tests and steps depend on `IUserApi` or `IDriver`, and the concrete implementation is injected through a constructor or DI container. That lets you switch environments, use fakes or mocks, and change technology without rewriting tests.

**Простое объяснение на русском**  
Высокоуровневый код зависит от абстракций, а конкретные реализации подставляются извне (DI). Можно менять окружение или подставлять фейки без переписывания тестов.

**Memory cue**  
Depend on interfaces; inject implementations.

**Common trap**  
Confusing DIP (principle) with DI (technique) — DI is one way to achieve DIP.

**Possible follow-up questions**
- What is the difference between DIP, DI and IoC?
- Which DI container would you use in a test project?

### Which SOLID principle is most often violated in Page Objects?

**English interview answer**  
Most often SRP: Page Objects grow into classes that hold locators, actions, business flows, waits, data generation and assertions. The second is OCP — every new variation of a page is added with if/else. I fix it by extracting components, moving flows to step or service classes, and moving assertions to tests or an assertion layer.

**Простое объяснение на русском**  
Чаще всего SRP: Page Object превращается в свалку — локаторы, бизнес-флоу, ожидания, ассерты. Лечится выносом компонентов и шагов.

**Memory cue**  
Page Object = locators + page actions only.

**Common trap**  
Saying "none, our page objects are perfect".

**Possible follow-up questions**
- Where should waits live?
- Should a page object return another page object?

### What are the risks of overengineering with SOLID?

**English interview answer**  
Applying SOLID blindly creates too many tiny classes, interfaces with a single implementation, deep indirection and generic frameworks that nobody understands. Test code must be readable first — a new engineer should understand a test in a minute. I introduce an abstraction when there is real pain or a second implementation, not in advance.

**Простое объяснение на русском**  
Слепое применение SOLID даёт кучу микроклассов и интерфейсов с одной реализацией. Тестовый код прежде всего должен читаться. Абстракцию вводим, когда есть реальная боль.

**Memory cue**  
Abstraction on the second use, not the first.

**Common trap**  
Presenting more interfaces as always better.

**Possible follow-up questions**
- What is YAGNI?
- How do you balance readability and flexibility?

### How can SOLID reduce framework maintenance cost?

**English interview answer**  
SOLID keeps changes local: when a locator changes I touch one page object; when auth changes I swap one strategy; when the API client changes, tests do not change because they depend on an interface. Smaller focused classes are also easier to review and reuse, and dependencies are easy to fake for unit-testing framework code.

**Простое объяснение на русском**  
SOLID делает изменения локальными: поменялся локатор — правим одно место, поменялась авторизация — меняем одну стратегию, тесты не трогаем.

**Memory cue**  
Change in one place, not in fifty tests.

**Common trap**  
Claiming SOLID automatically makes tests stable — flakiness has other causes.

**Possible follow-up questions**
- Give an example of a change that was cheap thanks to good design.
- And one that was expensive?

### How would you explain SOLID simply in an interview?

**English interview answer**  
S — one class, one job. O — extend by adding code, not editing it. L — a subclass must not surprise code that uses the base type. I — small interfaces for specific clients. D — depend on abstractions and inject implementations. Then I give one example from my framework for at least two of them.

**Простое объяснение на русском**  
S — одна задача; O — расширяем, не правим; L — наследник без сюрпризов; I — маленькие интерфейсы; D — зависим от абстракций. И сразу пример из своего фреймворка.

**Memory cue**  
One job / extend / substitute / small interfaces / abstractions.

**Common trap**  
Reciting definitions without a single example from real code.

**Possible follow-up questions**
- Which principle is the hardest to follow?
- Which do you violate on purpose sometimes?

### How do you recognize a God Object in automation code and what refactoring would you apply?

**English interview answer**  
Signs are thousands of lines, dozens of unrelated methods, many dependencies, a name like BaseTest, Helper or Utils, and changes for every feature touching it. I refactor step by step: group methods by responsibility, extract components, services or builders, replace inheritance with composition, and cover the risky parts by running the suite after each step.

**Простое объяснение на русском**  
Признаки: тысячи строк, методы обо всём, имя Utils/Helper/BaseTest, каждая фича меняет этот класс. Рефакторим постепенно: выносим компоненты и сервисы, заменяем наследование композицией.

**Memory cue**  
Big + unrelated + everyone depends on it = God object.

**Common trap**  
Proposing a big-bang rewrite instead of incremental refactoring.

**Possible follow-up questions**
- How do you refactor safely without unit tests for the framework?
- How do you prevent it from growing again?

### How do SOLID principles apply to API clients?

**English interview answer**  
Each client covers one resource or service (SRP); auth, retries and logging are added as handlers or decorators, not by editing every method (OCP); tests depend on client interfaces so they can be faked (DIP); and clients are split by consumer needs instead of one giant ApiClient (ISP). Request building and response validation stay separate from transport.

**Простое объяснение на русском**  
Один клиент — один сервис или ресурс. Авторизация, ретраи и логирование — через handlers/декораторы. Тесты зависят от интерфейсов клиентов.

**Memory cue**  
One client per resource; cross-cutting via handlers; depend on interfaces.

**Common trap**  
One ApiClient class with 300 methods for all services.

**Possible follow-up questions**
- How would you add request logging to all clients?
- Where should JSON schema validation live?

## Core 04. Design Patterns for QA Automation

**Tracks** csharp, java, python, oop

### What is the Page Object pattern and what are its strengths and weaknesses?

**English interview answer**  
Page Object wraps a page or component: it holds locators and exposes user-level actions like `Login(user, password)`. Strengths: locators in one place, readable tests, less duplication. Weaknesses: page objects grow into God objects, inheritance hierarchies get deep, and they model pages rather than user tasks; component objects and a steps layer on top help.

**Простое объяснение на русском**  
Page Object хранит локаторы страницы и даёт действия уровня пользователя. Плюсы: локаторы в одном месте, тесты читаемые. Минусы: разрастается, плохо моделирует сценарии — помогают компоненты и слой шагов.

**Memory cue**  
Locators + actions in one class; tests talk business.

**Common trap**  
Putting assertions and test data creation inside page objects.

**Possible follow-up questions**
- What is a component object?
- Should page methods return the next page?

### What is the Screenplay pattern and how does it compare to Page Object?

**English interview answer**  
Screenplay models tests around actors who have abilities (browse the web, call an API), perform tasks and ask questions. It follows SRP and composition better and scales well for large suites and mixed UI/API flows. It also has more classes and a steeper learning curve, so for small and medium projects Page Object plus a steps layer is often enough.

**Простое объяснение на русском**  
Screenplay: актёр с умениями выполняет задачи и задаёт вопросы. Лучше масштабируется, но сложнее. Для средних проектов обычно хватает Page Object со слоем шагов.

**Memory cue**  
Actor → Abilities → Tasks → Questions.

**Common trap**  
Calling Screenplay strictly better — it is a trade-off.

**Possible follow-up questions**
- Which tools support Screenplay?
- Have you used it in practice?

### What is the Factory pattern and where is it used in automation?

**English interview answer**  
A factory hides object creation behind a method, so callers ask for "a driver for this config" instead of creating it themselves. In automation it is used for WebDriver or browser creation by configuration, API clients per environment, and test users or payment methods by type. It removes `new` and if/else from tests.

**Простое объяснение на русском**  
Фабрика прячет создание объектов. Типичное применение — драйвер по конфигу, клиенты по окружению, тестовые пользователи по типу.

**Memory cue**  
Factory = "give me the right object, I do not care how".

**Common trap**  
Building a factory for a class that has only one simple constructor.

**Possible follow-up questions**
- Factory Method vs Abstract Factory?
- How do you register a new browser in your factory?

### What is the Builder pattern and why is it useful for test data setup?

**English interview answer**  
Builder creates complex objects step by step with readable, chainable methods and sensible defaults. For test data, `new PaymentBuilder().WithAmount(100).WithCurrency("EUR").Declined().Build()` shows only what matters for this test, while the builder fills valid defaults for everything else. Tests become shorter and stay valid when the model gets new required fields.

**Простое объяснение на русском**  
Builder собирает сложный объект по шагам с разумными значениями по умолчанию. В тесте видно только то, что важно для проверки.

**Memory cue**  
Defaults for everything, override only what the test is about.

**Common trap**  
Builders with random defaults that make failures non-reproducible.

**Possible follow-up questions**
- How do you handle unique fields like email?
- Builder vs Object Mother?

### What is the Strategy pattern and where can it be used for retries, waits or auth?

**English interview answer**  
Strategy puts interchangeable algorithms behind one interface and lets you choose one at runtime. In automation it fits auth (token, basic, OAuth client credentials), retry policies (none, fixed, exponential backoff), wait conditions, and data sources. Tests and clients use the interface, and configuration decides the strategy.

**Простое объяснение на русском**  
Strategy — взаимозаменяемые алгоритмы за одним интерфейсом. Подходит для авторизации, политик ретраев, ожиданий, источников данных.

**Memory cue**  
Same interface, swappable algorithm, chosen by config.

**Common trap**  
Confusing Strategy with Factory: the factory creates, the strategy is the behaviour.

**Possible follow-up questions**
- How would you select a strategy per environment?
- Strategy vs Template Method?

### What is the Facade pattern and how does it simplify business flows in UI and API tests?

**English interview answer**  
Facade gives one simple interface over a complex subsystem. For example, `CheckoutFacade.PayWithCard(user, card)` hides five API calls: create user, add card, create order, authorize, capture. Tests read like business scenarios, and when the flow changes only the facade changes.

**Простое объяснение на русском**  
Фасад — простой интерфейс над сложной подсистемой. Один метод PayWithCard прячет пять API-вызовов.

**Memory cue**  
One call hides many steps.

**Common trap**  
Letting the facade grow into a God object with every flow in the product.

**Possible follow-up questions**
- Facade vs steps layer?
- How do you keep facades small?

### What is the Decorator pattern and how is it used for logging, screenshots, timing or retry?

**English interview answer**  
Decorator wraps an object with the same interface and adds behaviour before or after calls without changing the original class. Examples: a logging HTTP handler that records request/response, a WebDriver wrapper that takes a screenshot on exception, a timing decorator, or a retry wrapper around a flaky external call. Decorators can be stacked.

**Простое объяснение на русском**  
Декоратор оборачивает объект с тем же интерфейсом и добавляет поведение: логирование, скриншоты, замер времени, ретраи. Их можно комбинировать.

**Memory cue**  
Same interface, extra behaviour around the call.

**Common trap**  
Implementing the same thing with inheritance and ending up with LoggingRetryingScreenshotDriver.

**Possible follow-up questions**
- How does a DelegatingHandler or interceptor implement this?
- Decorator vs Proxy?

### What is the Adapter pattern and how can it help integrate third-party libraries or legacy helpers?

**English interview answer**  
Adapter converts one interface into another that your code expects. In automation it wraps a third-party library, for example an email testing service or a legacy helper, behind your own interface. If you change the library, only the adapter changes, not the tests.

**Простое объяснение на русском**  
Адаптер приводит чужой интерфейс к вашему. Сторонняя библиотека прячется за своим интерфейсом, и её замена не задевает тесты.

**Memory cue**  
Their interface → your interface.

**Common trap**  
Spreading third-party library calls directly across hundreds of tests.

**Possible follow-up questions**
- Adapter vs Facade?
- Example from your project?

### What is the Observer pattern and how is it used in reporting or test lifecycle hooks?

**English interview answer**  
Observer lets subscribers react to events from a subject without the subject knowing them. Test frameworks use it for lifecycle hooks and listeners: TestNG listeners, JUnit 5 extensions, NUnit/xUnit event listeners and Allure reporters subscribe to "test started / failed / finished" to attach logs, screenshots or send notifications.

**Простое объяснение на русском**  
Observer — подписчики реагируют на события, а источник о них не знает. Слушатели тестовых фреймворков и репортеры работают именно так.

**Memory cue**  
Subscribe to events; the subject does not care who listens.

**Common trap**  
Forgetting to unsubscribe and leaking memory or duplicating reports.

**Possible follow-up questions**
- How would you attach a screenshot on failure via a listener?
- What are the risks of many listeners?

### What is the Singleton pattern and why can it be dangerous in test automation?

**English interview answer**  
Singleton guarantees one instance with global access. In tests it is dangerous because it is shared global state: a singleton driver or test context breaks parallel execution, hides dependencies and leaks state between tests. Acceptable uses are immutable things like configuration; for per-test objects use DI scopes or thread-local storage.

**Простое объяснение на русском**  
Singleton — один экземпляр с глобальным доступом. В тестах опасен: общий драйвер ломает параллельность и протаскивает состояние между тестами. Нормально — для неизменяемой конфигурации.

**Memory cue**  
Singleton = global state. Fine for immutable config, bad for driver.

**Common trap**  
Answering "we use a singleton driver" without mentioning parallel runs.

**Possible follow-up questions**
- How do you get one driver per thread?
- Is a static class a singleton?

### What are the Proxy, Command and Chain of Responsibility patterns?

**English interview answer**  
Proxy stands in for another object to control access, for example lazy driver creation or a recording HTTP proxy. Command wraps an action as an object so it can be queued, logged or retried — useful for test steps. Chain of Responsibility passes a request through handlers until one handles it — like an HTTP handler pipeline for auth, logging and retry.

**Простое объяснение на русском**  
Proxy — заместитель объекта (ленивое создание, контроль доступа). Command — действие как объект: можно логировать и повторять. Chain of Responsibility — цепочка обработчиков, как HTTP-пайплайн.

**Memory cue**  
Proxy = stand-in. Command = action as object. Chain = pipeline of handlers.

**Common trap**  
Mixing up Proxy and Decorator — decorator adds behaviour, proxy controls access.

**Possible follow-up questions**
- Where does your HTTP client use a chain of handlers?
- How could Command help with test reporting?

### What is the Template Method pattern and what are the risks of overusing it?

**English interview answer**  
Template Method defines the skeleton of an algorithm in a base class and lets subclasses fill specific steps, for example a base test with setup, act, verify, teardown hooks. The risk is that it relies on inheritance: hierarchies get deep, base classes grow, and changing the template affects all children. Often hooks or composition are simpler.

**Простое объяснение на русском**  
Template Method — скелет алгоритма в базовом классе, подклассы заполняют шаги. Риск — глубокие иерархии и хрупкие базовые классы.

**Memory cue**  
Base class owns the order; subclasses fill in steps.

**Common trap**  
Using it to share helpers instead of to fix an algorithm's order.

**Possible follow-up questions**
- How do test framework hooks relate to Template Method?
- How would you replace it with composition?

### Which patterns are most useful in QA Automation and how would you explain them practically?

**English interview answer**  
The most useful are Page Object / component objects, Builder for test data, Factory for drivers and clients, Strategy for auth and retries, Decorator for logging and screenshots, and Facade for business flows. I explain each with the pain it solved: "we had 30 tests creating users in different ways, so we introduced a builder with defaults".

**Простое объяснение на русском**  
Самые полезные: Page Object, Builder, Factory, Strategy, Decorator, Facade. Объяснять через боль, которую паттерн решил, а не через определение из книги.

**Memory cue**  
Pattern follows pain: name the problem first.

**Common trap**  
Listing all 23 GoF patterns — interviewers want two or three with real examples.

**Possible follow-up questions**
- Which pattern did you introduce most recently and why?
- What are the trade-offs of using too many patterns?

## Core 05. Data Structures & Complexity

**Tracks** csharp, java, python

### What is Big-O notation and why does it matter in interviews?

**English interview answer**  
Big-O describes how time or memory grows as the input grows, ignoring constants. Typical classes: O(1) constant, O(log n) binary search, O(n) one pass, O(n log n) sorting, O(n²) nested loops. In coding interviews I always state the complexity of my solution and of the brute force, and explain the trade-off — usually trading memory for speed with a hash set or map.

**Простое объяснение на русском**  
Big-O показывает, как растут время и память с ростом входа. Всегда называю сложность своего решения и брутфорса и объясняю компромисс.

**Memory cue**  
O(1) < O(log n) < O(n) < O(n log n) < O(n²).

**Common trap**  
Forgetting space complexity — a hash map solution is O(n) extra memory.

**Possible follow-up questions**
- What is the complexity of sorting?
- When is O(n²) acceptable?

### What is the difference between an array (dynamic list) and a linked list?

**English interview answer**  
An array or dynamic list stores elements contiguously, so access by index is O(1) and iteration is cache-friendly; inserting or removing in the middle is O(n) because elements shift. A linked list stores nodes with pointers: insert or remove at a known node is O(1), but access by index is O(n) and there is more memory overhead. In practice the dynamic array is the default choice.

**Простое объяснение на русском**  
Массив/список: доступ по индексу O(1), вставка в середину O(n). Связный список: вставка по известному узлу O(1), но доступ по индексу O(n). На практике почти всегда выбирают динамический массив.

**Memory cue**  
Array = fast index. Linked list = fast insert at known node.

**Common trap**  
Saying a linked list is faster for inserts in general — you still need O(n) to find the position.

**Possible follow-up questions**
- Why is List/ArrayList the default?
- When would you really use a linked list?

### How does a hash table work and what is a hash collision?

**English interview answer**  
A hash table computes a hash code of the key, maps it to a bucket, and stores the entry there, giving average O(1) lookup, insert and delete. A collision happens when different keys land in the same bucket; it is handled by chaining (a list or tree in the bucket) or open addressing. When the table gets too full it resizes and rehashes. Many collisions degrade performance toward O(n).

**Простое объяснение на русском**  
Хеш-таблица считает хеш ключа и кладёт запись в бакет — в среднем O(1). Коллизия — разные ключи в одном бакете; решается цепочками или открытой адресацией. При заполнении таблица расширяется.

**Memory cue**  
Hash → bucket → compare with equals. Average O(1), worst O(n).

**Common trap**  
Saying collisions mean data loss — they only cost performance.

**Possible follow-up questions**
- Why must equals and hashCode be consistent?
- What happens during resize?

### Why must equality and hash code be consistent?

**English interview answer**  
Hash-based collections first use the hash code to find the bucket and then equality to find the exact key. If two objects are equal they must have the same hash code; otherwise the collection looks in the wrong bucket and "loses" the item. Also, fields used in the hash should not change while the object is a key in a set or map.

**Простое объяснение на русском**  
Сначала хеш выбирает бакет, потом equals ищет ключ. Равные объекты обязаны иметь одинаковый хеш, иначе коллекция «теряет» элемент. Поля ключа нельзя менять, пока объект лежит в коллекции.

**Memory cue**  
Equal objects ⇒ equal hash codes (not the other way round).

**Common trap**  
Mutating a key after putting it into a set or map.

**Possible follow-up questions**
- Can two different objects have the same hash code?
- What breaks if you override only equals?

### What is the difference between a set, a list and a map, and how do you choose?

**English interview answer**  
A list keeps order and allows duplicates and index access. A set keeps unique elements with fast "contains". A map stores key-value pairs with fast lookup by key. I choose by the main operation: iterate in order → list; check uniqueness or membership → set; look up by id or count frequencies → map.

**Простое объяснение на русском**  
Список — порядок и дубликаты. Множество — уникальность и быстрый contains. Словарь — поиск по ключу. Выбираю по главной операции.

**Memory cue**  
Order → list. Unique/contains → set. Lookup/count → map.

**Common trap**  
Using list.Contains inside a loop and getting O(n²).

**Possible follow-up questions**
- What would you use to store unique failed test names?
- What would you use for fast lookup by test id?

### What is the difference between a stack and a queue?

**English interview answer**  
A stack is LIFO — last in, first out — with push and pop; used for undo, recursion, and checking balanced brackets. A queue is FIFO — first in, first out — with enqueue and dequeue; used for task processing and BFS. Both have O(1) basic operations.

**Простое объяснение на русском**  
Стек — последним пришёл, первым вышел (скобки, undo). Очередь — первым пришёл, первым вышел (обработка задач, BFS).

**Memory cue**  
Stack = plates (LIFO). Queue = line at a shop (FIFO).

**Common trap**  
Mixing up which end is used.

**Possible follow-up questions**
- How do you check valid brackets with a stack?
- What is a priority queue?

### What is the difference between mutable and immutable collections and when should you use read-only ones?

**English interview answer**  
A mutable collection can be changed after creation; an immutable one cannot, and any change creates a new instance. Read-only interfaces or immutable collections are good for shared configuration and test data, because no test can accidentally change data used by another test, and they are safe to share between threads.

**Простое объяснение на русском**  
Неизменяемую коллекцию нельзя поменять после создания. Это защищает общую конфигурацию и тестовые данные от случайных изменений и безопасно при параллельности.

**Memory cue**  
Shared data → read-only or immutable.

**Common trap**  
Thinking a read-only view is the same as immutable — the underlying collection may still change.

**Possible follow-up questions**
- What is the difference between read-only and immutable?
- Where in a framework would you use immutable data?

### How do you approach a live coding task in an interview?

**English interview answer**  
I restate the problem and ask about inputs, edge cases and constraints; give a brute-force idea with its complexity; then improve it with the right pattern (hash map, two pointers, sliding window); write clean code while talking; walk through an example by hand; and list edge cases and tests — empty input, one element, duplicates, negatives, very large input.

**Простое объяснение на русском**  
Уточнить условие и граничные случаи, назвать брутфорс и сложность, улучшить нужным паттерном, писать код вслух, прогнать пример руками, назвать тест-кейсы.

**Memory cue**  
Clarify → brute force → optimize → code → dry run → edge cases.

**Common trap**  
Starting to code in silence immediately.

**Possible follow-up questions**
- How do you test your own solution?
- What do you do if you get stuck?

### When do you use the two pointers and sliding window patterns?

**English interview answer**  
Two pointers fit sorted arrays or problems where you compare elements from both ends or move a slow and fast pointer — pair with a target sum, palindrome check, removing duplicates in place. Sliding window fits contiguous subarrays or substrings with a condition — max sum of k elements, longest substring without repeats. Both turn O(n²) into O(n).

**Простое объяснение на русском**  
Два указателя — отсортированные массивы, сравнение с двух концов, палиндром. Скользящее окно — непрерывные подмассивы и подстроки. Оба паттерна дают O(n) вместо O(n²).

**Memory cue**  
Sorted or both ends → two pointers. Contiguous range → sliding window.

**Common trap**  
Using two pointers on an unsorted array for a target-sum problem.

**Possible follow-up questions**
- What is the difference between fixed and variable windows?
- Why does two-sum on an unsorted array use a hash map?

### What is binary search and what are its requirements?

**English interview answer**  
Binary search finds a value in a sorted collection by repeatedly halving the search range, giving O(log n). It requires sorted data and random access. Typical bugs are wrong loop conditions, infinite loops and integer overflow in `(low + high) / 2`, which is why `low + (high - low) / 2` is used.

**Простое объяснение на русском**  
Бинарный поиск делит отсортированный диапазон пополам — O(log n). Нужны отсортированные данные. Частые ошибки — границы цикла и переполнение при вычислении середины.

**Memory cue**  
Sorted + halve each step = O(log n).

**Common trap**  
Forgetting that the input must be sorted.

**Possible follow-up questions**
- How would you find the first occurrence of a value?
- How do you find an insert position?

### What collection mistakes do candidates often make?

**English interview answer**  
Common mistakes: using a list for membership checks inside a loop (O(n²)), using a mutable object as a key, modifying a collection while iterating it, assuming a hash map keeps insertion order, ignoring null or empty input, and not knowing the complexity of the operations they use.

**Простое объяснение на русском**  
Типичные ошибки: Contains по списку в цикле, изменяемый ключ, изменение коллекции во время обхода, ожидание порядка от HashMap, игнор null и пустого ввода.

**Memory cue**  
Know the complexity of every operation you call.

**Common trap**  
Assuming a hash map preserves insertion order.

**Possible follow-up questions**
- How do you remove items while iterating?
- Which map keeps insertion order?

### What is recursion and what are its risks?

**English interview answer**  
Recursion is a function calling itself with a smaller input until it reaches a base case. It is natural for trees and divide-and-conquer. Risks are a missing or wrong base case, stack overflow on deep input, and repeated work (like naive Fibonacci), which can be fixed with memoization or an iterative version.

**Простое объяснение на русском**  
Рекурсия — функция вызывает сама себя на меньшем входе до базового случая. Риски: нет базового случая, переполнение стека, повторные вычисления.

**Memory cue**  
Base case + smaller step. Watch the stack.

**Common trap**  
Writing naive recursive Fibonacci and calling it efficient.

**Possible follow-up questions**
- How would you rewrite it iteratively?
- What is memoization?

## Core 06. Concurrency & Parallel Test Execution

**Tracks** csharp, java, python

### What is the difference between concurrency and parallelism?

**English interview answer**  
Concurrency means several tasks make progress in overlapping time periods — they may interleave on one core. Parallelism means tasks literally run at the same time on multiple cores. Async I/O is mainly about concurrency; running test classes on several workers is parallelism.

**Простое объяснение на русском**  
Конкурентность — задачи выполняются вперемешку и перекрываются по времени. Параллелизм — буквально одновременно на разных ядрах.

**Memory cue**  
Concurrency = dealing with many things. Parallelism = doing many things at once.

**Common trap**  
Using the terms as synonyms.

**Possible follow-up questions**
- Is async code parallel?
- How do you run tests in parallel in your framework?

### What is a race condition?

**English interview answer**  
A race condition happens when the result depends on the timing of concurrent operations on shared state. Classic example: two threads read a counter, both add one, both write back — one increment is lost. In tests it shows up as random failures when tests share data, a static driver or the same test user.

**Простое объяснение на русском**  
Гонка — результат зависит от того, какой поток успел первым. В тестах проявляется как случайные падения при общих данных или общем драйвере.

**Memory cue**  
Shared + mutable + concurrent = race.

**Common trap**  
Trying to fix it with a sleep instead of removing shared state or synchronizing.

**Possible follow-up questions**
- How do you find a race condition?
- How do you prevent races between parallel tests?

### What does thread-safe mean and how does immutability help?

**English interview answer**  
Thread-safe code behaves correctly when called from several threads at the same time. Ways to achieve it: no shared state, immutable objects, thread-confined state (one per thread), concurrent collections, or locks. Immutable objects are thread-safe by design because nobody can change them after creation.

**Простое объяснение на русском**  
Потокобезопасный код корректно работает при одновременных вызовах. Проще всего — не делить состояние или делать его неизменяемым.

**Memory cue**  
Best lock is no shared mutable state.

**Common trap**  
Thinking that a thread-safe collection makes the whole logic thread-safe (check-then-act is still a race).

**Possible follow-up questions**
- What is check-then-act?
- Are standard lists and maps thread-safe?

### What is a deadlock and how do you avoid it?

**English interview answer**  
A deadlock is when two or more threads wait forever for resources held by each other — thread A holds lock 1 and waits for lock 2, thread B holds lock 2 and waits for lock 1. Avoid it by taking locks in a consistent order, holding them briefly, using timeouts, and avoiding blocking calls on async code.

**Простое объяснение на русском**  
Deadlock — потоки вечно ждут ресурсы друг друга. Избегаем: единый порядок захвата блокировок, короткие блокировки, таймауты.

**Memory cue**  
Circular wait = deadlock. Same lock order everywhere.

**Common trap**  
Confusing a deadlock with a slow test.

**Possible follow-up questions**
- How do you detect a deadlock?
- What is a livelock?

### What is the difference between mutual exclusion and limiting concurrency?

**English interview answer**  
Mutual exclusion lets only one thread enter a critical section at a time — a lock or mutex. Limiting concurrency lets up to N callers in at once — a semaphore. In automation, a semaphore is useful to limit parallel calls to a rate-limited API or the number of browser sessions on a grid.

**Простое объяснение на русском**  
Мьютекс пускает одного, семафор — до N одновременно. Семафор удобен, чтобы ограничить число параллельных вызовов API или браузеров.

**Memory cue**  
Lock = 1. Semaphore = N.

**Common trap**  
Using a lock where you only need to limit throughput.

**Possible follow-up questions**
- How would you limit parallel API calls to 5?
- What is a rate limiter?

### When is parallel test execution useful and when can it become dangerous?

**English interview answer**  
Parallel execution cuts suite time and gives faster feedback, especially for large UI and API suites. It becomes dangerous when tests share state: the same user or account, static drivers, shared files, order-dependent data, or a shared environment with limited capacity. Tests must be isolated — own data, own driver, no order dependency.

**Простое объяснение на русском**  
Параллельный запуск ускоряет прогон, но опасен, если тесты делят состояние: общий пользователь, статический драйвер, общие файлы, зависимость от порядка.

**Memory cue**  
Parallel needs isolation: own data, own driver, no order.

**Common trap**  
Enabling parallelism on a suite that was never designed for it.

**Possible follow-up questions**
- What level of parallelism do you use?
- How do you find tests that depend on each other?

### How do you avoid flaky tests in parallel execution?

**English interview answer**  
Give each test unique data (unique ids, emails, accounts), one driver or HTTP context per test or thread, no static mutable state, no order dependencies, idempotent setup and cleanup, and resource limits for external systems. When a test fails only in parallel, I rerun it alone and with a fixed seed to confirm a shared-state problem.

**Простое объяснение на русском**  
Уникальные данные на тест, свой драйвер на поток, никакого статического состояния, никакой зависимости от порядка, корректная очистка.

**Memory cue**  
Unique data + own context + no static state.

**Common trap**  
Fixing parallel flakiness by marking tests as non-parallel forever.

**Possible follow-up questions**
- How do you generate unique test data?
- How do you clean up data after parallel tests?

### What are common concurrency mistakes in automation code?

**English interview answer**  
Shared static driver or context, a non-thread-safe collection collecting results from parallel tests, lazy initialisation without synchronization, blocking on async calls (deadlocks), shared test accounts, and timeouts that are too small under parallel load. Each of these gives "works alone, fails in CI".

**Простое объяснение на русском**  
Статический драйвер, непотокобезопасные коллекции для результатов, ленивая инициализация без синхронизации, блокировка на async, общие тестовые аккаунты.

**Memory cue**  
Works alone, fails in parallel → look for shared state.

**Common trap**  
Blaming the environment without checking for shared state first.

**Possible follow-up questions**
- How would you collect results from parallel tests safely?
- What is thread-local storage?

### What are contention and starvation?

**English interview answer**  
Contention is when many threads compete for the same lock or resource, so they spend time waiting instead of working — throughput drops. Starvation is when a thread rarely or never gets the resource because others keep taking it. Both are reasons to keep critical sections small and avoid global locks.

**Простое объяснение на русском**  
Contention — потоки толкаются за один ресурс и ждут. Starvation — какой-то поток почти никогда не получает ресурс.

**Memory cue**  
Contention = queue at one door. Starvation = someone never gets in.

**Common trap**  
Adding more threads to a contended resource and expecting speed-up.

**Possible follow-up questions**
- How do you reduce lock contention?
- Can a thread pool cause starvation?

### What are the synchronization trade-offs?

**English interview answer**  
Locks give correctness but add waiting, complexity and deadlock risk. Concurrent collections are simpler but cover only single operations. Immutability avoids locks but may create more allocations. The best option in test code is usually to avoid sharing state at all.

**Простое объяснение на русском**  
Блокировки дают корректность, но добавляют ожидание и риск deadlock. Конкурентные коллекции проще, но защищают только одну операцию. Лучший вариант в тестах — вообще не делить состояние.

**Memory cue**  
Avoid sharing > immutable > concurrent collection > lock.

**Common trap**  
Wrapping everything in a global lock "to be safe".

**Possible follow-up questions**
- What is a lock-free structure?
- Why are atomic operations useful?

## Core 07. Test Framework Architecture

**Tracks** csharp, java, python

### How would you design a test automation framework from scratch?

**English interview answer**  
I start from goals: what we test (UI, API, both), who writes tests, how they run in CI. Then I design layers: tests (readable scenarios) → steps or business flows → page objects and API clients → core (driver, HTTP, config, logging) → reporting. I add test data builders, environment config, parallel-safe setup and teardown, and reporting with logs and artifacts from day one, and I start small with a vertical slice before scaling.

**Простое объяснение на русском**  
Начинаю с целей и аудитории. Слои: тесты → шаги → page objects и API-клиенты → ядро (драйвер, HTTP, конфиг, логи) → отчёты. Сразу закладываю данные, конфиг окружений, параллельность и отчёты. Начинаю с небольшого вертикального среза.

**Memory cue**  
Goals → layers → data → config → parallel → reporting → CI.

**Common trap**  
Starting with a list of tools instead of goals and structure.

**Possible follow-up questions**
- What would you not build at the start?
- How do you onboard others to the framework?

### What layers would you include in a UI automation framework?

**English interview answer**  
Test layer with scenarios and assertions; steps or flows layer for business actions; page and component objects with locators and actions; a core layer with driver factory, waits, configuration and logging; and a reporting layer with screenshots, traces and videos. Test data and API helpers sit beside it so UI tests can set up state through the API.

**Простое объяснение на русском**  
Тесты → шаги → Page/Component Objects → ядро (драйвер, ожидания, конфиг, логи) → отчёты. Данные и API-хелперы рядом, чтобы готовить состояние через API.

**Memory cue**  
Tests → Steps → Pages/Components → Core → Reporting.

**Common trap**  
Mixing locators and assertions in the same layer.

**Possible follow-up questions**
- Where do waits belong?
- How do UI tests use API helpers?

### What layers would you include in an API automation framework?

**English interview answer**  
Tests with scenarios and assertions; service clients per API with typed methods; models (DTOs) for requests and responses; a transport layer with base URL, auth, serialization, retries and logging; test data builders; schema or contract validation; and configuration for environments and secrets. Tests never build raw HTTP requests themselves.

**Простое объяснение на русском**  
Тесты → клиенты сервисов → модели запросов и ответов → транспорт (URL, авторизация, сериализация, логи) → билдеры данных → валидация схем → конфиг.

**Memory cue**  
Tests → Clients → Models → Transport → Data → Config.

**Common trap**  
Writing raw URLs and JSON strings inside every test.

**Possible follow-up questions**
- How do you handle auth tokens?
- Where do you validate the schema?

### How should test data creation be organized?

**English interview answer**  
Each test creates the data it needs, preferably through the API or directly in the DB, using builders with valid defaults and unique values. Static reference data is versioned in files. Data is cleaned up after the test or created in an isolated namespace or tenant. Tests must not depend on data created by other tests or by hand.

**Простое объяснение на русском**  
Каждый тест сам создаёт нужные ему данные (через API или БД) с помощью билдеров. Данные уникальные, после теста очищаются. Никаких зависимостей от чужих или ручных данных.

**Memory cue**  
Own data, created via API, unique, cleaned up.

**Common trap**  
Relying on a shared "test user 1" that someone changed manually.

**Possible follow-up questions**
- API vs DB for data setup — which and why?
- How do you clean up data?

### How would you design reusable API clients?

**English interview answer**  
One client per service or resource with methods named after operations (`CreatePayment`, `GetPayment`), typed request and response models, a shared transport with base URL, auth, serialization and logging, and the ability to get the raw response for negative tests. Clients do not assert business rules; tests do.

**Простое объяснение на русском**  
Один клиент на сервис, методы по операциям, типизированные модели, общий транспорт с авторизацией и логами. Для негативных тестов — доступ к «сырому» ответу. Ассерты — в тестах.

**Memory cue**  
Typed methods + raw response access + no assertions inside.

**Common trap**  
Clients that throw on any non-200 response, which makes negative testing impossible.

**Possible follow-up questions**
- How do you test a 400 response with a typed client?
- How do you share auth across clients?

### How would you organize configuration across environments?

**English interview answer**  
Configuration comes from layered sources: a default file, an environment-specific file (dev, stage), then environment variables and CI parameters on top. It is loaded once into a typed config object. Tests select the environment with one variable, and nothing environment-specific is hard-coded in tests.

**Простое объяснение на русском**  
Конфиг слоями: базовый файл → файл окружения → переменные окружения из CI. Загружается в типизированный объект, окружение выбирается одной переменной.

**Memory cue**  
Defaults → env file → env variables. Typed, loaded once.

**Common trap**  
Hard-coded URLs and credentials inside tests.

**Possible follow-up questions**
- How do you run the same suite on two environments?
- Where do feature flags go?

### How would you manage secrets safely?

**English interview answer**  
Secrets never go into git. Locally they come from user secrets or a local env file that is git-ignored; in CI from the CI secret store or a vault (GitHub/GitLab secrets, Azure Key Vault, HashiCorp Vault). They are masked in logs, and request/response logging must redact tokens, passwords and card data.

**Простое объяснение на русском**  
Секреты не храним в git. Локально — user secrets или .env в .gitignore, в CI — хранилище секретов или vault. В логах маскируем токены, пароли и данные карт.

**Memory cue**  
Not in git, from vault/CI, masked in logs.

**Common trap**  
Logging full request headers with the bearer token.

**Possible follow-up questions**
- What do you do if a secret was committed?
- How do you mask secrets in reports?

### How would you structure waits in a UI framework and why are hard sleeps dangerous?

**English interview answer**  
I use explicit, condition-based waits — element visible, clickable, text present, network idle — with a sensible timeout, wrapped in reusable helpers or relying on the tool's auto-waiting. Hard sleeps are dangerous because they are either too short (flaky on a slow environment) or too long (wasting time on every run) and they hide the real synchronization problem.

**Простое объяснение на русском**  
Только явные ожидания по условию с таймаутом или автоожидание инструмента. Sleep либо слишком короткий (флаки), либо слишком длинный (медленно) и маскирует проблему.

**Memory cue**  
Wait for a condition, never for time.

**Common trap**  
Mixing implicit and explicit waits in Selenium, which gives unpredictable timeouts.

**Possible follow-up questions**
- What condition would you wait for after clicking Save?
- How do you wait for an async backend process?

### How would you reduce flaky tests?

**English interview answer**  
First I measure: track flaky tests, failure reasons and frequency. Then I fix root causes: bad waits, unstable locators, shared or leftover data, order dependency, environment instability, and real race conditions in the product. I quarantine flaky tests with an owner and a deadline instead of ignoring them, and I collect artifacts (logs, screenshots, traces) so each failure can be analysed.

**Простое объяснение на русском**  
Сначала измеряю флаки, потом лечу причины: ожидания, локаторы, общие данные, зависимость от порядка, окружение, реальные гонки в продукте. Флаки — в карантин с владельцем и сроком.

**Memory cue**  
Measure → root cause → fix → quarantine with owner.

**Common trap**  
Answering "we add retries" as the main solution.

**Possible follow-up questions**
- How do you tell a flaky test from a flaky product?
- What is your flaky rate target?

### How would you implement retries safely and when should they not be used?

**English interview answer**  
Retries are fine for known transient issues — network glitches, eventual consistency polling, a 503 from a dependency — with a limit, backoff and logging of every attempt. They should not be used to hide product bugs, for non-idempotent operations like payments without an idempotency key, or as a blanket rerun of every failed test, because they hide flakiness that needs fixing.

**Простое объяснение на русском**  
Ретраи — только для известных временных проблем, с лимитом, паузой и логированием. Не для маскировки багов и не для неидемпотентных операций вроде платежей.

**Memory cue**  
Retry transient, never hide bugs, never on non-idempotent calls.

**Common trap**  
Global "rerun failed tests 3 times" with no tracking.

**Possible follow-up questions**
- How would you track tests that pass only on retry?
- What is exponential backoff?

### How would you separate business logic from technical interaction code?

**English interview answer**  
Tests and steps speak business language — "create a merchant", "pay with a declined card" — while page objects and clients handle technical details like locators, HTTP and serialization. A test should read like a scenario and survive a UI redesign with changes only in the lower layers.

**Простое объяснение на русском**  
Тесты и шаги говорят на языке бизнеса, а page objects и клиенты прячут технические детали. Редизайн UI меняет нижние слои, но не тесты.

**Memory cue**  
Tests say what, lower layers know how.

**Common trap**  
Tests full of XPath and raw HTTP calls.

**Possible follow-up questions**
- How do you name step methods?
- Is BDD/Gherkin needed for this?

### How would you design reporting and logging?

**English interview answer**  
Each test produces a structured log with steps, request/response for API calls (with secrets masked), and environment and build info. On failure I attach screenshots, a trace or video and the browser console. Results go into a report like Allure with history and trends, and failures are categorized into product bug, test bug or environment.

**Простое объяснение на русском**  
У каждого теста — структурированный лог шагов и запросов (секреты замаскированы), при падении — скриншот, трейс, консоль браузера. Отчёт в Allure с историей и категориями падений.

**Memory cue**  
Steps + requests + artifacts on failure + history.

**Common trap**  
Reports that only say "Expected true but was false".

**Possible follow-up questions**
- How do you attach request/response to a report?
- What is a failure category?

### How would you add screenshots and trace capture on failure?

**English interview answer**  
I hook into the test framework's teardown or a listener/extension: when a test fails, take a screenshot, save the page source and browser console, stop and save the Playwright trace or video, and attach them to the report. For API tests I attach the last requests and responses. Artifacts are uploaded from CI.

**Простое объяснение на русском**  
Через хук teardown или listener: при падении снимаем скриншот, HTML, консоль, сохраняем трейс или видео и прикладываем к отчёту. Для API — последние запросы и ответы.

**Memory cue**  
On failure: screenshot + DOM + console + trace → report.

**Common trap**  
Taking screenshots in every step, which slows tests and bloats reports.

**Possible follow-up questions**
- Where do artifacts go in CI?
- How long do you keep them?

### How would you support parallel test execution in a framework?

**English interview answer**  
One driver or browser context per test or thread (thread-local storage or DI scope), no static mutable state, unique test data per test, thread-safe logging and reporting, parallelism configured in the runner, and limits for shared external resources. I start with parallelism by class and increase once tests are proven isolated.

**Простое объяснение на русском**  
Отдельный драйвер на тест или поток, никакого статического состояния, уникальные данные, потокобезопасные логи. Начинаю с параллельности по классам.

**Memory cue**  
Own driver, own data, no static, thread-safe logs.

**Common trap**  
Turning on parallelism and adding retries to hide collisions.

**Possible follow-up questions**
- Parallel by method or by class?
- How do you share an auth token safely?

### How would you design a clean assertion layer?

**English interview answer**  
Assertions stay in tests or in dedicated assertion helpers, not in page objects or clients. I use fluent assertions with clear messages, soft assertions to report several field mismatches at once, and domain helpers like `AssertPaymentCaptured(payment)`. Each test checks the behaviour it is about, not everything on the page.

**Простое объяснение на русском**  
Ассерты — в тестах или отдельных хелперах, не в page objects. Читаемые fluent-ассерты, soft assertions для нескольких полей и доменные хелперы.

**Memory cue**  
Assertions in tests, clear messages, soft where many fields.

**Common trap**  
One test with 50 unrelated assertions.

**Possible follow-up questions**
- When are soft assertions a bad idea?
- How do you compare big JSON responses?

### How would you structure test hooks, setup and teardown?

**English interview answer**  
Global setup prepares shared, read-only resources (config, auth token, environment check). Per-test setup creates the driver and data the test needs. Teardown always runs, even on failure: collect artifacts, close the driver, delete or archive data. Hooks stay short; complex logic lives in services.

**Простое объяснение на русском**  
Глобальный setup — общее неизменяемое (конфиг, токен). На тест — драйвер и данные. Teardown выполняется всегда: артефакты, закрытие драйвера, очистка данных.

**Memory cue**  
Global = shared read-only. Per test = own stuff. Teardown always.

**Common trap**  
Putting test logic and assertions into setup hooks.

**Possible follow-up questions**
- What happens if setup fails?
- Should cleanup be in teardown or done before each test?

### How do you avoid a giant BasePage or BaseTest?

**English interview answer**  
I keep base classes tiny — lifecycle only — and move features into composed components and services: a `ScreenshotService`, a `DataFactory`, a `Navigation` helper. Tests get what they need through constructor injection or fixtures. New helpers go to the class that owns that responsibility, not to the base class.

**Простое объяснение на русском**  
Базовые классы минимальные — только жизненный цикл. Остальное — в отдельные сервисы и компоненты, которые подключаются через DI или фикстуры.

**Memory cue**  
Base class = lifecycle only. Features = composition.

**Common trap**  
Answering "we add a new helper to BaseTest" as a normal practice.

**Possible follow-up questions**
- How do fixtures help?
- How do you migrate away from a big base class?

### What makes a framework hard to maintain?

**English interview answer**  
Duplicated locators and flows, God classes, deep inheritance, hard-coded data and environments, unclear naming, tests depending on each other, hidden magic, no reporting, no code review standards and flaky tests left unfixed. The result is that every product change breaks many tests and nobody trusts the results.

**Простое объяснение на русском**  
Дублирование, God-классы, глубокое наследование, захардкоженные данные, зависимые тесты, нет отчётов, флаки не чинят. Итог — каждое изменение ломает много тестов и результатам не верят.

**Memory cue**  
Duplication + coupling + flakiness = no trust.

**Common trap**  
Blaming only the product's changes.

**Possible follow-up questions**
- How do you measure maintainability?
- What would you refactor first?

### How would you refactor an old brittle automation framework?

**English interview answer**  
I first measure where the pain is: flaky rate, slowest tests, most frequent changes. Then I refactor incrementally: stabilize locators and waits, introduce data builders and API setup, extract components, remove static state, and move suitable UI tests down to API level. New tests follow the new structure, old ones move over time, and the suite stays green in CI the whole way.

**Простое объяснение на русском**  
Сначала измеряю проблемы, потом рефакторю постепенно: ожидания и локаторы, билдеры и API-setup, компоненты, перенос части UI-тестов на API. Сьют всё время остаётся зелёным.

**Memory cue**  
Measure → stabilize → restructure → push down → incremental.

**Common trap**  
Proposing to rewrite everything from scratch in a new tool.

**Possible follow-up questions**
- How do you justify refactoring time to management?
- How do you avoid breaking existing tests?

### How do you decide what to automate?

**English interview answer**  
I automate stable, repeatable, high-value checks: critical business flows, regression of money and auth, data-heavy combinations, API contracts and smoke checks for every build. I do not automate one-off checks, very unstable UI, exploratory and usability testing. The decision weighs risk, run frequency, cost to build and maintain, and the testability of the feature.

**Простое объяснение на русском**  
Автоматизирую стабильное, повторяемое и ценное: критичные сценарии, регресс, комбинации данных, контракты, smoke. Не автоматизирую разовое, нестабильный UI и исследовательское тестирование.

**Memory cue**  
Automate: critical + repeated + stable. Do not: one-off + exploratory + unstable.

**Common trap**  
Saying "automate everything" or "100% coverage" as a goal.

**Possible follow-up questions**
- How do you measure automation ROI?
- What would you automate first in a new project?

### How do you measure automation ROI and health?

**English interview answer**  
ROI is time saved on manual regression plus faster feedback and bugs caught earlier, minus build and maintenance cost. Health metrics: pass rate, flaky rate, suite duration, time to analyze failures, bugs found by automation, and coverage of critical flows. A cheap suite that nobody trusts has negative ROI.

**Простое объяснение на русском**  
ROI — сэкономленное время на регрессе, быстрая обратная связь и ранние баги минус стоимость поддержки. Здоровье — pass rate, флаки, длительность, время разбора падений, найденные баги.

**Memory cue**  
Saved time + faster feedback − maintenance. Trust is the real metric.

**Common trap**  
Measuring only the number of tests.

**Possible follow-up questions**
- What is a good flaky rate?
- How do you show automation value to management?

### What is BDD and when is Gherkin worth it?

**English interview answer**  
BDD is a collaboration practice: business, dev and QA agree on behaviour with concrete examples, often written as Given/When/Then. Gherkin with Cucumber, SpecFlow/Reqnroll or Behave is worth it when non-technical people really read or write scenarios. If only engineers read them, it adds an extra layer of glue code and plain code-level tests are simpler.

**Простое объяснение на русском**  
BDD — договорённость о поведении на примерах (Given/When/Then). Gherkin оправдан, если сценарии реально читают аналитики и бизнес. Если только инженеры — это лишний слой.

**Memory cue**  
BDD = conversation first, Gherkin second.

**Common trap**  
Calling any Given/When/Then test BDD even when nobody outside QA reads it.

**Possible follow-up questions**
- What tools have you used for BDD?
- What makes a good scenario?

## Core 08. API & Backend Testing

**Tracks** csharp, java, python

### What is HTTP and what is the structure of a request and response?

**English interview answer**  
HTTP is an application-level request/response protocol. A request has a method, URL with path and query parameters, headers (auth, content type, correlation id) and an optional body. A response has a status code, headers and an optional body. HTTP itself is stateless; state is kept in tokens, cookies or the server.

**Простое объяснение на русском**  
HTTP — протокол «запрос — ответ». Запрос: метод, URL, заголовки, тело. Ответ: статус, заголовки, тело. Сам протокол без состояния.

**Memory cue**  
Request = method + URL + headers + body. Response = status + headers + body.

**Common trap**  
Forgetting headers when asked what to check in a response.

**Possible follow-up questions**
- What is the difference between HTTP and HTTPS?
- What does stateless mean?

### What is the difference between GET, POST, PUT, PATCH and DELETE?

**English interview answer**  
GET reads a resource and must not change state. POST creates a resource or triggers an action. PUT replaces the whole resource at a known URL. PATCH partially updates it. DELETE removes it. GET, PUT and DELETE are idempotent by definition, POST is not, and PATCH may or may not be.

**Простое объяснение на русском**  
GET — чтение без изменений, POST — создание или действие, PUT — полная замена, PATCH — частичное обновление, DELETE — удаление. GET, PUT, DELETE идемпотентны, POST — нет.

**Memory cue**  
GET read, POST create, PUT replace, PATCH partial, DELETE remove.

**Common trap**  
Saying PUT and PATCH are the same.

**Possible follow-up questions**
- Can GET have a body?
- What should a second DELETE return?

### What is the difference between idempotent and safe methods, and how do you test idempotency?

**English interview answer**  
A safe method does not change server state (GET, HEAD). An idempotent method gives the same server state no matter how many times it is called (GET, PUT, DELETE). To test idempotency I send the same request twice — or the same POST with the same idempotency key — and check that only one resource or charge exists and the second response is consistent.

**Простое объяснение на русском**  
Безопасный метод не меняет состояние. Идемпотентный — повтор даёт то же состояние. Проверяем: шлём запрос дважды (или POST с тем же ключом идемпотентности) и смотрим, что создан один объект.

**Memory cue**  
Safe = no change. Idempotent = repeat gives the same state.

**Common trap**  
Checking only that both responses are 200, not the server state.

**Possible follow-up questions**
- What is an idempotency key?
- Why is idempotency critical for payments?

### What are common HTTP status codes and what is the difference between 400, 401, 403, 404, 409 and 422?

**English interview answer**  
2xx is success (200 OK, 201 Created, 204 No Content), 3xx redirect, 4xx client error, 5xx server error. 400 means a malformed or invalid request; 401 means not authenticated (no or invalid token); 403 means authenticated but not allowed; 404 means the resource is not found (sometimes used to hide existence); 409 means a conflict with the current state, like a duplicate; 422 means the syntax is fine but business validation failed.

**Простое объяснение на русском**  
401 — не знаем, кто ты. 403 — знаем, но нельзя. 400 — кривой запрос. 404 — нет ресурса. 409 — конфликт состояния (дубликат). 422 — синтаксис верный, но бизнес-валидация не прошла.

**Memory cue**  
401 who are you? 403 not allowed. 409 conflict. 422 valid JSON, invalid business.

**Common trap**  
Mixing up 401 and 403.

**Possible follow-up questions**
- What is the difference between 500, 502, 503 and 504?
- When would an API return 404 instead of 403?

### What should be validated in API tests besides the status code?

**English interview answer**  
The response body (fields, values, types, nullability), the schema or contract, headers (content type, caching, correlation id), business side effects (DB state, events published, emails, webhooks), error format and messages for negative cases, performance within an agreed limit, and that sensitive data is not leaked.

**Простое объяснение на русском**  
Кроме статуса: тело и типы полей, схема, заголовки, побочные эффекты (БД, события, письма), формат ошибок, время ответа, отсутствие утечки чувствительных данных.

**Memory cue**  
Status is the first check, not the only one.

**Common trap**  
Treating 200 OK as proof of correct behaviour.

**Possible follow-up questions**
- How do you check side effects?
- How strict should field checks be?

### How would you validate headers and the response schema?

**English interview answer**  
For headers I check content type, cache control, security headers, correlation or trace id, and pagination or rate-limit headers when relevant. For schema I validate the body against a JSON Schema or OpenAPI spec — types, required fields, enums, formats — and additionally assert key business values. Schema checks catch contract breaks; value checks catch logic bugs.

**Простое объяснение на русском**  
Заголовки: Content-Type, кэш, security-заголовки, traceId. Схема: валидация по JSON Schema или OpenAPI (типы, обязательные поля, enum) плюс проверка ключевых значений.

**Memory cue**  
Schema catches contract breaks; value asserts catch logic bugs.

**Common trap**  
Validating only the schema and never the actual values.

**Possible follow-up questions**
- Where do you get the schema from?
- How do you handle new optional fields?

### What is the difference between REST and gRPC and how do you test gRPC?

**English interview answer**  
REST usually uses JSON over HTTP/1.1 with resource URLs and verbs. gRPC uses Protocol Buffers over HTTP/2 with a strict contract in .proto files, generated clients, binary messages and streaming (server, client, bidirectional). To test gRPC I use generated stubs in code, or tools like grpcurl, Postman or BloomRPC for manual checks, and I check gRPC status codes (OK, INVALID_ARGUMENT, NOT_FOUND, UNAVAILABLE, DEADLINE_EXCEEDED) and deadlines.

**Простое объяснение на русском**  
REST — JSON по HTTP, ресурсы и методы. gRPC — protobuf по HTTP/2, строгий контракт в .proto, сгенерированные клиенты, стриминг. Тестирую через сгенерированные стабы или grpcurl/Postman, проверяю gRPC-статусы и дедлайны.

**Memory cue**  
REST = JSON + resources. gRPC = protobuf + contract + HTTP/2 + streaming.

**Common trap**  
Expecting HTTP status codes in gRPC — it has its own status codes.

**Possible follow-up questions**
- What is a deadline in gRPC?
- How do you test a streaming method?

### How would you test authentication and authorization?

**English interview answer**  
Authentication: valid login, invalid credentials, expired, malformed or tampered token, missing token, token refresh, logout and token revocation. Authorization: each role can do only what it should, and user A cannot read or change user B's resources by changing an id (IDOR). I build a role × endpoint matrix and automate negative cases at API level.

**Простое объяснение на русском**  
Аутентификация: верный и неверный вход, истёкший или подделанный токен, отсутствие токена, refresh. Авторизация: матрица «роль × эндпоинт», и пользователь A не видит данные B при подмене id.

**Memory cue**  
AuthN = who you are. AuthZ = what you may do. Matrix of roles × endpoints.

**Common trap**  
Testing only the happy path with an admin token.

**Possible follow-up questions**
- What is IDOR?
- How do you get tokens for different roles in tests?

### What is a JWT and how would you test it?

**English interview answer**  
A JWT is a signed token with three base64url parts: header, payload with claims (sub, roles, exp, iat, iss, aud) and signature. The server verifies the signature and claims without storing a session. Tests: expired token, wrong signature, changed payload, algorithm "none", wrong audience or issuer, missing claims, and that no sensitive data is stored in the payload, because it is only encoded, not encrypted.

**Простое объяснение на русском**  
JWT — подписанный токен: header, payload с claims, подпись. Проверяю истёкший токен, подмену payload, неверную подпись, alg=none, чужой audience. Payload не шифруется — секретов там быть не должно.

**Memory cue**  
Header.Payload.Signature — encoded, not encrypted.

**Common trap**  
Saying JWT is encrypted.

**Possible follow-up questions**
- What is the difference between access and refresh tokens?
- What is OAuth 2.0 client credentials flow?

### What is OAuth 2.0 at a high level?

**English interview answer**  
OAuth 2.0 is an authorization framework that lets a client get an access token from an authorization server to call a resource server on behalf of a user or itself. Common flows: authorization code (with PKCE) for user login, and client credentials for service-to-service. In tests I usually get tokens via the client credentials flow or a test-only endpoint rather than through the UI login.

**Простое объяснение на русском**  
OAuth 2.0 — схема получения access-токена у сервера авторизации. Для пользователей — authorization code (с PKCE), для сервисов — client credentials. В тестах токен обычно берём через API, а не через UI.

**Memory cue**  
Client → auth server → token → resource server.

**Common trap**  
Confusing OAuth (authorization) with OpenID Connect (authentication on top of it).

**Possible follow-up questions**
- How do you avoid logging in through the UI in every test?
- What is a scope?

### How would you test pagination, filtering and sorting?

**English interview answer**  
Pagination: first, middle and last page, page size boundaries (0, 1, max, max+1), total count, no duplicates or missing items between pages, behaviour when data changes between calls, and invalid page values. Filtering and sorting: each filter alone and in combination, case sensitivity, empty results, invalid values, sort asc and desc, stable order for equal values, and correct default order.

**Простое объяснение на русском**  
Пагинация: первая, средняя, последняя страница, границы размера, нет дублей и пропусков между страницами. Фильтры и сортировка: по одному и в комбинации, пустой результат, невалидные значения, стабильный порядок.

**Memory cue**  
Pages: edges, totals, no gaps, no duplicates. Filters: alone, combined, empty, invalid.

**Common trap**  
Checking only page 1 with default parameters.

**Possible follow-up questions**
- What is cursor vs offset pagination?
- How do you test sorting by date with equal values?

### What are positive and negative API tests and what negative cases do you cover?

**English interview answer**  
Positive tests use valid input and check the expected success. Negative tests use invalid input or state and check the API fails safely: missing required fields, wrong types, boundary violations, invalid enum values, too long strings, wrong content type, invalid auth, forbidden access, duplicate requests and invalid state transitions. The response must have the right status, a clear error and no side effects.

**Простое объяснение на русском**  
Позитивные — валидный ввод и ожидаемый успех. Негативные — невалидные данные или состояние: пропущенные поля, неверные типы, границы, enum, авторизация, дубликаты, запрещённые переходы. Ошибка должна быть понятной и без побочных эффектов.

**Memory cue**  
Negative = fails safely: right status, clear error, no side effects.

**Common trap**  
Forgetting to check that a failed request did not change anything.

**Possible follow-up questions**
- How do you generate negative cases systematically?
- Should 500 ever be an expected result?

### What are contract tests and when are they better than end-to-end tests?

**English interview answer**  
Contract tests check that a consumer and provider agree on the API — requests and responses — without deploying the whole system. In consumer-driven contract testing (Pact) the consumer records expectations and the provider verifies them in its CI. They are faster and more stable than end-to-end tests and catch breaking changes between microservices early; e2e tests are still needed for a few critical flows.

**Простое объяснение на русском**  
Контрактные тесты проверяют, что потребитель и поставщик API договорились о формате, без подъёма всей системы. В Pact потребитель пишет ожидания, а поставщик проверяет их у себя в CI.

**Memory cue**  
Consumer expectations verified by the provider, no full environment.

**Common trap**  
Thinking contract tests check business logic — they check the shape of the interaction.

**Possible follow-up questions**
- What is Pact Broker?
- How is it different from schema validation?

### How would you test a service that depends on another service that is down or slow?

**English interview answer**  
I isolate the service with a stub or mock server (WireMock, MockServer, Testcontainers with a fake) and simulate dependency behaviour: timeouts, 500s, 503s, slow responses, malformed responses and retries. I check that the service times out correctly, retries with limits, uses a circuit breaker or fallback, returns a clear error and does not leave inconsistent data.

**Простое объяснение на русском**  
Подменяю зависимость заглушкой (WireMock) и эмулирую таймауты, 500/503, медленные и кривые ответы. Проверяю таймауты, ретраи, circuit breaker, понятную ошибку и отсутствие «полузаписанных» данных.

**Memory cue**  
Stub the dependency, inject failures, check graceful degradation.

**Common trap**  
Only testing when every dependency is up.

**Possible follow-up questions**
- What is a circuit breaker?
- What is the difference between a mock and a stub?

### How would you test an asynchronous flow with a message queue (Kafka, RabbitMQ)?

**English interview answer**  
I trigger the action via API, then consume from the topic or queue with a test consumer and check the message: key, payload, schema, headers, correlation id. Then I poll the downstream effect (DB row, status, API) with a timeout instead of a fixed sleep. I also test duplicates (consumers should be idempotent), wrong order, poison messages going to a dead-letter queue, and a consumer being down for a while.

**Простое объяснение на русском**  
Запускаю действие через API, читаю сообщение из топика тестовым консьюмером и проверяю его. Результат жду поллингом с таймаутом, а не sleep. Отдельно — дубли, порядок, DLQ, падение консьюмера.

**Memory cue**  
Trigger → consume → assert message → poll effect. Plus duplicates, order, DLQ.

**Common trap**  
Using a fixed sleep and hoping the message has been processed.

**Possible follow-up questions**
- What is a dead-letter queue?
- What does at-least-once delivery mean for consumers?

### How do you validate eventual consistency in tests?

**English interview answer**  
Instead of a fixed sleep I poll the expected state with a timeout and interval — for example, check every 500 ms for up to 30 s that the payment status became CAPTURED — and fail with a clear message showing the last observed state. Timeouts come from the agreed SLA of the process, not from guessing.

**Простое объяснение на русском**  
Вместо sleep — поллинг ожидаемого состояния с таймаутом и интервалом. При падении в сообщении указываем последнее увиденное состояние.

**Memory cue**  
Poll with timeout, report the last observed state.

**Common trap**  
Thread.sleep(10000) before every assertion.

**Possible follow-up questions**
- Which library do you use for polling (Awaitility, Polly)?
- How do you choose the timeout?

### What makes API tests flaky?

**English interview answer**  
Shared or leftover data, order dependency, unstable test environments, dependence on external services, eventual consistency handled with sleeps, time-dependent logic (time zones, midnight), rate limiting, and assertions on non-deterministic fields like timestamps or generated ids.

**Простое объяснение на русском**  
Общие данные, зависимость от порядка, нестабильные окружения и внешние сервисы, sleep вместо поллинга, время и часовые пояса, rate limit, ассерты на нестабильные поля.

**Memory cue**  
Data, order, environment, time, async.

**Common trap**  
Assuming API tests are never flaky because there is no UI.

**Possible follow-up questions**
- How do you test time-dependent logic?
- How do you isolate tests from external providers?

### How would you debug a failing API test or a 500 error?

**English interview answer**  
I reproduce the exact request (from the test log or as curl/Postman), check whether it is a test, data or product problem, take the correlation or trace id from the response and search the service logs in Kibana or Grafana Loki, find the stack trace and the failing dependency, then check recent deployments and DB state. I report the bug with the request, response, trace id and log excerpt.

**Простое объяснение на русском**  
Воспроизвожу запрос (curl/Postman), беру traceId из ответа, ищу логи сервиса в Kibana, нахожу стек-трейс и упавшую зависимость, смотрю последние деплои и БД. В баг-репорт — запрос, ответ, traceId и кусок лога.

**Memory cue**  
Reproduce → trace id → logs → stack trace → dependency → report.

**Common trap**  
Reporting "API returns 500" without the request and trace id.

**Possible follow-up questions**
- How do you find logs for a request across microservices?
- What is distributed tracing?

### How do you log requests and responses safely?

**English interview answer**  
I log method, URL, status, duration, important headers and bodies for every API call, attached to the test report, but I mask secrets and personal or payment data: tokens, passwords, card numbers, CVV, personal identifiers. Large bodies are truncated, and logs are kept only as long as needed.

**Простое объяснение на русском**  
Логирую метод, URL, статус, время, заголовки и тела, но маскирую токены, пароли, номера карт, CVV и персональные данные. Большие тела обрезаю.

**Memory cue**  
Log everything useful, mask everything sensitive.

**Common trap**  
Saving full card numbers or bearer tokens in CI artifacts.

**Possible follow-up questions**
- How do you implement masking?
- Which data is considered sensitive in payments?

### How would you test webhooks and callbacks?

**English interview answer**  
I point the webhook URL to a test receiver (a mock server, WireMock or a request bin) and trigger the event. I check the payload, headers and signature (HMAC), the retry behaviour when the receiver returns 500 or times out, duplicate deliveries handled idempotently, ordering, and that an invalid signature is rejected.

**Простое объяснение на русском**  
Направляю вебхук на тестовый приёмник, запускаю событие и проверяю тело, заголовки, подпись HMAC, ретраи при ошибке приёмника, обработку дублей и отклонение неверной подписи.

**Memory cue**  
Receiver + payload + signature + retries + duplicates.

**Common trap**  
Not testing what happens when the receiver is down.

**Possible follow-up questions**
- How do you verify an HMAC signature?
- How would you test webhook retries in CI?

### How would you test rate limiting?

**English interview answer**  
I send requests above the configured limit in the time window and check that the API returns 429 with Retry-After or rate-limit headers, that requests within the limit succeed, that the counter resets after the window, and that limits are applied per user, key or IP as designed. I run it against an isolated environment so other tests are not affected.

**Простое объяснение на русском**  
Шлю запросы сверх лимита и проверяю 429 и заголовок Retry-After, сброс счётчика после окна, лимит на пользователя/ключ/IP. Запускаю изолированно, чтобы не мешать другим тестам.

**Memory cue**  
Over limit → 429 + Retry-After; window resets.

**Common trap**  
Running rate-limit tests in the shared suite and breaking other tests.

**Possible follow-up questions**
- What is the token bucket algorithm?
- How should clients handle 429?

### How would you design reusable request builders and manage API test data?

**English interview answer**  
A request builder gives valid defaults and fluent overrides (`ValidPayment().WithAmount(-1)`), so negative tests change only one field. Test data is created through the API in setup with unique values, cleaned up after, and reference data lives in versioned files. Each test owns its data.

**Простое объяснение на русском**  
Билдер запроса с валидными значениями по умолчанию: в негативном тесте меняем одно поле. Данные создаём через API с уникальными значениями и убираем после теста.

**Memory cue**  
Valid by default, override one field for negatives.

**Common trap**  
Building request JSON as strings in each test.

**Possible follow-up questions**
- How do you send an intentionally invalid JSON type with a typed model?
- How do you clean data created through the API?

### What is the difference between API smoke and regression tests, and when should they run in CI?

**English interview answer**  
API smoke tests are a small set of critical checks — service is up, auth works, main endpoints respond — run on every deployment in minutes. Regression is the full set of functional and negative tests, run on pull requests for affected services and nightly for everything. Contract tests run in the provider's pipeline.

**Простое объяснение на русском**  
Smoke — несколько критичных проверок на каждый деплой за минуты. Регресс — полный набор: на пулл-реквест для затронутых сервисов и ночью для всего.

**Memory cue**  
Smoke on every deploy; regression on PR + nightly.

**Common trap**  
Running the full regression on every commit and blocking developers for an hour.

**Possible follow-up questions**
- What blocks a merge in your pipeline?
- How long should smoke take?

### What tools do you use for API testing besides code?

**English interview answer**  
Postman for exploratory checks and collections, with Newman to run collections in CI; curl for quick reproductions; Swagger/OpenAPI UI to read contracts; grpcurl for gRPC; Charles or Fiddler or browser DevTools to inspect traffic; Kibana and Grafana for logs and metrics; and DB clients for checking state. Code-based tests are the main regression suite.

**Простое объяснение на русском**  
Postman (и Newman в CI), curl, Swagger, grpcurl, Charles/Fiddler/DevTools для трафика, Kibana и Grafana для логов, клиенты БД. Основной регресс — в коде.

**Memory cue**  
Postman to explore, code to regress, Kibana to debug.

**Common trap**  
Saying Postman collections alone are a full automation framework.

**Possible follow-up questions**
- How do you use environments and variables in Postman?
- What are Postman pre-request scripts?

### What are common mistakes in API automation?

**English interview answer**  
Checking only status codes, hard-coding data and URLs, tests depending on each other, ignoring negative and security cases, sleeps instead of polling, not logging requests, clients that hide raw responses, not validating the schema, and not cleaning up data.

**Простое объяснение на русском**  
Проверка только статуса, захардкоженные данные, зависимые тесты, нет негативных кейсов, sleep вместо поллинга, нет логов запросов, нет проверки схемы, нет очистки данных.

**Memory cue**  
Status-only, hard-coded, dependent, no negatives, sleeps.

**Common trap**  
Not mentioning negative testing at all.

**Possible follow-up questions**
- Which of these have you fixed in a real project?
- How do you review API test code?

### How would you explain your API testing strategy in an interview?

**English interview answer**  
I test most business logic at API level because it is fast and stable. For each endpoint I cover positive, negative, boundary, auth and authorization cases; validate schema, values and side effects in the DB and events; use contract tests between services and mocks for external providers; run smoke on every deploy and regression on PR and nightly; and keep a few UI end-to-end tests on top.

**Простое объяснение на русском**  
Основная логика — на уровне API. Для эндпоинта: позитив, негатив, границы, авторизация, схема, значения, побочные эффекты. Контракты между сервисами, моки для внешних провайдеров, smoke на деплой, регресс на PR и ночью.

**Memory cue**  
API-first: cases → contract → side effects → mocks → CI cadence.

**Common trap**  
Describing only tools instead of a strategy.

**Possible follow-up questions**
- How do you decide between API and UI coverage?
- How do you test third-party providers?

## Core 09. Web & Frontend for QA

**Tracks** csharp, java, python

### How do you use browser DevTools when testing?

**English interview answer**  
The Network tab shows every request with status, timing, headers, payload and response — the first place to check if a bug is frontend or backend. Console shows JavaScript errors and warnings. Application shows cookies, localStorage, sessionStorage and cache. Elements lets me inspect the DOM and build locators. I also use throttling, device emulation, Lighthouse and "copy as cURL" to reproduce requests.

**Простое объяснение на русском**  
Network — запросы, статусы, тела, время. Console — JS-ошибки. Application — cookies и storage. Elements — DOM и локаторы. Плюс троттлинг, эмуляция устройств и «Copy as cURL».

**Memory cue**  
Network → Console → Application → Elements.

**Common trap**  
Reporting a UI bug without checking the Network tab first.

**Possible follow-up questions**
- How do you reproduce a request outside the browser?
- How do you simulate a slow network?

### How do you decide whether a bug is on the frontend or the backend?

**English interview answer**  
I open the Network tab and look at the request and response. If the request is wrong (wrong payload, missing field, wrong endpoint) — frontend. If the request is correct but the response is wrong or an error — backend. If the response is correct but the UI shows it wrongly — frontend rendering. I confirm by repeating the request with curl or Postman and attach both to the bug.

**Простое объяснение на русском**  
Смотрю Network: неправильный запрос — фронт, правильный запрос и неправильный ответ — бэк, правильный ответ и неправильное отображение — фронт. Подтверждаю через curl/Postman.

**Memory cue**  
Bad request → FE. Bad response → BE. Good response, bad screen → FE.

**Common trap**  
Assigning the bug by guessing without looking at the traffic.

**Possible follow-up questions**
- What if the request never leaves the browser?
- How do you check caching issues?

### What is the difference between cookies, localStorage and sessionStorage?

**English interview answer**  
Cookies are small key-value pairs sent automatically with every request to their domain; they have expiry, domain, path and flags like HttpOnly, Secure and SameSite, and are typically used for sessions. localStorage keeps data in the browser with no expiry and is not sent to the server. sessionStorage is the same but per tab and cleared when the tab closes. Both storages are readable by JavaScript, so tokens there are exposed to XSS.

**Простое объяснение на русском**  
Cookies отправляются с каждым запросом и имеют флаги HttpOnly, Secure, SameSite. localStorage живёт бессрочно, sessionStorage — пока открыта вкладка. Оба доступны из JS, поэтому токены там уязвимы для XSS.

**Memory cue**  
Cookie = sent with requests. Local = forever. Session = per tab.

**Common trap**  
Saying localStorage data is sent to the server.

**Possible follow-up questions**
- What does HttpOnly protect against?
- How do you set a cookie in a UI test to skip login?

### What is CORS and how do you recognize a CORS error?

**English interview answer**  
CORS is a browser mechanism that controls whether JavaScript from one origin can call an API on another origin. The server must return headers like Access-Control-Allow-Origin; for non-simple requests the browser first sends an OPTIONS preflight. A CORS error appears in the browser console, the request often shows as blocked, and the same call works from Postman or curl because CORS is enforced only by browsers.

**Простое объяснение на русском**  
CORS — механизм браузера, разрешающий JS с одного домена вызывать API другого. Сервер должен вернуть Access-Control-Allow-Origin. Ошибка видна в консоли браузера, а в Postman тот же запрос работает.

**Memory cue**  
Browser-only rule; fixed on the server with Allow-Origin headers.

**Common trap**  
Reporting a CORS error as "the API is down".

**Possible follow-up questions**
- What is a preflight request?
- Why does it work in Postman?

### What is the difference between client-side and server-side validation and why test both?

**English interview answer**  
Client-side validation gives quick feedback in the UI but can be bypassed easily — by DevTools, by calling the API directly or with a script. Server-side validation is the real protection. So I test UI validation for user experience and test the same rules directly on the API with invalid data to make sure the backend rejects it.

**Простое объяснение на русском**  
Валидация на клиенте — для удобства, её легко обойти. Настоящая защита — на сервере. Поэтому те же правила проверяю напрямую через API.

**Memory cue**  
UI validation = UX. API validation = security.

**Common trap**  
Testing validation only through the UI.

**Possible follow-up questions**
- Give an example of a bug where only the frontend validated.
- How would you bypass client validation?

### How does browser caching affect testing?

**English interview answer**  
The browser and CDNs cache static files and some API responses based on headers like Cache-Control, ETag and Expires. Caching can hide a new deployment (old JS bundle), show stale data, or leak private data if private responses are cached publicly. I test with a hard reload or incognito, check cache headers on sensitive endpoints, and verify the cache is invalidated after updates.

**Простое объяснение на русском**  
Кэш браузера и CDN может показывать старую версию фронта, устаревшие данные или даже чужие приватные данные. Проверяю заголовки кэширования и инвалидацию.

**Memory cue**  
Check Cache-Control on private data; hard reload after deploy.

**Common trap**  
Reporting "the fix does not work" while looking at a cached old bundle.

**Possible follow-up questions**
- What does Cache-Control: no-store mean?
- What is an ETag?

### What happens when you type a URL into the browser and press Enter?

**English interview answer**  
The browser parses the URL, resolves the domain via DNS, opens a TCP connection and a TLS handshake for HTTPS, sends the HTTP request, the server or load balancer routes it to a service that returns HTML. The browser parses the HTML, downloads CSS, JS and images, builds the DOM and CSSOM, runs scripts and renders the page; then JavaScript makes further API calls.

**Простое объяснение на русском**  
DNS → TCP и TLS → HTTP-запрос → балансировщик и сервер → HTML → загрузка CSS, JS, картинок → DOM и рендер → JS делает API-вызовы.

**Memory cue**  
DNS → TCP/TLS → HTTP → server → HTML → assets → render → API calls.

**Common trap**  
Skipping DNS and TLS completely.

**Possible follow-up questions**
- Where can latency appear in this chain?
- What is a CDN?

### What is accessibility testing and what basics do you check?

**English interview answer**  
Accessibility testing checks that people with disabilities can use the product, usually against WCAG. Basics: keyboard-only navigation and visible focus, labels for inputs, alt text for images, sufficient colour contrast, correct headings and ARIA roles, screen-reader announcements for errors, and no information conveyed by colour alone. Tools like axe or Lighthouse automate part of it, and manual checks cover the rest.

**Простое объяснение на русском**  
Доступность — продукт можно использовать людям с ограничениями (WCAG). Проверяю навигацию с клавиатуры, подписи полей, alt у картинок, контраст, ARIA, озвучку ошибок. Часть — через axe/Lighthouse, часть вручную.

**Memory cue**  
Keyboard, labels, alt, contrast, ARIA.

**Common trap**  
Thinking an automated scan alone proves accessibility.

**Possible follow-up questions**
- How do you add axe checks to UI tests?
- What is WCAG AA?

### How do you test responsive design and cross-browser compatibility?

**English interview answer**  
I define a matrix from real analytics: main browsers (Chrome, Safari, Firefox, Edge), mobile vs desktop, and key breakpoints. Automated tests run critical flows on several browsers through Playwright projects or a Selenium Grid or cloud provider; layout is checked with device emulation plus a few real devices, and visual regression tools can catch layout shifts.

**Простое объяснение на русском**  
Матрицу браузеров и разрешений строю по аналитике. Ключевые сценарии гоняю в нескольких браузерах, верстку — через эмуляцию устройств, реальные девайсы и визуальную регрессию.

**Memory cue**  
Matrix from analytics, critical flows on all, layout by breakpoints.

**Common trap**  
Testing every test on every browser — expensive and slow.

**Possible follow-up questions**
- What is visual regression testing?
- Is emulation enough for Safari on iOS?

### What is the difference between a single-page application and a traditional multi-page app, and why does it matter for automation?

**English interview answer**  
In a multi-page app each navigation loads a new HTML page from the server. In an SPA (React, Angular, Vue) the page loads once and JavaScript updates the DOM and calls APIs in the background. For automation this means elements appear asynchronously, the URL can change without a page load, and you must wait for specific conditions or network responses rather than page load events.

**Простое объяснение на русском**  
В многостраничном приложении каждая навигация — новая страница. В SPA страница грузится один раз, а JS меняет DOM и ходит в API. Для автотестов это значит асинхронные элементы и ожидание условий, а не загрузки страницы.

**Memory cue**  
SPA = one load, async DOM — wait for conditions.

**Common trap**  
Waiting for "page loaded" in an SPA and getting flaky tests.

**Possible follow-up questions**
- How do you wait for an API response in Playwright?
- What is hydration?

### How do you test file upload and download?

**English interview answer**  
Upload: valid file types and sizes, boundaries (max size, max+1), empty file, wrong extension and wrong content type, special characters in the name, and malicious files; in automation I set the file on the input element instead of using the OS dialog. Download: check the response headers and content, or save the file to a temp folder and verify name, size and content, then clean up.

**Простое объяснение на русском**  
Загрузка: типы, размеры и границы, пустой файл, неверное расширение, спецсимволы в имени; в автотесте подставляю файл в input без системного диалога. Скачивание: проверяю заголовки или сохраняю файл и проверяю содержимое.

**Memory cue**  
Upload via input element; download into temp folder and verify.

**Common trap**  
Trying to automate the OS file dialog.

**Possible follow-up questions**
- How do you verify a downloaded PDF or CSV?
- How do you test a virus file upload safely?

### What should a QA engineer know about frontend performance?

**English interview answer**  
Core Web Vitals: LCP (largest content render), INP (interaction responsiveness) and CLS (layout shift), plus bundle size, number of requests, image optimization and caching. I measure with Lighthouse or WebPageTest and watch for regressions after releases, especially on slow devices and networks.

**Простое объяснение на русском**  
Core Web Vitals: LCP — скорость отрисовки главного контента, INP — отклик на действия, CLS — сдвиги вёрстки. Плюс размер бандла и число запросов. Меряю Lighthouse на медленной сети.

**Memory cue**  
LCP, INP, CLS — measured on slow devices.

**Common trap**  
Testing performance only on a fast developer laptop.

**Possible follow-up questions**
- How would you add a Lighthouse check to CI?
- What causes layout shift?

## Core 10. UI Automation

**Tracks** csharp, java, python

### What is the difference between Selenium and Playwright?

**English interview answer**  
Selenium uses the W3C WebDriver protocol through browser drivers, supports many languages and browsers, and has a huge ecosystem and Grid; waits are mostly explicit. Playwright talks to browsers over its own protocol, has built-in auto-waiting, browser contexts for fast isolation, network interception, tracing and parallelism out of the box. For a new web project I usually prefer Playwright; Selenium is still common in existing projects and on real-device grids.

**Простое объяснение на русском**  
Selenium — W3C WebDriver, огромная экосистема, Grid, явные ожидания. Playwright — автоожидание, контексты браузера, перехват сети, трейсы и параллельность из коробки. Для нового проекта чаще выбираю Playwright.

**Memory cue**  
Selenium = standard + ecosystem. Playwright = auto-wait + contexts + tracing.

**Common trap**  
Saying one is simply "better" without trade-offs.

**Possible follow-up questions**
- What is a browser context?
- How does Playwright handle waits?

### How do you choose good locators?

**English interview answer**  
Priority: dedicated test ids (data-testid), then accessible roles and labels (getByRole, getByLabel), then stable ids or names, then short CSS selectors. I avoid long XPath chains, indexes, generated class names and text that changes with translations. If there are no stable attributes, I ask developers to add test ids.

**Простое объяснение на русском**  
Приоритет: data-testid → роль и label → стабильный id → короткий CSS. Избегаю длинных XPath, индексов, сгенерированных классов и текста, который меняется при переводе.

**Memory cue**  
test-id > role/label > id > short CSS > XPath.

**Common trap**  
Copying the full XPath from DevTools.

**Possible follow-up questions**
- When is XPath still useful?
- How do you convince developers to add test ids?

### Why are brittle locators dangerous and how do you stabilize a flaky selector strategy?

**English interview answer**  
Brittle locators break on every small UI change, create false failures and slow down the team, so people stop trusting tests. To stabilize: move to test ids or role-based locators, keep locators in one place (page or component objects), make them relative to a stable container, and review locators in code review.

**Простое объяснение на русском**  
Хрупкие локаторы ломаются от любой мелочи и подрывают доверие к тестам. Лечим: test id или локаторы по роли, локаторы в одном месте, привязка к стабильному контейнеру.

**Memory cue**  
Stable attribute + one place + relative to container.

**Common trap**  
Fixing each broken locator with another absolute XPath.

**Possible follow-up questions**
- How do you find all tests affected by a locator change?
- What is a component-scoped locator?

### What is an explicit wait and what is synchronization in UI automation?

**English interview answer**  
Synchronization means making the test wait until the application is in the expected state before acting or asserting. An explicit wait polls for a specific condition (visible, clickable, text, URL, network response) with a timeout. Implicit waits apply a global timeout to element lookup only and can make timing unpredictable; Playwright's auto-waiting and web-first assertions do this for you.

**Простое объяснение на русском**  
Синхронизация — ждём, пока приложение придёт в нужное состояние. Явное ожидание опрашивает конкретное условие с таймаутом. Неявное — глобальный таймаут поиска элемента, его не смешивают с явными.

**Memory cue**  
Wait for state, not for time.

**Common trap**  
Mixing implicit and explicit waits in Selenium.

**Possible follow-up questions**
- What condition do you wait for after a form submit?
- What are web-first assertions?

### What causes flaky UI tests?

**English interview answer**  
Bad synchronization (sleeps, waiting for the wrong condition), brittle locators, shared or dirty data, test order dependency, animations and overlays, environment slowness, third-party scripts, viewport differences, and real race conditions in the app. I collect traces and screenshots to find which one it is before changing anything.

**Простое объяснение на русском**  
Плохая синхронизация, хрупкие локаторы, общие данные, зависимость от порядка, анимации и оверлеи, медленное окружение, сторонние скрипты, реальные гонки в приложении.

**Memory cue**  
Sync, locators, data, order, environment.

**Common trap**  
Adding a longer sleep as the fix.

**Possible follow-up questions**
- How do you handle animations?
- How do you find the cause of an intermittent failure?

### How do you handle stale elements and dynamic elements?

**English interview answer**  
A stale element happens when the DOM node you saved was re-rendered, so the reference is no longer valid. The fix is to locate the element again right before using it (lazy locators, Playwright locators are re-evaluated automatically) and to wait for the re-render to finish. For dynamic ids or lists, I use stable attributes and locate by content within a container.

**Простое объяснение на русском**  
Stale element — сохранённый элемент перерисовали, и ссылка устарела. Ищем элемент заново перед действием и ждём окончания перерисовки. Для динамических id используем стабильные атрибуты.

**Memory cue**  
Do not keep element references — keep locators.

**Common trap**  
Catching StaleElementReferenceException and retrying blindly everywhere.

**Possible follow-up questions**
- Why do Playwright locators avoid this problem?
- How do you click a row by its text?

### How would you handle popups, iframes and multiple tabs?

**English interview answer**  
For iframes I switch the context to the frame (Selenium switchTo().frame, Playwright frameLocator) and back afterwards. For new tabs or windows I wait for the new page or window handle, switch to it and close it at the end. For JavaScript alerts I accept or dismiss through the alert API or register a dialog handler; HTML modals are normal elements.

**Простое объяснение на русском**  
iframe — переключаемся в фрейм и обратно. Новые вкладки — ждём новую страницу или window handle и переключаемся. JS-алерты — через API алертов или обработчик диалогов.

**Memory cue**  
Frame → switch. Tab → wait for new page. Alert → dialog handler.

**Common trap**  
Forgetting to switch back from the iframe.

**Possible follow-up questions**
- How do you handle a 3-D Secure iframe?
- How do you test a link that opens a new tab?

### How do you know whether a failure is a product bug or a test bug?

**English interview answer**  
I look at the artifacts: screenshot, trace, logs and the network calls. I rerun the test locally and manually reproduce the scenario. If the product behaves wrongly manually or the API returns wrong data, it is a product bug. If the scenario works manually but the test failed because of timing, locators, data or environment, it is a test or environment issue, and I fix or classify it.

**Простое объяснение на русском**  
Смотрю артефакты, перезапускаю тест, повторяю сценарий руками. Руками тоже сломано — баг продукта. Руками работает — проблема теста, данных или окружения.

**Memory cue**  
Reproduce manually: broken by hand = product; works by hand = test/env.

**Common trap**  
Marking every failure as "flaky" without investigation.

**Possible follow-up questions**
- How do you classify failures in reports?
- How do you prevent environment failures from hiding real bugs?

### How much should UI tests validate and what belongs in Page Object versus tests?

**English interview answer**  
UI tests should validate user-visible behaviour for critical journeys — the flow works and the key result is shown. Detailed business rules and field combinations belong at API or unit level. Page objects contain locators and user actions; tests contain the scenario, test data and assertions.

**Простое объяснение на русском**  
UI-тесты проверяют видимое поведение ключевых сценариев. Детальную бизнес-логику проверяют на уровне API. В Page Object — локаторы и действия, в тестах — сценарий и ассерты.

**Memory cue**  
UI checks the journey; API checks the rules.

**Common trap**  
Testing all validation combinations through the UI.

**Possible follow-up questions**
- Which assertions would you keep in a checkout UI test?
- Should a page object return data for assertions?

### How do you keep UI tests fast?

**English interview answer**  
Set up state through the API or DB instead of clicking, reuse authentication state (saved cookies or storage state), run in parallel with isolated browser contexts, run headless in CI, avoid sleeps, mock slow third parties when they are not under test, and keep the UI suite small by pushing checks down to the API level.

**Простое объяснение на русском**  
Готовить данные через API, переиспользовать авторизацию, запускать параллельно и headless, никаких sleep, мокать сторонние сервисы, держать UI-набор небольшим.

**Memory cue**  
API setup + saved auth + parallel + no sleeps + small suite.

**Common trap**  
Logging in through the UI in every test.

**Possible follow-up questions**
- How do you reuse login state in Playwright?
- Which part of a UI test is usually the slowest?

### How do screenshots, videos and traces help debugging?

**English interview answer**  
A screenshot shows the final state at failure; a video shows the sequence; a Playwright trace shows each action with DOM snapshots, network calls and console logs, so I can often find the cause without rerunning. In CI I record them only on failure or first retry to save time and storage.

**Простое объяснение на русском**  
Скриншот — конечное состояние, видео — последовательность, трейс Playwright — каждое действие со снимком DOM, сетью и консолью. В CI пишем только при падении.

**Memory cue**  
Screenshot = what, video = how, trace = why.

**Common trap**  
Recording video for all tests all the time.

**Possible follow-up questions**
- How do you open a Playwright trace?
- How long do you keep artifacts?

### What should go into a UI smoke suite and what should never be automated at UI level first?

**English interview answer**  
Smoke: login, main navigation, one critical business flow end-to-end (for example a payment or checkout), and a key page per module — a few minutes total. Not first at UI level: validation matrices, calculations, permissions per role and data combinations — they are faster and more stable at API or unit level. Visual design details and exploratory checks stay manual or go to visual testing.

**Простое объяснение на русском**  
Smoke: логин, навигация, один ключевой сценарий целиком. Не автоматизировать сначала в UI: матрицы валидаций, расчёты, права ролей — это делается через API.

**Memory cue**  
UI smoke = few critical journeys; rules go to API.

**Common trap**  
A UI smoke suite that runs for an hour.

**Possible follow-up questions**
- How do you choose the critical journeys?
- When would you add a UI test for a bug?

### How do you design reusable UI actions and components?

**English interview answer**  
I create component objects for repeated widgets — tables, date pickers, dropdowns, modals — scoped to a root locator, with methods like `SelectRowByText`. Pages compose components. Actions are user-level and return meaningful results, and waiting is built into the actions so tests do not repeat it.

**Простое объяснение на русском**  
Повторяющиеся виджеты (таблица, датапикер, модалка) — отдельные компоненты с корневым локатором. Страницы состоят из компонентов, ожидания встроены в действия.

**Memory cue**  
Component = root locator + user-level actions.

**Common trap**  
Copy-pasting the same table logic into every page object.

**Possible follow-up questions**
- How do you handle two identical components on one page?
- How do you test a custom dropdown?

### How do you test mobile web or native mobile apps at a high level?

**English interview answer**  
For mobile web I use device emulation for layout and real devices or cloud farms (BrowserStack, Sauce Labs) for critical flows. For native apps the common tool is Appium (on top of XCUITest and UiAutomator2) or platform tools like Espresso and XCUITest. Specific checks: interruptions (calls, push), network changes, permissions, orientation, app backgrounding and install or upgrade.

**Простое объяснение на русском**  
Мобильный веб — эмуляция и реальные устройства в облаке. Нативные приложения — Appium или Espresso/XCUITest. Специфика: прерывания, сеть, разрешения, ориентация, обновление приложения.

**Memory cue**  
Emulate for layout, real devices for confidence.

**Common trap**  
Assuming desktop browser emulation covers iOS Safari behaviour.

**Possible follow-up questions**
- What is the difference between Appium and Espresso?
- What is a device farm?

### How do you review UI automation code?

**English interview answer**  
I check that tests are readable as scenarios, locators are stable and live in page or component objects, there are no sleeps, data is created per test, assertions are meaningful, there is no duplication, tests are independent and parallel-safe, and failures will produce useful artifacts and messages.

**Простое объяснение на русском**  
Проверяю читаемость, стабильные локаторы в page objects, отсутствие sleep, свои данные у каждого теста, осмысленные ассерты, независимость и параллельность, полезные сообщения при падении.

**Memory cue**  
Readable, stable, no sleeps, own data, independent.

**Common trap**  
Reviewing only formatting and naming.

**Possible follow-up questions**
- What is your most common review comment?
- How do you review a test you cannot run locally?

### How would you explain your UI automation strategy in an interview?

**English interview answer**  
I keep the UI suite small and focused on critical user journeys, with most checks at API level. I use Playwright or Selenium with page and component objects, test-id locators, condition-based waits, API-based setup and reused auth state, parallel runs with isolated contexts, and traces and screenshots on failure. Smoke runs on every deploy, the rest nightly or on relevant PRs.

**Простое объяснение на русском**  
UI-набор небольшой, только ключевые сценарии. Page/Component Objects, test-id, ожидания по условию, подготовка через API, параллельный запуск, трейсы при падении. Smoke на деплой, остальное ночью.

**Memory cue**  
Few journeys, stable locators, API setup, parallel, artifacts.

**Common trap**  
Saying "we automate every manual test case through the UI".

**Possible follow-up questions**
- How many UI tests do you have and how long do they run?
- What do you do with a flaky UI test?

## Core 11. SQL & Databases

**Tracks** csharp, java, python

### What is the difference between INNER JOIN, LEFT JOIN, RIGHT JOIN and FULL JOIN?

**English interview answer**  
INNER JOIN returns only rows with matches in both tables. LEFT JOIN returns all rows from the left table and matched rows from the right, with NULLs where there is no match. RIGHT JOIN is the mirror image. FULL JOIN returns all rows from both sides with NULLs where there is no match. A classic trap: a WHERE condition on the right table after a LEFT JOIN removes the NULL rows and turns it into an inner join; put such conditions into ON.

**Простое объяснение на русском**  
INNER — только совпадения. LEFT — все строки слева плюс совпадения справа (иначе NULL). FULL — всё с обеих сторон. Ловушка: условие на правую таблицу в WHERE после LEFT JOIN превращает его в INNER.

**Memory cue**  
INNER = both. LEFT = all left. FULL = all.

**Common trap**  
Filtering the right table in WHERE after a LEFT JOIN.

**Possible follow-up questions**
- How do you find customers without orders?
- What is a CROSS JOIN?

### What is the difference between WHERE and HAVING, and how does GROUP BY work?

**English interview answer**  
GROUP BY groups rows with the same values so aggregate functions (COUNT, SUM, AVG, MIN, MAX) are calculated per group. WHERE filters rows before grouping; HAVING filters groups after aggregation. Example: `SELECT merchant_id, COUNT(*) FROM payments WHERE status = 'FAILED' GROUP BY merchant_id HAVING COUNT(*) > 10`.

**Простое объяснение на русском**  
GROUP BY группирует строки для агрегатов. WHERE фильтрует строки до группировки, HAVING — группы после.

**Memory cue**  
WHERE before grouping, HAVING after.

**Common trap**  
Using an aggregate inside WHERE.

**Possible follow-up questions**
- What is the logical order of SQL clauses?
- Can you use HAVING without GROUP BY?

### How do you find duplicate records with SQL?

**English interview answer**  
Group by the columns that should be unique and keep groups with more than one row: `SELECT email, COUNT(*) FROM users GROUP BY email HAVING COUNT(*) > 1`. To see the full duplicate rows, join back to the table or use a window function: `ROW_NUMBER() OVER (PARTITION BY email ORDER BY created_at)` and take rows where the number is greater than 1.

**Простое объяснение на русском**  
Группирую по полям, которые должны быть уникальными, и оставляю группы с COUNT(*) > 1. Чтобы увидеть сами строки — JOIN обратно или ROW_NUMBER() OVER (PARTITION BY ...).

**Memory cue**  
GROUP BY + HAVING COUNT(*) > 1.

**Common trap**  
Forgetting case and whitespace differences ("A@x.com" vs "a@x.com ").

**Possible follow-up questions**
- How would you delete duplicates and keep the oldest row?
- How do you prevent duplicates at DB level?

### How do you find the second highest value or the top N per group?

**English interview answer**  
Second highest: `SELECT MAX(amount) FROM payments WHERE amount < (SELECT MAX(amount) FROM payments)`, or `DENSE_RANK() OVER (ORDER BY amount DESC)` and filter rank = 2. Top N per group: `ROW_NUMBER() OVER (PARTITION BY merchant_id ORDER BY amount DESC)` in a subquery or CTE, then filter `rn <= N`.

**Простое объяснение на русском**  
Второе максимальное — через MAX с подзапросом или DENSE_RANK. Топ-N в группе — ROW_NUMBER() OVER (PARTITION BY ... ORDER BY ...) и фильтр rn <= N.

**Memory cue**  
Window functions: ROW_NUMBER, RANK, DENSE_RANK with PARTITION BY.

**Common trap**  
Using LIMIT 1 OFFSET 1 without handling equal values.

**Possible follow-up questions**
- What is the difference between RANK and DENSE_RANK?
- What is a CTE?

### How do you find orphan records?

**English interview answer**  
Orphans are child rows without a parent, for example payments that reference a non-existent order. Use a LEFT JOIN and check for NULL on the parent side: `SELECT p.* FROM payments p LEFT JOIN orders o ON o.id = p.order_id WHERE o.id IS NULL`, or `NOT EXISTS`. They usually point to missing foreign keys or broken delete logic.

**Простое объяснение на русском**  
Сироты — дочерние записи без родителя. LEFT JOIN и проверка родителя на NULL или NOT EXISTS. Обычно это признак отсутствия внешних ключей или кривого удаления.

**Memory cue**  
LEFT JOIN … WHERE parent.id IS NULL.

**Common trap**  
Using NOT IN with a subquery that may contain NULL, which returns nothing.

**Possible follow-up questions**
- Why can NOT IN behave unexpectedly with NULLs?
- What is a foreign key constraint?

### What is the difference between DELETE, TRUNCATE and DROP?

**English interview answer**  
DELETE removes selected rows (with WHERE), is logged per row, fires triggers and can be rolled back in a transaction. TRUNCATE removes all rows quickly, usually resets identity counters and has limited logging. DROP removes the whole table with its structure. In test data cleanup I use DELETE with a precise WHERE or recreate the test schema.

**Простое объяснение на русском**  
DELETE — удаляет выбранные строки, можно откатить. TRUNCATE — быстро очищает всю таблицу. DROP — удаляет таблицу целиком.

**Memory cue**  
DELETE rows, TRUNCATE all rows, DROP the table.

**Common trap**  
Running DELETE without WHERE on a shared environment.

**Possible follow-up questions**
- Can TRUNCATE be rolled back?
- How do you clean test data safely?

### What is a transaction and what does ACID mean?

**English interview answer**  
A transaction is a group of operations executed as one unit: either all are committed or all are rolled back. ACID: Atomicity (all or nothing), Consistency (constraints remain valid), Isolation (concurrent transactions do not see each other's partial work, depending on the isolation level), Durability (committed data survives crashes). For payments this guarantees, for example, that a debit and a credit happen together.

**Простое объяснение на русском**  
Транзакция — всё или ничего. ACID: атомарность, согласованность, изоляция, долговечность. В платежах списание и зачисление проходят вместе или не проходят вовсе.

**Memory cue**  
All or nothing; commit or rollback.

**Common trap**  
Thinking isolation always means full serial execution.

**Possible follow-up questions**
- What are isolation levels?
- What are dirty reads and phantom reads?

### What are transaction isolation levels at a high level?

**English interview answer**  
Read Uncommitted allows dirty reads. Read Committed (a common default) shows only committed data but allows non-repeatable reads. Repeatable Read keeps rows you read stable inside the transaction. Serializable behaves as if transactions ran one after another. Higher isolation means fewer anomalies but more locking or conflicts.

**Простое объяснение на русском**  
Read Uncommitted — грязное чтение. Read Committed — только закоммиченное. Repeatable Read — прочитанные строки не меняются. Serializable — как будто транзакции идут по очереди. Выше уровень — меньше аномалий, больше блокировок.

**Memory cue**  
Higher isolation = fewer anomalies, more contention.

**Common trap**  
Not knowing which anomaly each level prevents.

**Possible follow-up questions**
- What is a lost update?
- How would you test a race between two payments on one account?

### What is an index and why is it useful? What does it slow down?

**English interview answer**  
An index is a data structure (usually a B-tree) that lets the database find rows by a column without scanning the whole table, which speeds up WHERE, JOIN and ORDER BY. It slows down INSERT, UPDATE and DELETE because the index must be updated, and it uses storage. Too many or wrong indexes hurt; I check slow queries with EXPLAIN.

**Простое объяснение на русском**  
Индекс — структура (обычно B-дерево), ускоряющая поиск, JOIN и сортировку. Замедляет вставку и обновление и занимает место. Медленные запросы смотрю через EXPLAIN.

**Memory cue**  
Index = faster reads, slower writes.

**Common trap**  
Saying indexes always make the database faster.

**Possible follow-up questions**
- What is a composite index and does column order matter?
- What does EXPLAIN show?

### What is normalization at a high level?

**English interview answer**  
Normalization organizes data to reduce duplication and update anomalies: each fact is stored once, and tables are linked by keys. First normal form: atomic values; second: no partial dependency on a composite key; third: no dependency on non-key columns. Denormalization is sometimes done on purpose for read performance or reporting.

**Простое объяснение на русском**  
Нормализация — каждый факт хранится один раз, таблицы связаны ключами. Это убирает дубли и аномалии обновления. Денормализуют осознанно ради скорости чтения.

**Memory cue**  
Store each fact once.

**Common trap**  
Reciting normal forms without explaining why they matter.

**Possible follow-up questions**
- What anomalies does normalization prevent?
- When is denormalization reasonable?

### How do you prepare test data in a database?

**English interview answer**  
Preferably through the application API so business rules are applied. When direct DB setup is needed — large volumes or hard-to-reach states — I use SQL scripts or migrations, Testcontainers with a fresh database, or transactions that are rolled back after the test. Data has unique keys per test and is cleaned up.

**Простое объяснение на русском**  
Лучше через API приложения, чтобы сработала бизнес-логика. Напрямую в БД — для больших объёмов или труднодостижимых состояний: скрипты, Testcontainers, откат транзакций.

**Memory cue**  
API first; DB inserts for volume or hard states.

**Common trap**  
Inserting rows directly and skipping fields that the app normally fills.

**Possible follow-up questions**
- What are the risks of inserting data directly into the DB?
- How does Testcontainers help?

### How do you validate DB state after API operations without making tests brittle?

**English interview answer**  
I check only the fields that matter for the scenario — status, amount, foreign keys — through a small query helper or repository, not by comparing whole rows. When there is a public API to read the state, I prefer it and use DB checks for things the API does not expose, like audit records or internal statuses.

**Простое объяснение на русском**  
Проверяю только важные для сценария поля через небольшой хелпер, а не всю строку целиком. Если состояние доступно через API, предпочитаю API.

**Memory cue**  
Check what matters; prefer the API when it exposes the state.

**Common trap**  
Asserting on every column including timestamps and generated ids.

**Possible follow-up questions**
- How do you handle schema changes in tests?
- Should tests have write access to production-like DBs?

### What are common DB checks in test automation?

**English interview answer**  
Record created with correct values and status, no duplicates, correct relations and no orphans, audit or history rows written, correct rounding and currency of amounts, soft-delete flags, transaction rolled back on error with no partial data, and data migrations applied correctly.

**Простое объяснение на русском**  
Запись создана с нужными значениями, нет дублей и сирот, записан аудит, суммы округлены правильно, при ошибке нет частично записанных данных, миграции применены.

**Memory cue**  
Created, correct, unique, related, audited, no partial writes.

**Common trap**  
Checking only that a row exists.

**Possible follow-up questions**
- How do you test a DB migration?
- How do you test rollback on failure?

### What is the difference between SQL and NoSQL databases?

**English interview answer**  
SQL databases (PostgreSQL, MySQL, SQL Server) have a fixed schema, relations, joins and strong transactions. NoSQL databases include document stores (MongoDB), key-value (Redis), wide-column (Cassandra) and search (Elasticsearch); they have flexible schemas and scale horizontally, often with weaker or tunable consistency. For testing I need to know the query language and consistency model of the store I check.

**Простое объяснение на русском**  
SQL — фиксированная схема, связи, JOIN, транзакции. NoSQL — документы, key-value, колоночные, поисковые; гибкая схема, горизонтальное масштабирование, часто слабее консистентность.

**Memory cue**  
SQL = schema + joins + ACID. NoSQL = flexible + scalable + tunable consistency.

**Common trap**  
Saying NoSQL has no schema at all — the schema moves into the application.

**Possible follow-up questions**
- How would you check data in MongoDB?
- What is Redis used for in your system?

## Core 12. Git, CI/CD, Docker, Observability

**Tracks** csharp, java, python

### What is the difference between git merge and git rebase?

**English interview answer**  
Merge combines branches with a merge commit and keeps the real history. Rebase moves your commits on top of the target branch and rewrites them, giving a linear history. I rebase my own feature branch to keep it up to date, and never rebase shared branches that others have pulled, because it rewrites their history.

**Простое объяснение на русском**  
Merge объединяет ветки merge-коммитом и сохраняет историю. Rebase переносит коммиты поверх целевой ветки и переписывает их. Свою ветку можно ребейзить, общую — нельзя.

**Memory cue**  
Merge keeps history; rebase rewrites it — never on shared branches.

**Common trap**  
Force-pushing a rebased shared branch.

**Possible follow-up questions**
- What is a squash merge?
- What is cherry-pick?

### How do you handle conflicts in Git and what is a pull request workflow?

**English interview answer**  
In a PR workflow I create a feature branch, commit small logical changes, push, open a pull request, CI runs tests, reviewers comment, I fix and then merge into main. On a conflict I update from main, open the conflicting files, understand both changes, resolve, run the tests locally and push. Small PRs reduce conflicts.

**Простое объяснение на русском**  
Ветка → небольшие коммиты → PR → CI → ревью → merge. При конфликте подтягиваю main, разбираюсь в обоих изменениях, разрешаю, прогоняю тесты.

**Memory cue**  
Branch → PR → CI → review → merge. Conflict: understand both sides, run tests.

**Common trap**  
Resolving a conflict by blindly taking "mine".

**Possible follow-up questions**
- What makes a good commit message?
- How big should a PR be?

### What should be checked in a code review of test code?

**English interview answer**  
Correctness of the test (does it really check the requirement, can it fail), readability, independence and parallel safety, stable locators and no sleeps, proper data setup and cleanup, no duplication, meaningful assertion messages, no secrets, and that it runs green in CI. I give specific, kind comments and separate blocking issues from suggestions.

**Простое объяснение на русском**  
Проверяю, что тест реально может упасть и проверяет требование; читаемость, независимость, отсутствие sleep, данные и очистку, отсутствие секретов, зелёный CI. Комментарии конкретные, блокирующие отделены от пожеланий.

**Memory cue**  
Can it fail? Is it readable, independent, clean?

**Common trap**  
Approving a test that can never fail.

**Possible follow-up questions**
- How do you check that a test can fail?
- How do you handle disagreements in review?

### What are CI and CD?

**English interview answer**  
Continuous Integration means every change is merged often and automatically built and tested, so problems are found within minutes. Continuous Delivery means every validated build can be released to production at any time with a button; Continuous Deployment releases it automatically. Automated tests are the quality gates in this pipeline.

**Простое объяснение на русском**  
CI — каждое изменение часто сливается и автоматически собирается и тестируется. CD — каждую проверенную сборку можно выпустить (Delivery) или она выпускается автоматически (Deployment).

**Memory cue**  
CI = merge + build + test often. CD = always releasable.

**Common trap**  
Mixing up continuous delivery and continuous deployment.

**Possible follow-up questions**
- What are quality gates?
- What is a deployment pipeline?

### What should happen in a test automation CI pipeline?

**English interview answer**  
Checkout, build and static checks, unit tests, then deploy to a test environment or start services in Docker, run API smoke and contract tests, then API regression and a small UI suite, publish reports and artifacts (Allure, traces, logs), notify the team and block the merge if gates fail. Heavy suites run nightly or in parallel shards.

**Простое объяснение на русском**  
Сборка и линтеры → unit → деплой или Docker → API smoke и контракты → API-регресс и немного UI → отчёты и артефакты → уведомления → блокировка merge при провале.

**Memory cue**  
Build → unit → deploy → smoke → regression → report → gate.

**Common trap**  
Pipelines where test failures do not block anything.

**Possible follow-up questions**
- How do you shard tests?
- Where do you store test reports?

### How do you decide what runs on every commit versus nightly?

**English interview answer**  
On every commit or PR: fast, reliable checks — unit, contract, API smoke and tests for the changed area — within about 10–15 minutes. Nightly: full API regression, full UI suite, cross-browser, long data and performance tests. Before a release: the full set plus exploratory testing.

**Простое объяснение на русском**  
На каждый PR — быстрые и стабильные проверки (до 10–15 минут). Ночью — полный регресс, UI, кроссбраузер, нагрузка. Перед релизом — всё плюс исследовательское тестирование.

**Memory cue**  
PR = fast and reliable. Nightly = full and slow.

**Common trap**  
Making every PR wait for an hour-long UI suite.

**Possible follow-up questions**
- How do you select tests for the changed area?
- What happens when the nightly run fails?

### How do you deal with flaky tests in CI?

**English interview answer**  
I make flakiness visible: track pass/fail history per test and tests that pass only on retry. A flaky test gets a ticket and an owner, is quarantined from blocking gates but still runs, and is fixed or deleted within an agreed time. Retries are limited and reported, never silent.

**Простое объяснение на русском**  
Делаю флаки видимыми: история прогонов, тесты, проходящие только с ретраем. Флаки — в карантин с тикетом и владельцем, но продолжает запускаться. Ретраи только с отчётностью.

**Memory cue**  
Visible, owned, quarantined, fixed or deleted.

**Common trap**  
Silent automatic reruns until green.

**Possible follow-up questions**
- How do you detect flaky tests automatically?
- What is your quarantine policy?

### What is Docker and why is it useful for testing?

**English interview answer**  
Docker packages an application with its dependencies into a container that runs the same everywhere. For testing it gives reproducible environments: databases, queues and mock servers started with docker-compose or Testcontainers, browsers for UI tests in containers, and the test runner itself in a container in CI, so "works on my machine" problems disappear.

**Простое объяснение на русском**  
Docker упаковывает приложение с зависимостями в контейнер, который везде работает одинаково. Для тестов: БД, очереди и моки через docker-compose или Testcontainers, браузеры и сам раннер в контейнере.

**Memory cue**  
Same container everywhere = reproducible tests.

**Common trap**  
Saying Docker is a virtual machine.

**Possible follow-up questions**
- What is the difference between a container and a VM?
- What is docker-compose used for?

### What is the difference between a Docker image and a container?

**English interview answer**  
An image is a read-only template built from a Dockerfile in layers — the application and everything it needs. A container is a running instance of an image with its own writable layer, network and process. One image can run as many containers; data in a container is lost when it is removed unless volumes are used.

**Простое объяснение на русском**  
Образ — неизменяемый шаблон из Dockerfile. Контейнер — запущенный экземпляр образа. Из одного образа много контейнеров; данные теряются без volume.

**Memory cue**  
Image = class. Container = object.

**Common trap**  
Expecting data written inside a container to survive its removal.

**Possible follow-up questions**
- What is a volume?
- What is a multi-stage build?

### What logs would you collect when tests fail and how do you debug "works locally, fails in CI"?

**English interview answer**  
I collect test logs with steps, API requests and responses, screenshots, traces and console logs, service logs for the time window (through the trace id), environment and build version, and container logs. For "works locally, fails in CI" I compare differences: environment variables and config, data, timing and resources (CI is slower, headless), browser and OS versions, parallelism, time zone and locale, network access and secrets. Then I reproduce with the CI Docker image locally.

**Простое объяснение на русском**  
Собираю логи шагов, запросы и ответы, скриншоты, трейсы, логи сервисов по traceId, версии сборки. Для «локально работает, в CI нет» сравниваю конфиг, данные, скорость, headless, версии, параллельность, часовой пояс и запускаю CI-образ локально.

**Memory cue**  
Diff the environments: config, data, timing, versions, parallel, timezone.

**Common trap**  
Rerunning until it passes and moving on.

**Possible follow-up questions**
- How do you run the CI container locally?
- How do time zones break tests?

### What is observability and how do you use logs, metrics and traces in testing?

**English interview answer**  
Observability is the ability to understand the system's internal state from its outputs: logs (events with context), metrics (numbers over time — error rate, latency, throughput) and traces (a request's path through services). In testing I use Kibana or Grafana Loki to find logs by trace id, Grafana or Prometheus dashboards to check error rates and latency after a deployment, and Jaeger or Zipkin traces to see which service slowed down or failed.

**Простое объяснение на русском**  
Наблюдаемость — понимание внутреннего состояния системы по логам, метрикам и трейсам. Логи ищу в Kibana по traceId, метрики смотрю в Grafana после деплоя, трейсы — чтобы найти медленный или упавший сервис.

**Memory cue**  
Logs = what happened, metrics = how much, traces = where.

**Common trap**  
Saying observability is the same as monitoring.

**Possible follow-up questions**
- How do you search logs in Kibana (KQL)?
- What is a correlation id?

### How do you use Kibana or another log tool to investigate a problem?

**English interview answer**  
I select the right index and time range, filter by service, environment, level (ERROR) and the correlation or trace id from the failing response, then read the log lines around the error, find the exception and stack trace, and follow the same trace id into other services. I save a link to the query and attach it to the bug.

**Простое объяснение на русском**  
Выбираю индекс и время, фильтрую по сервису, окружению, уровню ERROR и traceId, читаю контекст вокруг ошибки, нахожу стек-трейс и иду по тому же traceId в другие сервисы. Ссылку на запрос прикладываю к багу.

**Memory cue**  
Time range → service → level → trace id → stack trace → next service.

**Common trap**  
Searching the whole day of logs by keyword without a time range or trace id.

**Possible follow-up questions**
- What is KQL?
- What would you do if there is no trace id?

### What metrics would you track for automation health and how do you reduce CI feedback time?

**English interview answer**  
Metrics: pass rate, flaky rate, suite duration, time to triage a failure, number of bugs found by automation, and coverage of critical flows. To reduce feedback time: parallelize and shard, run tests by impacted area, move UI checks to API, reuse auth and data setup, cache dependencies and Docker layers, and fail fast on smoke.

**Простое объяснение на русском**  
Метрики: pass rate, флаки, длительность, время разбора падений, найденные баги, покрытие ключевых сценариев. Ускорение: параллельность и шардирование, тесты по затронутой области, перенос в API, кэш зависимостей, fail fast.

**Memory cue**  
Measure duration and flakiness; parallelize and push down.

**Common trap**  
Measuring success by the number of tests.

**Possible follow-up questions**
- What is test impact analysis?
- How would you cut a 60-minute suite to 15?

### What are common CI anti-patterns?

**English interview answer**  
Ignored red builds, silent retries, long pipelines that block everyone, tests depending on a shared long-lived environment with manual data, secrets in the repo, no artifacts on failure, everything in one giant job, and nobody owning test failures.

**Простое объяснение на русском**  
Игнорируемый красный билд, тихие ретраи, очень долгие пайплайны, общий окружение с ручными данными, секреты в репозитории, нет артефактов, никто не отвечает за падения.

**Memory cue**  
Red is normal = CI is dead.

**Common trap**  
Accepting "it's always red, just ignore it".

**Possible follow-up questions**
- How do you get the team to care about red builds?
- Who owns a failing test?

### What are environments in the delivery process and how do they affect testing?

**English interview answer**  
Typical environments are local, dev, test or QA, staging (pre-prod, as close to production as possible) and production. Differences between them — config, data, versions of dependencies, feature flags, scale — are a common source of bugs and flaky tests. I keep environment config explicit and check the deployed version before testing.

**Простое объяснение на русском**  
Обычно: локально, dev, test/QA, stage (как прод) и прод. Различия в конфиге, данных, версиях и флагах — частый источник багов и флаки.

**Memory cue**  
Know which version is deployed where before you test.

**Common trap**  
Testing on an environment without checking which build is deployed.

**Possible follow-up questions**
- What are feature flags and how do you test them?
- What do you test in production?

### How do you test feature flags?

**English interview answer**  
I test both states of the flag (on and off), the transition when the flag changes at runtime, targeting rules (per user, merchant or percentage), and the default when the flag service is unavailable. Tests control the flag explicitly through the flag service API or config, never depending on its current value.

**Простое объяснение на русском**  
Проверяю оба состояния флага, переключение на лету, правила таргетинга и поведение при недоступности сервиса флагов. В тестах флаг задаётся явно.

**Memory cue**  
Both states + switch + targeting + fallback.

**Common trap**  
Tests that silently depend on the current flag value in the environment.

**Possible follow-up questions**
- How do you avoid testing every combination of flags?
- When should old flags be removed?

## Core 13. Payments & Fintech Domain

**Tracks** csharp, java, python

### What is the lifecycle of a card payment?

**English interview answer**  
Authorization: the issuer checks the card and funds and reserves the amount. Capture: the merchant confirms the charge, either immediately (sale) or later, for example on shipping; an uncaptured authorization can be voided or expires. Clearing and settlement: money moves between banks through the card network to the acquirer and then to the merchant. After that a refund can return money, and a chargeback is a dispute initiated by the cardholder through the issuer.

**Простое объяснение на русском**  
Авторизация (резерв средств) → списание (capture) или отмена (void) → клиринг и расчёты (settlement) → возможен возврат (refund) или чарджбэк (спор, инициированный держателем карты).

**Memory cue**  
Auth → Capture/Void → Settlement → Refund/Chargeback.

**Common trap**  
Mixing up refund (merchant returns money) and chargeback (cardholder disputes).

**Possible follow-up questions**
- What is the difference between void and refund?
- What is a partial capture?

### Who are the participants in card payments?

**English interview answer**  
The cardholder pays, the merchant sells, the payment gateway or PSP accepts and routes the payment, the acquirer is the merchant's bank, the card network (Visa, Mastercard) connects acquirers and issuers, and the issuer is the cardholder's bank that approves or declines. Knowing who returns which error helps to test decline scenarios correctly.

**Простое объяснение на русском**  
Держатель карты, мерчант, платёжный шлюз/PSP, эквайер (банк мерчанта), платёжная система (Visa, Mastercard) и эмитент (банк держателя карты), который одобряет или отклоняет.

**Memory cue**  
Cardholder → Merchant → Gateway → Acquirer → Network → Issuer.

**Common trap**  
Thinking the gateway decides whether there is enough money.

**Possible follow-up questions**
- What is a decline code?
- What does a PSP do?

### How do you test idempotency in payments?

**English interview answer**  
Every create-payment request carries an idempotency key. I send the same request twice with the same key — sequentially and in parallel — and check only one payment and one charge exist and both responses describe the same payment. Then the same key with a different body should be rejected, and a different key should create a new payment. I also test retries after a timeout, the most realistic double-charge scenario.

**Простое объяснение на русском**  
Каждый запрос на создание платежа несёт ключ идемпотентности. Шлю один и тот же запрос дважды, в том числе параллельно, и проверяю, что списание одно. Тот же ключ с другим телом — ошибка. Отдельно — повтор после таймаута.

**Memory cue**  
Same key = same payment, one charge — even in parallel.

**Common trap**  
Testing only sequential repeats and not concurrent ones.

**Possible follow-up questions**
- How long should idempotency keys be stored?
- What should happen with the same key and a different amount?

### Why should money not be stored in floating-point types and how do you test amounts?

**English interview answer**  
Binary floating point cannot represent values like 0.1 exactly, so sums and rounding drift. Money is stored as a decimal type or as an integer in minor units (cents), together with the currency. I test rounding rules (half-up, banker's), currencies with 0 decimals (JPY), 2 decimals (EUR) and 3 decimals (KWD, BHD), very small and very large amounts, currency conversion and that totals of parts equal the whole.

**Простое объяснение на русском**  
double не хранит 0.1 точно, поэтому деньги — в decimal или в целых минорных единицах (центах) вместе с валютой. Проверяю округление, валюты с 0, 2 и 3 знаками, конвертацию и то, что сумма частей равна целому.

**Memory cue**  
Money = decimal or minor units + currency. Never double.

**Common trap**  
Assuming every currency has two decimal places.

**Possible follow-up questions**
- How would you test a split of 100 into three parts?
- What is banker's rounding?

### What is 3-D Secure and how do you test it?

**English interview answer**  
3-D Secure is an extra authentication step by the issuer (one-time code, bank app approval); version 2 uses risk-based frictionless or challenge flows. It shifts chargeback liability for fraud to the issuer. In test environments providers give special test cards for frictionless success, challenge success, challenge failure, timeout and not enrolled. I check each outcome, the redirect or iframe flow, cancellation, and the final payment status.

**Простое объяснение на русском**  
3-D Secure — дополнительная аутентификация держателя карты у эмитента (код, подтверждение в приложении). В тестах используем специальные карты провайдера для frictionless, challenge, неуспеха, таймаута и проверяем итоговый статус.

**Memory cue**  
Frictionless vs challenge; test every outcome with provider test cards.

**Common trap**  
Testing only the success path of 3DS.

**Possible follow-up questions**
- What is liability shift?
- How do you automate a 3DS challenge iframe?

### How do you test payment provider integrations safely?

**English interview answer**  
I use the provider's sandbox and its documented test cards and scenario triggers (special amounts or card numbers for decline, insufficient funds, fraud, timeout). For CI I stub the provider with WireMock to simulate errors, timeouts and webhooks deterministically. I never use real cards in tests and never run destructive tests in production; production checks are limited to monitoring and safe smoke with dedicated accounts.

**Простое объяснение на русском**  
Использую песочницу провайдера и тестовые карты, а в CI — заглушку (WireMock) для детерминированных ошибок и таймаутов. Никаких реальных карт в тестах и разрушительных проверок на проде.

**Memory cue**  
Sandbox for realism, stubs for determinism, never real cards.

**Common trap**  
Saying "we test with a real card for a small amount".

**Possible follow-up questions**
- How do you simulate a provider timeout?
- What do you check after a provider outage?

### What is PCI DSS and what does it mean for testing?

**English interview answer**  
PCI DSS is the security standard for systems that store, process or transmit card data. For testing it means: never log or store full card numbers (PAN) or CVV, mask PAN (first six and last four digits at most), encrypt data in transit and at rest, use only test cards, keep test environments out of real card data scope, and check that logs, reports, URLs and error messages do not leak card data.

**Простое объяснение на русском**  
PCI DSS — стандарт безопасности для систем с данными карт. Для тестирования: не логировать PAN и CVV, маскировать номер, шифровать данные, использовать только тестовые карты, проверять, что данные карт не утекают в логи, URL и ошибки.

**Memory cue**  
No PAN or CVV in logs, URLs or reports.

**Common trap**  
Attaching full request logs with card data to CI reports.

**Possible follow-up questions**
- Where can card data leak in a system?
- What is tokenization?

### How do you test refunds and chargebacks?

**English interview answer**  
Refunds: full and partial, several partials up to the captured amount, refund above the captured amount rejected, refund of an uncaptured or already refunded payment, currency and rounding, statuses and notifications, and the effect on merchant balance and reports. Chargebacks: incoming dispute notification creates a case, funds are held, evidence submission, won and lost outcomes, and correct balance and fee updates.

**Простое объяснение на русском**  
Возвраты: полный, частичные до суммы списания, отказ при превышении, возврат несписанного платежа, статусы и баланс мерчанта. Чарджбэки: уведомление о споре, удержание средств, представление доказательств, исходы и комиссии.

**Memory cue**  
Refund ≤ captured; chargeback = case + hold + outcome.

**Common trap**  
Not testing the sum of partial refunds against the captured amount.

**Possible follow-up questions**
- What is the difference between refund and reversal?
- How do chargebacks affect merchant balance?

### What is reconciliation and how do you test it?

**English interview answer**  
Reconciliation compares our records with external sources — provider or bank settlement reports — to find mismatches in amount, currency, status or missing transactions. I test matching rules, tolerance for rounding, handling of missing or extra records, different time zones and cut-off times, duplicates, and that mismatches create clear reports or alerts.

**Простое объяснение на русском**  
Сверка — сравнение наших данных с отчётами провайдера или банка. Проверяю правила сопоставления, округление, отсутствующие и лишние записи, часовые пояса и время отсечки, дубли и отчёты о расхождениях.

**Memory cue**  
Ours vs theirs: amount, currency, status, missing, extra.

**Common trap**  
Ignoring time zone and cut-off time differences.

**Possible follow-up questions**
- What is a settlement file?
- How would you generate test data for reconciliation?

### What payment statuses and transitions would you test?

**English interview answer**  
Typical statuses: created, pending, authorized, captured, settled, failed or declined, voided, refunded, partially refunded, chargeback. I test valid transitions, rejection of invalid ones (refund before capture, capture after void), behaviour on duplicate or out-of-order provider notifications, timeouts that leave a payment pending, and the final status consistency between our system and the provider.

**Простое объяснение на русском**  
Статусы: создан, в ожидании, авторизован, списан, отклонён, отменён, возвращён, чарджбэк. Проверяю разрешённые и запрещённые переходы, дубли и неупорядоченные уведомления, зависшие pending-платежи.

**Memory cue**  
Valid moves, forbidden moves, duplicates, out-of-order, stuck pending.

**Common trap**  
Checking only the happy path created → captured.

**Possible follow-up questions**
- What should happen to a payment stuck in pending?
- How do you handle a late success after a timeout?

### What fraud and risk checks might a payment system have and how do you test them?

**English interview answer**  
Velocity limits (too many payments per card or IP in a time window), amount limits, blacklists, country or BIN rules, 3DS triggering on risk, and device fingerprinting. I test that each rule triggers at its threshold and not below, that whitelisted merchants or users bypass rules as designed, that decisions are logged with a reason, and that false positives can be reviewed.

**Простое объяснение на русском**  
Лимиты частоты и суммы, чёрные списки, правила по стране и BIN, запрос 3DS по риску. Проверяю срабатывание на пороге и не раньше, исключения и логирование причины решения.

**Memory cue**  
Threshold, threshold − 1, bypass, reason logged.

**Common trap**  
Testing only that a "fraud" payment is blocked, not that normal ones pass.

**Possible follow-up questions**
- What is a BIN?
- How do you test velocity rules without waiting for real time?

### What should a QA engineer check for multi-currency payments?

**English interview answer**  
Correct currency codes (ISO 4217) and minor units, conversion rates and their source and timestamp, rounding on conversion, display formatting per locale, fees in the right currency, settlement currency vs transaction currency, and consistency of amounts across API, DB, reports and emails.

**Простое объяснение на русском**  
Коды валют ISO 4217 и минорные единицы, курс и его источник, округление при конвертации, форматирование по локали, комиссии, валюта расчёта против валюты транзакции.

**Memory cue**  
ISO code, minor units, rate + timestamp, rounding, locale format.

**Common trap**  
Comparing formatted strings like "1,000.00" instead of numeric values.

**Possible follow-up questions**
- How do you test exchange rates that change daily?
- What is DCC?

## Core 14. Performance & Security Testing

**Tracks** csharp, java, python

### What is the difference between load, stress, spike, soak and scalability testing?

**English interview answer**  
Load testing checks behaviour at the expected normal and peak load. Stress testing goes beyond the limits to find the breaking point and see how the system fails and recovers. Spike testing applies sudden jumps in load. Soak or endurance testing keeps load for hours to find memory leaks and degradation. Scalability testing checks how performance changes when resources or instances are added.

**Простое объяснение на русском**  
Нагрузочное — ожидаемая нагрузка. Стресс — выше предела, ищем точку отказа и восстановление. Спайк — резкий скачок. Soak — долгая нагрузка для поиска утечек. Масштабируемость — эффект от добавления ресурсов.

**Memory cue**  
Load = expected. Stress = beyond. Spike = sudden. Soak = long.

**Common trap**  
Calling every performance test a "load test".

**Possible follow-up questions**
- How do you choose the target load?
- What do you look for in a soak test?

### Which performance metrics matter and why is the average misleading?

**English interview answer**  
Key metrics: throughput (requests per second), latency percentiles (p50, p95, p99), error rate, and resource usage (CPU, memory, DB connections, queue lag). The average hides tail latency: if 95% of requests take 100 ms and 5% take 5 seconds, the average looks fine while many users suffer. SLAs are usually defined on p95 or p99.

**Простое объяснение на русском**  
Важны пропускная способность, перцентили задержки (p95, p99), процент ошибок и ресурсы. Среднее прячет «хвост»: 5% очень медленных запросов почти не видны в среднем.

**Memory cue**  
Percentiles, not averages. Throughput + latency + errors + resources.

**Common trap**  
Reporting only the average response time.

**Possible follow-up questions**
- What is p99?
- What is the relationship between throughput and latency?

### Which tools would you use for performance testing and how would you start?

**English interview answer**  
Common tools: k6 (JavaScript scripts, good for CI), JMeter (GUI, widespread), Gatling (Scala/Java DSL), Locust (Python) and NBomber (.NET). I start by agreeing goals and SLAs, picking critical endpoints and realistic user scenarios and data, preparing a production-like environment and monitoring, then running a baseline, then load and stress, and comparing results between releases.

**Простое объяснение на русском**  
Инструменты: k6, JMeter, Gatling, Locust, NBomber. Начинаю с целей и SLA, выбираю ключевые сценарии и реалистичные данные, окружение как прод и мониторинг, потом базовый замер, нагрузка, стресс и сравнение между релизами.

**Memory cue**  
Goals → scenarios → environment + monitoring → baseline → load → compare.

**Common trap**  
Running a load test against a tiny test environment and drawing production conclusions.

**Possible follow-up questions**
- How would you add a performance check to CI?
- How do you generate realistic test data for load?

### How do you find the bottleneck when performance degrades?

**English interview answer**  
I correlate load test results with monitoring: which endpoint got slower, at what load; then CPU, memory and GC, DB slow queries and connection pool usage, thread pools, queue lag, external dependency latency and locks. Traces show which span takes the time. I change one thing at a time and re-measure.

**Простое объяснение на русском**  
Сопоставляю результаты нагрузки с мониторингом: какой эндпоинт и при какой нагрузке, CPU, память, GC, медленные запросы в БД, пулы соединений, очереди, внешние сервисы. Трейсы показывают, где тратится время.

**Memory cue**  
Correlate load with metrics and traces; change one thing at a time.

**Common trap**  
Guessing at the cause without data.

**Possible follow-up questions**
- What is a connection pool exhaustion?
- How do traces help find bottlenecks?

### What are the OWASP Top 10 and which issues can QA check?

**English interview answer**  
The OWASP Top 10 lists the most common web application risks, such as broken access control, cryptographic failures, injection, insecure design, security misconfiguration, vulnerable components, authentication failures, data integrity failures, logging and monitoring failures, and SSRF. QA can check access control (IDOR, role matrix), input validation and injection, auth and session handling, error messages that leak details, security headers, sensitive data in logs and responses, and dependency scan results.

**Простое объяснение на русском**  
OWASP Top 10 — список самых частых рисков веб-приложений. QA может проверить контроль доступа (IDOR), валидацию и инъекции, сессии и токены, утечки в ошибках и логах, security-заголовки.

**Memory cue**  
Access control first: change the id, change the role.

**Common trap**  
Thinking security testing is only for a separate pentest team.

**Possible follow-up questions**
- What is broken access control?
- Which security checks can be automated in CI?

### What are SQL injection and XSS and how do you test for them?

**English interview answer**  
SQL injection happens when user input is concatenated into a SQL query so it can change the query; the fix is parameterized queries. XSS happens when user input is rendered as HTML or JavaScript in a page; the fix is output encoding and a content security policy. I test with typical payloads like `' OR '1'='1` and `<script>alert(1)</script>` in fields, query params and headers, check that they are stored and shown as plain text, and use scanners like OWASP ZAP for broader coverage.

**Простое объяснение на русском**  
SQL-инъекция — ввод пользователя меняет SQL-запрос (лечится параметризованными запросами). XSS — ввод выполняется как скрипт на странице (лечится экранированием и CSP). Проверяю типовыми строками и сканером OWASP ZAP.

**Memory cue**  
Injection → parameters. XSS → encode output.

**Common trap**  
Testing only the UI fields and not API parameters and headers.

**Possible follow-up questions**
- What is stored vs reflected XSS?
- What is CSRF?

### What is IDOR and how do you test authorization between users?

**English interview answer**  
IDOR (insecure direct object reference) is when an API returns or changes a resource just by its id without checking ownership — user A changes /payments/123 to /payments/124 and sees user B's payment. I test by creating resources as user A and accessing, updating and deleting them as user B and as other roles, for every endpoint with an id, and expect 403 or 404 without data leakage.

**Простое объяснение на русском**  
IDOR — доступ к чужому ресурсу подменой id без проверки владельца. Создаю ресурс пользователем A и пытаюсь читать, менять и удалять его пользователем B. Ожидаю 403/404 без утечки данных.

**Memory cue**  
Create as A, access as B.

**Common trap**  
Testing permissions only with one user.

**Possible follow-up questions**
- How would you automate an authorization matrix?
- Should the API return 403 or 404 here?

### What security checks can be part of a CI pipeline?

**English interview answer**  
Static analysis (SAST), dependency vulnerability scanning (SCA — Dependabot, Snyk, OWASP Dependency-Check), secret scanning, container image scanning, dynamic scanning (DAST) with OWASP ZAP against a test environment, and automated authorization and negative security tests in the API suite.

**Простое объяснение на русском**  
SAST, сканирование зависимостей, поиск секретов, сканирование образов, DAST (OWASP ZAP) на тестовом окружении и автотесты авторизации в API-наборе.

**Memory cue**  
SAST, SCA, secrets, images, DAST, authZ tests.

**Common trap**  
Thinking a passing scanner means the app is secure.

**Possible follow-up questions**
- What is the difference between SAST and DAST?
- What do you do with a critical dependency vulnerability?

### How do you test sessions and logout?

**English interview answer**  
Check that the session or token expires after the configured time and after logout, that the old token cannot be reused, that session ids change after login (session fixation), cookies have HttpOnly, Secure and SameSite flags, concurrent sessions follow the rules, and password change or account lock invalidates existing sessions.

**Простое объяснение на русском**  
Проверяю истечение сессии и токена, невозможность использовать старый токен после logout, смену session id при входе, флаги cookies, правила параллельных сессий и сброс сессий при смене пароля.

**Memory cue**  
Expire, revoke, rotate, flags.

**Common trap**  
Checking only that the UI shows the login page after logout.

**Possible follow-up questions**
- What is session fixation?
- How do you revoke a JWT?

### What do you check in error messages and logs from a security point of view?

**English interview answer**  
Error responses must not expose stack traces, SQL, internal hostnames, framework versions or whether a username exists (for login and password reset). Logs must not contain passwords, tokens, card data or personal data in clear text, but must contain enough context — user id, trace id, action — for investigation.

**Простое объяснение на русском**  
В ошибках не должно быть стек-трейсов, SQL, внутренних адресов и признаков существования логина. В логах — никаких паролей, токенов и данных карт, но достаточно контекста для расследования.

**Memory cue**  
Errors reveal nothing internal; logs reveal nothing secret.

**Common trap**  
Returning "user not found" vs "wrong password", which allows user enumeration.

**Possible follow-up questions**
- What is user enumeration?
- How do you verify logs do not contain secrets?

## Core 15. Behavioral & Senior Mindset

**Tracks** csharp, java, python

### Tell me about yourself (self-presentation for a QA role).

**English interview answer**  
I keep it to about two minutes: current role and domain, main stack, two or three concrete achievements with numbers (for example, "moved 300 regression checks to API level and cut the run from 2 hours to 25 minutes"), what I enjoy, and why this company and role fit. I end with what I want to do next, connected to the job description.

**Простое объяснение на русском**  
Около двух минут: текущая роль и домен, стек, 2–3 достижения с цифрами, что нравится и почему эта компания. Заканчиваю тем, чем хочу заниматься, связав с вакансией.

**Memory cue**  
Role → stack → 2-3 wins with numbers → why you.

**Common trap**  
Retelling the whole CV in chronological order.

**Possible follow-up questions**
- What is your strongest technical skill?
- Why are you leaving your current job?

### Tell me about a time you stabilized flaky tests.

**English interview answer**  
STAR: Situation — the nightly suite had around 15% flaky failures and nobody trusted it. Task — I owned stabilizing it. Action — I added tracking of failures per test, classified causes (waits, shared data, environment), replaced sleeps with condition waits, made test data unique per test and quarantined the rest with tickets. Result — flaky rate dropped below 2% in a month and the team started using the results for release decisions. Use your own real numbers.

**Простое объяснение на русском**  
STAR: ситуация (15% флаки, тестам не верят), задача, действия (метрики, классификация причин, ожидания, уникальные данные, карантин), результат с цифрами. Подставь свои реальные цифры.

**Memory cue**  
STAR + numbers + what you personally did.

**Common trap**  
Saying "we" all the time and never "I".

**Possible follow-up questions**
- What was the hardest flaky test?
- How did you prevent new flakiness?

### Tell me about a difficult bug you helped isolate.

**English interview answer**  
Pick a bug that shows investigation skills: a rare issue that appeared only in certain conditions. Describe how you reproduced it, narrowed down the conditions (data, timing, environment), used logs, trace ids and DB queries, found the root cause together with developers, and what changed afterwards — a fix plus a regression test or monitoring.

**Простое объяснение на русском**  
Выбери баг, где видна работа по расследованию: как воспроизвела, сузила условия, использовала логи, traceId и БД, нашла причину с разработчиками и что изменилось после (фикс плюс тест или мониторинг).

**Memory cue**  
Reproduce → narrow → evidence → root cause → prevent.

**Common trap**  
Picking a trivial bug that anyone would find.

**Possible follow-up questions**
- How did you prove it was not a test problem?
- What did you learn from it?

### Tell me about a disagreement with a developer or in code review.

**English interview answer**  
Show that you disagree with arguments and data, not emotions. Example: a developer rejected a bug as "works as designed"; I clarified the requirement with the product owner, showed the user impact and a reproduction, and we agreed on a fix or a documented decision. Highlight listening, a shared goal and the outcome.

**Простое объяснение на русском**  
Покажи, что споришь аргументами и данными: уточнила требование у PO, показала влияние на пользователя, договорились о решении. Акцент — слушать, общая цель и результат.

**Memory cue**  
Data + shared goal + agreed outcome.

**Common trap**  
Telling a story where you were simply right and the developer was wrong.

**Possible follow-up questions**
- What would you do if you still disagreed?
- Have you ever changed your mind after a discussion?

### Tell me about a time you had to prioritize under pressure or almost missed a deadline.

**English interview answer**  
Describe the situation (release date fixed, scope larger than time), how you assessed risk, focused testing on critical areas, communicated early what would not be covered, automated or parallelized what you could, and the result. Mention what you would do differently next time, like involving QA earlier.

**Простое объяснение на русском**  
Ситуация с жёстким сроком: оценила риски, сфокусировалась на критичном, заранее сказала, что не успеваем покрыть, и о результате. Плюс что сделала бы иначе.

**Memory cue**  
Risk-based focus + early communication.

**Common trap**  
Saying you just worked overtime until it was done.

**Possible follow-up questions**
- What did you decide not to test?
- How did stakeholders react?

### Tell me about a time you improved a test framework or reduced CI duration.

**English interview answer**  
Describe the pain (slow or unstable suite), the options you considered, what you changed (parallelism, API setup instead of UI, test selection by impact, better waits or data builders), how you rolled it out without breaking the team, and measurable results — duration, flaky rate or time saved per week.

**Простое объяснение на русском**  
Боль (медленно или нестабильно) → варианты → что изменила → как внедрила без поломки → измеримый результат.

**Memory cue**  
Pain → change → rollout → numbers.

**Common trap**  
Describing technology without any result.

**Possible follow-up questions**
- What would you improve next?
- How did you get buy-in from the team?

### Tell me about a time you introduced better logging or observability for tests.

**English interview answer**  
For example: failures were hard to analyze, so I added request and response logging with masking, trace ids in reports, screenshots and traces on failure, and links from the report to Kibana. Triage time went down and developers started fixing bugs directly from reports.

**Простое объяснение на русском**  
Например: падения было сложно разбирать — добавила логи запросов с маскированием, traceId в отчётах, скриншоты и трейсы, ссылки в Kibana. Время разбора сократилось.

**Memory cue**  
Faster triage = better logging.

**Common trap**  
Only saying "I added Allure".

**Possible follow-up questions**
- What did developers say about it?
- What did you mask in logs?

### Tell me about a time you mentored someone or onboarded a new QA engineer.

**English interview answer**  
Describe how you prepared: documentation or a short guide to the framework, a first small task with a clear result, pairing sessions, code reviews with explanations, and regular check-ins. Mention the outcome — the person started writing independent tests within a couple of weeks.

**Простое объяснение на русском**  
Подготовила гайд по фреймворку, первую небольшую задачу, парное программирование, ревью с объяснениями, регулярные созвоны. Результат — человек стал самостоятельным за пару недель.

**Memory cue**  
Guide + first task + pairing + reviews.

**Common trap**  
Saying "I just answered questions when asked".

**Possible follow-up questions**
- What is the most common mistake of new automation engineers?
- How do you give feedback?

### Tell me about a time you pushed back on a bad automation idea.

**English interview answer**  
Example: management wanted to automate all manual test cases through the UI. I showed data — estimated maintenance cost, expected flakiness and run time — and proposed an alternative: automate critical flows through the API, a small UI smoke, and keep exploratory testing manual. We agreed on a pilot and measured results.

**Простое объяснение на русском**  
Например, предлагали автоматизировать все ручные кейсы через UI. Я показала данные о стоимости поддержки и времени прогона и предложила альтернативу: API плюс небольшой UI smoke. Договорились о пилоте.

**Memory cue**  
Say no with data and an alternative.

**Common trap**  
Just refusing without proposing anything.

**Possible follow-up questions**
- How do you convince managers?
- What if they insisted anyway?

### How do you decide between UI and API coverage?

**English interview answer**  
If the risk is in business logic, validation or data, I test it at API level — faster, more stable, easier to cover combinations. If the risk is in the user journey, rendering, client-side logic or integration of frontend and backend, I need a UI test. Usually one UI test per critical journey and many API tests underneath.

**Простое объяснение на русском**  
Риск в логике и данных — тест через API. Риск в пользовательском сценарии, отображении и связке фронта с бэком — UI-тест. Обычно один UI-тест на ключевой сценарий и много API-тестов под ним.

**Memory cue**  
Logic → API. Journey → UI.

**Common trap**  
Duplicating the same checks at both levels.

**Possible follow-up questions**
- Give an example of a check that must be in UI.
- How do you avoid duplication?

### How do you communicate quality risks to stakeholders?

**English interview answer**  
I translate technical findings into business impact: what can go wrong, how likely, who is affected and what it costs. I give a clear status — what was tested, what was not, open bugs by severity — and options with trade-offs (release with known issue plus monitoring, delay, feature flag off). The decision is theirs, but they make it with full information.

**Простое объяснение на русском**  
Перевожу технические детали в бизнес-влияние: что может сломаться, насколько вероятно, кого затронет. Даю статус (что проверено и что нет) и варианты с компромиссами. Решение за ними, но с полной информацией.

**Memory cue**  
Impact + likelihood + options; they decide.

**Common trap**  
Saying "it's not ready" without explaining the impact.

**Possible follow-up questions**
- How do you report test status to non-technical people?
- What do you do if they release anyway?

### How do you handle unstable test environments?

**English interview answer**  
I make environment problems visible: health checks before the run, separate classification of environment failures in reports, and data on how much time it costs. Then I push for fixes: containerized dependencies, stubs for unstable third parties, dedicated or ephemeral environments, and an environment owner. Meanwhile tests fail fast with a clear "environment unavailable" message.

**Простое объяснение на русском**  
Делаю проблемы окружения видимыми: health-check перед прогоном, отдельная категория падений, цифры потерь времени. Добиваюсь исправлений: контейнеры, заглушки, выделенные или временные окружения.

**Memory cue**  
Health check, classify, measure, fix the root.

**Common trap**  
Accepting a broken environment as normal.

**Possible follow-up questions**
- What is an ephemeral environment?
- How do you prove the environment costs time?

### How do you separate product bugs from test framework issues and classify failures?

**English interview answer**  
I classify every failure as product bug, test bug, environment or data, and known flaky. Evidence decides: logs, traces, manual reproduction and whether the API response is wrong. Reports show these categories so the team sees where problems come from, and each category has an owner and a process.

**Простое объяснение на русском**  
Каждое падение — продуктовый баг, ошибка теста, окружение/данные или известный флаки. Решают доказательства: логи, трейсы, ручное воспроизведение. В отчёте категории и владельцы.

**Memory cue**  
Product / test / environment / flaky — with evidence.

**Common trap**  
Treating every red test as a product bug or every one as flaky.

**Possible follow-up questions**
- How do you automate failure classification?
- Who fixes environment failures?

### What does "good quality test code" mean to you?

**English interview answer**  
Readable like a specification, independent and repeatable, fast, gives a clear failure message, tests one behaviour, has no hard-coded environment data, follows the same standards as production code (reviews, linters, no duplication), and is easy to change when the product changes.

**Простое объяснение на русском**  
Читается как спецификация, независимый и повторяемый, быстрый, с понятным сообщением при падении, проверяет одно поведение, без захардкоженных данных, с теми же стандартами, что и продакшн-код.

**Memory cue**  
Readable, independent, fast, clear failures, maintainable.

**Common trap**  
Thinking test code can be lower quality than production code.

**Possible follow-up questions**
- How do you enforce standards in test code?
- What is a test smell?

### How do you balance speed and reliability of testing?

**English interview answer**  
I make the fast checks reliable first, because a fast but flaky suite is useless. Then I speed up with parallelism, API setup and pushing checks down. For releases I agree on the risk level with the team: critical paths are always fully tested, lower-risk areas can rely on automated regression and monitoring.

**Простое объяснение на русском**  
Сначала надёжность быстрых проверок — быстрый, но флаки набор бесполезен. Потом ускорение: параллельность, подготовка через API. Для релиза договариваемся о допустимом риске.

**Memory cue**  
Reliable first, then fast.

**Common trap**  
Choosing speed and accepting flaky results.

**Possible follow-up questions**
- What would you cut to release faster?
- How do you measure reliability?

### What makes a strong Middle versus Senior QA Automation engineer?

**English interview answer**  
A middle engineer independently writes and maintains good tests in an existing framework, debugs failures and knows the tools well. A senior engineer designs the framework and test strategy, chooses tools with trade-offs, improves CI and quality processes, mentors others, influences developers and product on testability and risk, and measures results.

**Простое объяснение на русском**  
Middle самостоятельно пишет и поддерживает тесты, разбирает падения. Senior проектирует фреймворк и стратегию, выбирает инструменты, улучшает CI и процессы, менторит и влияет на команду.

**Memory cue**  
Middle executes well; Senior designs, decides and influences.

**Common trap**  
Defining seniority only by years of experience.

**Possible follow-up questions**
- Which senior skills do you already have?
- What are you working on to grow?

### What questions would you ask the interviewer at the end?

**English interview answer**  
Good questions show interest in quality and the team: How is QA organized — embedded in teams or separate? What is the ratio of QA to developers? How do tests run in CI and who owns failures? What is the biggest quality problem right now? What would success look like for me after three and six months? How are releases done?

**Простое объяснение на русском**  
Как устроен QA (в командах или отдельно), соотношение QA и разработчиков, как устроен CI и кто отвечает за падения, главная проблема качества сейчас, что будет успехом через 3–6 месяцев, как проходят релизы.

**Memory cue**  
Ask about team, CI, biggest problem, success criteria.

**Common trap**  
Having no questions, or asking only about vacation days.

**Possible follow-up questions**
- What would make you decline an offer?
- How do you evaluate a team's quality culture?

### Why do you want to work in payments or fintech?

**English interview answer**  
Connect your experience and interest: in payments, quality directly affects money and trust, so testing is critical and technically interesting — idempotency, integrations with banks and providers, security, reconciliation. Mention relevant experience (for example, banking or cashback systems) and what you want to learn.

**Простое объяснение на русском**  
Свяжи опыт и интерес: в платежах качество напрямую влияет на деньги и доверие, задачи сложные — идемпотентность, интеграции, безопасность, сверка. Упомяни свой банковский опыт.

**Memory cue**  
Money + trust + complex integrations + my experience.

**Common trap**  
A generic answer that fits any company.

**Possible follow-up questions**
- What was the most interesting fintech problem you tested?
- What do you know about our product?

### What is your biggest framework design lesson?

**English interview answer**  
For example: "Design for change and debugging, not for elegance". Frameworks fail when they hide too much magic, so I keep layers simple, logs rich and tests readable, and I add abstractions only when they remove real duplication or pain. Share a concrete moment that taught you this.

**Простое объяснение на русском**  
Например: «проектируй под изменения и отладку, а не под красоту». Простые слои, подробные логи, читаемые тесты, абстракции только против реальной боли. Подкрепи конкретной историей.

**Memory cue**  
Simple layers, rich logs, abstraction on real pain.

**Common trap**  
Giving a generic principle without a story.

**Possible follow-up questions**
- What would you do differently in your last framework?
- What is the worst framework decision you have seen?
