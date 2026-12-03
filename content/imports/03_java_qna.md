# Java for QA Automation

Format for each question:
- English interview answer, Memory cue, Common trap, Possible follow-up questions
- Вопрос на русском, Ответ на русском, Подсказка для запоминания, Типичная ловушка, Уточняющие вопросы

`**Tracks**` under a block heading sets the coach tracks (testing, csharp, java, python, oop) for every question in the block.

## Java 01. Java Core & OOP in Java

**Tracks** java

### What are JDK, JRE and JVM?

**English interview answer**  
The JVM (Java Virtual Machine) executes bytecode, manages memory with the garbage collector and compiles hot code with the JIT. The JRE is the JVM plus the standard libraries needed to run programs. The JDK is the JRE plus development tools: javac, jar, javadoc, debuggers. Since Java 11 there is no separate JRE download from Oracle; you install a JDK (for example Temurin) and can build a slim runtime with jlink.

**Memory cue**  
JDK ⊃ JRE ⊃ JVM.

**Common trap**  
Saying Java is compiled directly to machine code.

**Possible follow-up questions**
- What is bytecode?
- Which Java version do you use and why (LTS)?

**Вопрос на русском**  
Что такое JDK, JRE и JVM?

**Ответ на русском**  
JVM (Java Virtual Machine) выполняет байт-код, управляет памятью через сборщик мусора и компилирует «горячий» код JIT-компилятором. JRE — это JVM плюс стандартные библиотеки, нужные для запуска программ. JDK — это JRE плюс инструменты разработки: javac, jar, javadoc, отладчики. Начиная с Java 11 у Oracle нет отдельной загрузки JRE; вы устанавливаете JDK (например Temurin) и можете собрать урезанную среду выполнения через jlink.

**Подсказка для запоминания**  
JDK ⊃ JRE ⊃ JVM.

**Типичная ловушка**  
Говорить, что Java компилируется сразу в машинный код.

**Уточняющие вопросы**
- Что такое байт-код?
- Какую версию Java вы используете и почему (LTS)?

### What are the main features of the recent LTS Java versions (11, 17, 21)?

**English interview answer**  
Java 11: `var` in lambdas, the standard HttpClient, String methods like isBlank and lines. Java 17: records, sealed classes, pattern matching for instanceof, text blocks, switch expressions. Java 21: virtual threads, record patterns, pattern matching for switch, sequenced collections. Test projects benefit from records for DTOs, text blocks for JSON, and switch expressions for readability.

**Memory cue**  
11 HttpClient, 17 records + text blocks, 21 virtual threads.

**Common trap**  
Not knowing which Java version your project uses.

**Possible follow-up questions**
- How would text blocks help in API tests?
- What are sealed classes for?

**Вопрос на русском**  
Каковы основные возможности последних LTS-версий Java (11, 17, 21)?

**Ответ на русском**  
Java 11: `var` в лямбдах, стандартный HttpClient, методы String вроде isBlank и lines. Java 17: records, sealed-классы, сопоставление с образцом для instanceof, текстовые блоки, выражения switch. Java 21: виртуальные потоки, шаблоны записей, сопоставление с образцом для switch, упорядоченные коллекции (sequenced collections). Тестовым проектам помогают records для DTO, текстовые блоки для JSON и выражения switch для читаемости.

**Подсказка для запоминания**  
11 HttpClient, 17 records + текстовые блоки, 21 виртуальные потоки.

**Типичная ловушка**  
Не знать, какую версию Java использует ваш проект.

**Уточняющие вопросы**
- Чем текстовые блоки помогут в API-тестах?
- Для чего нужны sealed-классы?

### What are the access modifiers in Java?

**English interview answer**  
private — visible only inside the class. Package-private (no modifier) — visible inside the same package. protected — same package plus subclasses. public — everywhere. Fields should usually be private with methods or records exposing data; test classes and methods in JUnit 5 can be package-private.

**Memory cue**  
private < package < protected < public.

**Common trap**  
Thinking protected means "only subclasses" — it also includes the package.

**Possible follow-up questions**
- Why can JUnit 5 test methods be package-private?
- What is the default access for interface methods?

**Вопрос на русском**  
Какие модификаторы доступа есть в Java?

**Ответ на русском**  
private — виден только внутри класса. Package-private (без модификатора) — виден внутри того же пакета. protected — тот же пакет плюс подклассы. public — везде. Поля обычно должны быть private, а данные открывают методы или records; тестовые классы и методы в JUnit 5 могут быть package-private.

**Подсказка для запоминания**  
private < package < protected < public.

**Типичная ловушка**  
Думать, что protected означает «только подклассы»: сюда входит и пакет.

**Уточняющие вопросы**
- Почему методы тестов JUnit 5 могут быть package-private?
- Какой доступ по умолчанию у методов интерфейса?

### What does `static` mean in Java and when is it dangerous in tests?

**English interview answer**  
A static field or method belongs to the class, not to an instance, and is shared by all objects; static methods cannot use instance fields. Static nested classes do not hold a reference to the outer instance. In tests, static mutable state — a static WebDriver, a static current user — is shared between tests and threads, which breaks parallel execution; ThreadLocal or per-test instances are safer.

**Memory cue**  
static = shared by all = dangerous in parallel.

**Common trap**  
`public static WebDriver driver;` in a base test class.

**Possible follow-up questions**
- What is a static initialization block?
- Why is a static method hard to mock?

**Вопрос на русском**  
Что означает `static` в Java и когда он опасен в тестах?

**Ответ на русском**  
Статическое поле или метод принадлежит классу, а не экземпляру, и общий для всех объектов; статические методы не могут использовать поля экземпляра. Статические вложенные классы не хранят ссылку на внешний экземпляр. В тестах статическое изменяемое состояние (статический WebDriver, статический текущий пользователь) делится между тестами и потоками, что ломает параллельный запуск; безопаснее ThreadLocal или экземпляры на каждый тест.

**Подсказка для запоминания**  
static = общий для всех = опасно при параллельном запуске.

**Типичная ловушка**  
`public static WebDriver driver;` в базовом тестовом классе.

**Уточняющие вопросы**
- Что такое блок статической инициализации?
- Почему статический метод трудно мокировать?

### What is the difference between `final`, `finally` and `finalize`?

**English interview answer**  
`final` on a variable means it is assigned once, on a method that it cannot be overridden, on a class that it cannot be extended. `finally` is the block after try/catch that always runs, used for cleanup. `finalize()` was a method called by the GC before collecting an object; it is deprecated since Java 9 and scheduled for removal — use try-with-resources or Cleaner instead.

**Memory cue**  
final = cannot change. finally = always runs. finalize = deprecated GC hook.

**Common trap**  
Thinking a final reference makes the object immutable.

**Possible follow-up questions**
- Does finally run if you return from try?
- What replaces finalize?

**Вопрос на русском**  
В чём разница между `final`, `finally` и `finalize`?

**Ответ на русском**  
`final` у переменной означает, что она присваивается один раз, у метода — что его нельзя переопределить, у класса — что от него нельзя наследоваться. `finally` — блок после try/catch, который выполняется всегда, используется для очистки. `finalize()` — метод, который сборщик мусора вызывал перед сбором объекта; он объявлен устаревшим с Java 9 и подлежит удалению: используйте try-with-resources или Cleaner.

**Подсказка для запоминания**  
final = нельзя изменить. finally = выполняется всегда. finalize = устаревший хук GC.

**Типичная ловушка**  
Думать, что final-ссылка делает объект неизменяемым.

**Уточняющие вопросы**
- Выполнится ли finally, если сделать return внутри try?
- Что заменяет finalize?

### Interface vs abstract class in Java — what changed with default methods?

**English interview answer**  
Before Java 8 interfaces had only abstract methods and constants. Since Java 8 they can have default and static methods, and since Java 9 private methods, so they can share some behaviour. They still cannot have instance state or constructors, and a class can implement many interfaces but extend only one class. Use an interface for a contract and an abstract class for shared state and code in a close family of classes.

**Memory cue**  
Interface = contract (+ default methods). Abstract class = state + code.

**Common trap**  
Saying interfaces cannot contain any code in modern Java.

**Possible follow-up questions**
- What happens if two interfaces have the same default method?
- What is a functional interface?

**Вопрос на русском**  
Интерфейс и абстрактный класс в Java: что изменили default-методы?

**Ответ на русском**  
До Java 8 у интерфейсов были только абстрактные методы и константы. Начиная с Java 8 у них могут быть default- и статические методы, а с Java 9 — приватные методы, поэтому они могут разделять часть поведения. Но у них по-прежнему не может быть состояния экземпляра и конструкторов, а класс может реализовывать много интерфейсов, но наследоваться только от одного класса. Интерфейс используют для контракта, а абстрактный класс — для общего состояния и кода в близком семействе классов.

**Подсказка для запоминания**  
Интерфейс = контракт (+ default-методы). Абстрактный класс = состояние + код.

**Типичная ловушка**  
Говорить, что в современной Java интерфейсы не могут содержать код.

**Уточняющие вопросы**
- Что произойдёт, если у двух интерфейсов одинаковый default-метод?
- Что такое функциональный интерфейс?

### Can you override a static or private method in Java? What about overloading rules?

**English interview answer**  
No. Static methods are resolved at compile time by the reference type, so a static method with the same signature in a subclass hides the parent's one rather than overriding it. Private methods are not visible to subclasses, so they cannot be overridden either. Overloading requires a different parameter list — a different return type alone is not enough. With overriding you can return a subtype (covariant return) and cannot reduce visibility or throw broader checked exceptions.

**Memory cue**  
static = hidden, private = invisible, override = instance + visible.

**Common trap**  
Expecting polymorphic behaviour from a static method.

**Possible follow-up questions**
- What is @Override for?
- What is a covariant return type?

**Вопрос на русском**  
Можно ли переопределить статический или приватный метод в Java? А правила перегрузки?

**Ответ на русском**  
Нет. Статические методы разрешаются на этапе компиляции по типу ссылки, поэтому статический метод с той же сигнатурой в подклассе скрывает родительский, а не переопределяет его. Приватные методы не видны подклассам, поэтому их тоже нельзя переопределить. Перегрузка требует другого списка параметров; одного отличия в возвращаемом типе недостаточно. При переопределении можно вернуть подтип (ковариантный возвращаемый тип), но нельзя сужать видимость или бросать более широкие проверяемые исключения.

**Подсказка для запоминания**  
static = скрывается, private = не виден, override = экземплярный + видимый.

**Типичная ловушка**  
Ожидать полиморфного поведения от статического метода.

**Уточняющие вопросы**
- Для чего нужен @Override?
- Что такое ковариантный возвращаемый тип?

### Why is Java pass-by-value even for objects?

**English interview answer**  
Java always passes a copy of the value. For primitives it is a copy of the number; for objects it is a copy of the reference. So a method can change the object's fields through the copied reference, and the caller will see it, but reassigning the parameter to a new object does not change the caller's variable.

**Memory cue**  
Copy of the reference, not the reference itself.

**Common trap**  
Saying "objects are passed by reference".

**Possible follow-up questions**
- What happens if a method sets its parameter to null?
- How does this affect test data shared between methods?

**Вопрос на русском**  
Почему Java передаёт аргументы по значению даже для объектов?

**Ответ на русском**  
Java всегда передаёт копию значения. Для примитивов это копия числа; для объектов — копия ссылки. Поэтому метод может изменить поля объекта через скопированную ссылку, и вызывающий код это увидит, но присвоение параметру нового объекта переменную вызывающего не меняет.

**Подсказка для запоминания**  
Копия ссылки, а не сама ссылка.

**Типичная ловушка**  
Говорить «объекты передаются по ссылке».

**Уточняющие вопросы**
- Что произойдёт, если метод присвоит своему параметру null?
- Как это влияет на тестовые данные, общие для методов?

### What are records and sealed classes in Java?

**English interview answer**  
A record (Java 16+) is a concise immutable data carrier: `record Payment(String id, BigDecimal amount) {}` generates a constructor, accessors, equals, hashCode and toString. It is ideal for DTOs and expected results in tests. A sealed class or interface (Java 17) restricts which classes can extend it with `permits`, which helps model a closed set of variants and enables exhaustive switch.

**Memory cue**  
record = data + equals/hashCode/toString for free. sealed = closed hierarchy.

**Common trap**  
Expecting setters on a record.

**Possible follow-up questions**
- Can Jackson deserialize records?
- How does a sealed hierarchy help with switch?

**Вопрос на русском**  
Что такое records и sealed-классы в Java?

**Ответ на русском**  
Record (Java 16+) — компактный неизменяемый носитель данных: `record Payment(String id, BigDecimal amount) {}` генерирует конструктор, аксессоры, equals, hashCode и toString. Он идеален для DTO и ожидаемых результатов в тестах. Sealed-класс или интерфейс (Java 17) ограничивает, какие классы могут от него наследоваться, через `permits`, что помогает моделировать закрытый набор вариантов и включает исчерпывающий switch.

**Подсказка для запоминания**  
record = данные + equals/hashCode/toString «бесплатно». sealed = закрытая иерархия.

**Типичная ловушка**  
Ожидать сеттеры у record.

**Уточняющие вопросы**
- Умеет ли Jackson десериализовать records?
- Как sealed-иерархия помогает со switch?

### What are inner, static nested, anonymous and local classes?

**English interview answer**  
A static nested class is like a top-level class placed inside another for grouping (a Builder inside a DTO). An inner (non-static) class has an implicit reference to its outer instance, which can cause memory leaks. An anonymous class is an inline one-off implementation, mostly replaced by lambdas for functional interfaces. A local class is declared inside a method.

**Memory cue**  
Builder → static nested. Inner = holds outer reference.

**Common trap**  
Using a non-static inner class for a builder and leaking the outer object.

**Possible follow-up questions**
- Why is Builder usually a static nested class?
- When would you still use an anonymous class?

**Вопрос на русском**  
Что такое внутренние (inner), статические вложенные, анонимные и локальные классы?

**Ответ на русском**  
Статический вложенный класс похож на обычный класс верхнего уровня, помещённый внутрь другого для группировки (Builder внутри DTO). Внутренний (нестатический) класс неявно хранит ссылку на внешний экземпляр, что может вызвать утечки памяти. Анонимный класс — встроенная разовая реализация, чаще всего заменяемая лямбдами для функциональных интерфейсов. Локальный класс объявляется внутри метода.

**Подсказка для запоминания**  
Builder → статический вложенный. Inner = держит ссылку на внешний.

**Типичная ловушка**  
Использовать нестатический внутренний класс для билдера и удерживать внешний объект.

**Уточняющие вопросы**
- Почему Builder обычно делают статическим вложенным классом?
- Когда вы всё же использовали бы анонимный класс?

### What is the difference between `this` and `super`, and what is constructor chaining in Java?

**English interview answer**  
`this` refers to the current object and `this(...)` calls another constructor of the same class; `super` refers to the parent and `super(...)` calls the parent's constructor. The call must be the first statement of the constructor, and if you do not write it, the compiler inserts `super()`. Chaining avoids duplicated initialization.

**Memory cue**  
this(...) or super(...) must come first.

**Common trap**  
Calling an overridable method from a constructor.

**Possible follow-up questions**
- What if the parent has no no-arg constructor?
- What is an instance initializer block?

**Вопрос на русском**  
В чём разница между `this` и `super` и что такое цепочка конструкторов в Java?

**Ответ на русском**  
`this` ссылается на текущий объект, а `this(...)` вызывает другой конструктор того же класса; `super` ссылается на родителя, а `super(...)` вызывает конструктор родителя. Вызов должен быть первым оператором конструктора, а если вы его не пишете, компилятор вставляет `super()`. Цепочка избавляет от дублирования инициализации.

**Подсказка для запоминания**  
this(...) или super(...) должны идти первыми.

**Типичная ловушка**  
Вызывать переопределяемый метод из конструктора.

**Уточняющие вопросы**
- Что, если у родителя нет конструктора без аргументов?
- Что такое блок инициализации экземпляра?

### What is immutability in Java and how do you create an immutable class?

**English interview answer**  
An immutable object cannot change after construction. To create one: make the class final, all fields private final, no setters, initialize everything in the constructor, make defensive copies of mutable inputs and outputs (lists, dates), or use a record with immutable components (List.copyOf). Immutable objects are thread-safe and safe to share as test data and map keys.

**Memory cue**  
final class, final fields, no setters, defensive copies.

**Common trap**  
Returning the internal mutable list from a getter.

**Possible follow-up questions**
- Why is String immutable?
- Is a record with a List field immutable?

**Вопрос на русском**  
Что такое неизменяемость (immutability) в Java и как создать неизменяемый класс?

**Ответ на русском**  
Неизменяемый объект нельзя изменить после создания. Чтобы его создать: сделайте класс final, все поля private final, без сеттеров, инициализируйте всё в конструкторе, делайте защитные копии изменяемых входов и выходов (списки, даты) или используйте record с неизменяемыми компонентами (List.copyOf). Неизменяемые объекты потокобезопасны и безопасны как тестовые данные и ключи словарей.

**Подсказка для запоминания**  
final-класс, final-поля, без сеттеров, защитные копии.

**Типичная ловушка**  
Возвращать из геттера внутренний изменяемый список.

**Уточняющие вопросы**
- Почему String неизменяем?
- Неизменяем ли record с полем List?

### What is the `Object` class and which methods does every Java object have?

**English interview answer**  
Every class extends java.lang.Object. Key methods: equals and hashCode (equality and hashing), toString (text representation), getClass, clone (rarely used, prefer copy constructors), wait, notify and notifyAll (low-level thread coordination). Overriding toString on DTOs makes test failure messages readable.

**Memory cue**  
equals, hashCode, toString — the three you override.

**Common trap**  
Relying on the default toString like `Payment@1b6d3586` in reports.

**Possible follow-up questions**
- Why is clone considered broken?
- What do wait and notify do?

**Вопрос на русском**  
Что такое класс `Object` и какие методы есть у любого объекта Java?

**Ответ на русском**  
Каждый класс наследуется от java.lang.Object. Ключевые методы: equals и hashCode (равенство и хеширование), toString (текстовое представление), getClass, clone (используется редко, лучше конструкторы копирования), wait, notify и notifyAll (низкоуровневая координация потоков). Переопределение toString в DTO делает сообщения о падении тестов читаемыми.

**Подсказка для запоминания**  
equals, hashCode, toString — три метода, которые переопределяют.

**Типичная ловушка**  
Полагаться на toString по умолчанию вроде `Payment@1b6d3586` в отчётах.

**Уточняющие вопросы**
- Почему clone считается неудачным?
- Что делают wait и notify?

### What are enums in Java and how are they useful in tests?

**English interview answer**  
A Java enum is a full class with a fixed set of instances; it can have fields, constructors and methods, and implement interfaces. In tests enums model statuses, environments, browsers or user roles, can carry data (like a role's credentials key) and work well with switch and JUnit's `@EnumSource` for data-driven tests.

**Memory cue**  
Enum = typed constants with data.

**Common trap**  
Using raw strings for statuses and making typos.

**Possible follow-up questions**
- How would you map an enum to a JSON value with Jackson?
- What is EnumMap?

**Вопрос на русском**  
Что такое enum в Java и чем они полезны в тестах?

**Ответ на русском**  
Enum в Java — полноценный класс с фиксированным набором экземпляров; у него могут быть поля, конструкторы и методы, он может реализовывать интерфейсы. В тестах enum моделируют статусы, окружения, браузеры или роли пользователей, могут нести данные (например, ключ учётных данных роли) и хорошо работают со switch и `@EnumSource` в JUnit для тестов, управляемых данными.

**Подсказка для запоминания**  
Enum = типизированные константы с данными.

**Типичная ловушка**  
Использовать сырые строки для статусов и делать опечатки.

**Уточняющие вопросы**
- Как сопоставить enum со значением JSON в Jackson?
- Что такое EnumMap?

## Java 02. Strings, Equality, Wrappers

**Tracks** java

### What is the difference between == and equals() in Java?

**English interview answer**  
For primitives `==` compares values. For objects `==` compares references — whether both variables point to the same object — while equals compares logical content, if the class overrides it (String, wrappers, records and collections do). So strings and wrapper objects must be compared with equals, or `Objects.equals(a, b)` to be null-safe.

**Memory cue**  
`==` = same object. equals = same content.

**Common trap**  
Comparing strings with `==` because it "worked in a test" thanks to the string pool.

**Possible follow-up questions**
- Why might `"a" == "a"` be true?
- What does Objects.equals do?

**Вопрос на русском**  
В чём разница между == и equals() в Java?

**Ответ на русском**  
Для примитивов `==` сравнивает значения. Для объектов `==` сравнивает ссылки, то есть указывают ли обе переменные на один объект, а equals сравнивает логическое содержимое, если класс его переопределяет (String, обёртки, records и коллекции переопределяют). Поэтому строки и объекты-обёртки нужно сравнивать через equals или `Objects.equals(a, b)` для безопасности к null.

**Подсказка для запоминания**  
`==` = один и тот же объект. equals = одинаковое содержимое.

**Типичная ловушка**  
Сравнивать строки через `==`, потому что «в тесте сработало» благодаря пулу строк.

**Уточняющие вопросы**
- Почему `"a" == "a"` может быть true?
- Что делает Objects.equals?

### What is the String Pool (String Interning) in Java?

**English interview answer**  
String literals are stored in a special pool in the heap, so identical literals share one object. `new String("abc")` creates a separate object outside the pool; `intern()` returns the pooled instance. This saves memory and is possible because strings are immutable. It is also why `==` sometimes accidentally works for literals and fails for strings built at runtime.

**Memory cue**  
Literals are pooled; runtime strings are not.

**Common trap**  
Using `==` on a string read from a JSON response.

**Possible follow-up questions**
- Where is the string pool located?
- What does intern() do?

**Вопрос на русском**  
Что такое пул строк (String Pool, интернирование строк) в Java?

**Ответ на русском**  
Строковые литералы хранятся в специальном пуле в куче, поэтому одинаковые литералы используют один объект. `new String("abc")` создаёт отдельный объект вне пула; `intern()` возвращает экземпляр из пула. Это экономит память и возможно, потому что строки неизменяемы. Из-за этого `==` иногда случайно работает для литералов и ломается для строк, созданных во время выполнения.

**Подсказка для запоминания**  
Литералы в пуле; строки времени выполнения — нет.

**Типичная ловушка**  
Использовать `==` для строки, прочитанной из JSON-ответа.

**Уточняющие вопросы**
- Где находится пул строк?
- Что делает intern()?

### Why is String immutable and what is the difference between String, StringBuilder and StringBuffer?

**English interview answer**  
String is immutable for security (it is used in class loading, URLs, file paths), thread safety, caching of its hash code, and the string pool. Each modification creates a new object. StringBuilder is a mutable, non-synchronized builder for efficient concatenation in one thread. StringBuffer is the old synchronized version, slower and rarely needed.

**Memory cue**  
String = immutable. StringBuilder = fast mutable. StringBuffer = synchronized legacy.

**Common trap**  
Using StringBuffer in new code "for safety".

**Possible follow-up questions**
- Does the compiler optimize `a + b + c`?
- When is concatenation in a loop a problem?

**Вопрос на русском**  
Почему String неизменяем и в чём разница между String, StringBuilder и StringBuffer?

**Ответ на русском**  
String неизменяем из соображений безопасности (он используется при загрузке классов, в URL, путях к файлам), потокобезопасности, кеширования хеш-кода и пула строк. Каждое изменение создаёт новый объект. StringBuilder — изменяемый несинхронизированный построитель для эффективной конкатенации в одном потоке. StringBuffer — старая синхронизированная версия, медленнее и нужна редко.

**Подсказка для запоминания**  
String = неизменяемый. StringBuilder = быстрый изменяемый. StringBuffer = синхронизированное наследие.

**Типичная ловушка**  
Использовать StringBuffer в новом коде «для безопасности».

**Уточняющие вопросы**
- Оптимизирует ли компилятор `a + b + c`?
- Когда конкатенация в цикле становится проблемой?

### What are wrapper classes and autoboxing, and what is the Integer cache trap?

**English interview answer**  
Each primitive has a wrapper class (int → Integer, double → Double). Autoboxing converts automatically between them. Integer.valueOf caches values from −128 to 127, so `Integer a = 127, b = 127; a == b` is true, but with 128 it is false because they are different objects. Unboxing a null wrapper throws NullPointerException. Compare wrappers with equals and watch for nulls from JSON.

**Memory cue**  
Wrappers: equals, not ==. Null unboxing = NPE.

**Common trap**  
Comparing Long ids from two API responses with `==`.

**Possible follow-up questions**
- Why does unboxing null throw?
- What are the costs of autoboxing in loops?

**Вопрос на русском**  
Что такое классы-обёртки и автоупаковка и в чём ловушка кеша Integer?

**Ответ на русском**  
У каждого примитива есть класс-обёртка (int → Integer, double → Double). Автоупаковка (autoboxing) автоматически преобразует между ними. Integer.valueOf кеширует значения от −128 до 127, поэтому `Integer a = 127, b = 127; a == b` даёт true, а для 128 — false, потому что это разные объекты. Распаковка null-обёртки бросает NullPointerException. Сравнивайте обёртки через equals и следите за null из JSON.

**Подсказка для запоминания**  
Обёртки: equals, а не ==. Распаковка null = NPE.

**Типичная ловушка**  
Сравнивать Long-идентификаторы из двух API-ответов через `==`.

**Уточняющие вопросы**
- Почему распаковка null бросает исключение?
- Какова цена автоупаковки в циклах?

### Explain autoboxing and unboxing. What are the performance pitfalls?

**English interview answer**  
Autoboxing wraps a primitive into an object when needed (adding an int to a List<Integer>); unboxing extracts it back. Pitfalls: extra allocations and GC pressure in loops (summing into a Long instead of a long), hidden NullPointerException on unboxing null, and `==` comparing references. Use primitives in hot code and primitive streams (IntStream) for numeric operations.

**Memory cue**  
Box in loops = garbage. Null unbox = NPE.

**Common trap**  
`Long sum = 0L; for (...) sum += x;` creating millions of objects.

**Possible follow-up questions**
- What is IntStream for?
- How can a null Integer field from JSON break a test?

**Вопрос на русском**  
Объясните автоупаковку и распаковку. Какие подводные камни с производительностью?

**Ответ на русском**  
Автоупаковка оборачивает примитив в объект, когда нужно (добавление int в List<Integer>); распаковка достаёт его обратно. Подводные камни: лишние аллокации и нагрузка на GC в циклах (суммирование в Long вместо long), скрытое NullPointerException при распаковке null и `==`, сравнивающий ссылки. Используйте примитивы в горячем коде и примитивные потоки (IntStream) для числовых операций.

**Подсказка для запоминания**  
Упаковка в циклах = мусор. Распаковка null = NPE.

**Типичная ловушка**  
`Long sum = 0L; for (...) sum += x;` создаёт миллионы объектов.

**Уточняющие вопросы**
- Для чего нужен IntStream?
- Как поле Integer со значением null из JSON может сломать тест?

### How does the equals/hashCode contract work?

**English interview answer**  
If two objects are equal by equals, they must have the same hashCode; equal hash codes do not require equal objects. equals must be reflexive, symmetric, transitive, consistent and return false for null. HashMap and HashSet use hashCode to find the bucket and equals to find the key, so overriding only equals breaks them. Records and IDE or Lombok generation create both consistently.

**Memory cue**  
Override both or neither.

**Common trap**  
Using mutable fields in hashCode for objects stored in a HashSet.

**Possible follow-up questions**
- What happens if you put an object in a HashSet and then change a field used in hashCode?
- Can hashCode always return 1?

**Вопрос на русском**  
Как работает контракт equals/hashCode?

**Ответ на русском**  
Если два объекта равны по equals, у них должен совпадать hashCode; одинаковые хеш-коды не требуют равенства объектов. equals должен быть рефлексивным, симметричным, транзитивным, согласованным и возвращать false для null. HashMap и HashSet используют hashCode, чтобы найти корзину, и equals, чтобы найти ключ, поэтому переопределение одного только equals их ломает. Records и генерация в IDE или Lombok создают оба метода согласованно.

**Подсказка для запоминания**  
Переопределять оба или ни одного.

**Типичная ловушка**  
Использовать изменяемые поля в hashCode для объектов, лежащих в HashSet.

**Уточняющие вопросы**
- Что произойдёт, если положить объект в HashSet и затем изменить поле, участвующее в hashCode?
- Может ли hashCode всегда возвращать 1?

### How should you compare floating-point numbers and money in Java?

**English interview answer**  
double and float are binary and cannot represent many decimals exactly (0.1 + 0.2 != 0.3), so compare them with a tolerance or use BigDecimal. For money use BigDecimal created from a String or `BigDecimal.valueOf(double)`, not `new BigDecimal(0.1)`, which captures the binary error. Compare with compareTo, because equals also compares scale (2.0 vs 2.00 are not equal by equals). Always set a RoundingMode when dividing.

**Memory cue**  
Money = BigDecimal("0.10"), compare with compareTo.

**Common trap**  
`new BigDecimal("2.0").equals(new BigDecimal("2.00"))` is false.

**Possible follow-up questions**
- What happens when you divide BigDecimals without RoundingMode?
- How do you assert amounts in AssertJ (isEqualByComparingTo)?

**Вопрос на русском**  
Как сравнивать числа с плавающей точкой и деньги в Java?

**Ответ на русском**  
double и float двоичные и не могут точно представить многие десятичные дроби (0.1 + 0.2 != 0.3), поэтому их сравнивают с допуском или используют BigDecimal. Для денег используйте BigDecimal, созданный из строки или через `BigDecimal.valueOf(double)`, а не `new BigDecimal(0.1)`, который захватывает двоичную погрешность. Сравнивайте через compareTo, потому что equals учитывает ещё и масштаб (2.0 и 2.00 не равны по equals). При делении всегда задавайте RoundingMode.

**Подсказка для запоминания**  
Деньги = BigDecimal("0.10"), сравнивать через compareTo.

**Типичная ловушка**  
`new BigDecimal("2.0").equals(new BigDecimal("2.00"))` — false.

**Уточняющие вопросы**
- Что произойдёт при делении BigDecimal без RoundingMode?
- Как проверять суммы в AssertJ (isEqualByComparingTo)?

### What are text blocks and String formatting features useful in tests?

**English interview answer**  
Text blocks (Java 15+) are multi-line string literals with triple quotes, perfect for JSON request bodies and SQL in tests without escaping. `String.formatted(...)`, `String.format` and `String.join`, plus methods like isBlank, strip, lines and repeat (Java 11) cover most needs. For complex JSON a builder or POJO is still better than string templates.

**Memory cue**  
Triple quotes for JSON and SQL.

**Common trap**  
Building JSON by concatenating strings with escaped quotes.

**Possible follow-up questions**
- How do you insert variables into a text block?
- When is a POJO better than a text block?

**Вопрос на русском**  
Что такое текстовые блоки и возможности форматирования строк, полезные в тестах?

**Ответ на русском**  
Текстовые блоки (Java 15+) — многострочные строковые литералы в тройных кавычках, идеальные для тел JSON-запросов и SQL в тестах без экранирования. `String.formatted(...)`, `String.format` и `String.join`, а также методы вроде isBlank, strip, lines и repeat (Java 11) покрывают большинство нужд. Для сложного JSON билдер или POJO всё равно лучше, чем строковые шаблоны.

**Подсказка для запоминания**  
Тройные кавычки для JSON и SQL.

**Типичная ловушка**  
Собирать JSON конкатенацией строк с экранированными кавычками.

**Уточняющие вопросы**
- Как вставить переменные в текстовый блок?
- Когда POJO лучше текстового блока?

## Java 03. Collections Framework

**Tracks** java

### What is the structure of the Java Collections Framework?

**English interview answer**  
The root interface is Iterable, then Collection with three main branches: List (ordered, duplicates — ArrayList, LinkedList), Set (unique — HashSet, LinkedHashSet, TreeSet) and Queue/Deque (ArrayDeque, PriorityQueue, LinkedList). Map is a separate hierarchy (HashMap, LinkedHashMap, TreeMap, ConcurrentHashMap) because it stores key-value pairs. Utility classes are Collections and Arrays; Java 21 added SequencedCollection.

**Memory cue**  
Collection: List / Set / Queue. Map stands apart.

**Common trap**  
Saying Map extends Collection.

**Possible follow-up questions**
- Why does Map not extend Collection?
- What is a Deque?

**Вопрос на русском**  
Какова структура Java Collections Framework?

**Ответ на русском**  
Корневой интерфейс — Iterable, затем Collection с тремя основными ветвями: List (упорядоченный, с дубликатами: ArrayList, LinkedList), Set (уникальные: HashSet, LinkedHashSet, TreeSet) и Queue/Deque (ArrayDeque, PriorityQueue, LinkedList). Map — отдельная иерархия (HashMap, LinkedHashMap, TreeMap, ConcurrentHashMap), потому что хранит пары «ключ — значение». Вспомогательные классы — Collections и Arrays; Java 21 добавила SequencedCollection.

**Подсказка для запоминания**  
Collection: List / Set / Queue. Map стоит особняком.

**Типичная ловушка**  
Говорить, что Map наследуется от Collection.

**Уточняющие вопросы**
- Почему Map не наследуется от Collection?
- Что такое Deque?

### ArrayList vs LinkedList — when to choose which?

**English interview answer**  
ArrayList is backed by an array: O(1) get by index, amortized O(1) add at the end, O(n) insert or remove in the middle, and it is cache-friendly. LinkedList is a doubly linked list: O(1) add or remove at the ends or through an iterator, O(n) get by index, and more memory per element. In practice ArrayList is almost always faster; for queue or stack use ArrayDeque instead of LinkedList.

**Memory cue**  
Default ArrayList. Queue/stack → ArrayDeque.

**Common trap**  
Claiming LinkedList is better for inserts in general.

**Possible follow-up questions**
- What is the initial capacity of ArrayList and how does it grow?
- Why is ArrayDeque better than Stack?

**Вопрос на русском**  
ArrayList и LinkedList: когда выбирать какой?

**Ответ на русском**  
ArrayList основан на массиве: get по индексу за O(1), добавление в конец амортизированно O(1), вставка или удаление в середине O(n), хорошо работает с кешем процессора. LinkedList — двусвязный список: добавление и удаление по краям или через итератор за O(1), get по индексу O(n), больше памяти на элемент. На практике ArrayList почти всегда быстрее; для очереди или стека вместо LinkedList используйте ArrayDeque.

**Подсказка для запоминания**  
По умолчанию ArrayList. Очередь/стек → ArrayDeque.

**Типичная ловушка**  
Утверждать, что LinkedList лучше для вставок вообще.

**Уточняющие вопросы**
- Какова начальная ёмкость ArrayList и как она растёт?
- Почему ArrayDeque лучше Stack?

### How does HashMap work internally? What happens during collision?

**English interview answer**  
HashMap keeps an array of buckets. For put, it computes the key's hashCode, spreads the bits, and picks a bucket by index; if the bucket is empty, it stores the node, otherwise it walks the bucket and uses equals to replace an existing key or append a new node. Since Java 8 a bucket with more than 8 entries (and a table of at least 64) turns into a red-black tree, so the worst case becomes O(log n). When size exceeds capacity × load factor (default 16 × 0.75), the table doubles and entries are redistributed. One null key is allowed.

**Memory cue**  
hashCode → bucket → equals. Chain → tree after 8. Resize at 0.75.

**Common trap**  
Saying HashMap keeps insertion order.

**Possible follow-up questions**
- What is the load factor?
- Why must keys be immutable?

**Вопрос на русском**  
Как HashMap устроен внутри? Что происходит при коллизии?

**Ответ на русском**  
HashMap хранит массив корзин. При put он вычисляет hashCode ключа, перемешивает биты и выбирает корзину по индексу; если корзина пуста, узел сохраняется, иначе он проходит по корзине и через equals заменяет существующий ключ или добавляет новый узел. Начиная с Java 8 корзина с более чем 8 элементами (при таблице не менее 64) превращается в красно-чёрное дерево, поэтому худший случай становится O(log n). Когда размер превышает ёмкость × коэффициент загрузки (по умолчанию 16 × 0.75), таблица удваивается, и элементы перераспределяются. Допускается один null-ключ.

**Подсказка для запоминания**  
hashCode → корзина → equals. Цепочка → дерево после 8. Перестройка при 0.75.

**Типичная ловушка**  
Говорить, что HashMap хранит порядок вставки.

**Уточняющие вопросы**
- Что такое коэффициент загрузки (load factor)?
- Почему ключи должны быть неизменяемыми?

### What is the difference between HashMap, LinkedHashMap and TreeMap?

**English interview answer**  
HashMap gives O(1) average operations and no ordering guarantee. LinkedHashMap keeps insertion order (or access order, useful for LRU caches) with a small overhead. TreeMap keeps keys sorted by natural order or a Comparator, with O(log n) operations and range methods like headMap and ceilingKey. In tests LinkedHashMap gives predictable iteration order for reports and comparisons.

**Memory cue**  
Hash = fast. Linked = insertion order. Tree = sorted.

**Common trap**  
Asserting on the iteration order of a HashMap.

**Possible follow-up questions**
- How would you build an LRU cache?
- What does TreeMap need from keys?

**Вопрос на русском**  
В чём разница между HashMap, LinkedHashMap и TreeMap?

**Ответ на русском**  
HashMap даёт операции за O(1) в среднем и не гарантирует порядок. LinkedHashMap хранит порядок вставки (или порядок доступа, полезно для LRU-кешей) с небольшими накладными расходами. TreeMap хранит ключи отсортированными по естественному порядку или Comparator, операции за O(log n) и методы для диапазонов вроде headMap и ceilingKey. В тестах LinkedHashMap даёт предсказуемый порядок обхода для отчётов и сравнений.

**Подсказка для запоминания**  
Hash = быстро. Linked = порядок вставки. Tree = отсортировано.

**Типичная ловушка**  
Проверять порядок обхода HashMap.

**Уточняющие вопросы**
- Как построить LRU-кеш?
- Что TreeMap требует от ключей?

### What is the difference between HashSet, LinkedHashSet and TreeSet?

**English interview answer**  
HashSet is backed by a HashMap: unique elements, O(1) operations, no order. LinkedHashSet keeps insertion order — useful to remove duplicates while keeping order. TreeSet is backed by a TreeMap: sorted elements, O(log n), and uniqueness is determined by compareTo or the Comparator, not by equals.

**Memory cue**  
Remove duplicates keeping order → LinkedHashSet.

**Common trap**  
A TreeSet with a Comparator that returns 0 for different objects silently drops them.

**Possible follow-up questions**
- How do you remove duplicates from a list keeping order?
- Why can TreeSet ignore equals?

**Вопрос на русском**  
В чём разница между HashSet, LinkedHashSet и TreeSet?

**Ответ на русском**  
HashSet основан на HashMap: уникальные элементы, операции за O(1), без порядка. LinkedHashSet хранит порядок вставки: полезно, чтобы убрать дубликаты, сохранив порядок. TreeSet основан на TreeMap: отсортированные элементы, O(log n), а уникальность определяется через compareTo или Comparator, а не через equals.

**Подсказка для запоминания**  
Убрать дубликаты с сохранением порядка → LinkedHashSet.

**Типичная ловушка**  
TreeSet с Comparator, возвращающим 0 для разных объектов, тихо отбрасывает их.

**Уточняющие вопросы**
- Как убрать дубликаты из списка, сохранив порядок?
- Почему TreeSet может игнорировать equals?

### What is the difference between HashMap, Hashtable and ConcurrentHashMap?

**English interview answer**  
HashMap is not synchronized and allows one null key and null values. Hashtable is a legacy class where every method is synchronized — thread-safe but slow — and it does not allow nulls. ConcurrentHashMap is the modern thread-safe map: fine-grained locking and CAS, high concurrency, no nulls, and atomic operations like putIfAbsent, computeIfAbsent and merge.

**Memory cue**  
Single thread → HashMap. Many threads → ConcurrentHashMap. Hashtable → legacy.

**Common trap**  
Wrapping a HashMap in Collections.synchronizedMap and iterating without a lock.

**Possible follow-up questions**
- Why does ConcurrentHashMap forbid null?
- How would you count results from parallel tests?

**Вопрос на русском**  
В чём разница между HashMap, Hashtable и ConcurrentHashMap?

**Ответ на русском**  
HashMap не синхронизирован и допускает один null-ключ и null-значения. Hashtable — устаревший класс, где каждый метод синхронизирован: потокобезопасно, но медленно, и null не допускается. ConcurrentHashMap — современный потокобезопасный словарь: блокировки малой гранулярности и CAS, высокий параллелизм, без null и с атомарными операциями вроде putIfAbsent, computeIfAbsent и merge.

**Подсказка для запоминания**  
Один поток → HashMap. Много потоков → ConcurrentHashMap. Hashtable → наследие.

**Типичная ловушка**  
Обернуть HashMap в Collections.synchronizedMap и итерироваться без блокировки.

**Уточняющие вопросы**
- Почему ConcurrentHashMap запрещает null?
- Как бы вы считали результаты параллельных тестов?

### What is the difference between Comparable and Comparator?

**English interview answer**  
Comparable is implemented by the class itself with compareTo and defines its natural order (String, Integer, LocalDate). Comparator is a separate object that defines an external order, so you can have many orders for one class. Since Java 8 you build comparators fluently: `Comparator.comparing(Payment::getAmount).thenComparing(Payment::getCreatedAt).reversed()`.

**Memory cue**  
Comparable = natural order inside. Comparator = custom order outside.

**Common trap**  
Writing compareTo as `a - b`, which can overflow.

**Possible follow-up questions**
- How do you sort nulls last?
- How would you assert a list is sorted in AssertJ (isSortedAccordingTo)?

**Вопрос на русском**  
В чём разница между Comparable и Comparator?

**Ответ на русском**  
Comparable реализует сам класс через compareTo, определяя свой естественный порядок (String, Integer, LocalDate). Comparator — отдельный объект, задающий внешний порядок, поэтому для одного класса можно иметь много порядков. Начиная с Java 8 компараторы строят цепочкой: `Comparator.comparing(Payment::getAmount).thenComparing(Payment::getCreatedAt).reversed()`.

**Подсказка для запоминания**  
Comparable = естественный порядок внутри. Comparator = собственный порядок снаружи.

**Типичная ловушка**  
Писать compareTo как `a - b`: возможно переполнение.

**Уточняющие вопросы**
- Как отсортировать так, чтобы null шли в конце?
- Как проверить в AssertJ, что список отсортирован (isSortedAccordingTo)?

### What is the difference between fail-fast and fail-safe iterators?

**English interview answer**  
Fail-fast iterators (ArrayList, HashMap) track a modification count and throw ConcurrentModificationException if the collection is structurally modified during iteration by anything except the iterator itself — even in a single thread inside a for-each loop. Fail-safe or weakly consistent iterators (ConcurrentHashMap, CopyOnWriteArrayList) iterate over a snapshot or tolerate concurrent changes. To remove while iterating, use iterator.remove() or removeIf.

**Memory cue**  
Modify during for-each → CME. Use removeIf.

**Common trap**  
Thinking CME only happens with multiple threads.

**Possible follow-up questions**
- How does removeIf avoid the problem?
- When is CopyOnWriteArrayList a good choice?

**Вопрос на русском**  
В чём разница между fail-fast и fail-safe итераторами?

**Ответ на русском**  
Fail-fast итераторы (ArrayList, HashMap) отслеживают счётчик изменений и бросают ConcurrentModificationException, если коллекцию структурно изменили во время обхода чем-то, кроме самого итератора, причём даже в одном потоке внутри цикла for-each. Fail-safe, или слабо согласованные, итераторы (ConcurrentHashMap, CopyOnWriteArrayList) обходят снимок или допускают параллельные изменения. Чтобы удалять при обходе, используйте iterator.remove() или removeIf.

**Подсказка для запоминания**  
Изменение во время for-each → CME. Использовать removeIf.

**Типичная ловушка**  
Думать, что CME возникает только при нескольких потоках.

**Уточняющие вопросы**
- Как removeIf избегает проблемы?
- Когда CopyOnWriteArrayList — хороший выбор?

### What are immutable collections in Java (List.of, Collections.unmodifiableList)?

**English interview answer**  
List.of, Set.of and Map.of (Java 9+) create truly immutable collections: any modification throws UnsupportedOperationException and they do not allow nulls. Collections.unmodifiableList returns a read-only view — the underlying list can still change. List.copyOf creates an immutable copy. Immutable collections are ideal for shared test data and constants.

**Memory cue**  
List.of = immutable. unmodifiableList = read-only view.

**Common trap**  
Calling add on List.of(...) and getting UnsupportedOperationException in a test helper.

**Possible follow-up questions**
- Does Arrays.asList allow add?
- Why does List.of reject nulls?

**Вопрос на русском**  
Что такое неизменяемые коллекции в Java (List.of, Collections.unmodifiableList)?

**Ответ на русском**  
List.of, Set.of и Map.of (Java 9+) создают по-настоящему неизменяемые коллекции: любая модификация бросает UnsupportedOperationException, и они не допускают null. Collections.unmodifiableList возвращает представление только для чтения: исходный список всё ещё может измениться. List.copyOf создаёт неизменяемую копию. Неизменяемые коллекции идеальны для общих тестовых данных и констант.

**Подсказка для запоминания**  
List.of = неизменяемая. unmodifiableList = представление только для чтения.

**Типичная ловушка**  
Вызвать add у List.of(...) и получить UnsupportedOperationException в хелпере теста.

**Уточняющие вопросы**
- Допускает ли Arrays.asList add?
- Почему List.of отвергает null?

### What are Queue, Deque and PriorityQueue used for?

**English interview answer**  
Queue is FIFO with offer, poll and peek. Deque is a double-ended queue that can work as both a queue and a stack (push, pop); ArrayDeque is the standard implementation and replaces the legacy Stack class. PriorityQueue orders elements by natural order or a Comparator and returns the smallest first; it is a binary heap with O(log n) insert and poll.

**Memory cue**  
ArrayDeque for stack and queue. PriorityQueue = heap.

**Common trap**  
Using the legacy Stack class (synchronized, extends Vector).

**Possible follow-up questions**
- How do you validate brackets with a Deque?
- What is the difference between poll and remove?

**Вопрос на русском**  
Для чего нужны Queue, Deque и PriorityQueue?

**Ответ на русском**  
Queue — FIFO с методами offer, poll и peek. Deque — двусторонняя очередь, которая может работать и как очередь, и как стек (push, pop); ArrayDeque — стандартная реализация, заменяющая устаревший класс Stack. PriorityQueue упорядочивает элементы по естественному порядку или Comparator и первым возвращает наименьший; это двоичная куча со вставкой и poll за O(log n).

**Подсказка для запоминания**  
ArrayDeque для стека и очереди. PriorityQueue = куча.

**Типичная ловушка**  
Использовать устаревший класс Stack (синхронизирован, наследуется от Vector).

**Уточняющие вопросы**
- Как проверить скобки с помощью Deque?
- В чём разница между poll и remove?

### What is the difference between Arrays.asList, List.of and new ArrayList<>(...)?

**English interview answer**  
Arrays.asList returns a fixed-size list backed by the original array: set works and changes the array, add and remove throw. List.of returns an immutable list with no nulls. `new ArrayList<>(collection)` returns a regular independent mutable list. In tests I use List.of for expected values and new ArrayList when I need to modify.

**Memory cue**  
asList = fixed view. List.of = immutable. new ArrayList = mutable copy.

**Common trap**  
Calling add on Arrays.asList and getting UnsupportedOperationException.

**Possible follow-up questions**
- What happens to the array if you call set on Arrays.asList?
- Does List.of preserve order?

**Вопрос на русском**  
В чём разница между Arrays.asList, List.of и new ArrayList<>(...)?

**Ответ на русском**  
Arrays.asList возвращает список фиксированного размера, поддерживаемый исходным массивом: set работает и меняет массив, а add и remove бросают исключение. List.of возвращает неизменяемый список без null. `new ArrayList<>(collection)` возвращает обычный независимый изменяемый список. В тестах я использую List.of для ожидаемых значений и new ArrayList, когда нужно изменять.

**Подсказка для запоминания**  
asList = представление фиксированного размера. List.of = неизменяемый. new ArrayList = изменяемая копия.

**Типичная ловушка**  
Вызвать add у Arrays.asList и получить UnsupportedOperationException.

**Уточняющие вопросы**
- Что произойдёт с массивом, если вызвать set у Arrays.asList?
- Сохраняет ли List.of порядок?

### How do you choose the right collection in a Java interview task?

**English interview answer**  
I pick by the main operation: index access and order → ArrayList; uniqueness → HashSet, keeping order → LinkedHashSet; counting or lookup by key → HashMap (with getOrDefault or merge); sorted data → TreeMap or TreeSet; queue or stack → ArrayDeque; top-k → PriorityQueue; concurrent access → ConcurrentHashMap. Then I state the time and space complexity.

**Memory cue**  
Main operation decides the collection.

**Common trap**  
Using a List for everything.

**Possible follow-up questions**
- How do you count character frequencies in one line?
- Which collection would you use for unique failed tests in a parallel run?

**Вопрос на русском**  
Как выбрать подходящую коллекцию в задаче на собеседовании по Java?

**Ответ на русском**  
Я выбираю по главной операции: доступ по индексу и порядок → ArrayList; уникальность → HashSet, с сохранением порядка → LinkedHashSet; подсчёт или поиск по ключу → HashMap (с getOrDefault или merge); отсортированные данные → TreeMap или TreeSet; очередь или стек → ArrayDeque; top-k → PriorityQueue; конкурентный доступ → ConcurrentHashMap. Затем называю временную и пространственную сложность.

**Подсказка для запоминания**  
Главная операция определяет коллекцию.

**Типичная ловушка**  
Использовать List для всего.

**Уточняющие вопросы**
- Как посчитать частоты символов в одну строку?
- Какую коллекцию вы выберете для уникальных упавших тестов в параллельном прогоне?

### What is the Iterator and how does for-each work?

**English interview answer**  
Iterator has hasNext, next and remove. The enhanced for loop works on any Iterable and is compiled into iterator calls (or an index loop for arrays). ListIterator adds backward traversal and set or add. The iterator is the only safe way to remove elements during a classic loop over most collections.

**Memory cue**  
for-each = Iterator under the hood.

**Common trap**  
Calling list.remove inside for-each.

**Possible follow-up questions**
- What is Spliterator?
- How would you implement Iterable for a custom class?

**Вопрос на русском**  
Что такое Iterator и как работает for-each?

**Ответ на русском**  
У Iterator есть hasNext, next и remove. Расширенный цикл for работает с любым Iterable и компилируется в вызовы итератора (или индексный цикл для массивов). ListIterator добавляет обход назад и set или add. Итератор — единственный безопасный способ удалять элементы при классическом обходе большинства коллекций.

**Подсказка для запоминания**  
for-each = Iterator под капотом.

**Типичная ловушка**  
Вызывать list.remove внутри for-each.

**Уточняющие вопросы**
- Что такое Spliterator?
- Как реализовать Iterable для собственного класса?

## Java 04. Exceptions

**Tracks** java

### What is the exception hierarchy in Java?

**English interview answer**  
Throwable is the root with two branches. Error represents serious JVM problems (OutOfMemoryError, StackOverflowError) that applications normally do not catch. Exception represents conditions a program may handle; its subclass RuntimeException and its children (NullPointerException, IllegalArgumentException, IllegalStateException) are unchecked, while all other Exceptions (IOException, SQLException) are checked.

**Memory cue**  
Throwable → Error | Exception → RuntimeException (unchecked) | others (checked).

**Common trap**  
Catching Throwable or Error in normal code.

**Possible follow-up questions**
- Is AssertionError an Exception?
- Why should you not catch OutOfMemoryError?

**Вопрос на русском**  
Какова иерархия исключений в Java?

**Ответ на русском**  
Throwable — корень с двумя ветвями. Error обозначает серьёзные проблемы JVM (OutOfMemoryError, StackOverflowError), которые приложения обычно не ловят. Exception — условия, которые программа может обработать; его подкласс RuntimeException и его потомки (NullPointerException, IllegalArgumentException, IllegalStateException) непроверяемые (unchecked), а все остальные Exception (IOException, SQLException) проверяемые (checked).

**Подсказка для запоминания**  
Throwable → Error | Exception → RuntimeException (unchecked) | остальные (checked).

**Типичная ловушка**  
Ловить Throwable или Error в обычном коде.

**Уточняющие вопросы**
- Является ли AssertionError исключением (Exception)?
- Почему не стоит ловить OutOfMemoryError?

### Checked vs unchecked exceptions — how do you decide?

**English interview answer**  
Checked exceptions must be declared with throws or caught, so the compiler forces the caller to handle them; they fit recoverable, expected conditions at API boundaries like file or network I/O. Unchecked exceptions (RuntimeException) signal programming errors or invalid state and do not need to be declared. Modern code and frameworks prefer unchecked exceptions, often wrapping checked ones with the cause preserved, because checked exceptions do not work well with lambdas and streams.

**Memory cue**  
Checked = caller must handle. Unchecked = bug or invalid state.

**Common trap**  
Wrapping and losing the original cause.

**Possible follow-up questions**
- Why are checked exceptions awkward in streams?
- Is AssertionError checked?

**Вопрос на русском**  
Проверяемые и непроверяемые исключения: как решить, что использовать?

**Ответ на русском**  
Проверяемые исключения нужно объявить через throws или поймать, поэтому компилятор заставляет вызывающий код их обработать; они подходят для восстановимых, ожидаемых ситуаций на границах API вроде файлового или сетевого ввода-вывода. Непроверяемые (RuntimeException) сигнализируют об ошибках программирования или недопустимом состоянии и не требуют объявления. Современный код и фреймворки предпочитают непроверяемые исключения, часто оборачивая проверяемые с сохранением причины, потому что проверяемые плохо сочетаются с лямбдами и потоками.

**Подсказка для запоминания**  
Checked = вызывающий обязан обработать. Unchecked = баг или недопустимое состояние.

**Типичная ловушка**  
Оборачивать и терять исходную причину.

**Уточняющие вопросы**
- Почему проверяемые исключения неудобны в потоках?
- Является ли AssertionError проверяемым?

### What is try-with-resources?

**English interview answer**  
try-with-resources (Java 7+) automatically closes resources that implement AutoCloseable at the end of the block, in reverse order, even when an exception is thrown. If close also throws, that exception is added as suppressed to the main one instead of hiding it. It replaces manual finally blocks for streams, DB connections, HTTP responses and Playwright objects.

**Memory cue**  
try (resource) { } = auto close.

**Common trap**  
Closing resources manually in finally and hiding the original exception.

**Possible follow-up questions**
- What are suppressed exceptions?
- What is the difference between Closeable and AutoCloseable?

**Вопрос на русском**  
Что такое try-with-resources?

**Ответ на русском**  
try-with-resources (Java 7+) автоматически закрывает ресурсы, реализующие AutoCloseable, в конце блока в обратном порядке, даже если выброшено исключение. Если close тоже бросает исключение, оно добавляется к основному как подавленное (suppressed), а не скрывает его. Он заменяет ручные блоки finally для потоков, подключений к БД, HTTP-ответов и объектов Playwright.

**Подсказка для запоминания**  
try (resource) { } = автозакрытие.

**Типичная ловушка**  
Закрывать ресурсы вручную в finally и скрывать исходное исключение.

**Уточняющие вопросы**
- Что такое подавленные (suppressed) исключения?
- В чём разница между Closeable и AutoCloseable?

### What happens if both try and finally contain a return statement?

**English interview answer**  
The finally block always runs before the method returns, and a return in finally overrides the return value from try and even swallows an exception thrown in try. That is why returning or throwing from finally is considered bad practice. Changing a returned object's fields in finally is visible, but reassigning a returned primitive variable is not.

**Memory cue**  
return in finally wins — and hides exceptions.

**Common trap**  
Thinking the value from try is returned.

**Possible follow-up questions**
- When does finally not execute (System.exit)?
- What does the compiler warn here?

**Вопрос на русском**  
Что произойдёт, если и в try, и в finally есть оператор return?

**Ответ на русском**  
Блок finally всегда выполняется до возврата из метода, а return в finally переопределяет значение из try и даже проглатывает исключение, брошенное в try. Поэтому return или throw внутри finally считается плохой практикой. Изменение полей возвращаемого объекта в finally видно, а переназначение возвращаемой примитивной переменной — нет.

**Подсказка для запоминания**  
return в finally побеждает — и скрывает исключения.

**Типичная ловушка**  
Думать, что вернётся значение из try.

**Уточняющие вопросы**
- Когда finally не выполняется (System.exit)?
- О чём здесь предупреждает компилятор?

### How do you write and wrap custom exceptions in a test framework?

**English interview answer**  
A custom exception extends RuntimeException (or Exception if callers must handle it), has constructors that accept a message and a cause, and adds context fields — URL, status, response body, locator. Framework code catches low-level exceptions where it can add context and throws the custom one with the original as the cause, so the report shows both.

**Memory cue**  
Extend RuntimeException, keep the cause, add context.

**Common trap**  
`throw new FrameworkException(e.getMessage())` without the cause.

**Possible follow-up questions**
- How do you get the root cause of a chain?
- When is a custom exception unnecessary?

**Вопрос на русском**  
Как писать и оборачивать пользовательские исключения в тестовом фреймворке?

**Ответ на русском**  
Пользовательское исключение наследуется от RuntimeException (или Exception, если вызывающий код должен его обработать), имеет конструкторы с сообщением и причиной и добавляет контекстные поля: URL, статус, тело ответа, локатор. Код фреймворка ловит низкоуровневые исключения там, где может добавить контекст, и бросает пользовательское с исходным в качестве причины, чтобы отчёт показывал оба.

**Подсказка для запоминания**  
Наследоваться от RuntimeException, сохранять причину, добавлять контекст.

**Типичная ловушка**  
`throw new FrameworkException(e.getMessage())` без причины.

**Уточняющие вопросы**
- Как получить корневую причину цепочки?
- Когда пользовательское исключение не нужно?

### What are the most common runtime exceptions and how do you avoid NullPointerException?

**English interview answer**  
Common ones: NullPointerException, IllegalArgumentException, IllegalStateException, IndexOutOfBoundsException, ClassCastException, NumberFormatException, UnsupportedOperationException, ConcurrentModificationException. To avoid NPE: validate inputs with Objects.requireNonNull, return empty collections instead of null, use Optional for return values that may be absent, and be careful with unboxing. Java 14+ helpful NPE messages show which variable was null.

**Memory cue**  
Validate early, return empty not null.

**Common trap**  
Catching NullPointerException instead of fixing the null.

**Possible follow-up questions**
- What are helpful NullPointerExceptions?
- When should a method throw IllegalArgumentException vs IllegalStateException?

**Вопрос на русском**  
Какие самые частые runtime-исключения и как избегать NullPointerException?

**Ответ на русском**  
Частые: NullPointerException, IllegalArgumentException, IllegalStateException, IndexOutOfBoundsException, ClassCastException, NumberFormatException, UnsupportedOperationException, ConcurrentModificationException. Чтобы избежать NPE: проверяйте входные данные через Objects.requireNonNull, возвращайте пустые коллекции вместо null, используйте Optional для возвращаемых значений, которых может не быть, и осторожнее с распаковкой. «Полезные» сообщения NPE в Java 14+ показывают, какая переменная была null.

**Подсказка для запоминания**  
Проверять рано, возвращать пустое, а не null.

**Типичная ловушка**  
Ловить NullPointerException вместо исправления null.

**Уточняющие вопросы**
- Что такое «полезные» NullPointerException (helpful NPE)?
- Когда метод должен бросать IllegalArgumentException, а когда IllegalStateException?

### How do you test that code throws an exception in JUnit 5 and AssertJ?

**English interview answer**  
JUnit 5: `var ex = assertThrows(IllegalArgumentException.class, () -> service.pay(-1));` then assert on `ex.getMessage()`. AssertJ: `assertThatThrownBy(() -> service.pay(-1)).isInstanceOf(IllegalArgumentException.class).hasMessageContaining("amount")`, or `assertThatCode(...).doesNotThrowAnyException()`. Avoid try/catch with fail() — it is verbose and easy to get wrong.

**Memory cue**  
assertThrows or assertThatThrownBy.

**Common trap**  
Using @Test(expected = ...) from JUnit 4, which passes if any line throws.

**Possible follow-up questions**
- How do you assert the cause of an exception?
- How do you assert no exception?

**Вопрос на русском**  
Как проверить, что код бросает исключение, в JUnit 5 и AssertJ?

**Ответ на русском**  
JUnit 5: `var ex = assertThrows(IllegalArgumentException.class, () -> service.pay(-1));`, затем проверка `ex.getMessage()`. AssertJ: `assertThatThrownBy(() -> service.pay(-1)).isInstanceOf(IllegalArgumentException.class).hasMessageContaining("amount")` или `assertThatCode(...).doesNotThrowAnyException()`. Избегайте try/catch с fail(): это громоздко и легко ошибиться.

**Подсказка для запоминания**  
assertThrows или assertThatThrownBy.

**Типичная ловушка**  
Использовать `@Test(expected = ...)` из JUnit 4: тест проходит, если исключение брошено в любой строке.

**Уточняющие вопросы**
- Как проверить причину исключения?
- Как проверить, что исключения нет?

### What are bad exception handling practices in Java test code?

**English interview answer**  
Empty catch blocks, catching Exception or Throwable broadly, printStackTrace instead of logging, throwing from finally, losing the cause when wrapping, using exceptions for control flow (catching NoSuchElementException to check if an element is absent), and declaring `throws Exception` everywhere in framework APIs.

**Memory cue**  
Never swallow, always keep the cause.

**Common trap**  
Catching NoSuchElementException in a loop as the main wait mechanism.

**Possible follow-up questions**
- How do you check that an element is absent without exceptions?
- When is `throws Exception` on a test method acceptable?

**Вопрос на русском**  
Какие плохие практики обработки исключений встречаются в тестовом Java-коде?

**Ответ на русском**  
Пустые блоки catch, широкая ловля Exception или Throwable, printStackTrace вместо логирования, бросок из finally, потеря причины при оборачивании, использование исключений для управления потоком (ловля NoSuchElementException, чтобы проверить отсутствие элемента) и объявление `throws Exception` везде в API фреймворка.

**Подсказка для запоминания**  
Никогда не глотать, всегда сохранять причину.

**Типичная ловушка**  
Ловить NoSuchElementException в цикле как основной механизм ожидания.

**Уточняющие вопросы**
- Как проверить отсутствие элемента без исключений?
- Когда `throws Exception` у тестового метода допустим?

## Java 05. Java 8+: Streams, Lambdas, Optional, Generics

**Tracks** java

### What are lambdas and functional interfaces in Java?

**English interview answer**  
A lambda is a short anonymous function `(a, b) -> a + b` that implements a functional interface — an interface with exactly one abstract method, optionally marked @FunctionalInterface. Lambdas can capture local variables only if they are effectively final. Method references (`Payment::getAmount`, `String::isBlank`) are a shorter form when a lambda just calls one method.

**Memory cue**  
Lambda implements a one-method interface.

**Common trap**  
Trying to modify a captured local variable inside a lambda.

**Possible follow-up questions**
- Why must captured variables be effectively final?
- What are the four kinds of method references?

**Вопрос на русском**  
Что такое лямбды и функциональные интерфейсы в Java?

**Ответ на русском**  
Лямбда — короткая анонимная функция `(a, b) -> a + b`, реализующая функциональный интерфейс, то есть интерфейс ровно с одним абстрактным методом, который при желании помечают @FunctionalInterface. Лямбды могут захватывать локальные переменные, только если они фактически final (effectively final). Ссылки на методы (`Payment::getAmount`, `String::isBlank`) — более короткая форма, когда лямбда просто вызывает один метод.

**Подсказка для запоминания**  
Лямбда реализует интерфейс с одним методом.

**Типичная ловушка**  
Пытаться изменить захваченную локальную переменную внутри лямбды.

**Уточняющие вопросы**
- Почему захваченные переменные должны быть effectively final?
- Какие четыре вида ссылок на методы есть?

### What are functional interfaces? Explain Predicate, Function, Supplier, Consumer.

**English interview answer**  
They are the main built-in functional interfaces in java.util.function. Predicate<T> takes T and returns boolean (filtering, conditions). Function<T, R> transforms T into R (mapping). Supplier<T> takes nothing and returns T (lazy creation, test data factories). Consumer<T> takes T and returns nothing (actions like logging). There are also BiFunction, UnaryOperator, BinaryOperator and primitive versions like IntPredicate.

**Memory cue**  
Predicate tests, Function maps, Supplier gives, Consumer takes.

**Common trap**  
Mixing up Supplier and Consumer.

**Possible follow-up questions**
- Where would you use Supplier in a test framework?
- How do you combine predicates (and, or, negate)?

**Вопрос на русском**  
Что такое функциональные интерфейсы? Объясните Predicate, Function, Supplier, Consumer.

**Ответ на русском**  
Это основные встроенные функциональные интерфейсы из java.util.function. Predicate<T> принимает T и возвращает boolean (фильтрация, условия). Function<T, R> преобразует T в R (маппинг). Supplier<T> ничего не принимает и возвращает T (отложенное создание, фабрики тестовых данных). Consumer<T> принимает T и ничего не возвращает (действия вроде логирования). Есть также BiFunction, UnaryOperator, BinaryOperator и примитивные версии вроде IntPredicate.

**Подсказка для запоминания**  
Predicate проверяет, Function преобразует, Supplier отдаёт, Consumer принимает.

**Типичная ловушка**  
Путать Supplier и Consumer.

**Уточняющие вопросы**
- Где в тестовом фреймворке вы использовали бы Supplier?
- Как комбинировать предикаты (and, or, negate)?

### How does the Stream API work? Explain intermediate vs terminal operations and short-circuiting.

**English interview answer**  
A stream is a lazy pipeline over a data source: you chain intermediate operations (filter, map, flatMap, sorted, distinct) that return a new stream and do nothing until a terminal operation (collect, forEach, count, reduce, findFirst, anyMatch) runs the pipeline. Elements flow through the pipeline one by one. Short-circuiting operations like findFirst, anyMatch and limit stop as soon as the result is known. A stream can be consumed only once.

**Memory cue**  
Intermediate = lazy. Terminal = runs it. Short-circuit = stops early.

**Common trap**  
Reusing a stream and getting IllegalStateException.

**Possible follow-up questions**
- What is the difference between map and flatMap?
- When would parallelStream hurt?

**Вопрос на русском**  
Как работает Stream API? Объясните промежуточные и терминальные операции и short-circuiting.

**Ответ на русском**  
Поток (stream) — ленивый конвейер над источником данных: вы цепляете промежуточные операции (filter, map, flatMap, sorted, distinct), которые возвращают новый поток и ничего не делают, пока терминальная операция (collect, forEach, count, reduce, findFirst, anyMatch) не запустит конвейер. Элементы проходят через конвейер по одному. Операции с коротким замыканием (short-circuiting) вроде findFirst, anyMatch и limit останавливаются, как только результат известен. Поток можно использовать только один раз.

**Подсказка для запоминания**  
Промежуточные = ленивые. Терминальная = запускает. Short-circuit = останавливается раньше.

**Типичная ловушка**  
Использовать поток повторно и получить IllegalStateException.

**Уточняющие вопросы**
- В чём разница между map и flatMap?
- Когда parallelStream навредит?

### What is the difference between map and flatMap, and how do you use Collectors?

**English interview answer**  
map transforms each element into exactly one element; flatMap transforms each element into a stream and flattens them into one stream — for example all items of all orders. Collectors build results: toList, toSet, toMap (throws on duplicate keys unless you give a merge function), joining, groupingBy (with counting, summingInt, mapping) and partitioningBy.

**Memory cue**  
map = 1→1. flatMap = 1→many, flattened. groupingBy + counting = frequency.

**Common trap**  
Using toMap on data with duplicate keys and getting IllegalStateException.

**Possible follow-up questions**
- Count words by frequency with streams.
- What is the difference between toList() and Collectors.toList()?

**Вопрос на русском**  
В чём разница между map и flatMap и как использовать Collectors?

**Ответ на русском**  
map преобразует каждый элемент ровно в один элемент; flatMap преобразует каждый элемент в поток и «разворачивает» их в один поток, например все позиции всех заказов. Collectors строят результат: toList, toSet, toMap (бросает исключение при дубликатах ключей, если не передать функцию слияния), joining, groupingBy (с counting, summingInt, mapping) и partitioningBy.

**Подсказка для запоминания**  
map = 1→1. flatMap = 1→много, развёрнуто. groupingBy + counting = частоты.

**Типичная ловушка**  
Использовать toMap на данных с дубликатами ключей и получить IllegalStateException.

**Уточняющие вопросы**
- Посчитайте частоты слов с помощью потоков.
- В чём разница между toList() и Collectors.toList()?

### Explain Optional — correct usage and common misuses

**English interview answer**  
Optional<T> is a container for a value that may be absent, intended mainly as a method return type to force callers to handle "not found". Good usage: map, filter, orElse, orElseGet (lazy), orElseThrow, ifPresent. Misuses: calling get() without checking, using Optional for fields, parameters or collections, returning null instead of Optional.empty(), and using orElse with an expensive call that runs even when the value is present.

**Memory cue**  
Return type only; never get() blindly.

**Common trap**  
`optional.orElse(createUser())` always creates the user.

**Possible follow-up questions**
- What is the difference between orElse and orElseGet?
- Should a repository return Optional or null?

**Вопрос на русском**  
Объясните Optional: правильное использование и частые ошибки.

**Ответ на русском**  
Optional<T> — контейнер для значения, которого может не быть; он предназначен в основном как возвращаемый тип метода, чтобы заставить вызывающий код обработать «не найдено». Хорошее использование: map, filter, orElse, orElseGet (лениво), orElseThrow, ifPresent. Ошибки: вызов get() без проверки, использование Optional для полей, параметров или коллекций, возврат null вместо Optional.empty() и использование orElse с дорогим вызовом, который выполняется, даже когда значение есть.

**Подсказка для запоминания**  
Только как возвращаемый тип; никогда не вызывать get() вслепую.

**Типичная ловушка**  
`optional.orElse(createUser())` всегда создаёт пользователя.

**Уточняющие вопросы**
- В чём разница между orElse и orElseGet?
- Должен ли репозиторий возвращать Optional или null?

### Explain generics, type erasure, and wildcards (? extends / ? super)

**English interview answer**  
Generics give compile-time type safety and remove casts: List<Payment>. Type erasure means generic types are removed at runtime — List<String> and List<Integer> are the same class, so you cannot do `new T()` or `instanceof List<String>`, which is why Jackson needs a TypeReference for generic types. Wildcards: `? extends T` for reading producers (covariant), `? super T` for writing consumers (contravariant) — PECS: Producer Extends, Consumer Super.

**Memory cue**  
Erasure: generics vanish at runtime. PECS: Producer Extends, Consumer Super.

**Common trap**  
Trying `new T()` or `instanceof List<String>`.

**Possible follow-up questions**
- How do you deserialize List<Payment> with Jackson?
- Why is List<Integer> not a List<Number>?

**Вопрос на русском**  
Объясните дженерики (generics), стирание типов (type erasure) и wildcard (? extends / ? super).

**Ответ на русском**  
Дженерики дают безопасность типов на этапе компиляции и убирают приведения: List<Payment>. Стирание типов означает, что дженерик-типы удаляются во время выполнения: List<String> и List<Integer> — один и тот же класс, поэтому нельзя сделать `new T()` или `instanceof List<String>`, из-за чего Jackson нужен TypeReference для дженерик-типов. Wildcard: `? extends T` для чтения из производителей (ковариантность), `? super T` для записи в потребителей (контравариантность): PECS — Producer Extends, Consumer Super.

**Подсказка для запоминания**  
Стирание: дженерики исчезают во время выполнения. PECS: Producer Extends, Consumer Super.

**Типичная ловушка**  
Пробовать `new T()` или `instanceof List<String>`.

**Уточняющие вопросы**
- Как десериализовать List<Payment> в Jackson?
- Почему List<Integer> не является List<Number>?

### What are default and static methods in interfaces and why were they added?

**English interview answer**  
Default methods (Java 8) let interfaces provide an implementation, mainly to evolve APIs without breaking existing implementations — that is how Collection got stream() and forEach(). Static interface methods hold helpers related to the interface (Comparator.comparing). If a class inherits the same default method from two interfaces, it must override it and can call `InterfaceName.super.method()`.

**Memory cue**  
Default = evolve interfaces safely.

**Common trap**  
Using default methods to put state-like logic into interfaces.

**Possible follow-up questions**
- How do you resolve a diamond conflict of default methods?
- Can a default method be final?

**Вопрос на русском**  
Что такое default- и статические методы в интерфейсах и зачем их добавили?

**Ответ на русском**  
Default-методы (Java 8) позволяют интерфейсам предоставлять реализацию, в основном чтобы развивать API, не ломая существующие реализации: так у Collection появились stream() и forEach(). Статические методы интерфейса содержат вспомогательные функции, связанные с интерфейсом (Comparator.comparing). Если класс наследует один и тот же default-метод от двух интерфейсов, он обязан его переопределить и может вызвать `InterfaceName.super.method()`.

**Подсказка для запоминания**  
Default = безопасно развивать интерфейсы.

**Типичная ловушка**  
Использовать default-методы, чтобы положить в интерфейсы логику, зависящую от состояния.

**Уточняющие вопросы**
- Как разрешить ромбовидный конфликт default-методов?
- Может ли default-метод быть final?

### What is the Date and Time API (java.time) and why should you use it?

**English interview answer**  
java.time (Java 8) replaced Date and Calendar with immutable, thread-safe types: LocalDate and LocalDateTime (no time zone), ZonedDateTime and OffsetDateTime (with zone or offset), Instant (a point on the UTC timeline), Duration and Period. For tests, Clock can be injected to control "now", and comparing timestamps from APIs should use Instant or OffsetDateTime with a tolerance.

**Memory cue**  
Instant for timestamps, Clock for testable now.

**Common trap**  
Comparing LocalDateTime values from different time zones.

**Possible follow-up questions**
- How do you test code that depends on the current time?
- How do you assert a timestamp is "close to now" in AssertJ?

**Вопрос на русском**  
Что такое Date and Time API (java.time) и почему стоит его использовать?

**Ответ на русском**  
java.time (Java 8) заменил Date и Calendar неизменяемыми потокобезопасными типами: LocalDate и LocalDateTime (без часового пояса), ZonedDateTime и OffsetDateTime (с зоной или смещением), Instant (точка на временной шкале UTC), Duration и Period. Для тестов можно внедрять Clock, чтобы управлять «сейчас», а временные метки из API стоит сравнивать через Instant или OffsetDateTime с допуском.

**Подсказка для запоминания**  
Instant для временных меток, Clock для тестируемого «сейчас».

**Типичная ловушка**  
Сравнивать значения LocalDateTime из разных часовых поясов.

**Уточняющие вопросы**
- Как тестировать код, зависящий от текущего времени?
- Как в AssertJ проверить, что временная метка «близка к текущей»?

### What is the difference between stream().forEach and a for loop, and when is parallelStream a bad idea?

**English interview answer**  
For simple iteration a for loop is clearer and easier to debug, and supports break and checked exceptions; streams shine for declarative transformations. parallelStream splits work over the common ForkJoinPool; it is a bad idea for small collections, I/O or blocking calls (it starves the shared pool), ordered operations, and code with side effects on shared state — which includes most test code.

**Memory cue**  
Streams transform; loops do. parallelStream rarely in tests.

**Common trap**  
Making API calls inside parallelStream and blocking the common pool.

**Possible follow-up questions**
- What pool does parallelStream use?
- How would you run API calls in parallel instead?

**Вопрос на русском**  
В чём разница между stream().forEach и циклом for и когда parallelStream — плохая идея?

**Ответ на русском**  
Для простого обхода цикл for яснее и проще отлаживается, поддерживает break и проверяемые исключения; потоки хороши для декларативных преобразований. parallelStream делит работу на общем ForkJoinPool; это плохая идея для небольших коллекций, ввода-вывода или блокирующих вызовов (он истощает общий пул), упорядоченных операций и кода с побочными эффектами на общем состоянии, а это почти весь тестовый код.

**Подсказка для запоминания**  
Потоки преобразуют; циклы действуют. parallelStream в тестах редко.

**Типичная ловушка**  
Делать API-вызовы внутри parallelStream и блокировать общий пул.

**Уточняющие вопросы**
- Какой пул использует parallelStream?
- Как бы вы вместо этого запускали API-вызовы параллельно?

### What are var and switch expressions in modern Java?

**English interview answer**  
`var` (Java 10) infers the type of a local variable at compile time — Java stays statically typed; it improves readability for long generic types but should not hide unclear types. Switch expressions (Java 14) return a value with arrow syntax and no fall-through: `var label = switch (status) { case CAPTURED -> "done"; case FAILED, DECLINED -> "error"; default -> "pending"; };`. Pattern matching for switch (Java 21) can switch on types and record patterns.

**Memory cue**  
var = compiler infers. switch -> = expression, no fall-through.

**Common trap**  
Thinking var makes Java dynamically typed.

**Possible follow-up questions**
- Where is var not allowed?
- What is pattern matching for instanceof?

**Вопрос на русском**  
Что такое var и выражения switch в современной Java?

**Ответ на русском**  
`var` (Java 10) выводит тип локальной переменной на этапе компиляции: Java остаётся статически типизированной; это улучшает читаемость длинных дженерик-типов, но не должно скрывать неочевидные типы. Выражения switch (Java 14) возвращают значение, используют синтаксис со стрелкой и не «проваливаются»: `var label = switch (status) { case CAPTURED -> "done"; case FAILED, DECLINED -> "error"; default -> "pending"; };`. Сопоставление с образцом для switch (Java 21) позволяет переключаться по типам и шаблонам записей.

**Подсказка для запоминания**  
var = выводит компилятор. switch -> = выражение, без проваливания.

**Типичная ловушка**  
Думать, что var делает Java динамически типизированной.

**Уточняющие вопросы**
- Где var использовать нельзя?
- Что такое сопоставление с образцом для instanceof?

## Java 06. JVM, Memory, Concurrency

**Tracks** java

### What is the difference between the JVM heap and stack?

**English interview answer**  
Each thread has its own stack holding frames for method calls with local primitives and references; it is small and freed automatically when methods return — infinite recursion gives StackOverflowError. The heap is shared by all threads and holds all objects and arrays; it is managed by the garbage collector and running out gives OutOfMemoryError: Java heap space. Metaspace (outside the heap) stores class metadata.

**Memory cue**  
Stack = per thread frames. Heap = shared objects. Metaspace = classes.

**Common trap**  
Saying objects can live on the stack in Java (escape analysis aside).

**Possible follow-up questions**
- How do you set heap size (-Xmx)?
- What causes OutOfMemoryError in a test run?

**Вопрос на русском**  
В чём разница между кучей (heap) и стеком (stack) JVM?

**Ответ на русском**  
У каждого потока свой стек, хранящий фреймы вызовов методов с локальными примитивами и ссылками; он небольшой и освобождается автоматически, когда методы возвращаются: бесконечная рекурсия даёт StackOverflowError. Куча общая для всех потоков и хранит все объекты и массивы; ею управляет сборщик мусора, а её исчерпание даёт OutOfMemoryError: Java heap space. Metaspace (вне кучи) хранит метаданные классов.

**Подсказка для запоминания**  
Стек = фреймы потока. Куча = общие объекты. Metaspace = классы.

**Типичная ловушка**  
Утверждать, что в Java объекты могут жить на стеке (escape-анализ — отдельный разговор).

**Уточняющие вопросы**
- Как задать размер кучи (-Xmx)?
- Что вызывает OutOfMemoryError при прогоне тестов?

### Explain the garbage collection model: generations, GC algorithms, and tuning basics

**English interview answer**  
The JVM GC frees objects that are not reachable from GC roots (thread stacks, static fields). The heap is split into a young generation (Eden plus survivor spaces) where most objects die quickly, and an old generation for long-lived objects; minor GCs are frequent and cheap, major or full GCs are expensive. Collectors: G1 (default since Java 9, balanced pauses), ZGC and Shenandoah (very low pauses), Parallel (throughput), Serial (small heaps). Basic tuning: set -Xms and -Xmx, choose the collector, and analyze GC logs before changing anything.

**Memory cue**  
Young dies fast, old lives long. G1 default, ZGC low pause.

**Common trap**  
Calling System.gc() to fix memory problems.

**Possible follow-up questions**
- What is a stop-the-world pause?
- How would you find a memory leak (heap dump, VisualVM, Eclipse MAT)?

**Вопрос на русском**  
Объясните модель сборки мусора: поколения, алгоритмы GC и основы настройки.

**Ответ на русском**  
GC в JVM освобождает объекты, недостижимые из корней GC (стеки потоков, статические поля). Куча делится на молодое поколение (Eden плюс области survivor), где большинство объектов быстро умирает, и старое поколение для долгоживущих объектов; малые сборки частые и дешёвые, major или полные сборки дорогие. Сборщики: G1 (по умолчанию с Java 9, сбалансированные паузы), ZGC и Shenandoah (очень короткие паузы), Parallel (пропускная способность), Serial (малые кучи). Базовая настройка: задать -Xms и -Xmx, выбрать сборщик и проанализировать логи GC, прежде чем что-то менять.

**Подсказка для запоминания**  
Молодое быстро умирает, старое живёт долго. G1 по умолчанию, ZGC — малые паузы.

**Типичная ловушка**  
Вызывать System.gc(), чтобы «починить» проблемы с памятью.

**Уточняющие вопросы**
- Что такое пауза stop-the-world?
- Как найти утечку памяти (heap dump, VisualVM, Eclipse MAT)?

### What is JIT compilation? How do C1 and C2 compilers work in HotSpot?

**English interview answer**  
The JVM starts by interpreting bytecode and profiling it. Frequently executed (hot) methods are compiled to native code by the JIT. HotSpot uses tiered compilation: C1 compiles quickly with light optimizations to speed up warm-up, and C2 later recompiles the hottest code with aggressive optimizations based on the collected profile (inlining, escape analysis); it can deoptimize if assumptions break. This is why performance measurements need warm-up (JMH).

**Memory cue**  
Interpret → C1 fast → C2 optimized.

**Common trap**  
Measuring performance on the first few calls without warm-up.

**Possible follow-up questions**
- What is JMH?
- What is GraalVM native image?

**Вопрос на русском**  
Что такое JIT-компиляция? Как работают компиляторы C1 и C2 в HotSpot?

**Ответ на русском**  
JVM начинает с интерпретации байт-кода и его профилирования. Часто выполняемые («горячие») методы JIT компилирует в нативный код. HotSpot использует ступенчатую (tiered) компиляцию: C1 компилирует быстро с лёгкими оптимизациями, ускоряя прогрев, а C2 позже перекомпилирует самый горячий код с агрессивными оптимизациями на основе собранного профиля (инлайнинг, escape-анализ); он может выполнить деоптимизацию, если допущения нарушены. Поэтому для измерений производительности нужен прогрев (JMH).

**Подсказка для запоминания**  
Интерпретация → быстрый C1 → оптимизирующий C2.

**Типичная ловушка**  
Измерять производительность по первым вызовам без прогрева.

**Уточняющие вопросы**
- Что такое JMH?
- Что такое нативный образ GraalVM?

### What is the difference between Thread, Runnable and Callable, and what is ExecutorService?

**English interview answer**  
Thread is the actual thread object. Runnable is a task with `void run()`; Callable<V> is a task that returns a value and can throw checked exceptions. ExecutorService manages a pool of threads: you submit Runnable or Callable tasks and get a Future for the result, and you must shut it down. Creating threads manually for each task is expensive and hard to control.

**Memory cue**  
Runnable = void task. Callable = result task. Executor = pool.

**Common trap**  
Forgetting to shut down an ExecutorService, which keeps the JVM alive.

**Possible follow-up questions**
- What does Future.get() do?
- How do you wait for all tasks (invokeAll)?

**Вопрос на русском**  
В чём разница между Thread, Runnable и Callable и что такое ExecutorService?

**Ответ на русском**  
Thread — собственно объект потока. Runnable — задача с `void run()`; Callable<V> — задача, возвращающая значение и способная бросать проверяемые исключения. ExecutorService управляет пулом потоков: вы отправляете задачи Runnable или Callable и получаете Future для результата, а затем обязаны его остановить. Создавать потоки вручную на каждую задачу дорого и трудно контролировать.

**Подсказка для запоминания**  
Runnable = задача без результата. Callable = задача с результатом. Executor = пул.

**Типичная ловушка**  
Забыть остановить ExecutorService: он не даёт JVM завершиться.

**Уточняющие вопросы**
- Что делает Future.get()?
- Как дождаться всех задач (invokeAll)?

### Explain the Executor framework. What types of thread pools are there?

**English interview answer**  
Executors provides factory methods: newFixedThreadPool(n) for a bounded number of workers, newCachedThreadPool for many short tasks (unbounded threads — risky), newSingleThreadExecutor for sequential processing, newScheduledThreadPool for delayed and periodic tasks, newWorkStealingPool (ForkJoinPool) and newVirtualThreadPerTaskExecutor (Java 21). In production code teams often create ThreadPoolExecutor directly to control the queue size and rejection policy.

**Memory cue**  
Fixed for control, scheduled for timers, virtual for I/O.

**Common trap**  
Using newCachedThreadPool for thousands of blocking calls.

**Possible follow-up questions**
- What is a rejection policy?
- How would you run 100 API calls with at most 10 at a time?

**Вопрос на русском**  
Объясните фреймворк Executor. Какие бывают виды пулов потоков?

**Ответ на русском**  
Executors предоставляет фабричные методы: newFixedThreadPool(n) для ограниченного числа рабочих потоков, newCachedThreadPool для множества коротких задач (неограниченное число потоков, рискованно), newSingleThreadExecutor для последовательной обработки, newScheduledThreadPool для отложенных и периодических задач, newWorkStealingPool (ForkJoinPool) и newVirtualThreadPerTaskExecutor (Java 21). В боевом коде команды часто создают ThreadPoolExecutor напрямую, чтобы управлять размером очереди и политикой отклонения.

**Подсказка для запоминания**  
Fixed — для контроля, scheduled — для таймеров, virtual — для ввода-вывода.

**Типичная ловушка**  
Использовать newCachedThreadPool для тысяч блокирующих вызовов.

**Уточняющие вопросы**
- Что такое политика отклонения (rejection policy)?
- Как выполнить 100 API-вызовов не более 10 одновременно?

### What is the difference between synchronized, volatile, and AtomicInteger?

**English interview answer**  
synchronized gives mutual exclusion and visibility: only one thread runs the block for a given monitor, and changes are visible to the next thread that takes the lock. volatile guarantees visibility and ordering of reads and writes to a single variable but not atomicity of compound actions like count++. AtomicInteger provides lock-free atomic operations (incrementAndGet, compareAndSet) based on CAS — ideal for counters.

**Memory cue**  
synchronized = lock + visibility. volatile = visibility only. Atomic = lock-free atomic.

**Common trap**  
Thinking volatile makes count++ thread-safe.

**Possible follow-up questions**
- What is CAS?
- What is LongAdder?

**Вопрос на русском**  
В чём разница между synchronized, volatile и AtomicInteger?

**Ответ на русском**  
synchronized даёт взаимное исключение и видимость: блок для данного монитора выполняет только один поток, а изменения видны следующему потоку, взявшему блокировку. volatile гарантирует видимость и порядок чтения и записи одной переменной, но не атомарность составных действий вроде count++. AtomicInteger предоставляет атомарные операции без блокировок (incrementAndGet, compareAndSet) на основе CAS, идеально для счётчиков.

**Подсказка для запоминания**  
synchronized = блокировка + видимость. volatile = только видимость. Atomic = атомарно без блокировок.

**Типичная ловушка**  
Думать, что volatile делает count++ потокобезопасным.

**Уточняющие вопросы**
- Что такое CAS?
- Что такое LongAdder?

### What is the Java Memory Model (JMM)? Explain happens-before.

**English interview answer**  
The JMM defines how threads see each other's writes. Without synchronization, the compiler and CPU may reorder operations and threads may see stale values from caches. Happens-before rules define when a write is guaranteed visible: unlocking a monitor happens-before a later lock of the same monitor, a volatile write happens-before a later read of that variable, Thread.start happens-before actions in the started thread, and actions in a thread happen-before another thread's successful join on it.

**Memory cue**  
No happens-before = no visibility guarantee.

**Common trap**  
Assuming a plain boolean flag set in one thread is always seen by another.

**Possible follow-up questions**
- Why is double-checked locking broken without volatile?
- What does final guarantee in the JMM?

**Вопрос на русском**  
Что такое модель памяти Java (JMM)? Объясните happens-before.

**Ответ на русском**  
JMM определяет, как потоки видят записи друг друга. Без синхронизации компилятор и процессор могут переупорядочивать операции, а потоки могут видеть устаревшие значения из кешей. Правила happens-before определяют, когда запись гарантированно видна: освобождение монитора происходит до последующего захвата того же монитора, запись в volatile происходит до последующего чтения этой переменной, Thread.start происходит до действий в запущенном потоке, а действия в потоке происходят до успешного join на нём в другом потоке.

**Подсказка для запоминания**  
Нет happens-before = нет гарантии видимости.

**Типичная ловушка**  
Считать, что обычный boolean-флаг, установленный в одном потоке, всегда виден другому.

**Уточняющие вопросы**
- Почему double-checked locking не работает без volatile?
- Что гарантирует final в JMM?

### What are deadlocks? How do you detect and prevent them?

**English interview answer**  
A deadlock happens when threads each hold a lock and wait for a lock held by another, forming a cycle, so none can proceed. Detect it with a thread dump (jstack, jcmd Thread.print, VisualVM), which reports "Found one Java-level deadlock". Prevent it by acquiring locks in a consistent global order, keeping critical sections short, using tryLock with a timeout from java.util.concurrent.locks, and preferring higher-level concurrency utilities.

**Memory cue**  
Cycle of waiting. Thread dump to see it. Same lock order to avoid it.

**Common trap**  
Confusing a deadlock with a slow or hanging HTTP call.

**Possible follow-up questions**
- How do you take a thread dump?
- What is ReentrantLock.tryLock?

**Вопрос на русском**  
Что такое взаимные блокировки (deadlock)? Как их обнаружить и предотвратить?

**Ответ на русском**  
Взаимная блокировка возникает, когда потоки удерживают по блокировке и ждут блокировку, которую держит другой, образуя цикл, так что никто не может продолжить. Обнаружить её можно через дамп потоков (jstack, jcmd Thread.print, VisualVM), который сообщает «Found one Java-level deadlock». Предотвратить: захватывать блокировки в едином глобальном порядке, держать критические секции короткими, использовать tryLock с таймаутом из java.util.concurrent.locks и отдавать предпочтение высокоуровневым утилитам конкурентности.

**Подсказка для запоминания**  
Цикл ожидания. Дамп потоков, чтобы увидеть. Одинаковый порядок блокировок, чтобы избежать.

**Типичная ловушка**  
Путать взаимную блокировку с медленным или зависшим HTTP-вызовом.

**Уточняющие вопросы**
- Как снять дамп потоков?
- Что такое ReentrantLock.tryLock?

### What are CompletableFuture and its composition methods?

**English interview answer**  
CompletableFuture represents an asynchronous result that can be completed later and composed without blocking. supplyAsync starts a task; thenApply transforms the result; thenCompose chains another async call (like flatMap); thenCombine joins two independent futures; allOf and anyOf wait for many; exceptionally and handle deal with errors; orTimeout and completeOnTimeout add timeouts. Without an explicit executor it uses the common ForkJoinPool, which is bad for blocking I/O.

**Memory cue**  
thenApply = map, thenCompose = flatMap, allOf = wait all.

**Common trap**  
Calling join() right after supplyAsync everywhere, which makes it synchronous anyway.

**Possible follow-up questions**
- How do you run three API calls in parallel and combine the results?
- What is the difference between join and get?

**Вопрос на русском**  
Что такое CompletableFuture и его методы композиции?

**Ответ на русском**  
CompletableFuture представляет асинхронный результат, который можно завершить позже и компоновать без блокировки. supplyAsync запускает задачу; thenApply преобразует результат; thenCompose выстраивает следующий асинхронный вызов (как flatMap); thenCombine объединяет два независимых future; allOf и anyOf ждут многие; exceptionally и handle обрабатывают ошибки; orTimeout и completeOnTimeout добавляют таймауты. Без явного executor он использует общий ForkJoinPool, что плохо для блокирующего ввода-вывода.

**Подсказка для запоминания**  
thenApply = map, thenCompose = flatMap, allOf = ждать всех.

**Типичная ловушка**  
Вызывать join() сразу после supplyAsync везде, из-за чего всё равно получается синхронно.

**Уточняющие вопросы**
- Как выполнить три API-вызова параллельно и объединить результаты?
- В чём разница между join и get?

### What are Java Virtual Threads (Project Loom) and how do they differ from platform threads?

**English interview answer**  
Virtual threads (final in Java 21) are lightweight threads managed by the JVM and scheduled onto a small number of carrier platform threads. When a virtual thread blocks on I/O, it is unmounted and the carrier runs another virtual thread, so you can have millions of them and write simple blocking code that scales. Platform threads map one-to-one to OS threads and are expensive. Virtual threads do not speed up CPU-bound work, and pinning (for example inside synchronized blocks in Java 21) can reduce their benefit.

**Memory cue**  
Cheap threads for blocking I/O; not faster CPU.

**Common trap**  
Pooling virtual threads — you create one per task.

**Possible follow-up questions**
- What is pinning?
- How could virtual threads help a load-generating test tool?

**Вопрос на русском**  
Что такое виртуальные потоки Java (Project Loom) и чем они отличаются от платформенных?

**Ответ на русском**  
Виртуальные потоки (стабильны в Java 21) — лёгкие потоки, которыми управляет JVM, а планируются они на небольшое число несущих платформенных потоков. Когда виртуальный поток блокируется на вводе-выводе, он отсоединяется, а несущий поток запускает другой виртуальный, поэтому их могут быть миллионы, и можно писать простой блокирующий код, который масштабируется. Платформенные потоки соответствуют потокам ОС один к одному и дороги. Виртуальные потоки не ускоряют CPU-bound работу, а закрепление (pinning, например внутри блоков synchronized в Java 21) может снижать их пользу.

**Подсказка для запоминания**  
Дешёвые потоки для блокирующего ввода-вывода; CPU не ускоряют.

**Типичная ловушка**  
Делать пул виртуальных потоков: их создают по одному на задачу.

**Уточняющие вопросы**
- Что такое pinning (закрепление)?
- Как виртуальные потоки могли бы помочь инструменту нагрузочного тестирования?

### What are the concurrent collections and synchronizers in java.util.concurrent?

**English interview answer**  
Collections: ConcurrentHashMap, CopyOnWriteArrayList (good for rarely modified lists like listeners), ConcurrentLinkedQueue, and BlockingQueue implementations (ArrayBlockingQueue, LinkedBlockingQueue) for producer-consumer. Synchronizers: CountDownLatch (wait until N events happen), CyclicBarrier (threads wait for each other), Semaphore (limit concurrent access) and ReentrantLock / ReadWriteLock.

**Memory cue**  
Latch = wait for N. Semaphore = limit N. BlockingQueue = producer-consumer.

**Common trap**  
Using a plain ArrayList to collect results from parallel threads.

**Possible follow-up questions**
- How would you wait in a test until a Kafka consumer received 3 messages?
- When is CopyOnWriteArrayList a bad choice?

**Вопрос на русском**  
Какие конкурентные коллекции и синхронизаторы есть в java.util.concurrent?

**Ответ на русском**  
Коллекции: ConcurrentHashMap, CopyOnWriteArrayList (хорош для редко меняющихся списков вроде слушателей), ConcurrentLinkedQueue и реализации BlockingQueue (ArrayBlockingQueue, LinkedBlockingQueue) для «производитель — потребитель». Синхронизаторы: CountDownLatch (ждать, пока произойдёт N событий), CyclicBarrier (потоки ждут друг друга), Semaphore (ограничить конкурентный доступ) и ReentrantLock / ReadWriteLock.

**Подсказка для запоминания**  
Latch = ждать N. Semaphore = ограничить N. BlockingQueue = производитель-потребитель.

**Типичная ловушка**  
Использовать обычный ArrayList для сбора результатов из параллельных потоков.

**Уточняющие вопросы**
- Как бы вы в тесте дождались, пока consumer Kafka получит 3 сообщения?
- Когда CopyOnWriteArrayList — плохой выбор?

### How do you keep a WebDriver per thread in parallel Java tests?

**English interview answer**  
Store the driver in a `ThreadLocal<WebDriver>`: create it in a before-method hook, get it through a static accessor, and in the after-method hook call quit() and ThreadLocal.remove() to avoid leaks between tests sharing pool threads. Alternatively use framework support: Selenide manages a driver per thread automatically, and Playwright gives a browser context per test.

**Memory cue**  
ThreadLocal + quit + remove.

**Common trap**  
Forgetting ThreadLocal.remove() and leaking drivers between tests on reused threads.

**Possible follow-up questions**
- Why is remove() important with thread pools?
- How does JUnit 5 parallel execution assign threads?

**Вопрос на русском**  
Как держать WebDriver на поток в параллельных Java-тестах?

**Ответ на русском**  
Хранить драйвер в `ThreadLocal<WebDriver>`: создать его в хуке перед методом, получать через статический аксессор, а в хуке после метода вызвать quit() и ThreadLocal.remove(), чтобы избежать утечек между тестами, использующими потоки пула. Как вариант, использовать поддержку фреймворка: Selenide автоматически управляет драйвером на поток, а Playwright даёт контекст браузера на тест.

**Подсказка для запоминания**  
ThreadLocal + quit + remove.

**Типичная ловушка**  
Забыть ThreadLocal.remove() и допустить утечку драйверов между тестами на переиспользуемых потоках.

**Уточняющие вопросы**
- Почему remove() важен с пулами потоков?
- Как параллельный запуск JUnit 5 назначает потоки?

## Java 07. Java Test Stack

**Tracks** java

### What is the difference between JUnit 5 and TestNG?

**English interview answer**  
JUnit 5 is made of Platform, Jupiter (the API) and Vintage (JUnit 4 support). It uses @Test, @BeforeEach/@AfterEach, @BeforeAll/@AfterAll (static by default), @Tag, @Nested, @DisplayName, @ParameterizedTest and an extension model. TestNG uses @BeforeMethod/@BeforeClass/@BeforeSuite, groups, dependsOnMethods, @DataProvider and testng.xml suites, with built-in parallel options and listeners. Both are widely used; TestNG is more common in older Selenium frameworks, JUnit 5 in Spring-based and newer projects.

**Memory cue**  
JUnit 5 = extensions + tags. TestNG = groups + XML suites + DataProvider.

**Common trap**  
Using dependsOnMethods to create chains of dependent tests.

**Possible follow-up questions**
- How do you run only smoke tests in each?
- Why is @BeforeAll static in JUnit 5?

**Вопрос на русском**  
В чём разница между JUnit 5 и TestNG?

**Ответ на русском**  
JUnit 5 состоит из Platform, Jupiter (API) и Vintage (поддержка JUnit 4). Он использует @Test, @BeforeEach/@AfterEach, @BeforeAll/@AfterAll (по умолчанию статические), @Tag, @Nested, @DisplayName, @ParameterizedTest и модель расширений. TestNG использует @BeforeMethod/@BeforeClass/@BeforeSuite, группы, dependsOnMethods, @DataProvider и наборы testng.xml со встроенными параллельными опциями и слушателями. Оба широко используются; TestNG чаще встречается в старых Selenium-фреймворках, JUnit 5 — в проектах на Spring и в новых.

**Подсказка для запоминания**  
JUnit 5 = расширения + теги. TestNG = группы + XML-наборы + DataProvider.

**Типичная ловушка**  
Использовать dependsOnMethods для создания цепочек зависимых тестов.

**Уточняющие вопросы**
- Как запустить только smoke-тесты в каждом?
- Почему @BeforeAll в JUnit 5 статический?

### How do you write parameterized tests in JUnit 5 and TestNG?

**English interview answer**  
JUnit 5: `@ParameterizedTest` with sources — @ValueSource for simple values, @CsvSource or @CsvFileSource for tables, @EnumSource, @MethodSource for complex objects (a static method returning Stream<Arguments>), and @ArgumentsSource for custom providers; names via `name = "{0} -> {1}"`. TestNG: `@DataProvider` returning Object[][] or Iterator<Object[]>, referenced by @Test(dataProvider = "..."), optionally parallel.

**Memory cue**  
JUnit MethodSource ≈ TestNG DataProvider.

**Common trap**  
Looping over data inside one test.

**Possible follow-up questions**
- How do you load cases from a JSON file?
- How do you give readable names to parameterized cases?

**Вопрос на русском**  
Как писать параметризованные тесты в JUnit 5 и TestNG?

**Ответ на русском**  
JUnit 5: `@ParameterizedTest` с источниками: @ValueSource для простых значений, @CsvSource или @CsvFileSource для таблиц, @EnumSource, @MethodSource для сложных объектов (статический метод, возвращающий Stream<Arguments>) и @ArgumentsSource для собственных поставщиков; имена задаются через `name = "{0} -> {1}"`. TestNG: `@DataProvider`, возвращающий Object[][] или Iterator<Object[]>, на который ссылается @Test(dataProvider = "..."), при желании параллельный.

**Подсказка для запоминания**  
JUnit MethodSource ≈ TestNG DataProvider.

**Типичная ловушка**  
Перебирать данные циклом внутри одного теста.

**Уточняющие вопросы**
- Как загрузить случаи из JSON-файла?
- Как дать параметризованным случаям читаемые имена?

### How do you run tests in parallel with JUnit 5, TestNG and Maven?

**English interview answer**  
JUnit 5: enable `junit.jupiter.execution.parallel.enabled=true` in junit-platform.properties, set mode (concurrent or same_thread) and strategy (fixed or dynamic), and use @Execution and @ResourceLock for control. TestNG: `parallel="methods|classes|tests"` with thread-count in testng.xml, and parallel data providers. Maven Surefire can also fork JVMs (forkCount). Tests must be isolated — ThreadLocal driver and unique data.

**Memory cue**  
Turn on parallel + isolate tests.

**Common trap**  
Enabling parallelism with a static WebDriver.

**Possible follow-up questions**
- What is @ResourceLock for?
- Threads vs forked JVMs — trade-offs?

**Вопрос на русском**  
Как запускать тесты параллельно с JUnit 5, TestNG и Maven?

**Ответ на русском**  
JUnit 5: включить `junit.jupiter.execution.parallel.enabled=true` в junit-platform.properties, задать режим (concurrent или same_thread) и стратегию (fixed или dynamic) и использовать @Execution и @ResourceLock для управления. TestNG: `parallel="methods|classes|tests"` с thread-count в testng.xml и параллельные поставщики данных. Maven Surefire также может форкать JVM (forkCount). Тесты должны быть изолированы: драйвер в ThreadLocal и уникальные данные.

**Подсказка для запоминания**  
Включить параллелизм + изолировать тесты.

**Типичная ловушка**  
Включить параллелизм при статическом WebDriver.

**Уточняющие вопросы**
- Для чего нужен @ResourceLock?
- Потоки или форки JVM: какие компромиссы?

### How do you use AssertJ and soft assertions?

**English interview answer**  
AssertJ gives fluent, readable assertions with good messages: `assertThat(payment.getStatus()).isEqualTo("CAPTURED")`, `assertThat(list).hasSize(3).extracting(Payment::getId).containsExactlyInAnyOrder(...)`, `usingRecursiveComparison().ignoringFields("id", "createdAt")` for object graphs, and `isEqualByComparingTo` for BigDecimal. SoftAssertions (or `assertSoftly`) collect several failures and report them together — useful for checking many fields of one response.

**Memory cue**  
assertThat(...).fluent; recursive comparison; soft for many fields.

**Common trap**  
Forgetting assertAll() with manual SoftAssertions, so nothing is reported.

**Possible follow-up questions**
- How do you compare two DTOs ignoring generated fields?
- When are soft assertions a bad idea?

**Вопрос на русском**  
Как использовать AssertJ и мягкие проверки (soft assertions)?

**Ответ на русском**  
AssertJ даёт текучие, читаемые проверки с хорошими сообщениями: `assertThat(payment.getStatus()).isEqualTo("CAPTURED")`, `assertThat(list).hasSize(3).extracting(Payment::getId).containsExactlyInAnyOrder(...)`, `usingRecursiveComparison().ignoringFields("id", "createdAt")` для графов объектов и `isEqualByComparingTo` для BigDecimal. SoftAssertions (или `assertSoftly`) собирают несколько падений и сообщают о них вместе: удобно для проверки многих полей одного ответа.

**Подсказка для запоминания**  
assertThat(...) текучий; рекурсивное сравнение; soft для многих полей.

**Типичная ловушка**  
Забыть assertAll() при ручных SoftAssertions, и тогда ничего не сообщается.

**Уточняющие вопросы**
- Как сравнить два DTO, игнорируя генерируемые поля?
- Когда мягкие проверки — плохая идея?

### How do you test REST APIs with RestAssured?

**English interview answer**  
RestAssured uses a given/when/then DSL: `given().spec(requestSpec).body(request).when().post("/payments").then().statusCode(201).body("status", equalTo("CREATED")).extract().as(PaymentResponse.class)`. RequestSpecification and ResponseSpecification hold the base URI, auth, headers and common checks; filters add logging (RequestLoggingFilter, AllureRestAssured); JSON schema validation uses matchesJsonSchemaInClasspath. Response bodies are mapped to POJOs or records through Jackson.

**Memory cue**  
given (spec, body) → when (method) → then (status, body) → extract.

**Common trap**  
Writing base URL and headers in every test instead of a spec.

**Possible follow-up questions**
- How do you log only failed requests?
- How do you handle auth tokens in a spec?

**Вопрос на русском**  
Как тестировать REST API с RestAssured?

**Ответ на русском**  
RestAssured использует DSL given/when/then: `given().spec(requestSpec).body(request).when().post("/payments").then().statusCode(201).body("status", equalTo("CREATED")).extract().as(PaymentResponse.class)`. RequestSpecification и ResponseSpecification хранят базовый URI, авторизацию, заголовки и общие проверки; фильтры добавляют логирование (RequestLoggingFilter, AllureRestAssured); проверка JSON-схемы использует matchesJsonSchemaInClasspath. Тела ответов отображаются на POJO или records через Jackson.

**Подсказка для запоминания**  
given (spec, body) → when (метод) → then (статус, тело) → extract.

**Типичная ловушка**  
Писать базовый URL и заголовки в каждом тесте вместо спецификации.

**Уточняющие вопросы**
- Как логировать только упавшие запросы?
- Как обрабатывать токены авторизации в спецификации?

### How do you use Jackson for JSON in tests?

**English interview answer**  
ObjectMapper serializes and deserializes POJOs and records: readValue(json, Payment.class), writeValueAsString(obj). For generic types use TypeReference: `readValue(json, new TypeReference<List<Payment>>() {})`. Annotations: @JsonProperty for names, @JsonIgnoreProperties(ignoreUnknown = true) to tolerate new fields, @JsonInclude(NON_NULL) to skip nulls, JavaTimeModule for java.time types. Configure FAIL_ON_UNKNOWN_PROPERTIES deliberately: strict for contract tests, lenient for functional ones.

**Memory cue**  
ObjectMapper + TypeReference + ignoreUnknown decision.

**Common trap**  
Unknown properties failing all tests after the backend adds a field — or never noticing a contract change.

**Possible follow-up questions**
- Should unknown fields fail your tests?
- How do you send invalid JSON types in a negative test?

**Вопрос на русском**  
Как использовать Jackson для JSON в тестах?

**Ответ на русском**  
ObjectMapper сериализует и десериализует POJO и records: readValue(json, Payment.class), writeValueAsString(obj). Для дженерик-типов используйте TypeReference: `readValue(json, new TypeReference<List<Payment>>() {})`. Аннотации: @JsonProperty для имён, @JsonIgnoreProperties(ignoreUnknown = true), чтобы терпеть новые поля, @JsonInclude(NON_NULL), чтобы пропускать null, JavaTimeModule для типов java.time. FAIL_ON_UNKNOWN_PROPERTIES нужно настраивать осознанно: строго для контрактных тестов, мягко для функциональных.

**Подсказка для запоминания**  
ObjectMapper + TypeReference + решение про ignoreUnknown.

**Типичная ловушка**  
Неизвестные свойства роняют все тесты после добавления поля на бэкенде — или изменение контракта вообще остаётся незамеченным.

**Уточняющие вопросы**
- Должны ли неизвестные поля ронять ваши тесты?
- Как отправить неверные типы JSON в негативном тесте?

### What is Lombok and what are its pros and cons in a test project?

**English interview answer**  
Lombok generates boilerplate at compile time from annotations: @Getter, @Setter, @Data (getters, setters, equals, hashCode, toString), @Builder for fluent builders of test data, @Value for immutable classes, @Slf4j for loggers. Pros: less code, easy builders. Cons: hidden generated code, IDE plugin and annotation processing needed, @Data on entities with relations can cause issues, and Java records now cover many simple DTO cases.

**Memory cue**  
@Builder for test data, records for simple DTOs.

**Common trap**  
Using @Data where immutability is needed.

**Possible follow-up questions**
- How do @Builder and default values work (@Builder.Default)?
- Record vs Lombok @Value?

**Вопрос на русском**  
Что такое Lombok и каковы его плюсы и минусы в тестовом проекте?

**Ответ на русском**  
Lombok генерирует шаблонный код на этапе компиляции по аннотациям: @Getter, @Setter, @Data (геттеры, сеттеры, equals, hashCode, toString), @Builder для текучих билдеров тестовых данных, @Value для неизменяемых классов, @Slf4j для логгеров. Плюсы: меньше кода, удобные билдеры. Минусы: скрытый сгенерированный код, нужны плагин IDE и обработка аннотаций, @Data на сущностях со связями может вызывать проблемы, а records теперь закрывают многие простые случаи DTO.

**Подсказка для запоминания**  
@Builder для тестовых данных, records для простых DTO.

**Типичная ловушка**  
Использовать @Data там, где нужна неизменяемость.

**Уточняющие вопросы**
- Как работают @Builder и значения по умолчанию (@Builder.Default)?
- Record или Lombok @Value?

### How do you mock with Mockito and when do you use WireMock instead?

**English interview answer**  
Mockito mocks Java objects in unit and component tests: `when(repo.findById(1L)).thenReturn(Optional.of(user))`, `verify(client).send(any())`, ArgumentCaptor to inspect arguments, @Mock and @InjectMocks with MockitoExtension. A spy wraps a real object. WireMock runs a real HTTP server that stubs external APIs — status, body, delays, faults — and verifies received requests, so it fits integration and API tests of services that call other services.

**Memory cue**  
Java dependency → Mockito. HTTP dependency → WireMock.

**Common trap**  
Mocking static methods everywhere instead of improving the design.

**Possible follow-up questions**
- What is the difference between mock and spy?
- How do you simulate a timeout in WireMock?

**Вопрос на русском**  
Как мокировать через Mockito и когда вместо него использовать WireMock?

**Ответ на русском**  
Mockito мокирует Java-объекты в юнит- и компонентных тестах: `when(repo.findById(1L)).thenReturn(Optional.of(user))`, `verify(client).send(any())`, ArgumentCaptor для проверки аргументов, @Mock и @InjectMocks с MockitoExtension. Spy оборачивает настоящий объект. WireMock запускает настоящий HTTP-сервер, который заглушает внешние API (статус, тело, задержки, сбои) и проверяет полученные запросы, поэтому подходит для интеграционных и API-тестов сервисов, которые вызывают другие сервисы.

**Подсказка для запоминания**  
Java-зависимость → Mockito. HTTP-зависимость → WireMock.

**Типичная ловушка**  
Мокировать статические методы везде вместо улучшения дизайна.

**Уточняющие вопросы**
- В чём разница между mock и spy?
- Как смоделировать таймаут в WireMock?

### How would you test a Spring service with JUnit 5 and Mockito?

**English interview answer**  
For a unit test I do not start Spring: use @ExtendWith(MockitoExtension.class), @Mock for dependencies like repositories and clients, @InjectMocks for the service, stub with when(...).thenReturn(...), call the method and assert the result with AssertJ and the interactions with verify. For slices or integration I use @WebMvcTest or @DataJpaTest, or @SpringBootTest with @MockitoBean (formerly @MockBean) and Testcontainers for real dependencies.

**Memory cue**  
Unit = Mockito only. Integration = Spring test slices + Testcontainers.

**Common trap**  
Starting the whole Spring context for every small unit test.

**Possible follow-up questions**
- What does @WebMvcTest load?
- Why was @MockBean replaced by @MockitoBean?

**Вопрос на русском**  
Как бы вы тестировали Spring-сервис с JUnit 5 и Mockito?

**Ответ на русском**  
Для юнит-теста я не запускаю Spring: использую @ExtendWith(MockitoExtension.class), @Mock для зависимостей вроде репозиториев и клиентов, @InjectMocks для сервиса, заглушаю через when(...).thenReturn(...), вызываю метод и проверяю результат через AssertJ, а взаимодействия через verify. Для срезов или интеграции я использую @WebMvcTest или @DataJpaTest, либо @SpringBootTest с @MockitoBean (ранее @MockBean) и Testcontainers для настоящих зависимостей.

**Подсказка для запоминания**  
Юнит = только Mockito. Интеграция = срезы Spring-тестов + Testcontainers.

**Типичная ловушка**  
Поднимать весь контекст Spring для каждого мелкого юнит-теста.

**Уточняющие вопросы**
- Что загружает @WebMvcTest?
- Почему @MockBean заменили на @MockitoBean?

### How does Spring Dependency Injection work? Explain IoC container and bean lifecycle.

**English interview answer**  
Inversion of Control means the Spring container creates objects (beans) and injects their dependencies instead of classes creating them. Beans are declared with @Component, @Service, @Repository or @Bean methods, and injected preferably through constructors. Lifecycle: instantiation, dependency injection, aware callbacks, BeanPostProcessors, @PostConstruct, ready to use, then @PreDestroy on shutdown. Default scope is singleton; prototype, request and session scopes also exist. Test frameworks can use Spring for config and clients too.

**Memory cue**  
Container creates and wires; constructor injection.

**Common trap**  
Field injection with @Autowired everywhere, which makes classes hard to test.

**Possible follow-up questions**
- Why is constructor injection preferred?
- Why can singleton beans with state be dangerous in parallel tests?

**Вопрос на русском**  
Как работает внедрение зависимостей в Spring? Объясните IoC-контейнер и жизненный цикл бина.

**Ответ на русском**  
Инверсия управления (IoC) означает, что контейнер Spring создаёт объекты (бины) и внедряет их зависимости, а не классы создают их сами. Бины объявляются через @Component, @Service, @Repository или методы @Bean и предпочтительно внедряются через конструкторы. Жизненный цикл: создание экземпляра, внедрение зависимостей, aware-колбэки, BeanPostProcessor, @PostConstruct, готов к работе, затем @PreDestroy при остановке. Область по умолчанию — singleton; есть также prototype, request и session. Тестовые фреймворки тоже могут использовать Spring для конфигурации и клиентов.

**Подсказка для запоминания**  
Контейнер создаёт и связывает; внедрение через конструктор.

**Типичная ловушка**  
Внедрение в поля через @Autowired везде: классы трудно тестировать.

**Уточняющие вопросы**
- Почему предпочтительно внедрение через конструктор?
- Чем опасны singleton-бины с состоянием в параллельных тестах?

### What are Selenide and Playwright for Java, and how do they compare with plain Selenium?

**English interview answer**  
Selenide is a wrapper over Selenium with concise API (`$("#pay").shouldBe(visible).click()`), built-in smart waits, automatic driver management and screenshots, and a driver per thread — popular for fast and stable UI tests. Playwright for Java offers auto-waiting locators, browser contexts, network interception and tracing with Chromium, Firefox and WebKit. Plain Selenium gives maximum control and compatibility but needs more framework code for waits and driver management.

**Memory cue**  
Selenide = Selenium made easy. Playwright = modern all-in-one.

**Common trap**  
Building custom wait utilities on top of Selenide, which already waits.

**Possible follow-up questions**
- How does Selenide's should() wait?
- How do you reuse a login state in Playwright for Java?

**Вопрос на русском**  
Что такое Selenide и Playwright для Java и как они соотносятся с чистым Selenium?

**Ответ на русском**  
Selenide — обёртка над Selenium с лаконичным API (`$("#pay").shouldBe(visible).click()`), встроенными умными ожиданиями, автоматическим управлением драйвером и скриншотами и драйвером на поток; популярен для быстрых и стабильных UI-тестов. Playwright для Java предлагает локаторы с автоожиданием, контексты браузера, перехват сети и трассировку с Chromium, Firefox и WebKit. Чистый Selenium даёт максимальный контроль и совместимость, но требует больше кода фреймворка для ожиданий и управления драйвером.

**Подсказка для запоминания**  
Selenide = Selenium без боли. Playwright = современный «всё в одном».

**Типичная ловушка**  
Писать собственные утилиты ожидания поверх Selenide, который уже ждёт.

**Уточняющие вопросы**
- Как ждёт should() в Selenide?
- Как переиспользовать состояние входа в Playwright для Java?

### What are Maven and Gradle, and how do Surefire and Failsafe differ?

**English interview answer**  
Maven (pom.xml, conventions and lifecycle phases: validate, compile, test, package, verify, install) and Gradle (Groovy or Kotlin DSL, incremental builds, faster) manage dependencies and builds. In Maven, the Surefire plugin runs unit tests in the test phase and fails the build immediately; Failsafe runs integration tests (*IT) in the integration-test and verify phases so post-integration cleanup can still run. Tests are selected with -Dtest, groups or tags, and profiles switch environments.

**Memory cue**  
Surefire = unit (test phase). Failsafe = IT (verify phase).

**Common trap**  
Running integration tests with Surefire and skipping cleanup on failure.

**Possible follow-up questions**
- How do you run only tagged tests from the command line?
- What is a Maven profile?

**Вопрос на русском**  
Что такое Maven и Gradle и чем отличаются Surefire и Failsafe?

**Ответ на русском**  
Maven (pom.xml, соглашения и фазы жизненного цикла: validate, compile, test, package, verify, install) и Gradle (DSL на Groovy или Kotlin, инкрементальные сборки, быстрее) управляют зависимостями и сборкой. В Maven плагин Surefire запускает юнит-тесты в фазе test и сразу роняет сборку; Failsafe запускает интеграционные тесты (*IT) в фазах integration-test и verify, чтобы очистка после интеграции всё равно выполнилась. Тесты выбирают через -Dtest, группы или теги, а профили переключают окружения.

**Подсказка для запоминания**  
Surefire = юнит (фаза test). Failsafe = IT (фаза verify).

**Типичная ловушка**  
Запускать интеграционные тесты через Surefire и пропускать очистку при падении.

**Уточняющие вопросы**
- Как запустить только помеченные тесты из командной строки?
- Что такое профиль Maven?

### How do you build reporting with Allure in Java?

**English interview answer**  
Add the Allure adapter for JUnit 5 or TestNG and the AspectJ agent; mark steps with @Step, attach data with @Attachment or Allure.addAttachment, add metadata with @Epic, @Feature, @Story, @Severity, @Owner and links to issues. AllureRestAssured and Selenide listeners attach requests and screenshots automatically. Results go to allure-results, and `allure serve` or a CI plugin generates a report with history and categories.

**Memory cue**  
@Step + attachments + CI history.

**Common trap**  
Forgetting the AspectJ agent so @Step annotations do nothing.

**Possible follow-up questions**
- How do you categorize failures in Allure?
- How do you keep history between CI runs?

**Вопрос на русском**  
Как построить отчётность с Allure в Java?

**Ответ на русском**  
Добавить адаптер Allure для JUnit 5 или TestNG и агент AspectJ; помечать шаги через @Step, прикладывать данные через @Attachment или Allure.addAttachment, добавлять метаданные через @Epic, @Feature, @Story, @Severity, @Owner и ссылки на задачи. AllureRestAssured и слушатели Selenide прикладывают запросы и скриншоты автоматически. Результаты попадают в allure-results, а `allure serve` или плагин CI формирует отчёт с историей и категориями.

**Подсказка для запоминания**  
@Step + вложения + история в CI.

**Типичная ловушка**  
Забыть агент AspectJ, из-за чего аннотации @Step ничего не делают.

**Уточняющие вопросы**
- Как категоризировать падения в Allure?
- Как сохранять историю между прогонами CI?

### How do you use Testcontainers in Java tests?

**English interview answer**  
Testcontainers starts Docker containers from tests: @Testcontainers with @Container fields for JUnit 5, ready-made modules like PostgreSQLContainer, KafkaContainer and MockServer, dynamic ports passed to the app with @DynamicPropertySource in Spring, and reusable singleton containers to start them once per run. It gives realistic integration tests locally and in CI without shared environments.

**Memory cue**  
Real DB/Kafka in Docker, ports injected into the app.

**Common trap**  
A new container per test method.

**Possible follow-up questions**
- How do you share one container across test classes?
- What is Ryuk?

**Вопрос на русском**  
Как использовать Testcontainers в Java-тестах?

**Ответ на русском**  
Testcontainers запускает Docker-контейнеры из тестов: @Testcontainers с полями @Container для JUnit 5, готовые модули вроде PostgreSQLContainer, KafkaContainer и MockServer, динамические порты, передаваемые приложению через @DynamicPropertySource в Spring, и переиспользуемые singleton-контейнеры, чтобы запускать их один раз за прогон. Это даёт реалистичные интеграционные тесты локально и в CI без общих окружений.

**Подсказка для запоминания**  
Настоящая БД/Kafka в Docker, порты внедряются в приложение.

**Типичная ловушка**  
Новый контейнер на каждый тестовый метод.

**Уточняющие вопросы**
- Как разделить один контейнер между тестовыми классами?
- Что такое Ryuk?

### How do you manage configuration and environments in a Java test framework?

**English interview answer**  
Typical options: properties or YAML files per environment selected by a system property (`-Denv=stage`), Owner library or Typesafe Config for typed config interfaces, Spring profiles if the framework uses Spring, and environment variables from CI for secrets. Config is loaded once and immutable, and tests never hard-code URLs or credentials.

**Memory cue**  
-Denv + typed config + secrets from CI.

**Common trap**  
Hard-coding URLs in test classes.

**Possible follow-up questions**
- How do you pass parameters from Maven to tests?
- How do you avoid committing secrets?

**Вопрос на русском**  
Как управлять конфигурацией и окружениями в Java-фреймворке автотестов?

**Ответ на русском**  
Типичные варианты: файлы properties или YAML на каждое окружение, выбираемые системным свойством (`-Denv=stage`), библиотека Owner или Typesafe Config для типизированных интерфейсов конфигурации, профили Spring, если фреймворк использует Spring, и переменные окружения из CI для секретов. Конфигурация загружается один раз и неизменяема, а тесты никогда не зашивают URL или учётные данные.

**Подсказка для запоминания**  
-Denv + типизированная конфигурация + секреты из CI.

**Типичная ловушка**  
Зашивать URL в тестовых классах.

**Уточняющие вопросы**
- Как передать параметры из Maven в тесты?
- Как не закоммитить секреты?

### How do you structure a Java test automation project?

**English interview answer**  
Standard Maven/Gradle layout: src/main/java for the framework (clients, page objects, models, config, utilities) and src/test/java for tests, src/test/resources for config, schemas and test data. Packages by layer or feature: api.clients, api.models, ui.pages, ui.components, data.builders, config. Tests are grouped by feature with tags for smoke and regression, and a base layer provides hooks and extensions.

**Memory cue**  
main = framework, test = tests, resources = data and config.

**Common trap**  
Putting all helpers into one Utils class in the test folder.

**Possible follow-up questions**
- Why put the framework in src/main?
- How do you share the framework between repositories?

**Вопрос на русском**  
Как структурировать Java-проект автоматизации тестирования?

**Ответ на русском**  
Стандартная структура Maven/Gradle: src/main/java для фреймворка (клиенты, page objects, модели, конфигурация, утилиты) и src/test/java для тестов, src/test/resources для конфигурации, схем и тестовых данных. Пакеты по слоям или функциональности: api.clients, api.models, ui.pages, ui.components, data.builders, config. Тесты группируются по функциональности с тегами для smoke и регрессии, а базовый слой предоставляет хуки и расширения.

**Подсказка для запоминания**  
main = фреймворк, test = тесты, resources = данные и конфигурация.

**Типичная ловушка**  
Складывать все хелперы в один класс Utils в папке тестов.

**Уточняющие вопросы**
- Почему фреймворк кладут в src/main?
- Как делить фреймворк между репозиториями?

### How would you write a quick API test on a live coding interview in Java?

**English interview answer**  
I write a JUnit 5 test with RestAssured: set the base URI, send the request with a JSON body from a record or a Map, assert status, a couple of fields and the response time, and extract the response into a POJO for further checks. Then I mention what I would add in a real framework: specs, config, logging filters, schema validation and data cleanup.

**Memory cue**  
given → when → then → extract, then talk about the framework.

**Common trap**  
Spending the whole time on setup and never reaching assertions.

**Possible follow-up questions**
- How would you test the negative case for the same endpoint?
- How would you parametrize it?

**Вопрос на русском**  
Как бы вы написали быстрый API-тест на live-coding собеседовании на Java?

**Ответ на русском**  
Я пишу тест на JUnit 5 с RestAssured: задаю базовый URI, отправляю запрос с JSON-телом из record или Map, проверяю статус, пару полей и время ответа и извлекаю ответ в POJO для дальнейших проверок. Затем говорю, что добавил бы в настоящем фреймворке: спецификации, конфигурацию, фильтры логирования, проверку схемы и очистку данных.

**Подсказка для запоминания**  
given → when → then → extract, затем рассказать про фреймворк.

**Типичная ловушка**  
Потратить всё время на настройку и так и не дойти до проверок.

**Уточняющие вопросы**
- Как бы вы протестировали негативный случай для того же эндпоинта?
- Как бы вы его параметризовали?
