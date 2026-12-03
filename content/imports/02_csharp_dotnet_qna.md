# C# / .NET for QA Automation

Format for each question:
- English interview answer, Memory cue, Common trap, Possible follow-up questions
- Вопрос на русском, Ответ на русском, Подсказка для запоминания, Типичная ловушка, Уточняющие вопросы

`**Tracks**` under a block heading sets the coach tracks (testing, csharp, java, python, oop) for every question in the block.

## C# 01. Language Fundamentals

**Tracks** csharp

### What is the difference between C# and .NET?

**English interview answer**  
C# is a programming language. .NET is the platform: the runtime (CLR) that executes compiled code, the base class libraries, and the SDK and tools. C# compiles to IL, which runs on .NET; other languages like F# and VB.NET run on the same platform. Modern .NET (5+) is cross-platform, unlike the old Windows-only .NET Framework.

**Memory cue**  
C# = language. .NET = runtime + libraries + tools.

**Common trap**  
Saying they are the same thing, or that .NET is Windows-only today.

**Possible follow-up questions**
- What is the difference between .NET Framework and .NET 8?
- What is IL?

**Вопрос на русском**  
В чём разница между C# и .NET?

**Ответ на русском**  
C# — язык программирования. .NET — платформа: среда выполнения (CLR), которая исполняет скомпилированный код, базовые библиотеки классов, а также SDK и инструменты. C# компилируется в IL, который выполняется на .NET; другие языки вроде F# и VB.NET работают на той же платформе. Современный .NET (5+) кроссплатформенный, в отличие от старого .NET Framework только для Windows.

**Подсказка для запоминания**  
C# = язык. .NET = среда выполнения + библиотеки + инструменты.

**Типичная ловушка**  
Говорить, что это одно и то же, или что .NET сегодня только для Windows.

**Уточняющие вопросы**
- В чём разница между .NET Framework и .NET 8?
- Что такое IL?

### What is the difference between value types and reference types in C#?

**English interview answer**  
Value types (int, double, decimal, bool, struct, enum) hold their data directly, and assignment copies the value. Reference types (class, string, array, delegate, record class) hold a reference to an object on the managed heap, and assignment copies the reference, so two variables can point to the same object. Value types cannot be null unless they are nullable (`int?`).

**Memory cue**  
Value = copy the data. Reference = copy the address.

**Common trap**  
Saying "value types always live on the stack" — a value type field inside a class lives on the heap.

**Possible follow-up questions**
- Is string a value type?
- What happens when you pass a struct to a method?

**Вопрос на русском**  
В чём разница между значимыми и ссылочными типами в C#?

**Ответ на русском**  
Значимые типы (int, double, decimal, bool, struct, enum) хранят данные непосредственно, и присваивание копирует значение. Ссылочные типы (class, string, array, delegate, record class) хранят ссылку на объект в управляемой куче, и присваивание копирует ссылку, поэтому две переменные могут указывать на один объект. Значимые типы не могут быть null, если только они не nullable (`int?`).

**Подсказка для запоминания**  
Значимый = копируем данные. Ссылочный = копируем адрес.

**Типичная ловушка**  
Говорить «значимые типы всегда живут в стеке»: поле значимого типа внутри класса живёт в куче.

**Уточняющие вопросы**
- Является ли string значимым типом?
- Что происходит, когда вы передаёте struct в метод?

### Where are the stack and the heap used in .NET?

**English interview answer**  
The stack holds method call frames: local variables, parameters and return addresses; it is cleaned automatically when the method returns. The managed heap holds objects created with `new` for reference types and is cleaned by the garbage collector. Where a value type lives depends on its context: a local int is on the stack, but an int field of a class is on the heap together with the object.

**Memory cue**  
Stack = method frames. Heap = objects managed by GC.

**Common trap**  
Memorizing "value types on stack, reference on heap" as an absolute rule.

**Possible follow-up questions**
- What is a StackOverflowException?
- What makes an object eligible for GC?

**Вопрос на русском**  
Где в .NET используются стек и куча?

**Ответ на русском**  
Стек хранит кадры вызовов методов: локальные переменные, параметры и адреса возврата; он очищается автоматически при выходе из метода. Управляемая куча хранит объекты, созданные через `new` для ссылочных типов, и очищается сборщиком мусора. Где живёт значимый тип, зависит от контекста: локальный int в стеке, а поле int класса находится в куче вместе с объектом.

**Подсказка для запоминания**  
Стек = кадры методов. Куча = объекты под управлением GC.

**Типичная ловушка**  
Заучить «значимые типы в стеке, ссылочные в куче» как абсолютное правило.

**Уточняющие вопросы**
- Что такое StackOverflowException?
- Когда объект становится доступным для сборки мусора?

### What is boxing and unboxing and what does it cost?

**English interview answer**  
Boxing converts a value type to `object` or an interface by allocating a new object on the heap and copying the value into it. Unboxing casts it back to the exact value type and copies the value out. It costs allocations and GC pressure and can throw InvalidCastException on a wrong type. It happens with non-generic collections like ArrayList, string formatting of value types into object, and interfaces on structs; generics avoid it.

**Memory cue**  
Box = value → heap object. Generics avoid it.

**Common trap**  
Unboxing to a different type, like `(long)(object)5`, which throws.

**Possible follow-up questions**
- Why do generic collections avoid boxing?
- Where can boxing hide in ordinary code?

**Вопрос на русском**  
Что такое упаковка и распаковка (boxing/unboxing) и сколько они стоят?

**Ответ на русском**  
Упаковка преобразует значимый тип в `object` или интерфейс: на куче создаётся новый объект, и значение копируется в него. Распаковка приводит его обратно к точному значимому типу и копирует значение наружу. Это стоит аллокаций и нагрузки на GC и может выбросить InvalidCastException при неверном типе. Это происходит с неgeneric-коллекциями вроде ArrayList, при форматировании строк со значимыми типами в object и при использовании интерфейсов на структурах; generic-типы этого избегают.

**Подсказка для запоминания**  
Упаковка = значение → объект в куче. Generic-типы её избегают.

**Типичная ловушка**  
Распаковать в другой тип, например `(long)(object)5`: это бросает исключение.

**Уточняющие вопросы**
- Почему generic-коллекции избегают упаковки?
- Где упаковка может прятаться в обычном коде?

### What is the difference between `var`, `object` and `dynamic`?

**English interview answer**  
`var` is compile-time type inference — the variable has a fixed static type that the compiler infers from the right side. `object` is the base type of everything; you need casts to use specific members and value types get boxed. `dynamic` skips compile-time checking and binds members at runtime, so errors appear only when the code runs; it is useful for COM or quick JSON exploration but unsafe in normal code.

**Memory cue**  
var = compiler knows. object = needs casts. dynamic = runtime decides.

**Common trap**  
Thinking `var` makes C# dynamically typed.

**Possible follow-up questions**
- When is dynamic acceptable in tests?
- Can you write `var x = null;`?

**Вопрос на русском**  
В чём разница между `var`, `object` и `dynamic`?

**Ответ на русском**  
`var` — вывод типа на этапе компиляции: у переменной фиксированный статический тип, который компилятор выводит по правой части. `object` — базовый тип всего; для использования конкретных членов нужны приведения, а значимые типы упаковываются. `dynamic` пропускает проверку при компиляции и связывает члены во время выполнения, поэтому ошибки проявляются только при запуске кода; он полезен для COM или быстрого изучения JSON, но небезопасен в обычном коде.

**Подсказка для запоминания**  
var = компилятор знает. object = нужны приведения. dynamic = решает среда выполнения.

**Типичная ловушка**  
Думать, что `var` делает C# динамически типизированным.

**Уточняющие вопросы**
- Когда `dynamic` допустим в тестах?
- Можно ли написать `var x = null;`?

### What is string immutability and why is StringBuilder useful?

**English interview answer**  
A .NET string cannot be changed after creation; methods like Replace or concatenation return a new string. This makes strings safe to share and use as dictionary keys, but building a string in a loop creates many temporary objects. StringBuilder keeps a mutable buffer and appends in place, so it is better for many concatenations, for example building a large report or CSV in a loop.

**Memory cue**  
Strings never change; loop concatenation → StringBuilder.

**Common trap**  
Using StringBuilder for two or three concatenations — no benefit.

**Possible follow-up questions**
- What is string interning?
- What does `string.Join` use internally?

**Вопрос на русском**  
Что такое неизменяемость строк и чем полезен StringBuilder?

**Ответ на русском**  
Строку .NET нельзя изменить после создания; методы вроде Replace и конкатенация возвращают новую строку. Это делает строки безопасными для совместного использования и в качестве ключей словаря, но сборка строки в цикле создаёт множество временных объектов. StringBuilder держит изменяемый буфер и дописывает на месте, поэтому он лучше для множества конкатенаций, например при сборке большого отчёта или CSV в цикле.

**Подсказка для запоминания**  
Строки не меняются; конкатенация в цикле → StringBuilder.

**Типичная ловушка**  
Использовать StringBuilder для двух-трёх конкатенаций: пользы нет.

**Уточняющие вопросы**
- Что такое интернирование строк (string interning)?
- Что `string.Join` использует внутри?

### What is the difference between `const` and `readonly`?

**English interview answer**  
`const` is a compile-time constant: the value must be known at compile time, it is implicitly static, and its value is copied into every assembly that uses it. `readonly` is a field assigned at declaration or in a constructor and cannot change afterwards; its value can be computed at runtime and it can be per instance or static. For values that may change between versions, `static readonly` is safer than public `const`.

**Memory cue**  
const = compile time, baked in. readonly = set once at runtime.

**Common trap**  
Thinking a readonly reference field makes the object itself immutable.

**Possible follow-up questions**
- Can a const be a DateTime?
- What is `static readonly`?

**Вопрос на русском**  
В чём разница между `const` и `readonly`?

**Ответ на русском**  
`const` — константа времени компиляции: значение должно быть известно при компиляции, она неявно статическая, а её значение копируется в каждую сборку, которая её использует. `readonly` — поле, которое присваивается при объявлении или в конструкторе и потом не меняется; его значение можно вычислить во время выполнения, и оно может быть экземплярным или статическим. Для значений, которые могут меняться между версиями, безопаснее `static readonly`, чем публичный `const`.

**Подсказка для запоминания**  
const = время компиляции, вшито. readonly = задаётся один раз во время выполнения.

**Типичная ловушка**  
Думать, что `readonly` ссылочное поле делает неизменяемым сам объект.

**Уточняющие вопросы**
- Может ли const быть DateTime?
- Что такое `static readonly`?

### What is the difference between fields, properties and methods, and auto-properties versus full properties?

**English interview answer**  
A field stores data directly and should usually be private. A property exposes data through get and set accessors, so you can add validation, lazy loading or make it read-only without changing callers. An auto-property `public string Name { get; set; }` lets the compiler create the hidden backing field; a full property has an explicit backing field and logic. Methods represent actions or computations.

**Memory cue**  
Field = storage. Property = controlled access. Method = action.

**Common trap**  
Exposing public fields instead of properties in models.

**Possible follow-up questions**
- What is `init`?
- When does a property become a method?

**Вопрос на русском**  
В чём разница между полями, свойствами и методами, а также между автосвойствами и полными свойствами?

**Ответ на русском**  
Поле хранит данные напрямую и обычно должно быть приватным. Свойство открывает данные через методы доступа get и set, поэтому можно добавить валидацию, ленивую загрузку или сделать его только для чтения, не меняя вызывающий код. Автосвойство `public string Name { get; set; }` позволяет компилятору создать скрытое поле; полное свойство имеет явное поле и логику. Методы представляют действия или вычисления.

**Подсказка для запоминания**  
Поле = хранилище. Свойство = контролируемый доступ. Метод = действие.

**Типичная ловушка**  
Открывать публичные поля вместо свойств в моделях.

**Уточняющие вопросы**
- Что такое `init`?
- Когда свойство становится методом?

### What are nullable value types and nullable reference types?

**English interview answer**  
Nullable value types like `int?` (Nullable<int>) let a value type hold null, with HasValue and Value or `??` for a default. Nullable reference types (C# 8+) are a compiler feature: with `<Nullable>enable</Nullable>` a `string` is non-nullable and `string?` may be null, and the compiler warns about possible null dereferences. At runtime nothing changes — it is static analysis only.

**Memory cue**  
int? = real wrapper. string? = compiler warnings only.

**Common trap**  
Thinking nullable reference types prevent null at runtime.

**Possible follow-up questions**
- What does the `!` (null-forgiving) operator do?
- What do `?.` and `??` do?

**Вопрос на русском**  
Что такое nullable значимые типы и nullable ссылочные типы?

**Ответ на русском**  
Nullable значимые типы вроде `int?` (Nullable<int>) позволяют значимому типу хранить null; для работы используются HasValue и Value или `??` для значения по умолчанию. Nullable ссылочные типы (C# 8+) — возможность компилятора: при `<Nullable>enable</Nullable>` `string` не допускает null, а `string?` может быть null, и компилятор предупреждает о возможном разыменовании null. Во время выполнения ничего не меняется: это только статический анализ.

**Подсказка для запоминания**  
int? = настоящая обёртка. string? = только предупреждения компилятора.

**Типичная ловушка**  
Думать, что nullable ссылочные типы предотвращают null во время выполнения.

**Уточняющие вопросы**
- Что делает оператор `!` (null-forgiving)?
- Что делают `?.` и `??`?

### What does `default` mean in C#?

**English interview answer**  
`default` or `default(T)` gives the default value of a type: 0 for numbers, false for bool, null for reference types and nullable types, and a struct with all fields set to their defaults. It is useful in generic code where you do not know T, and for initializing variables. In tests, an unexpected default value often reveals missing deserialization or mapping.

**Memory cue**  
default = 0 / false / null / zeroed struct.

**Common trap**  
Missing that a JSON field which failed to map silently becomes default.

**Possible follow-up questions**
- What is `default` for DateTime?
- How would you detect a field that was not deserialized?

**Вопрос на русском**  
Что означает `default` в C#?

**Ответ на русском**  
`default` или `default(T)` даёт значение типа по умолчанию: 0 для чисел, false для bool, null для ссылочных и nullable типов и структуру со всеми полями в значениях по умолчанию. Это полезно в generic-коде, где T неизвестен, и для инициализации переменных. В тестах неожиданное значение по умолчанию часто выдаёт пропущенную десериализацию или маппинг.

**Подсказка для запоминания**  
default = 0 / false / null / структура с нулями.

**Типичная ловушка**  
Не заметить, что JSON-поле, которое не смаппилось, молча становится значением по умолчанию.

**Уточняющие вопросы**
- Чему равен `default` для DateTime?
- Как обнаружить поле, которое не было десериализовано?

### What is the difference between `==` and `Equals()` in C#?

**English interview answer**  
For reference types `==` compares references by default, unless the operator is overloaded — string overloads it to compare values. `Equals()` is a virtual method that types override to define value equality; records and structs get value-based equality. For strings both compare content; for custom classes without overrides both compare references. `ReferenceEquals` always compares references.

**Memory cue**  
`==` = operator (overloadable). Equals = virtual method. ReferenceEquals = same object.

**Common trap**  
Comparing two DTOs with `==` in a test and expecting field comparison.

**Possible follow-up questions**
- How do you compare two objects field by field in a test?
- What is `string.Equals(a, b, StringComparison.OrdinalIgnoreCase)`?

**Вопрос на русском**  
В чём разница между `==` и `Equals()` в C#?

**Ответ на русском**  
Для ссылочных типов `==` по умолчанию сравнивает ссылки, если оператор не перегружен: string перегружает его, чтобы сравнивать значения. `Equals()` — виртуальный метод, который типы переопределяют, определяя равенство по значению; у records и структур есть равенство по значению. Для строк оба сравнивают содержимое; для пользовательских классов без переопределений оба сравнивают ссылки. `ReferenceEquals` всегда сравнивает ссылки.

**Подсказка для запоминания**  
`==` = оператор (можно перегрузить). Equals = виртуальный метод. ReferenceEquals = тот же объект.

**Типичная ловушка**  
Сравнивать два DTO через `==` в тесте и ждать сравнения полей.

**Уточняющие вопросы**
- Как сравнить два объекта по полям в тесте?
- Что такое `string.Equals(a, b, StringComparison.OrdinalIgnoreCase)`?

### What is the purpose of GetHashCode() and ToString()?

**English interview answer**  
GetHashCode returns a number used by hash-based collections (Dictionary, HashSet) to choose a bucket; equal objects must return equal hash codes. ToString returns a human-readable representation; overriding it on models makes test failure messages and logs much more readable. Records generate both automatically.

**Memory cue**  
Hash for collections; ToString for humans and logs.

**Common trap**  
Using a mutable field in GetHashCode for an object used as a dictionary key.

**Possible follow-up questions**
- What does `HashCode.Combine` do?
- What does a record's ToString look like?

**Вопрос на русском**  
Для чего нужны GetHashCode() и ToString()?

**Ответ на русском**  
GetHashCode возвращает число, которое хеш-коллекции (Dictionary, HashSet) используют для выбора корзины; равные объекты должны возвращать равные хеш-коды. ToString возвращает читаемое представление; переопределение его в моделях делает сообщения о падении тестов и логи намного читаемее. Records генерируют оба метода автоматически.

**Подсказка для запоминания**  
Хеш для коллекций; ToString для людей и логов.

**Типичная ловушка**  
Использовать изменяемое поле в GetHashCode для объекта, который служит ключом словаря.

**Уточняющие вопросы**
- Что делает `HashCode.Combine`?
- Как выглядит ToString у record?

### What is the difference between `is` and `as`, and what is pattern matching?

**English interview answer**  
`is` checks whether an object is of a type and can declare a variable: `if (response is ErrorResponse error)`. `as` tries a reference or nullable conversion and returns null instead of throwing. Pattern matching extends this with switch expressions, property patterns and relational patterns — for example `status switch { >= 500 => "server", >= 400 => "client", _ => "ok" }`.

**Memory cue**  
`is` = check (+ bind). `as` = try cast, null on fail.

**Common trap**  
Using `as` and then not checking for null.

**Possible follow-up questions**
- What is a property pattern?
- When does a direct cast throw?

**Вопрос на русском**  
В чём разница между `is` и `as` и что такое сопоставление с образцом (pattern matching)?

**Ответ на русском**  
`is` проверяет, относится ли объект к типу, и может объявить переменную: `if (response is ErrorResponse error)`. `as` пытается выполнить ссылочное или nullable преобразование и возвращает null вместо исключения. Сопоставление с образцом расширяет это выражениями switch, шаблонами свойств и реляционными шаблонами, например `status switch { >= 500 => "server", >= 400 => "client", _ => "ok" }`.

**Подсказка для запоминания**  
`is` = проверка (+ привязка). `as` = попытка приведения, null при неудаче.

**Типичная ловушка**  
Использовать `as` и потом не проверить на null.

**Уточняющие вопросы**
- Что такое шаблон свойства (property pattern)?
- Когда прямое приведение бросает исключение?

### What is the difference between implicit and explicit conversion, and checked versus unchecked?

**English interview answer**  
Implicit conversions are safe and automatic, like int to long. Explicit conversions need a cast because data can be lost, like double to int (truncation) or long to int (overflow). By default integer overflow silently wraps around (unchecked); in a `checked` block or with the compiler option it throws OverflowException. For money and counters overflow checks matter.

**Memory cue**  
Implicit = safe. Explicit = possible loss. checked = throw on overflow.

**Common trap**  
Not knowing that `int.MaxValue + 1` silently becomes negative.

**Possible follow-up questions**
- How do Convert.ToInt32 and a cast differ for 2.5?
- When would you enable checked arithmetic?

**Вопрос на русском**  
В чём разница между неявным и явным преобразованием, а также между checked и unchecked?

**Ответ на русском**  
Неявные преобразования безопасны и автоматические, например int в long. Явные требуют приведения, потому что данные могут потеряться: double в int (усечение) или long в int (переполнение). По умолчанию переполнение целых молча «заворачивается» (unchecked); в блоке `checked` или с опцией компилятора выбрасывается OverflowException. Для денег и счётчиков проверки переполнения важны.

**Подсказка для запоминания**  
Неявное = безопасно. Явное = возможна потеря. checked = исключение при переполнении.

**Типичная ловушка**  
Не знать, что `int.MaxValue + 1` молча становится отрицательным.

**Уточняющие вопросы**
- Чем Convert.ToInt32 и приведение отличаются для 2.5?
- Когда вы включили бы checked-арифметику?

### What is the difference between compile-time and runtime errors, and what does the C# compiler do?

**English interview answer**  
The compiler checks syntax and types and compiles C# into IL in an assembly; compile-time errors (type mismatch, missing member) stop the build. Runtime errors happen while the code runs: NullReferenceException, InvalidCastException, timeouts, wrong data. Strong typing, nullable analysis and analyzers move many errors from runtime to compile time.

**Memory cue**  
Compile time = build fails. Runtime = exception while running.

**Common trap**  
Treating compiler warnings as noise — nullable warnings often predict real NullReferenceExceptions.

**Possible follow-up questions**
- What are Roslyn analyzers?
- Would you treat warnings as errors in a test project?

**Вопрос на русском**  
В чём разница между ошибками времени компиляции и времени выполнения и что делает компилятор C#?

**Ответ на русском**  
Компилятор проверяет синтаксис и типы и компилирует C# в IL в сборке; ошибки компиляции (несовпадение типов, отсутствующий член) останавливают сборку. Ошибки времени выполнения происходят при работе кода: NullReferenceException, InvalidCastException, таймауты, неверные данные. Строгая типизация, анализ nullable и анализаторы переносят многие ошибки с этапа выполнения на этап компиляции.

**Подсказка для запоминания**  
Время компиляции = сборка падает. Время выполнения = исключение при работе.

**Типичная ловушка**  
Считать предупреждения компилятора шумом: предупреждения nullable часто предсказывают настоящие NullReferenceException.

**Уточняющие вопросы**
- Что такое анализаторы Roslyn?
- Стали бы вы считать предупреждения ошибками в тестовом проекте?

### What are namespaces and `using` directives?

**English interview answer**  
A namespace groups related types and avoids name collisions, like `MyTests.Api.Clients`. A `using` directive imports a namespace so you can use short type names; aliases solve conflicts (`using Json = System.Text.Json`). Global usings and implicit usings (in .NET 6+) reduce repetition. This is different from the `using` statement, which disposes resources.

**Memory cue**  
Namespace = folder for types. using directive = import.

**Common trap**  
Confusing the using directive with the using statement.

**Possible follow-up questions**
- What are global usings?
- How do you resolve two types with the same name?

**Вопрос на русском**  
Что такое пространства имён и директивы `using`?

**Ответ на русском**  
Пространство имён группирует связанные типы и избегает конфликтов имён, например `MyTests.Api.Clients`. Директива `using` импортирует пространство имён, чтобы можно было писать короткие имена типов; псевдонимы решают конфликты (`using Json = System.Text.Json`). Глобальные using и неявные using (в .NET 6+) сокращают повторения. Это отличается от оператора `using`, который освобождает ресурсы.

**Подсказка для запоминания**  
Пространство имён = папка для типов. Директива using = импорт.

**Типичная ловушка**  
Путать директиву using с оператором using.

**Уточняющие вопросы**
- Что такое глобальные using?
- Как разрешить два типа с одинаковым именем?

## C# 02. Types & Class Design

**Tracks** csharp

### What is the difference between class and struct in C#?

**English interview answer**  
A class is a reference type, supports inheritance and is allocated on the heap. A struct is a value type: copied on assignment, cannot inherit from another struct or class (only implement interfaces), and is good for small, immutable data like a Point or Money. Large or mutable structs cause confusing copy bugs and extra copying cost.

**Memory cue**  
Class = identity, reference. Struct = small immutable value.

**Common trap**  
Making a mutable struct and changing a copy instead of the original.

**Possible follow-up questions**
- When would you choose struct over class?
- What is a `readonly struct`?

**Вопрос на русском**  
В чём разница между class и struct в C#?

**Ответ на русском**  
Класс — ссылочный тип, поддерживает наследование и размещается в куче. Структура — значимый тип: копируется при присваивании, не может наследоваться от другой структуры или класса (только реализовывать интерфейсы) и хороша для маленьких неизменяемых данных вроде Point или Money. Большие или изменяемые структуры вызывают запутанные ошибки копирования и лишние затраты на копирование.

**Подсказка для запоминания**  
Класс = идентичность, ссылка. Структура = небольшое неизменяемое значение.

**Типичная ловушка**  
Сделать изменяемую структуру и изменить копию вместо оригинала.

**Уточняющие вопросы**
- Когда вы выберете struct вместо class?
- Что такое `readonly struct`?

### What is the difference between class and record, and between record and record struct?

**English interview answer**  
A record (record class) is a reference type with value-based equality, a generated ToString, deconstruction and non-destructive mutation with `with`; it is great for DTOs and test data. A class uses reference equality by default. A record struct is a value type with the same record features. Positional records `record Payment(decimal Amount, string Currency)` are concise and immutable by default.

**Memory cue**  
record = data with value equality. with = copy with changes.

**Common trap**  
Thinking `with` mutates the original record.

**Possible follow-up questions**
- Why are records handy for comparing API responses?
- Are positional record properties mutable?

**Вопрос на русском**  
В чём разница между class и record, а также между record и record struct?

**Ответ на русском**  
Record (record class) — ссылочный тип с равенством по значению, сгенерированным ToString, деконструкцией и неразрушающей мутацией через `with`; он отлично подходит для DTO и тестовых данных. Класс по умолчанию использует равенство по ссылке. Record struct — значимый тип с теми же возможностями record. Позиционные records `record Payment(decimal Amount, string Currency)` лаконичны и по умолчанию неизменяемы.

**Подсказка для запоминания**  
record = данные с равенством по значению. with = копия с изменениями.

**Типичная ловушка**  
Думать, что `with` изменяет исходный record.

**Уточняющие вопросы**
- Чем records удобны для сравнения ответов API?
- Изменяемы ли свойства позиционных records?

### When would you choose struct, record or class for test automation code?

**English interview answer**  
Class for objects with behaviour and identity: page objects, API clients, services. Record for immutable data: request and response DTOs, test data, expected results, because equality and ToString make assertions easy. Struct rarely — only for tiny value objects where allocation matters, which is unusual in test code.

**Memory cue**  
Behaviour → class. Data → record. Tiny value → struct.

**Common trap**  
Using mutable classes for test data shared between tests.

**Possible follow-up questions**
- How do records help with `Assert.That(actual, Is.EqualTo(expected))`?
- Can records inherit?

**Вопрос на русском**  
Что бы вы выбрали для кода автоматизации тестирования: struct, record или class?

**Ответ на русском**  
Класс для объектов с поведением и идентичностью: page object, API-клиенты, сервисы. Record для неизменяемых данных: DTO запросов и ответов, тестовые данные, ожидаемые результаты, потому что равенство и ToString упрощают проверки. Struct редко: только для крошечных объектов-значений, где важны аллокации, что в тестовом коде необычно.

**Подсказка для запоминания**  
Поведение → class. Данные → record. Крошечное значение → struct.

**Типичная ловушка**  
Использовать изменяемые классы для тестовых данных, общих между тестами.

**Уточняющие вопросы**
- Как records помогают с `Assert.That(actual, Is.EqualTo(expected))`?
- Могут ли records наследоваться?

### What is the difference between `virtual`, `override`, `abstract`, `new` and `sealed`?

**English interview answer**  
`virtual` allows a method to be overridden; `override` replaces it in a derived class, and the call is chosen by the runtime type. `abstract` declares a member without implementation that derived classes must override. `new` hides a base member — the call depends on the variable's compile-time type, which is confusing. `sealed` forbids further inheritance or overriding.

**Memory cue**  
override = polymorphism. new = hiding, avoid.

**Common trap**  
Using `new` by accident and getting base behaviour through a base reference.

**Possible follow-up questions**
- What happens when you call a `new` method through a base reference?
- Why seal a class?

**Вопрос на русском**  
В чём разница между `virtual`, `override`, `abstract`, `new` и `sealed`?

**Ответ на русском**  
`virtual` позволяет переопределить метод; `override` заменяет его в производном классе, и вызов выбирается по типу во время выполнения. `abstract` объявляет член без реализации, который производные классы обязаны переопределить. `new` скрывает член базового класса: вызов зависит от типа переменной на этапе компиляции, что сбивает с толку. `sealed` запрещает дальнейшее наследование или переопределение.

**Подсказка для запоминания**  
override = полиморфизм. new = сокрытие, избегать.

**Типичная ловушка**  
Случайно использовать `new` и получить поведение базового класса через базовую ссылку.

**Уточняющие вопросы**
- Что произойдёт, если вызвать метод с `new` через базовую ссылку?
- Зачем запечатывать класс?

### What is constructor chaining and object initialization order?

**English interview answer**  
Constructor chaining calls another constructor with `this(...)` in the same class or `base(...)` in the base class, avoiding duplicated initialization. Order: field initializers of the derived class, then base class field initializers and constructor, then the derived constructor body. Calling virtual methods from a base constructor is risky because the derived object is not fully initialized.

**Memory cue**  
this(...) same class, base(...) parent.

**Common trap**  
Calling an overridable method from a base constructor.

**Possible follow-up questions**
- What is a primary constructor in C# 12?
- What is a static constructor?

**Вопрос на русском**  
Что такое цепочка конструкторов и порядок инициализации объекта?

**Ответ на русском**  
Цепочка конструкторов вызывает другой конструктор через `this(...)` в том же классе или `base(...)` в базовом, избегая дублирования инициализации. Порядок: инициализаторы полей производного класса, затем инициализаторы полей и конструктор базового класса, затем тело конструктора производного. Вызывать виртуальные методы из конструктора базового класса рискованно, потому что производный объект ещё не полностью инициализирован.

**Подсказка для запоминания**  
this(...) в том же классе, base(...) в родителе.

**Типичная ловушка**  
Вызывать переопределяемый метод из конструктора базового класса.

**Уточняющие вопросы**
- Что такое первичный конструктор в C# 12?
- Что такое статический конструктор?

### What is a static class and when is it appropriate?

**English interview answer**  
A static class cannot be instantiated or inherited and contains only static members. It fits stateless helpers and extension methods — string utilities, assertion extensions. It is inappropriate for anything with state or dependencies, because static code cannot be replaced in tests and static state breaks parallel runs.

**Memory cue**  
Static class = stateless helpers + extensions only.

**Common trap**  
Putting the WebDriver or config cache with mutable state in a static class.

**Possible follow-up questions**
- What are extension methods?
- How do you replace static helpers in tests?

**Вопрос на русском**  
Что такое статический класс и когда он уместен?

**Ответ на русском**  
Статический класс нельзя создать и нельзя от него наследоваться, он содержит только статические члены. Он подходит для хелперов без состояния и методов расширения: утилиты для строк, расширения для проверок. Он неуместен там, где есть состояние или зависимости, потому что статический код нельзя подменить в тестах, а статическое состояние ломает параллельные запуски.

**Подсказка для запоминания**  
Статический класс = хелперы без состояния + расширения, и всё.

**Типичная ловушка**  
Положить WebDriver или кеш конфигурации с изменяемым состоянием в статический класс.

**Уточняющие вопросы**
- Что такое методы расширения?
- Как заменить статические хелперы в тестах?

### What are partial classes and sealed classes used for?

**English interview answer**  
A partial class splits one class across several files; it is mostly used with generated code (designers, source generators, gRPC or OpenAPI clients) so you can extend generated types without editing them. A sealed class cannot be inherited; it communicates intent, prevents fragile inheritance and can allow small runtime optimizations.

**Memory cue**  
partial = extend generated code. sealed = no subclasses.

**Common trap**  
Using partial to hide a God class across many files.

**Possible follow-up questions**
- Where have you seen partial classes in practice?
- Should test classes be sealed?

**Вопрос на русском**  
Для чего нужны partial-классы и sealed-классы?

**Ответ на русском**  
Partial-класс делит один класс на несколько файлов; чаще всего это используется со сгенерированным кодом (дизайнеры, генераторы исходного кода, клиенты gRPC или OpenAPI), чтобы расширять сгенерированные типы, не правя их. Sealed-класс нельзя наследовать: это выражает намерение, предотвращает хрупкое наследование и может дать небольшие оптимизации времени выполнения.

**Подсказка для запоминания**  
partial = расширение сгенерированного кода. sealed = нет подклассов.

**Типичная ловушка**  
Использовать partial, чтобы спрятать God-класс по многим файлам.

**Уточняющие вопросы**
- Где вы видели partial-классы на практике?
- Должны ли тестовые классы быть sealed?

### What are generics and generic constraints?

**English interview answer**  
Generics let you write type-safe reusable code with type parameters — `List<T>`, `ApiResponse<T>`, `Repository<TEntity>` — without casts or boxing. Constraints limit what T can be so the code can use its capabilities: `where T : class`, `where T : struct`, `where T : new()` (has a parameterless constructor), `where T : IEntity`, `where T : notnull`.

**Memory cue**  
Generics = reuse with type safety. where = what T must support.

**Common trap**  
Using `object` everywhere instead of generics.

**Possible follow-up questions**
- How would you write a generic `Deserialize<T>` helper?
- What is covariance (`IEnumerable<out T>`)?

**Вопрос на русском**  
Что такое generics (обобщения) и ограничения generic-типов?

**Ответ на русском**  
Generics позволяют писать типобезопасный переиспользуемый код с параметрами типа (`List<T>`, `ApiResponse<T>`, `Repository<TEntity>`) без приведений и упаковки. Ограничения задают, чем может быть T, чтобы код мог использовать его возможности: `where T : class`, `where T : struct`, `where T : new()` (есть конструктор без параметров), `where T : IEntity`, `where T : notnull`.

**Подсказка для запоминания**  
Generics = переиспользование с типобезопасностью. where = что должен уметь T.

**Типичная ловушка**  
Использовать `object` везде вместо generics.

**Уточняющие вопросы**
- Как бы вы написали generic-хелпер `Deserialize<T>`?
- Что такое ковариантность (`IEnumerable<out T>`)?

### What are covariance and contravariance at a high level?

**English interview answer**  
Covariance (`out T`) lets you use a more derived type where a base type is expected for outputs — `IEnumerable<string>` can be used as `IEnumerable<object>`. Contravariance (`in T`) works for inputs — an `Action<object>` can be used as `Action<string>`. They apply to generic interfaces and delegates, not to classes like List<T>.

**Memory cue**  
out = producers (covariant). in = consumers (contravariant).

**Common trap**  
Expecting `List<string>` to be assignable to `List<object>`.

**Possible follow-up questions**
- Why is List<T> not covariant?
- Where does Func<in T, out TResult> use both?

**Вопрос на русском**  
Что такое ковариантность и контравариантность в общих чертах?

**Ответ на русском**  
Ковариантность (`out T`) позволяет использовать более производный тип там, где ожидается базовый, для выходных значений: `IEnumerable<string>` можно использовать как `IEnumerable<object>`. Контравариантность (`in T`) работает для входных значений: `Action<object>` можно использовать как `Action<string>`. Они применяются к generic-интерфейсам и делегатам, а не к классам вроде List<T>.

**Подсказка для запоминания**  
out = производители (ковариантность). in = потребители (контравариантность).

**Типичная ловушка**  
Ожидать, что `List<string>` присваивается `List<object>`.

**Уточняющие вопросы**
- Почему List<T> не ковариантен?
- Где Func<in T, out TResult> использует оба варианта?

### What are extension methods and how are they used in test code?

**English interview answer**  
Extension methods are static methods in a static class with `this` on the first parameter, so they can be called like instance methods: `response.ShouldBeSuccess()`. They are useful for readable assertion helpers, fluent builders and LINQ itself. Overusing them hides where logic lives and can collide with library methods.

**Memory cue**  
static class + this parameter = fluent helpers.

**Common trap**  
Putting business logic in extensions where nobody can find it.

**Possible follow-up questions**
- How does LINQ use extension methods?
- Can an extension method access private members?

**Вопрос на русском**  
Что такое методы расширения и как их используют в тестовом коде?

**Ответ на русском**  
Методы расширения — статические методы в статическом классе с `this` у первого параметра, поэтому их можно вызывать как методы экземпляра: `response.ShouldBeSuccess()`. Они полезны для читаемых хелперов проверок, fluent-билдеров и самого LINQ. Чрезмерное использование скрывает, где живёт логика, и может конфликтовать с методами библиотек.

**Подсказка для запоминания**  
статический класс + параметр this = fluent-хелперы.

**Типичная ловушка**  
Класть бизнес-логику в расширения, где её никто не найдёт.

**Уточняющие вопросы**
- Как LINQ использует методы расширения?
- Может ли метод расширения обращаться к приватным членам?

### What is a primary constructor and what are `init` and `required` members?

**English interview answer**  
Primary constructors (C# 12 for classes) declare constructor parameters on the type itself — `class PaymentClient(HttpClient http)` — handy for dependency injection. `init` accessors allow setting a property only during object initialization, which gives immutable objects with initializer syntax. `required` (C# 11) forces callers to set a member in the initializer, catching missing fields at compile time.

**Memory cue**  
init = set once. required = must set.

**Common trap**  
Assuming primary constructor parameters are readonly fields — they can be reassigned.

**Possible follow-up questions**
- How would you use required in a request DTO?
- When to use records instead?

**Вопрос на русском**  
Что такое первичный конструктор и что такое члены `init` и `required`?

**Ответ на русском**  
Первичные конструкторы (C# 12 для классов) объявляют параметры конструктора прямо у типа: `class PaymentClient(HttpClient http)`; это удобно для внедрения зависимостей. Методы доступа `init` позволяют задавать свойство только при инициализации объекта, что даёт неизменяемые объекты с синтаксисом инициализатора. `required` (C# 11) заставляет вызывающий код задать член в инициализаторе, ловя пропущенные поля на этапе компиляции.

**Подсказка для запоминания**  
init = задать один раз. required = обязательно задать.

**Типичная ловушка**  
Считать параметры первичного конструктора readonly-полями: их можно переприсвоить.

**Уточняющие вопросы**
- Как бы вы использовали required в DTO запроса?
- Когда лучше использовать records?

## C# 03. Collections, Generics, Equality

**Tracks** csharp

### What is the difference between List<T> and an array?

**English interview answer**  
An array has a fixed length set at creation and is slightly faster and lighter. `List<T>` wraps an array that grows automatically (doubling capacity), supports Add, Remove and Insert, and is the default choice for collections of unknown size. Both give O(1) index access; Insert or Remove in the middle of a list is O(n).

**Memory cue**  
Fixed size → array. Growing → List<T>.

**Common trap**  
Calling `list.Remove` in a loop over a big list — O(n²).

**Possible follow-up questions**
- What is Capacity in List<T>?
- When would you return IReadOnlyList<T>?

**Вопрос на русском**  
В чём разница между List<T> и массивом?

**Ответ на русском**  
У массива фиксированная длина, заданная при создании, он чуть быстрее и легче. `List<T>` оборачивает массив, который растёт автоматически (удвоением ёмкости), поддерживает Add, Remove и Insert и является выбором по умолчанию для коллекций неизвестного размера. Оба дают доступ по индексу за O(1); Insert или Remove в середине списка — O(n).

**Подсказка для запоминания**  
Фиксированный размер → массив. Растущий → List<T>.

**Типичная ловушка**  
Вызывать `list.Remove` в цикле по большому списку: O(n²).

**Уточняющие вопросы**
- Что такое Capacity в List<T>?
- Когда вы вернёте IReadOnlyList<T>?

### What is the difference between List<T>, LinkedList<T> and HashSet<T>?

**English interview answer**  
List<T> is a dynamic array: fast index access, ordered, allows duplicates, Contains is O(n). LinkedList<T> is a doubly linked list: O(1) insert and remove when you already have the node, but no index access. HashSet<T> stores unique items with average O(1) Add and Contains, has no index access and no guaranteed order.

**Memory cue**  
Ordered with duplicates → List. Unique + fast contains → HashSet.

**Common trap**  
Using list.Contains in a loop where a HashSet would be O(n) total.

**Possible follow-up questions**
- How do you get the unique values of a list?
- What does HashSet.Add return for a duplicate?

**Вопрос на русском**  
В чём разница между List<T>, LinkedList<T> и HashSet<T>?

**Ответ на русском**  
List<T> — динамический массив: быстрый доступ по индексу, сохраняет порядок, допускает дубликаты, Contains — O(n). LinkedList<T> — двусвязный список: вставка и удаление за O(1), если у вас уже есть узел, но доступа по индексу нет. HashSet<T> хранит уникальные элементы со средним O(1) для Add и Contains, без доступа по индексу и без гарантированного порядка.

**Подсказка для запоминания**  
Порядок с дубликатами → List. Уникальность + быстрый Contains → HashSet.

**Типичная ловушка**  
Использовать `list.Contains` в цикле там, где HashSet дал бы O(n) в целом.

**Уточняющие вопросы**
- Как получить уникальные значения списка?
- Что возвращает HashSet.Add для дубликата?

### How does Dictionary<TKey, TValue> work and how is it different from Hashtable?

**English interview answer**  
Dictionary computes the key's hash code to find a bucket, then uses Equals to find the exact key; lookups, inserts and deletes are O(1) on average. Keys must be unique and not null. Hashtable is the old non-generic version storing object keys and values — it boxes value types and needs casts — so Dictionary is preferred. Indexer access to a missing key throws KeyNotFoundException; TryGetValue avoids it.

**Memory cue**  
Hash → bucket → Equals. Use TryGetValue.

**Common trap**  
Using `dict[key]` for a key that may be missing.

**Possible follow-up questions**
- How do you count word frequencies with a dictionary?
- What happens on Add with an existing key?

**Вопрос на русском**  
Как работает Dictionary<TKey, TValue> и чем он отличается от Hashtable?

**Ответ на русском**  
Dictionary вычисляет хеш-код ключа, чтобы найти корзину, затем использует Equals, чтобы найти точный ключ; поиск, вставка и удаление — в среднем O(1). Ключи должны быть уникальными и не null. Hashtable — старая неgeneric-версия с ключами и значениями типа object: она упаковывает значимые типы и требует приведений, поэтому предпочтителен Dictionary. Доступ по индексатору к отсутствующему ключу бросает KeyNotFoundException; TryGetValue этого избегает.

**Подсказка для запоминания**  
Хеш → корзина → Equals. Использовать TryGetValue.

**Типичная ловушка**  
Использовать `dict[key]` для ключа, который может отсутствовать.

**Уточняющие вопросы**
- Как посчитать частоты слов через словарь?
- Что происходит при Add с существующим ключом?

### How does HashSet<T> work and what are its typical uses in tests?

**English interview answer**  
HashSet uses the same hashing mechanism as Dictionary but stores only keys. It is used to check uniqueness (Add returns false for duplicates), fast membership tests, and set operations — IntersectWith, UnionWith, ExceptWith, SetEquals. In tests it helps compare unordered collections or collect unique failed test names.

**Memory cue**  
Unique + fast contains + set operations.

**Common trap**  
Comparing two lists with SequenceEqual when order does not matter.

**Possible follow-up questions**
- How would you check that two API lists contain the same ids?
- What is SetEquals?

**Вопрос на русском**  
Как работает HashSet<T> и как он применяется в тестах?

**Ответ на русском**  
HashSet использует тот же механизм хеширования, что и Dictionary, но хранит только ключи. Его применяют для проверки уникальности (Add возвращает false для дубликатов), быстрых проверок принадлежности и операций над множествами: IntersectWith, UnionWith, ExceptWith, SetEquals. В тестах он помогает сравнивать неупорядоченные коллекции или собирать уникальные имена упавших тестов.

**Подсказка для запоминания**  
Уникальность + быстрый Contains + операции над множествами.

**Типичная ловушка**  
Сравнивать два списка через SequenceEqual, когда порядок не важен.

**Уточняющие вопросы**
- Как проверить, что два списка из API содержат одинаковые id?
- Что такое SetEquals?

### What is the difference between reference equality and value equality, and what is IEquatable<T>?

**English interview answer**  
Reference equality means two variables point to the same object. Value equality means two objects have the same data. Classes use reference equality by default; records and structs use value equality. Implementing `IEquatable<T>` gives a strongly typed Equals(T) without boxing and is used by generic collections; you must override Equals(object) and GetHashCode consistently.

**Memory cue**  
Same object vs same data. IEquatable<T> + GetHashCode together.

**Common trap**  
Overriding Equals but not GetHashCode.

**Possible follow-up questions**
- What happens in a Dictionary if GetHashCode is wrong?
- How do records implement equality?

**Вопрос на русском**  
В чём разница между равенством по ссылке и по значению и что такое IEquatable<T>?

**Ответ на русском**  
Равенство по ссылке означает, что две переменные указывают на один объект. Равенство по значению означает, что у двух объектов одинаковые данные. Классы по умолчанию используют равенство по ссылке; records и структуры — по значению. Реализация `IEquatable<T>` даёт строго типизированный Equals(T) без упаковки и используется generic-коллекциями; Equals(object) и GetHashCode нужно переопределять согласованно.

**Подсказка для запоминания**  
Один объект или одинаковые данные. IEquatable<T> и GetHashCode вместе.

**Типичная ловушка**  
Переопределить Equals, но не GetHashCode.

**Уточняющие вопросы**
- Что произойдёт в Dictionary, если GetHashCode неверен?
- Как records реализуют равенство?

### What is the difference between Queue<T> and Stack<T>, and when would you use SortedDictionary or SortedSet?

**English interview answer**  
Queue<T> is FIFO with Enqueue and Dequeue; Stack<T> is LIFO with Push and Pop; both are O(1). SortedDictionary and SortedSet keep items ordered by key through a balanced tree, giving O(log n) operations — useful when you need ordered iteration or range queries, for example events sorted by timestamp. PriorityQueue<TElement, TPriority> (.NET 6+) returns the item with the smallest priority first.

**Memory cue**  
FIFO Queue, LIFO Stack, sorted tree O(log n).

**Common trap**  
Sorting a Dictionary and expecting it to keep the order.

**Possible follow-up questions**
- How would you implement bracket validation?
- What is PriorityQueue used for?

**Вопрос на русском**  
В чём разница между Queue<T> и Stack<T> и когда использовать SortedDictionary или SortedSet?

**Ответ на русском**  
Queue<T> — FIFO с Enqueue и Dequeue; Stack<T> — LIFO с Push и Pop; оба O(1). SortedDictionary и SortedSet держат элементы упорядоченными по ключу через сбалансированное дерево, давая операции за O(log n); полезны, когда нужен упорядоченный обход или запросы по диапазону, например события, отсортированные по времени. PriorityQueue<TElement, TPriority> (.NET 6+) первым возвращает элемент с наименьшим приоритетом.

**Подсказка для запоминания**  
Queue — FIFO, Stack — LIFO, отсортированное дерево O(log n).

**Типичная ловушка**  
Отсортировать Dictionary и ожидать, что он сохранит порядок.

**Уточняющие вопросы**
- Как бы вы реализовали проверку скобок?
- Для чего нужен PriorityQueue?

### When should you use IEnumerable<T>, ICollection<T>, IList<T> or IReadOnlyList<T> in signatures?

**English interview answer**  
IEnumerable<T> means "can be iterated", possibly lazily and possibly only once. ICollection<T> adds Count, Add and Remove. IList<T> adds index access. IReadOnlyList<T> and IReadOnlyCollection<T> give Count and index access without modification. I accept the most general type I need in parameters and return read-only types from methods to protect internal data.

**Memory cue**  
Accept general, return read-only.

**Common trap**  
Returning IEnumerable from a lazy query and enumerating it several times.

**Possible follow-up questions**
- What is the danger of passing IEnumerable around?
- Is IReadOnlyList truly immutable?

**Вопрос на русском**  
Когда в сигнатурах использовать IEnumerable<T>, ICollection<T>, IList<T> или IReadOnlyList<T>?

**Ответ на русском**  
IEnumerable<T> означает «можно обойти», возможно лениво и, возможно, только один раз. ICollection<T> добавляет Count, Add и Remove. IList<T> добавляет доступ по индексу. IReadOnlyList<T> и IReadOnlyCollection<T> дают Count и доступ по индексу без изменения. В параметрах я принимаю самый общий нужный тип, а из методов возвращаю типы только для чтения, чтобы защитить внутренние данные.

**Подсказка для запоминания**  
Принимать общее, возвращать только для чтения.

**Типичная ловушка**  
Вернуть IEnumerable из ленивого запроса и перечислять его несколько раз.

**Уточняющие вопросы**
- В чём опасность передачи IEnumerable?
- Действительно ли IReadOnlyList неизменяем?

### What are immutable and frozen collections in .NET?

**English interview answer**  
`ImmutableList<T>`, `ImmutableDictionary<TKey, TValue>` and others (System.Collections.Immutable) never change; modifications return new instances, so they are safe to share between threads and tests. `FrozenDictionary` and `FrozenSet` (.NET 8) are read-only collections optimized for very fast lookups after one-time creation — good for static reference data.

**Memory cue**  
Immutable = new copy on change. Frozen = built once, read fast.

**Common trap**  
Using ReadOnlyCollection and assuming the underlying list cannot change.

**Possible follow-up questions**
- Where would you use a frozen dictionary in a framework?
- What is the cost of immutable collections?

**Вопрос на русском**  
Что такое неизменяемые (immutable) и замороженные (frozen) коллекции в .NET?

**Ответ на русском**  
`ImmutableList<T>`, `ImmutableDictionary<TKey, TValue>` и другие (System.Collections.Immutable) никогда не меняются; изменения возвращают новые экземпляры, поэтому их безопасно делить между потоками и тестами. `FrozenDictionary` и `FrozenSet` (.NET 8) — коллекции только для чтения, оптимизированные для очень быстрого поиска после однократного создания: хороши для статических справочных данных.

**Подсказка для запоминания**  
Immutable = новая копия при изменении. Frozen = строится один раз, быстро читается.

**Типичная ловушка**  
Использовать ReadOnlyCollection и считать, что исходный список не может измениться.

**Уточняющие вопросы**
- Где во фреймворке вы бы использовали замороженный словарь?
- Какова цена неизменяемых коллекций?

### What are the complexity trade-offs of List, Dictionary and HashSet?

**English interview answer**  
List: index O(1), Add amortized O(1), Contains and Remove O(n), Insert in the middle O(n). Dictionary and HashSet: Add, Remove and lookup O(1) on average, but more memory and no order or index. Sorted collections: O(log n) with ordering. Choice depends on the main operation.

**Memory cue**  
List scans, hash looks up, tree sorts.

**Common trap**  
Forgetting that hash-based collections use more memory.

**Possible follow-up questions**
- What is amortized O(1)?
- Which would you use to store test results by id?

**Вопрос на русском**  
Каковы компромиссы по сложности у List, Dictionary и HashSet?

**Ответ на русском**  
List: индекс O(1), Add амортизированно O(1), Contains и Remove O(n), Insert в середину O(n). Dictionary и HashSet: Add, Remove и поиск в среднем O(1), но больше памяти и нет порядка или индекса. Отсортированные коллекции: O(log n) с упорядочиванием. Выбор зависит от главной операции.

**Подсказка для запоминания**  
List сканирует, хеш ищет, дерево сортирует.

**Типичная ловушка**  
Забыть, что хеш-коллекции расходуют больше памяти.

**Уточняющие вопросы**
- Что такое амортизированное O(1)?
- Что бы вы использовали для хранения результатов тестов по id?

## C# 04. LINQ

**Tracks** csharp

### What is LINQ and what is the difference between query syntax and method syntax?

**English interview answer**  
LINQ (Language Integrated Query) is a set of extension methods and query syntax for working with sequences — in-memory collections, databases through EF Core, XML. Query syntax looks like SQL (`from p in payments where p.Amount > 100 select p`); method syntax uses chained lambdas (`payments.Where(p => p.Amount > 100)`). The compiler translates query syntax into method calls; method syntax is more common and complete.

**Memory cue**  
Query syntax compiles into method calls.

**Common trap**  
Thinking query syntax is faster.

**Possible follow-up questions**
- Which operators exist only in method syntax?
- What is IQueryable?

**Вопрос на русском**  
Что такое LINQ и в чём разница между синтаксисом запросов и синтаксисом методов?

**Ответ на русском**  
LINQ (Language Integrated Query) — набор методов расширения и синтаксис запросов для работы с последовательностями: коллекциями в памяти, базами данных через EF Core, XML. Синтаксис запросов похож на SQL (`from p in payments where p.Amount > 100 select p`); синтаксис методов использует цепочки лямбд (`payments.Where(p => p.Amount > 100)`). Компилятор переводит синтаксис запросов в вызовы методов; синтаксис методов встречается чаще и полнее.

**Подсказка для запоминания**  
Синтаксис запросов компилируется в вызовы методов.

**Типичная ловушка**  
Думать, что синтаксис запросов быстрее.

**Уточняющие вопросы**
- Какие операторы есть только в синтаксисе методов?
- Что такое IQueryable?

### What is deferred execution and why can it be dangerous?

**English interview answer**  
Most LINQ operators (Where, Select, OrderBy) build a query that runs only when it is enumerated — by foreach, ToList, Count, First. If the source changes before enumeration, you get different results; if you enumerate twice, the work and side effects run twice — for example two API calls or DB queries. Materialize with ToList or ToArray when you need a stable snapshot.

**Memory cue**  
Query runs when enumerated, every time it is enumerated.

**Common trap**  
Enumerating an IEnumerable built from an API call twice and calling the API twice.

**Possible follow-up questions**
- Which operators execute immediately?
- What does ReSharper's "possible multiple enumeration" warning mean?

**Вопрос на русском**  
Что такое отложенное выполнение и чем оно может быть опасно?

**Ответ на русском**  
Большинство операторов LINQ (Where, Select, OrderBy) строят запрос, который выполняется только при перечислении: через foreach, ToList, Count, First. Если источник изменится до перечисления, результаты будут другими; если перечислить дважды, работа и побочные эффекты выполнятся дважды, например два вызова API или запроса к БД. Материализуйте через ToList или ToArray, когда нужен стабильный снимок.

**Подсказка для запоминания**  
Запрос выполняется при перечислении, и каждый раз при перечислении.

**Типичная ловушка**  
Перечислить IEnumerable, построенный из вызова API, дважды и вызвать API дважды.

**Уточняющие вопросы**
- Какие операторы выполняются сразу?
- Что означает предупреждение ReSharper «possible multiple enumeration»?

### What is the difference between Select and Where, and between Select and SelectMany?

**English interview answer**  
Where filters elements by a condition and keeps the same type. Select projects each element into something else — `payments.Select(p => p.Id)`. SelectMany flattens nested collections — from a list of orders, each with a list of items, `orders.SelectMany(o => o.Items)` gives one flat list of items.

**Memory cue**  
Where = filter. Select = transform. SelectMany = flatten.

**Common trap**  
Using Select for nested lists and getting IEnumerable<IEnumerable<T>>.

**Possible follow-up questions**
- How would you get all error messages from a list of responses?
- What is projection?

**Вопрос на русском**  
В чём разница между Select и Where, а также между Select и SelectMany?

**Ответ на русском**  
Where фильтрует элементы по условию и сохраняет тот же тип. Select проецирует каждый элемент во что-то другое: `payments.Select(p => p.Id)`. SelectMany разворачивает вложенные коллекции: из списка заказов, у каждого из которых есть список позиций, `orders.SelectMany(o => o.Items)` даёт один плоский список позиций.

**Подсказка для запоминания**  
Where = фильтр. Select = преобразование. SelectMany = разворачивание.

**Типичная ловушка**  
Использовать Select для вложенных списков и получить IEnumerable<IEnumerable<T>>.

**Уточняющие вопросы**
- Как получить все сообщения об ошибках из списка ответов?
- Что такое проекция?

### What is the difference between First, FirstOrDefault, Single and SingleOrDefault?

**English interview answer**  
First returns the first match and throws if there is none. FirstOrDefault returns the default (null or 0) if there is none. Single returns the only match and throws if there are zero or more than one. SingleOrDefault returns the default for zero and throws for more than one. In tests Single is valuable because it asserts uniqueness.

**Memory cue**  
First = at least one. Single = exactly one.

**Common trap**  
Using FirstOrDefault and then dereferencing null.

**Possible follow-up questions**
- Why is Single useful in API tests?
- What does FirstOrDefault return for an int list?

**Вопрос на русском**  
В чём разница между First, FirstOrDefault, Single и SingleOrDefault?

**Ответ на русском**  
First возвращает первое совпадение и бросает исключение, если его нет. FirstOrDefault возвращает значение по умолчанию (null или 0), если совпадений нет. Single возвращает единственное совпадение и бросает исключение, если совпадений ноль или больше одного. SingleOrDefault возвращает значение по умолчанию для нуля и бросает исключение для нескольких. В тестах Single ценен тем, что проверяет уникальность.

**Подсказка для запоминания**  
First = хотя бы один. Single = ровно один.

**Типичная ловушка**  
Использовать FirstOrDefault и потом разыменовать null.

**Уточняющие вопросы**
- Почему Single полезен в API-тестах?
- Что FirstOrDefault возвращает для списка int?

### What is the difference between Any, All and Count?

**English interview answer**  
Any returns true if at least one element matches and stops at the first match. All returns true if every element matches (and true for an empty sequence). Count counts all matching elements, enumerating the whole sequence. To check existence use Any, not `Count() > 0`.

**Memory cue**  
Any for existence, Count for numbers.

**Common trap**  
Forgetting that All() is true for an empty list, which hides empty API responses.

**Possible follow-up questions**
- How would you assert that every payment in a list is captured?
- Why might All be misleading?

**Вопрос на русском**  
В чём разница между Any, All и Count?

**Ответ на русском**  
Any возвращает true, если совпадает хотя бы один элемент, и останавливается на первом совпадении. All возвращает true, если совпадают все элементы (и true для пустой последовательности). Count считает все совпадающие элементы, перебирая всю последовательность. Для проверки существования используйте Any, а не `Count() > 0`.

**Подсказка для запоминания**  
Any для существования, Count для чисел.

**Типичная ловушка**  
Забыть, что All() истинно для пустого списка, и тем самым скрыть пустые ответы API.

**Уточняющие вопросы**
- Как проверить, что каждый платёж в списке списан?
- Почему All может вводить в заблуждение?

### How do OrderBy/ThenBy, GroupBy and Join work?

**English interview answer**  
OrderBy sorts by a key and ThenBy adds a secondary key for ties (calling OrderBy twice discards the first sort). GroupBy groups elements by a key into IGrouping<TKey, T> — useful for counting by status. Join matches elements from two sequences by keys, like an inner join in SQL; GroupJoin gives a left-join-like result.

**Memory cue**  
OrderBy + ThenBy. GroupBy → groups. Join = inner join.

**Common trap**  
Calling OrderBy twice instead of OrderBy + ThenBy.

**Possible follow-up questions**
- How do you count payments by status with LINQ?
- How do you do a left join in LINQ?

**Вопрос на русском**  
Как работают OrderBy/ThenBy, GroupBy и Join?

**Ответ на русском**  
OrderBy сортирует по ключу, а ThenBy добавляет вторичный ключ для равных значений (повторный вызов OrderBy отбрасывает первую сортировку). GroupBy группирует элементы по ключу в IGrouping<TKey, T>: полезно для подсчёта по статусам. Join сопоставляет элементы двух последовательностей по ключам, как внутреннее соединение в SQL; GroupJoin даёт результат, похожий на левое соединение.

**Подсказка для запоминания**  
OrderBy + ThenBy. GroupBy → группы. Join = внутреннее соединение.

**Типичная ловушка**  
Вызвать OrderBy дважды вместо OrderBy + ThenBy.

**Уточняющие вопросы**
- Как посчитать платежи по статусам с помощью LINQ?
- Как сделать левое соединение в LINQ?

### What are aggregation operators and what is yield return?

**English interview answer**  
Aggregation operators reduce a sequence to a value: Sum, Count, Min, Max, Average, Aggregate. `yield return` lets a method return an IEnumerable lazily, producing items one by one without building a whole list; the compiler generates a state machine. It is useful for streaming large data or generating test cases.

**Memory cue**  
Aggregate = reduce to one. yield = lazy generator.

**Common trap**  
Calling Max on an empty sequence of non-nullable numbers, which throws.

**Possible follow-up questions**
- How would you use yield for NUnit TestCaseSource?
- What happens if you never enumerate a yield method?

**Вопрос на русском**  
Что такое операторы агрегации и что такое `yield return`?

**Ответ на русском**  
Операторы агрегации сводят последовательность к значению: Sum, Count, Min, Max, Average, Aggregate. `yield return` позволяет методу лениво возвращать IEnumerable, выдавая элементы по одному, не строя весь список; компилятор генерирует конечный автомат. Это полезно для потоковой обработки больших данных или генерации тестовых случаев.

**Подсказка для запоминания**  
Aggregate = свести к одному. yield = ленивый генератор.

**Типичная ловушка**  
Вызвать Max на пустой последовательности ненулевых чисел: это бросает исключение.

**Уточняющие вопросы**
- Как использовать yield для NUnit TestCaseSource?
- Что произойдёт, если метод с yield ни разу не перечислить?

### What is the difference between Cast<T> and OfType<T>, and what is AsEnumerable used for?

**English interview answer**  
Cast<T> casts every element and throws if one cannot be cast. OfType<T> filters and returns only elements that are of type T. AsEnumerable switches from IQueryable (translated to SQL by EF Core) to in-memory LINQ, so the rest of the query runs in C# — useful for logic the database provider cannot translate, but it can load too much data.

**Memory cue**  
Cast = all or throw. OfType = filter by type.

**Common trap**  
Calling AsEnumerable too early and loading a whole table into memory.

**Possible follow-up questions**
- What is the difference between IQueryable and IEnumerable?
- Where can EF Core fail to translate LINQ?

**Вопрос на русском**  
В чём разница между Cast<T> и OfType<T> и для чего нужен AsEnumerable?

**Ответ на русском**  
Cast<T> приводит каждый элемент и бросает исключение, если какой-то привести нельзя. OfType<T> фильтрует и возвращает только элементы типа T. AsEnumerable переключает с IQueryable (который EF Core переводит в SQL) на LINQ в памяти, поэтому остальная часть запроса выполняется в C#: это полезно для логики, которую провайдер БД не может перевести, но может загрузить слишком много данных.

**Подсказка для запоминания**  
Cast = все или исключение. OfType = фильтр по типу.

**Типичная ловушка**  
Вызвать AsEnumerable слишком рано и загрузить в память всю таблицу.

**Уточняющие вопросы**
- В чём разница между IQueryable и IEnumerable?
- Где EF Core может не суметь перевести LINQ?

### When should you materialize with ToList and what are common LINQ mistakes in test code?

**English interview answer**  
Materialize when you enumerate more than once, need a stable snapshot, or want to run the query at a specific moment (for example before the data changes). Common mistakes: multiple enumeration, side effects inside Select, FirstOrDefault without a null check, Count() > 0 instead of Any(), OrderBy twice, and very long chained queries that are hard to debug.

**Memory cue**  
Enumerate once or materialize.

**Common trap**  
Putting API calls inside Select and executing them lazily at an unexpected moment.

**Possible follow-up questions**
- How would you debug a long LINQ chain?
- Does ToList hurt performance?

**Вопрос на русском**  
Когда стоит материализовать через ToList и какие частые ошибки LINQ встречаются в тестовом коде?

**Ответ на русском**  
Материализуйте, когда перечисляете больше одного раза, нужен стабильный снимок или запрос должен выполниться в конкретный момент (например, до изменения данных). Частые ошибки: многократное перечисление, побочные эффекты внутри Select, FirstOrDefault без проверки на null, `Count() > 0` вместо `Any()`, двойной OrderBy и очень длинные цепочки запросов, которые трудно отлаживать.

**Подсказка для запоминания**  
Перечислять один раз или материализовать.

**Типичная ловушка**  
Класть вызовы API внутрь Select и выполнять их лениво в неожиданный момент.

**Уточняющие вопросы**
- Как бы вы отлаживали длинную цепочку LINQ?
- Вредит ли ToList производительности?

### Why can LINQ hurt performance?

**English interview answer**  
LINQ adds delegate calls, iterator allocations and sometimes hidden repeated enumeration; nested Where/Contains on lists can become O(n²); with EF Core a bad query can load whole tables or cause N+1 queries. In test code this is rarely critical, but large data sets and repeated enumeration should be watched.

**Memory cue**  
Watch repeated enumeration and O(n²) lookups.

**Common trap**  
Optimizing LINQ in tests before measuring anything.

**Possible follow-up questions**
- How would you fix a Where + list.Contains O(n²) query?
- What is the N+1 problem?

**Вопрос на русском**  
Почему LINQ может вредить производительности?

**Ответ на русском**  
LINQ добавляет вызовы делегатов, аллокации итераторов и иногда скрытое повторное перечисление; вложенные Where/Contains по спискам могут стать O(n²); с EF Core плохой запрос может загрузить целые таблицы или породить запросы N+1. В тестовом коде это редко критично, но за большими наборами данных и повторным перечислением нужно следить.

**Подсказка для запоминания**  
Следить за повторным перечислением и поиском за O(n²).

**Типичная ловушка**  
Оптимизировать LINQ в тестах, ничего не измерив.

**Уточняющие вопросы**
- Как бы вы исправили запрос Where + list.Contains за O(n²)?
- Что такое проблема N+1?

## C# 05. Exceptions & IDisposable

**Tracks** csharp

### How does exception handling work in C# with try, catch and finally?

**English interview answer**  
Code that may fail goes into try; catch blocks handle specific exception types from most specific to most general, optionally with filters (`catch (HttpRequestException ex) when (ex.StatusCode == 503)`); finally always runs, whether an exception happened or not, and is used for cleanup. Unhandled exceptions bubble up the call stack.

**Memory cue**  
try → catch specific → finally always.

**Common trap**  
Catching Exception everywhere and swallowing it.

**Possible follow-up questions**
- What is an exception filter?
- When does finally not run?

**Вопрос на русском**  
Как работает обработка исключений в C# с try, catch и finally?

**Ответ на русском**  
Код, который может упасть, помещается в try; блоки catch обрабатывают конкретные типы исключений от самых специфичных к самым общим, при желании с фильтрами (`catch (HttpRequestException ex) when (ex.StatusCode == 503)`); finally выполняется всегда, было исключение или нет, и используется для очистки. Необработанные исключения поднимаются вверх по стеку вызовов.

**Подсказка для запоминания**  
try → catch конкретного → finally всегда.

**Типичная ловушка**  
Ловить Exception везде и проглатывать его.

**Уточняющие вопросы**
- Что такое фильтр исключений?
- Когда finally не выполняется?

### When should you throw an exception and why should exceptions not be used for normal control flow?

**English interview answer**  
Throw when a method cannot do what its name promises — invalid arguments, broken invariants, failed external calls. Do not use exceptions for expected outcomes like "item not found" in a search; use return values like TryGet, null or a result type. Exceptions are expensive and make the flow hard to read.

**Memory cue**  
Exceptional = throw. Expected = return value.

**Common trap**  
Using try/catch around element lookup as an if-statement.

**Possible follow-up questions**
- What is the TryParse pattern?
- When would a test helper throw?

**Вопрос на русском**  
Когда нужно бросать исключение и почему не стоит использовать исключения для обычного управления потоком?

**Ответ на русском**  
Бросайте исключение, когда метод не может сделать то, что обещает его имя: неверные аргументы, нарушенные инварианты, сбои внешних вызовов. Не используйте исключения для ожидаемых исходов вроде «элемент не найден» при поиске; используйте возвращаемые значения: TryGet, null или тип результата. Исключения дороги и затрудняют чтение потока.

**Подсказка для запоминания**  
Исключительное = бросаем. Ожидаемое = возвращаемое значение.

**Типичная ловушка**  
Использовать try/catch вокруг поиска элемента как оператор if.

**Уточняющие вопросы**
- Что такое паттерн TryParse?
- Когда хелпер в тестах должен бросать исключение?

### What is the difference between `throw` and `throw ex`, and how can a stack trace be lost?

**English interview answer**  
`throw;` rethrows the current exception and preserves the original stack trace. `throw ex;` resets the stack trace to the current line, so you lose where the error really happened. Stack traces are also lost when you wrap an exception without passing it as InnerException or when you log and throw a new one without the original.

**Memory cue**  
`throw;` keeps the trace. `throw ex;` loses it.

**Common trap**  
Writing `throw ex;` in framework code and debugging the wrong line.

**Possible follow-up questions**
- How do you wrap an exception correctly?
- What is ExceptionDispatchInfo?

**Вопрос на русском**  
В чём разница между `throw` и `throw ex` и как можно потерять стек-трейс?

**Ответ на русском**  
`throw;` пробрасывает текущее исключение заново и сохраняет исходный стек-трейс. `throw ex;` сбрасывает стек-трейс на текущую строку, поэтому вы теряете место, где ошибка произошла на самом деле. Стек-трейс также теряется, когда вы оборачиваете исключение, не передав его как InnerException, или логируете и бросаете новое без исходного.

**Подсказка для запоминания**  
`throw;` сохраняет трейс. `throw ex;` теряет его.

**Типичная ловушка**  
Писать `throw ex;` в коде фреймворка и отлаживать не ту строку.

**Уточняющие вопросы**
- Как правильно обернуть исключение?
- Что такое ExceptionDispatchInfo?

### What is the purpose of custom exceptions and how would you wrap low-level exceptions in framework code?

**English interview answer**  
Custom exceptions express domain meaning — `ElementNotInteractableAfterRetriesException`, `ApiContractException` — and carry extra context like URL, locator or response body. Framework code catches low-level exceptions where it can add useful context and rethrows a custom one with the original as InnerException, so the test report shows both what failed and why.

**Memory cue**  
Wrap with context, keep InnerException.

**Common trap**  
Wrapping and discarding the original exception.

**Possible follow-up questions**
- What context would you add to an API exception?
- When is a custom exception overkill?

**Вопрос на русском**  
Для чего нужны пользовательские исключения и как бы вы оборачивали низкоуровневые исключения в коде фреймворка?

**Ответ на русском**  
Пользовательские исключения выражают смысл предметной области (`ElementNotInteractableAfterRetriesException`, `ApiContractException`) и несут дополнительный контекст: URL, локатор или тело ответа. Код фреймворка ловит низкоуровневые исключения там, где может добавить полезный контекст, и пробрасывает пользовательское, передав исходное как InnerException, чтобы отчёт теста показывал и что упало, и почему.

**Подсказка для запоминания**  
Оборачивать с контекстом, сохранять InnerException.

**Типичная ловушка**  
Обернуть и потерять исходное исключение.

**Уточняющие вопросы**
- Какой контекст вы добавили бы в исключение API?
- Когда пользовательское исключение — перебор?

### When should test code catch exceptions, and when should it fail fast?

**English interview answer**  
Test code should mostly fail fast — let exceptions fail the test with a clear message. Catch only when the exception is the expected behaviour (assert with `Assert.Throws` or `Should().Throw`), when you add context and rethrow, or in cleanup so a teardown failure does not hide the original one. Never swallow exceptions silently.

**Memory cue**  
Fail fast; catch only to assert, enrich or clean up.

**Common trap**  
`try { ... } catch { }` in a test that then passes.

**Possible follow-up questions**
- How do you assert an async method throws?
- How do you avoid teardown errors hiding the real failure?

**Вопрос на русском**  
Когда тестовый код должен ловить исключения, а когда падать быстро?

**Ответ на русском**  
Тестовый код в основном должен падать быстро: пусть исключение провалит тест с понятным сообщением. Ловить стоит только когда исключение — ожидаемое поведение (проверка через `Assert.Throws` или `Should().Throw`), когда вы добавляете контекст и пробрасываете дальше или в очистке, чтобы сбой teardown не скрыл исходный. Никогда не глотайте исключения молча.

**Подсказка для запоминания**  
Падать быстро; ловить только чтобы проверить, обогатить или очистить.

**Типичная ловушка**  
`try { ... } catch { }` в тесте, который потом проходит.

**Уточняющие вопросы**
- Как проверить, что асинхронный метод бросает исключение?
- Как не дать ошибкам teardown скрыть настоящее падение?

### What are bad exception handling patterns in automation?

**English interview answer**  
Empty catch blocks, catching Exception and returning false, logging and continuing as if nothing happened, `throw ex;`, retrying on every exception including assertion failures, and putting try/catch around the whole test. They make tests pass when the product is broken or make failures impossible to debug.

**Memory cue**  
Swallowed exception = hidden bug.

**Common trap**  
Retrying assertion failures as if they were transient errors.

**Possible follow-up questions**
- How do you review exception handling in a PR?
- When is catching Exception acceptable?

**Вопрос на русском**  
Какие плохие паттерны обработки исключений встречаются в автоматизации?

**Ответ на русском**  
Пустые блоки catch, ловля Exception с возвратом false, логирование и продолжение, будто ничего не случилось, `throw ex;`, повтор при любом исключении, включая падения проверок, и try/catch вокруг всего теста. Из-за них тесты проходят, когда продукт сломан, или падения невозможно отладить.

**Подсказка для запоминания**  
Проглоченное исключение = скрытый баг.

**Типичная ловушка**  
Повторять падения проверок, как будто это временные ошибки.

**Уточняющие вопросы**
- Как проверять обработку исключений на ревью PR?
- Когда допустимо ловить Exception?

### What is the difference between business failure and technical failure in tests?

**English interview answer**  
A business failure means the product did something wrong — wrong amount, wrong status, a validation that should reject but accepted; it is a product bug. A technical failure means the test could not check the behaviour — timeout, environment down, locator not found, test data missing. Reports should separate them so the team reacts correctly.

**Memory cue**  
Wrong result = business. Could not check = technical.

**Common trap**  
Reporting technical failures as product bugs.

**Possible follow-up questions**
- How would you mark technical failures in NUnit?
- What is Assert.Inconclusive?

**Вопрос на русском**  
В чём разница между бизнес-падением и техническим падением в тестах?

**Ответ на русском**  
Бизнес-падение означает, что продукт сделал что-то неверно: неправильная сумма, неправильный статус, валидация, которая должна отклонить, но приняла; это баг продукта. Техническое падение означает, что тест не смог проверить поведение: таймаут, окружение недоступно, локатор не найден, нет тестовых данных. Отчёты должны разделять их, чтобы команда реагировала правильно.

**Подсказка для запоминания**  
Неверный результат = бизнес. Не смогли проверить = техническое.

**Типичная ловушка**  
Сообщать о технических падениях как о багах продукта.

**Уточняющие вопросы**
- Как отметить технические падения в NUnit?
- Что такое Assert.Inconclusive?

### What is IDisposable and why is it needed if there is a garbage collector?

**English interview answer**  
The GC frees managed memory, but not unmanaged or external resources — file handles, sockets, DB connections, browser processes — and it runs at an unpredictable time. IDisposable.Dispose releases these resources deterministically. In tests, WebDriver, Playwright browsers, HttpResponseMessage, streams and DB connections must be disposed, otherwise you leak processes and connections.

**Memory cue**  
GC = memory, later. Dispose = resources, now.

**Common trap**  
Not disposing WebDriver and ending with dozens of zombie chromedriver processes.

**Possible follow-up questions**
- What resources should usually be disposed?
- What happens if Dispose is called twice?

**Вопрос на русском**  
Что такое IDisposable и зачем он нужен, если есть сборщик мусора?

**Ответ на русском**  
GC освобождает управляемую память, но не неуправляемые или внешние ресурсы (файловые дескрипторы, сокеты, подключения к БД, процессы браузера) и срабатывает в непредсказуемое время. IDisposable.Dispose освобождает эти ресурсы детерминированно. В тестах WebDriver, браузеры Playwright, HttpResponseMessage, потоки и подключения к БД нужно освобождать, иначе вы теряете процессы и подключения.

**Подсказка для запоминания**  
GC = память, потом. Dispose = ресурсы, сейчас.

**Типичная ловушка**  
Не освобождать WebDriver и получить десятки зомби-процессов chromedriver.

**Уточняющие вопросы**
- Какие ресурсы обычно нужно освобождать?
- Что происходит, если вызвать Dispose дважды?

### What is the purpose of the using statement and `using var`?

**English interview answer**  
The using statement calls Dispose automatically at the end of the block, even if an exception is thrown — it compiles to try/finally. `using var x = ...;` (C# 8) disposes at the end of the enclosing scope without extra braces. `await using` does the same for IAsyncDisposable.

**Memory cue**  
using = try/finally + Dispose.

**Common trap**  
Returning an object from inside a using block that is already disposed.

**Possible follow-up questions**
- What is IAsyncDisposable?
- When would you dispose HttpClient?

**Вопрос на русском**  
Для чего нужен оператор using и `using var`?

**Ответ на русском**  
Оператор using автоматически вызывает Dispose в конце блока, даже если выброшено исключение: он компилируется в try/finally. `using var x = ...;` (C# 8) освобождает в конце охватывающей области без лишних скобок. `await using` делает то же для IAsyncDisposable.

**Подсказка для запоминания**  
using = try/finally + Dispose.

**Типичная ловушка**  
Вернуть объект изнутри блока using, который уже освобождён.

**Уточняющие вопросы**
- Что такое IAsyncDisposable?
- Когда бы вы освобождали HttpClient?

### What is the dispose pattern and the difference between a finalizer and Dispose?

**English interview answer**  
Dispose releases resources deterministically when the caller is done. A finalizer (~ClassName) is called by the GC before reclaiming the object, at an unpredictable time, as a safety net for unmanaged resources; it delays collection. The classic dispose pattern has `Dispose(bool disposing)`, calls `GC.SuppressFinalize(this)` in Dispose, and releases managed resources only when disposing is true. Most classes only wrap other disposables and need a simple Dispose without a finalizer.

**Memory cue**  
Dispose = now and explicit. Finalizer = later, safety net.

**Common trap**  
Adding finalizers to ordinary classes.

**Possible follow-up questions**
- What does GC.SuppressFinalize do?
- What is SafeHandle?

**Вопрос на русском**  
Что такое шаблон dispose и в чём разница между финализатором и Dispose?

**Ответ на русском**  
Dispose освобождает ресурсы детерминированно, когда вызывающий код закончил. Финализатор (`~ClassName`) вызывается сборщиком мусора перед удалением объекта в непредсказуемое время как страховка для неуправляемых ресурсов; он задерживает сборку. Классический шаблон dispose содержит `Dispose(bool disposing)`, вызывает `GC.SuppressFinalize(this)` в Dispose и освобождает управляемые ресурсы только при disposing = true. Большинству классов, которые просто оборачивают другие освобождаемые объекты, нужен простой Dispose без финализатора.

**Подсказка для запоминания**  
Dispose = сейчас и явно. Финализатор = потом, страховка.

**Типичная ловушка**  
Добавлять финализаторы в обычные классы.

**Уточняющие вопросы**
- Что делает GC.SuppressFinalize?
- Что такое SafeHandle?

### How would you handle cleanup in a failed UI test?

**English interview answer**  
Cleanup goes into teardown (`[TearDown]`, `IAsyncLifetime.DisposeAsync`, fixtures), which runs even if the test fails: first collect artifacts (screenshot, trace, logs), then close the browser or context, then delete test data via the API. Each step is protected so one failing cleanup step does not skip the others or hide the original test failure.

**Memory cue**  
Artifacts → close → delete data, each step guarded.

**Common trap**  
Closing the browser before taking the failure screenshot.

**Possible follow-up questions**
- How do you know in teardown that the test failed?
- What if data deletion fails?

**Вопрос на русском**  
Как бы вы организовали очистку при упавшем UI-тесте?

**Ответ на русском**  
Очистка идёт в teardown (`[TearDown]`, `IAsyncLifetime.DisposeAsync`, фикстуры), который выполняется, даже если тест упал: сначала собрать артефакты (скриншот, трассировка, логи), затем закрыть браузер или контекст, затем удалить тестовые данные через API. Каждый шаг защищён, чтобы сбой одного шага очистки не пропустил остальные и не скрыл исходное падение теста.

**Подсказка для запоминания**  
Артефакты → закрыть → удалить данные, каждый шаг под защитой.

**Типичная ловушка**  
Закрыть браузер до снятия скриншота падения.

**Уточняющие вопросы**
- Как в teardown узнать, что тест упал?
- Что, если удаление данных не удалось?

## C# 06. Delegates, Lambdas, Events

**Tracks** csharp

### What is a delegate in C# and how is it different from a method?

**English interview answer**  
A delegate is a type-safe reference to a method with a specific signature; you can store it in a variable, pass it as a parameter and invoke it later. A method is the code itself; a delegate is an object pointing to one or more methods. Delegates enable callbacks, strategies and events — for example passing a condition into a wait helper.

**Memory cue**  
Delegate = method in a variable.

**Common trap**  
Thinking delegates are only for events.

**Possible follow-up questions**
- How would you pass a wait condition as a delegate?
- What is a multicast delegate?

**Вопрос на русском**  
Что такое делегат в C# и чем он отличается от метода?

**Ответ на русском**  
Делегат — типобезопасная ссылка на метод с определённой сигнатурой; его можно хранить в переменной, передавать как параметр и вызывать позже. Метод — это сам код; делегат — объект, указывающий на один или несколько методов. Делегаты обеспечивают обратные вызовы, стратегии и события, например передачу условия в хелпер ожидания.

**Подсказка для запоминания**  
Делегат = метод в переменной.

**Типичная ловушка**  
Думать, что делегаты нужны только для событий.

**Уточняющие вопросы**
- Как передать условие ожидания как делегат?
- Что такое multicast-делегат?

### What are Func, Action and Predicate?

**English interview answer**  
They are built-in generic delegate types. `Action<T1..>` takes parameters and returns nothing. `Func<T1.., TResult>` takes parameters and returns a result — the last type argument is the return type. `Predicate<T>` takes one argument and returns bool, equivalent to `Func<T, bool>`. Example: `WaitUntil(Func<bool> condition, TimeSpan timeout)`.

**Memory cue**  
Action = void. Func = returns (last type). Predicate = bool.

**Common trap**  
Forgetting that the last generic argument of Func is the return type.

**Possible follow-up questions**
- Write a signature for a retry helper using Func.
- Why does LINQ use Func instead of Predicate?

**Вопрос на русском**  
Что такое Func, Action и Predicate?

**Ответ на русском**  
Это встроенные generic-типы делегатов. `Action<T1..>` принимает параметры и ничего не возвращает. `Func<T1.., TResult>` принимает параметры и возвращает результат: последний аргумент типа — возвращаемый тип. `Predicate<T>` принимает один аргумент и возвращает bool, это эквивалент `Func<T, bool>`. Пример: `WaitUntil(Func<bool> condition, TimeSpan timeout)`.

**Подсказка для запоминания**  
Action = void. Func = возвращает (последний тип). Predicate = bool.

**Типичная ловушка**  
Забыть, что последний generic-аргумент Func — это возвращаемый тип.

**Уточняющие вопросы**
- Напишите сигнатуру хелпера повторов с Func.
- Почему LINQ использует Func, а не Predicate?

### What is a lambda expression and what is a closure?

**English interview answer**  
A lambda is an inline anonymous function: `x => x.Amount > 100`. A closure happens when a lambda captures variables from the surrounding scope — the compiler moves them into a hidden class so the lambda can use them later. Captured variables are shared, not copied, so changing them after creating the lambda changes what the lambda sees.

**Memory cue**  
Lambda = inline function. Closure = captures variables by reference.

**Common trap**  
Capturing a loop variable or shared state and being surprised later.

**Possible follow-up questions**
- What does the compiler generate for a closure?
- How can closures cause memory leaks?

**Вопрос на русском**  
Что такое лямбда-выражение и что такое замыкание (closure)?

**Ответ на русском**  
Лямбда — встроенная анонимная функция: `x => x.Amount > 100`. Замыкание возникает, когда лямбда захватывает переменные из окружающей области: компилятор переносит их в скрытый класс, чтобы лямбда могла использовать их позже. Захваченные переменные разделяются, а не копируются, поэтому если изменить их после создания лямбды, лямбда увидит изменение.

**Подсказка для запоминания**  
Лямбда = встроенная функция. Замыкание = захват переменных по ссылке.

**Типичная ловушка**  
Захватить переменную цикла или общее состояние и позже удивиться.

**Уточняющие вопросы**
- Что компилятор генерирует для замыкания?
- Как замыкания могут вызвать утечки памяти?

### What are common mistakes with lambdas and variable capture?

**English interview answer**  
Capturing a variable that changes later (for example a counter or a shared test context), capturing large objects and keeping them alive longer than expected, async lambdas passed to Action (becoming async void), and heavy logic inside lambdas that is hard to debug. In old C# versions, capturing the `for` loop variable was a classic bug; `foreach` was fixed in C# 5.

**Memory cue**  
Captured = shared. async lambda into Action = async void.

**Common trap**  
Passing an async lambda to a method that expects Action.

**Possible follow-up questions**
- How do you safely capture a loop variable in a `for` loop?
- What is a static lambda?

**Вопрос на русском**  
Какие частые ошибки бывают с лямбдами и захватом переменных?

**Ответ на русском**  
Захват переменной, которая позже меняется (например, счётчика или общего тестового контекста), захват больших объектов, из-за чего они живут дольше ожидаемого, асинхронные лямбды, переданные в Action (они становятся async void), и тяжёлая логика внутри лямбд, которую трудно отлаживать. В старых версиях C# захват переменной цикла `for` был классической ошибкой; для `foreach` это исправили в C# 5.

**Подсказка для запоминания**  
Захваченное = разделяемое. async-лямбда в Action = async void.

**Типичная ловушка**  
Передать async-лямбду в метод, ожидающий Action.

**Уточняющие вопросы**
- Как безопасно захватить переменную цикла `for`?
- Что такое статическая лямбда?

### What is an event and how is it different from a delegate field?

**English interview answer**  
An event is a delegate-based publish/subscribe mechanism with restrictions: outside the class, code can only subscribe (+=) or unsubscribe (-=); only the owning class can raise it or reset it. A public delegate field could be invoked or overwritten by anyone. The standard pattern uses `EventHandler<TEventArgs>` with sender and event args.

**Memory cue**  
Event = delegate with guard rails.

**Common trap**  
Exposing a public Action field instead of an event.

**Possible follow-up questions**
- What is EventHandler<T>?
- How would you raise an event safely?

**Вопрос на русском**  
Что такое событие (event) и чем оно отличается от поля-делегата?

**Ответ на русском**  
Событие — механизм публикации и подписки на основе делегата с ограничениями: снаружи класса можно только подписаться (`+=`) или отписаться (`-=`); поднять событие или сбросить его может только класс-владелец. Публичное поле-делегат может быть вызвано или перезаписано кем угодно. Стандартный шаблон использует `EventHandler<TEventArgs>` с sender и аргументами события.

**Подсказка для запоминания**  
Событие = делегат с ограждениями.

**Типичная ловушка**  
Открыть публичное поле Action вместо события.

**Уточняющие вопросы**
- Что такое EventHandler<T>?
- Как безопасно поднять событие?

### How can event subscriptions cause memory leaks?

**English interview answer**  
The publisher's event keeps references to subscribers' handlers. If a long-lived publisher (static service, singleton) has subscribers that never unsubscribe, those subscribers cannot be garbage-collected. In a test framework this happens with static listeners subscribing per test. Fix it by unsubscribing in Dispose or teardown, or by using weak events.

**Memory cue**  
Long-lived publisher + no unsubscribe = leak.

**Common trap**  
Subscribing in every test to a static event and never unsubscribing.

**Possible follow-up questions**
- How do you detect such a leak?
- What is a weak event?

**Вопрос на русском**  
Как подписки на события могут вызывать утечки памяти?

**Ответ на русском**  
Событие издателя хранит ссылки на обработчики подписчиков. Если у долгоживущего издателя (статический сервис, singleton) есть подписчики, которые никогда не отписываются, эти подписчики не могут быть собраны сборщиком мусора. В тестовом фреймворке так бывает, когда статические слушатели подписываются на каждый тест. Исправление: отписываться в Dispose или teardown либо использовать слабые события.

**Подсказка для запоминания**  
Долгоживущий издатель + нет отписки = утечка.

**Типичная ловушка**  
Подписываться в каждом тесте на статическое событие и никогда не отписываться.

**Уточняющие вопросы**
- Как обнаружить такую утечку?
- Что такое слабое событие (weak event)?

### What are multicast delegates and how does the invocation list work?

**English interview answer**  
A delegate can hold several methods; += adds to its invocation list and -= removes. Invoking it calls all methods in order. If it returns a value, you get only the last method's result; if one handler throws, the remaining handlers are not called unless you iterate GetInvocationList and call each one with its own try/catch.

**Memory cue**  
+= adds, -= removes, last result wins.

**Common trap**  
Assuming you get results from all handlers.

**Possible follow-up questions**
- How would you call every handler even if one throws?
- Are delegates immutable?

**Вопрос на русском**  
Что такое multicast-делегаты и как работает список вызова?

**Ответ на русском**  
Делегат может хранить несколько методов; `+=` добавляет в список вызова, `-=` удаляет. При вызове он вызывает все методы по порядку. Если он возвращает значение, вы получите только результат последнего метода; если один обработчик бросает исключение, остальные не вызываются, пока вы не переберёте GetInvocationList и не вызовете каждый в своём try/catch.

**Подсказка для запоминания**  
+= добавляет, -= удаляет, побеждает последний результат.

**Типичная ловушка**  
Считать, что вы получите результаты всех обработчиков.

**Уточняющие вопросы**
- Как вызвать все обработчики, даже если один бросает исключение?
- Неизменяемы ли делегаты?

### When would you use delegates and events in automation code?

**English interview answer**  
Delegates: passing conditions to wait or retry helpers, strategies for data generation, custom assertions, configuring builders with `Action<T>`. Events: framework lifecycle notifications — test started, step finished, request sent — so reporters, loggers and screenshot services can subscribe without the core knowing about them.

**Memory cue**  
Delegate = pass behaviour. Event = notify listeners.

**Common trap**  
Building a custom event system when the test framework already has hooks.

**Possible follow-up questions**
- Show a builder that takes Action<T> for overrides.
- How would a reporter subscribe to HTTP calls?

**Вопрос на русском**  
Когда в коде автоматизации использовать делегаты и события?

**Ответ на русском**  
Делегаты: передача условий в хелперы ожидания и повторов, стратегии генерации данных, собственные проверки, настройка билдеров через `Action<T>`. События: уведомления жизненного цикла фреймворка (тест начался, шаг закончился, запрос отправлен), чтобы репортёры, логгеры и сервисы скриншотов могли подписываться, а ядро о них не знало.

**Подсказка для запоминания**  
Делегат = передать поведение. Событие = уведомить слушателей.

**Типичная ловушка**  
Строить собственную систему событий, когда у тестового фреймворка уже есть хуки.

**Уточняющие вопросы**
- Покажите билдер, принимающий Action<T> для переопределений.
- Как репортёр подпишется на HTTP-вызовы?

## C# 07. Async / Await / Task

**Tracks** csharp

### What is async/await and what does await actually do?

**English interview answer**  
async/await is the task-based model for non-blocking asynchronous code. When execution hits `await` on an incomplete Task, the method returns to its caller, the current thread is freed, and the rest of the method is registered as a continuation that runs when the task completes. The compiler turns the method into a state machine. The code reads sequentially but does not block threads while waiting for I/O.

**Memory cue**  
await = pause the method, free the thread, resume later.

**Common trap**  
Saying await creates a new thread.

**Possible follow-up questions**
- What happens if the task is already completed?
- What does the compiler generate?

**Вопрос на русском**  
Что такое async/await и что на самом деле делает await?

**Ответ на русском**  
async/await — модель на основе задач для неблокирующего асинхронного кода. Когда выполнение доходит до `await` на незавершённой Task, метод возвращается вызывающему, текущий поток освобождается, а остаток метода регистрируется как продолжение, которое выполнится после завершения задачи. Компилятор превращает метод в конечный автомат. Код читается последовательно, но не блокирует потоки при ожидании ввода-вывода.

**Подсказка для запоминания**  
await = приостановить метод, освободить поток, продолжить позже.

**Типичная ловушка**  
Говорить, что await создаёт новый поток.

**Уточняющие вопросы**
- Что произойдёт, если задача уже завершена?
- Что генерирует компилятор?

### What happens to the thread when await is hit?

**English interview answer**  
The thread is not blocked — it returns to the caller and then to the thread pool (or the UI loop) and can do other work. When the awaited operation finishes, the continuation runs on a captured synchronization context if one exists, otherwise on any thread pool thread. So code after await may run on a different thread than code before it.

**Memory cue**  
No thread is waiting during I/O.

**Common trap**  
Using thread-static state and expecting it to be the same after await.

**Possible follow-up questions**
- What is SynchronizationContext?
- Why use AsyncLocal instead of ThreadStatic?

**Вопрос на русском**  
Что происходит с потоком, когда встречается await?

**Ответ на русском**  
Поток не блокируется: он возвращается вызывающему, затем в пул потоков (или цикл UI) и может выполнять другую работу. Когда ожидаемая операция завершается, продолжение выполняется в захваченном контексте синхронизации, если он есть, иначе в любом потоке пула. Поэтому код после await может выполниться в другом потоке, чем код до него.

**Подсказка для запоминания**  
Во время ввода-вывода ни один поток не ждёт.

**Типичная ловушка**  
Использовать thread-static состояние и ожидать, что после await оно то же.

**Уточняющие вопросы**
- Что такое SynchronizationContext?
- Почему использовать AsyncLocal вместо ThreadStatic?

### What is the difference between synchronous and asynchronous code, and CPU-bound versus I/O-bound work?

**English interview answer**  
Synchronous code blocks the thread until the operation finishes; asynchronous code lets the thread do other work while waiting. I/O-bound work (HTTP calls, DB, files) benefits most from async/await because nothing needs to run while waiting. CPU-bound work (heavy calculations) needs a thread to execute; you can offload it with Task.Run or parallelize, but async alone does not make it faster.

**Memory cue**  
I/O-bound → async/await. CPU-bound → Task.Run / parallel.

**Common trap**  
Wrapping an I/O call in Task.Run "to make it async".

**Possible follow-up questions**
- Is an HTTP call I/O-bound?
- Where is Task.Run useful in tests?

**Вопрос на русском**  
В чём разница между синхронным и асинхронным кодом и между CPU-bound и I/O-bound работой?

**Ответ на русском**  
Синхронный код блокирует поток, пока операция не завершится; асинхронный позволяет потоку заниматься другой работой, пока он ждёт. I/O-bound работа (HTTP-вызовы, БД, файлы) выигрывает от async/await больше всего, потому что пока идёт ожидание, ничего выполнять не нужно. CPU-bound работе (тяжёлые вычисления) нужен поток; её можно вынести через Task.Run или распараллелить, но одно async не сделает её быстрее.

**Подсказка для запоминания**  
I/O-bound → async/await. CPU-bound → Task.Run / параллелизм.

**Типичная ловушка**  
Оборачивать I/O-вызов в Task.Run, чтобы «сделать его асинхронным».

**Уточняющие вопросы**
- Является ли HTTP-вызов I/O-bound?
- Где Task.Run полезен в тестах?

### What is the difference between Task, Task<T>, ValueTask and async void?

**English interview answer**  
Task represents an asynchronous operation without a result; Task<T> with a result. ValueTask<T> avoids an allocation when the result is often available synchronously, but it must be awaited only once. async void cannot be awaited, exceptions from it crash the process or are lost, and test frameworks cannot know when it finishes; it is only for event handlers.

**Memory cue**  
Task / Task<T> by default. async void only for events.

**Common trap**  
Writing `async void` test methods.

**Possible follow-up questions**
- Why do test frameworks fail with async void?
- When is ValueTask worth it?

**Вопрос на русском**  
В чём разница между Task, Task<T>, ValueTask и async void?

**Ответ на русском**  
Task представляет асинхронную операцию без результата; Task<T> — с результатом. ValueTask<T> избегает аллокации, когда результат часто доступен синхронно, но его можно ожидать только один раз. async void нельзя ожидать, исключения из него роняют процесс или теряются, а тестовые фреймворки не знают, когда он завершится; он нужен только для обработчиков событий.

**Подсказка для запоминания**  
По умолчанию Task / Task<T>. async void только для событий.

**Типичная ловушка**  
Писать тестовые методы `async void`.

**Уточняющие вопросы**
- Почему тестовые фреймворки падают с async void?
- Когда ValueTask стоит использовать?

### What happens if you forget to await a task?

**English interview answer**  
The method continues without waiting, so the operation may still be running when the test asserts or finishes; exceptions from it are not observed and get lost; and cleanup can run before the operation completes. The compiler warns (CS4014). In tests this creates false passes and random failures in other tests.

**Memory cue**  
Not awaited = not finished, not observed.

**Common trap**  
Ignoring the CS4014 warning.

**Possible follow-up questions**
- How do you make forgotten awaits a build error?
- What is fire-and-forget and when is it acceptable?

**Вопрос на русском**  
Что произойдёт, если забыть сделать await для задачи?

**Ответ на русском**  
Метод продолжит выполнение, не дожидаясь, поэтому операция может ещё идти, когда тест делает проверку или завершается; исключения из неё не наблюдаются и теряются; а очистка может выполниться раньше, чем операция завершится. Компилятор предупреждает (CS4014). В тестах это даёт ложные успехи и случайные падения в других тестах.

**Подсказка для запоминания**  
Нет await = не закончено и не наблюдается.

**Типичная ловушка**  
Игнорировать предупреждение CS4014.

**Уточняющие вопросы**
- Как сделать забытые await ошибкой сборки?
- Что такое fire-and-forget и когда это допустимо?

### What are Task.WhenAll and Task.WhenAny used for?

**English interview answer**  
WhenAll starts waiting for several tasks and completes when all complete — useful for running independent API setup calls concurrently. If several fail, `await` throws the first exception, while the task's Exception property holds all of them. WhenAny completes when the first task completes — useful for timeouts or "first response wins"; the other tasks keep running unless you cancel them.

**Memory cue**  
WhenAll = all done. WhenAny = first done.

**Common trap**  
Using WhenAny for a timeout and forgetting to cancel the remaining task.

**Possible follow-up questions**
- How do you get all exceptions from WhenAll?
- How would you limit concurrency of 100 calls?

**Вопрос на русском**  
Для чего нужны Task.WhenAll и Task.WhenAny?

**Ответ на русском**  
WhenAll начинает ожидать несколько задач и завершается, когда завершены все; полезно для одновременного выполнения независимых API-вызовов подготовки. Если упало несколько, `await` бросает первое исключение, а свойство Exception задачи хранит все. WhenAny завершается, когда завершилась первая задача; полезно для таймаутов или «побеждает первый ответ»; остальные задачи продолжают работать, пока вы их не отмените.

**Подсказка для запоминания**  
WhenAll = все завершились. WhenAny = завершилась первая.

**Типичная ловушка**  
Использовать WhenAny для таймаута и забыть отменить оставшуюся задачу.

**Уточняющие вопросы**
- Как получить все исключения из WhenAll?
- Как ограничить параллелизм 100 вызовов?

### How are exceptions handled in async methods?

**English interview answer**  
An exception thrown in an async method is stored in the returned Task and rethrown when the task is awaited, so normal try/catch around await works. If the task is never awaited, the exception is unobserved. `.Result` and `.Wait()` wrap exceptions in AggregateException, while await unwraps the first one.

**Memory cue**  
await rethrows; .Result wraps in AggregateException.

**Common trap**  
Expecting try/catch around a call without await to catch the exception.

**Possible follow-up questions**
- What is AggregateException?
- How do you assert an async exception in NUnit?

**Вопрос на русском**  
Как обрабатываются исключения в асинхронных методах?

**Ответ на русском**  
Исключение, брошенное в async-методе, сохраняется в возвращаемой Task и пробрасывается снова при ожидании задачи, поэтому обычный try/catch вокруг await работает. Если задачу никогда не ожидают, исключение остаётся ненаблюдаемым. `.Result` и `.Wait()` оборачивают исключения в AggregateException, а await разворачивает первое.

**Подсказка для запоминания**  
await пробрасывает; .Result оборачивает в AggregateException.

**Типичная ловушка**  
Ожидать, что try/catch вокруг вызова без await поймает исключение.

**Уточняющие вопросы**
- Что такое AggregateException?
- Как проверить асинхронное исключение в NUnit?

### What is a deadlock in async code and what mistakes happen with .Result and .Wait()?

**English interview answer**  
Blocking on async code with .Result or .Wait() in an environment with a single-threaded synchronization context (old ASP.NET, WinForms, WPF, some test runners) can deadlock: the thread waits for the task, and the task's continuation waits for that same thread. Even without a context, blocking wastes threads and can starve the pool. The fix is "async all the way" — await instead of blocking.

**Memory cue**  
Async all the way. Never .Result in async code.

**Common trap**  
Using .Result in a test helper because "it is simpler".

**Possible follow-up questions**
- Why does ASP.NET Core not deadlock in the same way?
- What is thread pool starvation?

**Вопрос на русском**  
Что такое взаимная блокировка в асинхронном коде и какие ошибки бывают с .Result и .Wait()?

**Ответ на русском**  
Блокирование асинхронного кода через .Result или .Wait() в окружении с однопоточным контекстом синхронизации (старый ASP.NET, WinForms, WPF, некоторые раннеры тестов) может привести к взаимной блокировке: поток ждёт задачу, а продолжение задачи ждёт тот же поток. Даже без контекста блокировка тратит потоки и может «голодом» истощить пул. Решение — «async до конца»: await вместо блокировки.

**Подсказка для запоминания**  
Async до конца. Никогда .Result в асинхронном коде.

**Типичная ловушка**  
Использовать .Result в тестовом хелпере, потому что «так проще».

**Уточняющие вопросы**
- Почему ASP.NET Core не блокируется так же?
- Что такое голодание пула потоков (thread pool starvation)?

### What is ConfigureAwait(false)?

**English interview answer**  
ConfigureAwait(false) tells await not to resume on the captured synchronization context, so the continuation can run on any thread pool thread. In libraries it avoids deadlocks and context overhead. In ASP.NET Core and most test code there is no special synchronization context, so it matters mainly for shared libraries; in UI apps you must not use it if the continuation touches UI elements.

**Memory cue**  
ConfigureAwait(false) = do not come back to the context.

**Common trap**  
Thinking it makes code run in parallel.

**Possible follow-up questions**
- When must you not use it?
- Does it matter in xUnit tests?

**Вопрос на русском**  
Что такое ConfigureAwait(false)?

**Ответ на русском**  
ConfigureAwait(false) говорит await не возобновляться в захваченном контексте синхронизации, поэтому продолжение может выполниться в любом потоке пула. В библиотеках это избегает взаимных блокировок и накладных расходов контекста. В ASP.NET Core и большинстве тестового кода особого контекста синхронизации нет, так что это важно в основном для общих библиотек; в UI-приложениях его нельзя использовать, если продолжение обращается к элементам UI.

**Подсказка для запоминания**  
ConfigureAwait(false) = не возвращаться в контекст.

**Типичная ловушка**  
Думать, что он заставляет код выполняться параллельно.

**Уточняющие вопросы**
- Когда его нельзя использовать?
- Важен ли он в тестах xUnit?

### When should you use Task.Run and when should you avoid it?

**English interview answer**  
Use Task.Run to move CPU-bound work off a UI thread or to run several CPU-heavy operations in parallel. Avoid it for I/O-bound operations that are already async (HttpClient, DB), and in ASP.NET Core request handling, where it only switches threads and adds overhead. Never use `Task.Run(...).Result` to "make async code sync".

**Memory cue**  
CPU work → Task.Run. I/O → just await.

**Common trap**  
Wrapping HttpClient calls in Task.Run.

**Possible follow-up questions**
- How would you run 10 CPU-heavy data generators in parallel?
- What does Task.Run return?

**Вопрос на русском**  
Когда использовать Task.Run, а когда избегать?

**Ответ на русском**  
Task.Run используют, чтобы вынести CPU-bound работу из UI-потока или выполнять несколько тяжёлых по CPU операций параллельно. Его избегают для I/O-bound операций, которые уже асинхронны (HttpClient, БД), и при обработке запросов в ASP.NET Core, где он лишь переключает потоки и добавляет накладные расходы. Никогда не используйте `Task.Run(...).Result`, чтобы «сделать асинхронный код синхронным».

**Подсказка для запоминания**  
CPU-работа → Task.Run. I/O → просто await.

**Типичная ловушка**  
Оборачивать вызовы HttpClient в Task.Run.

**Уточняющие вопросы**
- Как запустить параллельно 10 тяжёлых по CPU генераторов данных?
- Что возвращает Task.Run?

### What is CancellationToken and how should cooperative cancellation be implemented?

**English interview answer**  
A CancellationToken is a signal from a CancellationTokenSource that work should stop. Cancellation is cooperative: methods accept the token, pass it to async APIs (HttpClient, DB) and check `token.ThrowIfCancellationRequested()` in loops. When cancelled, they throw OperationCanceledException, which callers treat as cancellation, not failure. Timeouts are often implemented with `CancellationTokenSource(TimeSpan)` or CancelAfter.

**Memory cue**  
Accept the token, pass it down, check it in loops.

**Common trap**  
Accepting a token and never passing it to the HTTP call.

**Possible follow-up questions**
- How do you implement a polling helper with timeout?
- Timeout vs cancellation — what is the difference?

**Вопрос на русском**  
Что такое CancellationToken и как реализовать кооперативную отмену?

**Ответ на русском**  
CancellationToken — сигнал от CancellationTokenSource о том, что работу нужно остановить. Отмена кооперативная: методы принимают токен, передают его в асинхронные API (HttpClient, БД) и проверяют `token.ThrowIfCancellationRequested()` в циклах. При отмене они бросают OperationCanceledException, которое вызывающий код воспринимает как отмену, а не сбой. Таймауты часто реализуют через `CancellationTokenSource(TimeSpan)` или CancelAfter.

**Подсказка для запоминания**  
Принять токен, передать вниз, проверять в циклах.

**Типичная ловушка**  
Принять токен и никогда не передавать его в HTTP-вызов.

**Уточняющие вопросы**
- Как реализовать хелпер опроса с таймаутом?
- Таймаут и отмена: в чём разница?

### What is the difference between timeout and cancellation?

**English interview answer**  
Cancellation is a general request to stop, from any source — user action, shutdown, another task finishing first. A timeout is one specific reason to cancel: time ran out. In .NET timeouts are often implemented as cancellation, so you need to distinguish them in error messages — HttpClient throws TaskCanceledException on its timeout, which is confusing in test logs.

**Memory cue**  
Timeout is one reason for cancellation.

**Common trap**  
Reporting "task was cancelled" without saying it was an HttpClient timeout.

**Possible follow-up questions**
- How do you tell an HttpClient timeout from a user cancellation?
- What is the default HttpClient timeout?

**Вопрос на русском**  
В чём разница между таймаутом и отменой?

**Ответ на русском**  
Отмена — общий запрос остановиться из любого источника: действие пользователя, завершение работы, другая задача, закончившаяся первой. Таймаут — одна конкретная причина отмены: время вышло. В .NET таймауты часто реализуют как отмену, поэтому в сообщениях об ошибках их нужно различать: HttpClient при своём таймауте бросает TaskCanceledException, что сбивает с толку в логах тестов.

**Подсказка для запоминания**  
Таймаут — одна из причин отмены.

**Типичная ловушка**  
Сообщать «задача отменена», не сказав, что это был таймаут HttpClient.

**Уточняющие вопросы**
- Как отличить таймаут HttpClient от отмены пользователем?
- Каков таймаут HttpClient по умолчанию?

### How is async used in API and UI automation, and what are common anti-patterns?

**English interview answer**  
HttpClient, Playwright for .NET and most DB clients are async, so tests and helpers should be `async Task` all the way. Anti-patterns: async void tests, .Result or .Wait(), forgotten awaits, Task.Run around I/O, Thread.Sleep instead of `await Task.Delay` or proper polling, not passing cancellation tokens, and running unbounded parallel tasks against an environment.

**Memory cue**  
async Task all the way; no .Result, no async void, no sleep.

**Common trap**  
Mixing sync wrappers over async APIs in a framework.

**Possible follow-up questions**
- How would you review async test code?
- How do you limit parallel async calls (SemaphoreSlim, Parallel.ForEachAsync)?

**Вопрос на русском**  
Как async используется в автоматизации API и UI и какие частые антипаттерны?

**Ответ на русском**  
HttpClient, Playwright для .NET и большинство клиентов БД асинхронны, поэтому тесты и хелперы должны быть `async Task` до конца. Антипаттерны: тесты `async void`, `.Result` или `.Wait()`, забытые await, Task.Run вокруг I/O, `Thread.Sleep` вместо `await Task.Delay` или нормального опроса, непередача токенов отмены и запуск неограниченного числа параллельных задач против окружения.

**Подсказка для запоминания**  
async Task до конца; без .Result, без async void, без sleep.

**Типичная ловушка**  
Смешивать синхронные обёртки над асинхронными API во фреймворке.

**Уточняющие вопросы**
- Как бы вы проводили ревью асинхронного тестового кода?
- Как ограничить параллельные асинхронные вызовы (SemaphoreSlim, Parallel.ForEachAsync)?

## C# 08. Threading & Synchronization

**Tracks** csharp

### What is the difference between Task, Thread and ThreadPool?

**English interview answer**  
A Thread is an OS thread with its own stack — expensive to create. The ThreadPool keeps reusable worker threads for short work items. A Task is a higher-level representation of an asynchronous operation; it may run on a thread pool thread, or represent I/O with no thread at all. In modern code you use Tasks and rarely create Threads directly.

**Memory cue**  
Thread = OS worker. Pool = reused workers. Task = operation.

**Common trap**  
Saying every Task is a new thread.

**Possible follow-up questions**
- When would you create a Thread manually?
- What is thread pool starvation?

**Вопрос на русском**  
В чём разница между Task, Thread и ThreadPool?

**Ответ на русском**  
Thread — поток ОС со своим стеком, дорогой в создании. ThreadPool хранит переиспользуемые рабочие потоки для коротких задач. Task — высокоуровневое представление асинхронной операции; она может выполняться в потоке пула или представлять ввод-вывод вообще без потока. В современном коде используют Task и редко создают Thread напрямую.

**Подсказка для запоминания**  
Thread = рабочий поток ОС. Pool = переиспользуемые потоки. Task = операция.

**Типичная ловушка**  
Говорить, что каждая Task — это новый поток.

**Уточняющие вопросы**
- Когда вы создали бы Thread вручную?
- Что такое голодание пула потоков?

### What is `lock` and when would you use it?

**English interview answer**  
`lock (obj) { ... }` ensures only one thread at a time executes the block for that lock object; it is based on Monitor. Use it to protect short critical sections over shared mutable state — like adding to a shared results list. Lock on a private readonly object, not on `this` or a string, keep the block short, and never await inside a lock (the compiler forbids it).

**Memory cue**  
Private lock object, short block, no await inside.

**Common trap**  
Locking on `this`, a type or a string.

**Possible follow-up questions**
- Why can you not await inside a lock?
- What is Monitor.TryEnter?

**Вопрос на русском**  
Что такое `lock` и когда его использовать?

**Ответ на русском**  
`lock (obj) { ... }` гарантирует, что блок для этого объекта блокировки выполняет только один поток одновременно; в основе лежит Monitor. Его используют для защиты коротких критических секций над общим изменяемым состоянием, например при добавлении в общий список результатов. Блокируйтесь на приватном readonly-объекте, а не на `this` или строке, держите блок коротким и никогда не делайте await внутри lock (компилятор это запрещает).

**Подсказка для запоминания**  
Приватный объект блокировки, короткий блок, без await внутри.

**Типичная ловушка**  
Блокироваться на `this`, типе или строке.

**Уточняющие вопросы**
- Почему нельзя делать await внутри lock?
- Что такое Monitor.TryEnter?

### What is the difference between lock and SemaphoreSlim, and why is SemaphoreSlim useful in async code?

**English interview answer**  
lock allows one thread at a time and cannot be used with await. SemaphoreSlim allows up to N concurrent entries and has WaitAsync, so it works with async code — for example limiting parallel API calls to 5 or protecting an async token refresh so only one refresh happens at once. Always release it in a finally block.

**Memory cue**  
lock = 1, sync. SemaphoreSlim = N, async-friendly.

**Common trap**  
Forgetting Release in finally and blocking everything after an exception.

**Possible follow-up questions**
- How would you implement a thread-safe async token cache?
- What is SemaphoreSlim(1,1)?

**Вопрос на русском**  
В чём разница между lock и SemaphoreSlim и почему SemaphoreSlim полезен в асинхронном коде?

**Ответ на русском**  
lock пускает один поток за раз и не может использоваться с await. SemaphoreSlim пускает до N одновременно и имеет WaitAsync, поэтому работает с асинхронным кодом: например, ограничивает параллельные API-вызовы пятью или защищает асинхронное обновление токена, чтобы оно происходило только один раз. Всегда освобождайте его в блоке finally.

**Подсказка для запоминания**  
lock = 1, синхронно. SemaphoreSlim = N, дружит с async.

**Типичная ловушка**  
Забыть Release в finally и заблокировать всё после исключения.

**Уточняющие вопросы**
- Как реализовать потокобезопасный асинхронный кеш токенов?
- Что такое SemaphoreSlim(1,1)?

### When would you use ConcurrentDictionary and other concurrent collections? Are List and Dictionary thread-safe?

**English interview answer**  
List<T> and Dictionary are not thread-safe for writes — concurrent modifications can corrupt them or throw. ConcurrentDictionary, ConcurrentQueue, ConcurrentBag and BlockingCollection or Channels are designed for concurrent access. For example, a ConcurrentDictionary can collect test results by test id from parallel tests. Compound operations still need atomic methods like GetOrAdd or AddOrUpdate.

**Memory cue**  
Shared writes → Concurrent* collection with atomic methods.

**Common trap**  
Doing `if (!dict.ContainsKey(k)) dict[k] = v;` on a ConcurrentDictionary and calling it thread-safe.

**Possible follow-up questions**
- Is the GetOrAdd factory called only once?
- What are Channels?

**Вопрос на русском**  
Когда использовать ConcurrentDictionary и другие конкурентные коллекции? Потокобезопасны ли List и Dictionary?

**Ответ на русском**  
List<T> и Dictionary не потокобезопасны для записи: параллельные изменения могут их повредить или вызвать исключение. ConcurrentDictionary, ConcurrentQueue, ConcurrentBag, BlockingCollection или Channels рассчитаны на конкурентный доступ. Например, ConcurrentDictionary может собирать результаты тестов по id теста из параллельных тестов. Составные операции всё равно требуют атомарных методов вроде GetOrAdd или AddOrUpdate.

**Подсказка для запоминания**  
Общая запись → Concurrent*-коллекция с атомарными методами.

**Типичная ловушка**  
Делать `if (!dict.ContainsKey(k)) dict[k] = v;` на ConcurrentDictionary и называть это потокобезопасным.

**Уточняющие вопросы**
- Вызывается ли фабрика GetOrAdd только один раз?
- Что такое Channels?

### What are Interlocked, volatile and ReaderWriterLockSlim at a high level?

**English interview answer**  
Interlocked provides atomic operations on simple values — Increment, Add, CompareExchange — without a lock, ideal for counters. volatile ensures reads and writes are not cached or reordered for a field, but it does not make compound operations atomic. ReaderWriterLockSlim allows many concurrent readers or one writer, useful for read-heavy shared data.

**Memory cue**  
Counter → Interlocked. Many readers → ReaderWriterLockSlim.

**Common trap**  
Thinking `volatile int count; count++` is thread-safe.

**Possible follow-up questions**
- How do you count parallel test failures safely?
- What is CompareExchange?

**Вопрос на русском**  
Что такое Interlocked, volatile и ReaderWriterLockSlim в общих чертах?

**Ответ на русском**  
Interlocked предоставляет атомарные операции над простыми значениями (Increment, Add, CompareExchange) без блокировки, идеально для счётчиков. volatile гарантирует, что чтение и запись поля не кешируются и не переупорядочиваются, но не делает составные операции атомарными. ReaderWriterLockSlim допускает много одновременных читателей или одного писателя, полезен для общих данных с преобладанием чтения.

**Подсказка для запоминания**  
Счётчик → Interlocked. Много читателей → ReaderWriterLockSlim.

**Типичная ловушка**  
Думать, что `volatile int count; count++` потокобезопасно.

**Уточняющие вопросы**
- Как безопасно считать параллельные падения тестов?
- Что такое CompareExchange?

### What is Parallel.ForEachAsync and how do you limit concurrency for API calls?

**English interview answer**  
Parallel.ForEachAsync (.NET 6+) runs an async body for each item with a configurable MaxDegreeOfParallelism, which is a simple way to create 1,000 test records with at most 10 concurrent calls. Alternatives are SemaphoreSlim with Task.WhenAll, or Channels for producer-consumer flows. Limits protect the environment and avoid rate limiting.

**Memory cue**  
Many async calls → limit the degree of parallelism.

**Common trap**  
Starting 1,000 tasks at once against a test environment.

**Possible follow-up questions**
- How do you collect results from Parallel.ForEachAsync?
- How do you handle 429 responses in such a loop?

**Вопрос на русском**  
Что такое Parallel.ForEachAsync и как ограничить конкурентность для вызовов API?

**Ответ на русском**  
Parallel.ForEachAsync (.NET 6+) запускает асинхронное тело для каждого элемента с настраиваемым MaxDegreeOfParallelism; это простой способ создать 1 000 тестовых записей, делая не более 10 одновременных вызовов. Альтернативы: SemaphoreSlim с Task.WhenAll или Channels для потоков «производитель — потребитель». Лимиты защищают окружение и помогают не упереться в rate limiting.

**Подсказка для запоминания**  
Много асинхронных вызовов → ограничить степень параллелизма.

**Типичная ловушка**  
Запустить 1 000 задач одновременно против тестового окружения.

**Уточняющие вопросы**
- Как собирать результаты из Parallel.ForEachAsync?
- Как обрабатывать ответы 429 в таком цикле?

### How does test parallelization work in NUnit, xUnit and MSTest?

**English interview answer**  
NUnit runs in parallel only when you add `[Parallelizable]` with a scope (Self, Children, Fixtures, All) and sets the number of workers with `[LevelOfParallelism]`. xUnit runs test collections (by default each class) in parallel and tests within a class sequentially; shared state goes into class or collection fixtures. MSTest uses `[assembly: Parallelize(Workers, Scope)]`. In all cases tests must be isolated.

**Memory cue**  
NUnit opt-in attribute; xUnit collections by default; MSTest assembly attribute.

**Common trap**  
Assuming xUnit runs tests inside one class in parallel.

**Possible follow-up questions**
- How do you share an expensive resource in xUnit?
- How do you exclude one fixture from parallel runs?

**Вопрос на русском**  
Как работает параллельный запуск тестов в NUnit, xUnit и MSTest?

**Ответ на русском**  
NUnit запускает параллельно только если добавить `[Parallelizable]` с областью (Self, Children, Fixtures, All), а число воркеров задаётся через `[LevelOfParallelism]`. xUnit параллельно запускает тестовые коллекции (по умолчанию каждый класс) и последовательно тесты внутри класса; общее состояние кладётся в фикстуры класса или коллекции. MSTest использует `[assembly: Parallelize(Workers, Scope)]`. Во всех случаях тесты должны быть изолированы.

**Подсказка для запоминания**  
NUnit: включается атрибутом; xUnit: коллекции по умолчанию; MSTest: атрибут сборки.

**Типичная ловушка**  
Считать, что xUnit запускает тесты внутри одного класса параллельно.

**Уточняющие вопросы**
- Как делить дорогой ресурс в xUnit?
- Как исключить одну фикстуру из параллельного запуска?

### What is AsyncLocal and ThreadLocal, and how do you keep a driver per test?

**English interview answer**  
ThreadLocal<T> gives each thread its own value, which breaks with async code because continuations may move to other threads. AsyncLocal<T> flows the value with the async execution context, so it survives awaits. For a driver per test, the cleanest options are a fixture or DI scope per test (NUnit instance-per-test-case, xUnit class instance per test), or AsyncLocal for an ambient test context.

**Memory cue**  
async code → AsyncLocal, not ThreadLocal.

**Common trap**  
Using [ThreadStatic] for the WebDriver in async tests.

**Possible follow-up questions**
- What is FixtureLifeCycle.InstancePerTestCase in NUnit?
- Why does xUnit create a new class instance per test?

**Вопрос на русском**  
Что такое AsyncLocal и ThreadLocal и как держать драйвер на каждый тест?

**Ответ на русском**  
ThreadLocal<T> даёт каждому потоку своё значение, что ломается с асинхронным кодом, потому что продолжения могут переходить в другие потоки. AsyncLocal<T> передаёт значение вместе с контекстом асинхронного выполнения, поэтому оно переживает await. Для драйвера на каждый тест самые чистые варианты: фикстура или область DI на тест (NUnit instance-per-test-case, xUnit с экземпляром класса на тест) либо AsyncLocal для фонового тестового контекста.

**Подсказка для запоминания**  
Асинхронный код → AsyncLocal, а не ThreadLocal.

**Типичная ловушка**  
Использовать `[ThreadStatic]` для WebDriver в асинхронных тестах.

**Уточняющие вопросы**
- Что такое FixtureLifeCycle.InstancePerTestCase в NUnit?
- Почему xUnit создаёт новый экземпляр класса на каждый тест?

## C# 09. CLR, GC, Performance

**Tracks** csharp

### What is the CLR, managed code and JIT compilation?

**English interview answer**  
The CLR (Common Language Runtime) loads assemblies, verifies types, compiles IL to machine code with the JIT compiler at runtime, manages memory with the GC, and handles exceptions and threading. Managed code is code running under the CLR; unmanaged code (native libraries) manages its own memory. Tiered compilation first produces quick code and later optimizes hot methods; ReadyToRun and Native AOT precompile to reduce startup time.

**Memory cue**  
C# → IL → JIT → machine code, under CLR with GC.

**Common trap**  
Saying C# is interpreted.

**Possible follow-up questions**
- What is Native AOT?
- What is the difference between IL and machine code?

**Вопрос на русском**  
Что такое CLR, управляемый код и JIT-компиляция?

**Ответ на русском**  
CLR (Common Language Runtime) загружает сборки, проверяет типы, во время выполнения компилирует IL в машинный код JIT-компилятором, управляет памятью через GC и обрабатывает исключения и потоки. Управляемый код — это код, работающий под CLR; неуправляемый код (нативные библиотеки) сам управляет своей памятью. Ступенчатая (tiered) компиляция сначала выдаёт быстрый код, а потом оптимизирует «горячие» методы; ReadyToRun и Native AOT компилируют заранее, чтобы сократить время запуска.

**Подсказка для запоминания**  
C# → IL → JIT → машинный код, под CLR со сборщиком мусора.

**Типичная ловушка**  
Говорить, что C# интерпретируется.

**Уточняющие вопросы**
- Что такое Native AOT?
- В чём разница между IL и машинным кодом?

### How does the garbage collector work and what are GC generations?

**English interview answer**  
The GC finds objects that are no longer reachable from roots (static fields, local variables, CPU registers) and reclaims their memory, compacting the heap. It uses generations: Gen 0 for new short-lived objects (collected often and cheaply), Gen 1 as a buffer, Gen 2 for long-lived objects (collected rarely). Most objects die young, so this is efficient. Objects of 85,000 bytes or more go to the Large Object Heap, which is collected with Gen 2 and is not compacted by default.

**Memory cue**  
Unreachable from roots → collected. Most objects die in Gen 0.

**Common trap**  
Calling GC.Collect() in tests to "fix" memory problems.

**Possible follow-up questions**
- What is a GC root?
- What is the Large Object Heap?

**Вопрос на русском**  
Как работает сборщик мусора и что такое поколения GC?

**Ответ на русском**  
GC находит объекты, недостижимые из корней (статические поля, локальные переменные, регистры процессора), и возвращает их память, уплотняя кучу. Он использует поколения: Gen 0 для новых короткоживущих объектов (собирается часто и дёшево), Gen 1 как буфер, Gen 2 для долгоживущих объектов (собирается редко). Большинство объектов умирает молодыми, поэтому это эффективно. Объекты от 85 000 байт попадают в Large Object Heap, который собирается вместе с Gen 2 и по умолчанию не уплотняется.

**Подсказка для запоминания**  
Недостижим из корней → собирается. Большинство объектов умирает в Gen 0.

**Типичная ловушка**  
Вызывать GC.Collect() в тестах, чтобы «починить» проблемы с памятью.

**Уточняющие вопросы**
- Что такое корень GC (GC root)?
- Что такое Large Object Heap?

### What is a memory leak in managed code and how would you investigate high memory usage in tests?

**English interview answer**  
A managed leak means objects stay reachable when they should not: static collections that only grow, event subscriptions not removed, caches without limits, undisposed resources like drivers, streams or HttpResponseMessage. To investigate I watch memory with dotnet-counters, take dumps with dotnet-gcdump or dotnet-dump, open them in Visual Studio or dotMemory and see which roots keep objects alive.

**Memory cue**  
Still referenced = not collected. Find the root.

**Common trap**  
Saying ".NET has a GC so there are no leaks".

**Possible follow-up questions**
- How do event handlers cause leaks?
- What tools does .NET provide for diagnostics?

**Вопрос на русском**  
Что такое утечка памяти в управляемом коде и как исследовать высокое потребление памяти в тестах?

**Ответ на русском**  
Управляемая утечка — это когда объекты остаются достижимыми, хотя не должны: статические коллекции, которые только растут, неснятые подписки на события, кеши без ограничений, неосвобождённые ресурсы вроде драйверов, потоков или HttpResponseMessage. Для расследования я слежу за памятью через dotnet-counters, снимаю дампы через dotnet-gcdump или dotnet-dump, открываю их в Visual Studio или dotMemory и смотрю, какие корни удерживают объекты.

**Подсказка для запоминания**  
Есть ссылка = не собирается. Найти корень.

**Типичная ловушка**  
Говорить «в .NET есть GC, значит утечек нет».

**Уточняющие вопросы**
- Как обработчики событий вызывают утечки?
- Какие инструменты диагностики есть в .NET?

### What affects performance in C# code and what are allocations?

**English interview answer**  
Performance is affected by algorithm complexity, unnecessary allocations (each `new` adds GC work), boxing, string concatenation in loops, LINQ in hot paths, blocking on async, excessive logging, and I/O patterns like many small DB or HTTP calls. Allocations are cheap individually but lots of short-lived objects cause frequent GCs. In test frameworks the main costs are usually waiting, I/O and setup, not CPU.

**Memory cue**  
Measure first: algorithm, allocations, I/O.

**Common trap**  
Micro-optimizing test code that spends 99% of its time waiting for the browser.

**Possible follow-up questions**
- How would you find what makes a test suite slow?
- What does BenchmarkDotNet do?

**Вопрос на русском**  
Что влияет на производительность C#-кода и что такое аллокации?

**Ответ на русском**  
На производительность влияют сложность алгоритма, лишние аллокации (каждый `new` добавляет работу GC), упаковка (boxing), конкатенация строк в циклах, LINQ в горячих путях, блокировка на async, чрезмерное логирование и паттерны ввода-вывода вроде множества мелких запросов к БД или HTTP. Каждая аллокация по отдельности дёшева, но множество короткоживущих объектов вызывает частые сборки. В тестовых фреймворках основные затраты обычно — это ожидание, ввод-вывод и подготовка, а не CPU.

**Подсказка для запоминания**  
Сначала измерить: алгоритм, аллокации, ввод-вывод.

**Типичная ловушка**  
Микрооптимизировать тестовый код, который 99% времени ждёт браузер.

**Уточняющие вопросы**
- Как найти, что делает набор тестов медленным?
- Что делает BenchmarkDotNet?

### What are Span<T> and ArrayPool<T> at a high level?

**English interview answer**  
Span<T> is a stack-only view over contiguous memory — an array, part of a string, or stack memory — that lets you slice and parse without allocating new arrays or strings. ArrayPool<T> rents and returns reusable arrays to reduce allocations for temporary buffers. They are important in high-performance libraries and servers; in test automation you rarely need them, but you should recognize them.

**Memory cue**  
Span = slice without copying. ArrayPool = rent buffers.

**Common trap**  
Storing a Span in a class field — it is stack-only (ref struct).

**Possible follow-up questions**
- What is Memory<T>?
- Why can Span not be used across await?

**Вопрос на русском**  
Что такое Span<T> и ArrayPool<T> в общих чертах?

**Ответ на русском**  
Span<T> — это существующее только на стеке представление непрерывной памяти (массива, части строки или стековой памяти), которое позволяет нарезать и разбирать данные без аллокации новых массивов или строк. ArrayPool<T> выдаёт и принимает обратно переиспользуемые массивы, чтобы сократить аллокации для временных буферов. Они важны в высокопроизводительных библиотеках и серверах; в автоматизации тестирования они нужны редко, но их нужно узнавать.

**Подсказка для запоминания**  
Span = срез без копирования. ArrayPool = аренда буферов.

**Типичная ловушка**  
Хранить Span в поле класса: он живёт только на стеке (ref struct).

**Уточняющие вопросы**
- Что такое Memory<T>?
- Почему Span нельзя использовать через await?

### What is profiling and how do you reason about performance before optimizing?

**English interview answer**  
Profiling measures where time and memory are actually spent — with Visual Studio profiler, dotTrace, dotMemory, PerfView or dotnet-trace. I first define the goal and measure a baseline, find the biggest bottleneck, fix one thing, and measure again. Premature optimization — making code complex for a speed-up nobody measured — hurts readability for little gain.

**Memory cue**  
Measure → fix the biggest → measure again.

**Common trap**  
Optimizing based on intuition.

**Possible follow-up questions**
- Which profiler have you used?
- What is the difference between performance tuning and premature optimization?

**Вопрос на русском**  
Что такое профилирование и как рассуждать о производительности до оптимизации?

**Ответ на русском**  
Профилирование измеряет, где на самом деле тратятся время и память: через профайлер Visual Studio, dotTrace, dotMemory, PerfView или dotnet-trace. Сначала я определяю цель и измеряю базовый уровень, нахожу самое узкое место, исправляю одно и измеряю снова. Преждевременная оптимизация, то есть усложнение кода ради ускорения, которое никто не измерил, вредит читаемости почти без пользы.

**Подсказка для запоминания**  
Измерить → исправить самое большое → измерить снова.

**Типичная ловушка**  
Оптимизировать по интуиции.

**Уточняющие вопросы**
- Каким профайлером вы пользовались?
- В чём разница между настройкой производительности и преждевременной оптимизацией?

### What performance issues are common in automation frameworks?

**English interview answer**  
Logging in through the UI in every test, setting up data through the UI, fixed sleeps, creating a new browser instead of a new context, sequential execution, too much logging or screenshots in every step, repeated config or file loading, creating many HttpClient instances, and waiting for full timeouts on expected-absent elements.

**Memory cue**  
Setup via API, reuse auth, no sleeps, parallel.

**Common trap**  
Assuming slow tests mean a slow product.

**Possible follow-up questions**
- How do you check that an element is absent without waiting 30 seconds?
- How would you profile a test run?

**Вопрос на русском**  
Какие проблемы с производительностью часто встречаются во фреймворках автоматизации?

**Ответ на русском**  
Вход через UI в каждом тесте, подготовка данных через UI, фиксированные паузы, создание нового браузера вместо нового контекста, последовательный запуск, избыточное логирование или скриншоты на каждом шаге, повторная загрузка конфигурации или файлов, создание множества экземпляров HttpClient и ожидание полного таймаута для элементов, которых по ожиданиям нет.

**Подсказка для запоминания**  
Подготовка через API, переиспользование авторизации, без пауз, параллельно.

**Типичная ловушка**  
Считать, что медленные тесты означают медленный продукт.

**Уточняющие вопросы**
- Как проверить отсутствие элемента, не ожидая 30 секунд?
- Как бы вы профилировали прогон тестов?

## C# 10. .NET Test Stack & ASP.NET Core

**Tracks** csharp

### What is the difference between NUnit, xUnit and MSTest?

**English interview answer**  
All three are .NET test frameworks run by `dotnet test`. NUnit uses `[TestFixture]`, `[Test]`, `[TestCase]`, `[SetUp]`, `[OneTimeSetUp]`, has a rich constraint model (`Assert.That(x, Is.EqualTo(y))`) and opt-in parallelism. xUnit uses `[Fact]` and `[Theory]` with `[InlineData]` or `[MemberData]`, creates a new class instance per test, uses the constructor and IDisposable instead of setup attributes, and shares state through fixtures. MSTest uses `[TestClass]` and `[TestMethod]` and is common in Microsoft-centric teams.

**Memory cue**  
NUnit = attributes + constraints. xUnit = Fact/Theory + fixtures. MSTest = TestClass/TestMethod.

**Common trap**  
Looking for [SetUp] in xUnit.

**Possible follow-up questions**
- How do you share a browser across tests in xUnit?
- Which one do you prefer and why?

**Вопрос на русском**  
В чём разница между NUnit, xUnit и MSTest?

**Ответ на русском**  
Все три — тестовые фреймворки .NET, которые запускаются через `dotnet test`. NUnit использует `[TestFixture]`, `[Test]`, `[TestCase]`, `[SetUp]`, `[OneTimeSetUp]`, имеет богатую модель ограничений (`Assert.That(x, Is.EqualTo(y))`) и включаемый вручную параллелизм. xUnit использует `[Fact]` и `[Theory]` с `[InlineData]` или `[MemberData]`, создаёт новый экземпляр класса на каждый тест, использует конструктор и IDisposable вместо атрибутов подготовки и делит состояние через фикстуры. MSTest использует `[TestClass]` и `[TestMethod]` и распространён в командах, ориентированных на Microsoft.

**Подсказка для запоминания**  
NUnit = атрибуты + ограничения. xUnit = Fact/Theory + фикстуры. MSTest = TestClass/TestMethod.

**Типичная ловушка**  
Искать [SetUp] в xUnit.

**Уточняющие вопросы**
- Как делить браузер между тестами в xUnit?
- Какой вы предпочитаете и почему?

### How do you write data-driven tests in NUnit and xUnit?

**English interview answer**  
NUnit: `[TestCase(1, 2, 3)]` for inline values, `[TestCaseSource(nameof(Cases))]` for computed cases or cases from files, `[Values]` and `[Combinatorial]` for combinations. xUnit: `[Theory]` with `[InlineData]`, `[MemberData]` or `[ClassData]`, or `TheoryData<T>` for typed data. Each case appears as a separate test in the report, so names should be meaningful.

**Memory cue**  
NUnit TestCase/TestCaseSource; xUnit Theory + InlineData/MemberData.

**Common trap**  
Looping over cases inside one test and stopping at the first failure.

**Possible follow-up questions**
- How do you load test cases from JSON?
- How do you give test cases readable names?

**Вопрос на русском**  
Как писать тесты, управляемые данными, в NUnit и xUnit?

**Ответ на русском**  
NUnit: `[TestCase(1, 2, 3)]` для встроенных значений, `[TestCaseSource(nameof(Cases))]` для вычисляемых случаев или случаев из файлов, `[Values]` и `[Combinatorial]` для комбинаций. xUnit: `[Theory]` с `[InlineData]`, `[MemberData]` или `[ClassData]`, либо `TheoryData<T>` для типизированных данных. Каждый случай отображается в отчёте как отдельный тест, поэтому имена должны быть осмысленными.

**Подсказка для запоминания**  
NUnit TestCase/TestCaseSource; xUnit Theory + InlineData/MemberData.

**Типичная ловушка**  
Перебирать случаи циклом внутри одного теста и останавливаться на первом падении.

**Уточняющие вопросы**
- Как загрузить тестовые случаи из JSON?
- Как дать тестовым случаям читаемые имена?

### How do setup, teardown and fixtures work in NUnit and xUnit?

**English interview answer**  
NUnit: `[OneTimeSetUp]` and `[OneTimeTearDown]` run once per fixture; `[SetUp]` and `[TearDown]` around each test; `[SetUpFixture]` once per namespace or assembly. xUnit: the class constructor and Dispose or IAsyncLifetime run per test; `IClassFixture<T>` shares an object for one class; `ICollectionFixture<T>` shares across classes in a collection. Expensive shared objects (DB container, auth token) go into one-time setup or fixtures.

**Memory cue**  
Per test vs per class vs per run.

**Common trap**  
Creating a database container in per-test setup.

**Possible follow-up questions**
- What is IAsyncLifetime?
- How do you pass a fixture into an xUnit test?

**Вопрос на русском**  
Как работают подготовка, очистка и фикстуры в NUnit и xUnit?

**Ответ на русском**  
NUnit: `[OneTimeSetUp]` и `[OneTimeTearDown]` выполняются один раз на фикстуру; `[SetUp]` и `[TearDown]` — вокруг каждого теста; `[SetUpFixture]` — один раз на пространство имён или сборку. xUnit: конструктор класса и Dispose или IAsyncLifetime выполняются на каждый тест; `IClassFixture<T>` делит объект на один класс; `ICollectionFixture<T>` делит между классами коллекции. Дорогие общие объекты (контейнер БД, токен авторизации) кладут в одноразовую подготовку или фикстуры.

**Подсказка для запоминания**  
На тест, на класс или на весь прогон.

**Типичная ловушка**  
Создавать контейнер базы данных в подготовке на каждый тест.

**Уточняющие вопросы**
- Что такое IAsyncLifetime?
- Как передать фикстуру в тест xUnit?

### Which assertion approaches do you use in .NET tests?

**English interview answer**  
NUnit constraint model: `Assert.That(actual, Is.EqualTo(expected))`, `Has.Count.EqualTo(3)`, `Does.Contain`; `Assert.Multiple(() => ...)` for soft assertions. xUnit `Assert.Equal`. FluentAssertions or Shouldly for readable messages: `payment.Status.Should().Be("CAPTURED")`, `response.Should().BeEquivalentTo(expected, o => o.Excluding(x => x.CreatedAt))` for object graphs. Note that FluentAssertions 8 changed its license, so some teams moved to AwesomeAssertions or Shouldly.

**Memory cue**  
Readable assertion + clear message + BeEquivalentTo for objects.

**Common trap**  
Using Assert.IsTrue(a == b) and getting "Expected True but was False".

**Possible follow-up questions**
- How do you compare two JSON responses ignoring ids and dates?
- What is Assert.Multiple?

**Вопрос на русском**  
Какие подходы к проверкам (assertions) вы используете в .NET-тестах?

**Ответ на русском**  
Модель ограничений NUnit: `Assert.That(actual, Is.EqualTo(expected))`, `Has.Count.EqualTo(3)`, `Does.Contain`; `Assert.Multiple(() => ...)` для мягких проверок. В xUnit — `Assert.Equal`. FluentAssertions или Shouldly дают читаемые сообщения: `payment.Status.Should().Be("CAPTURED")`, `response.Should().BeEquivalentTo(expected, o => o.Excluding(x => x.CreatedAt))` для графов объектов. Учтите, что FluentAssertions 8 сменил лицензию, поэтому некоторые команды перешли на AwesomeAssertions или Shouldly.

**Подсказка для запоминания**  
Читаемая проверка + понятное сообщение + BeEquivalentTo для объектов.

**Типичная ловушка**  
Использовать Assert.IsTrue(a == b) и получать «Expected True but was False».

**Уточняющие вопросы**
- Как сравнить два JSON-ответа, игнорируя id и даты?
- Что такое Assert.Multiple?

### How should HttpClient be used in API tests and what is IHttpClientFactory?

**English interview answer**  
HttpClient should be reused, not created and disposed per request — that exhausts sockets — but a single static instance does not pick up DNS changes unless you set PooledConnectionLifetime on SocketsHttpHandler. IHttpClientFactory manages handler lifetimes and lets you register typed clients with DelegatingHandlers for auth, logging and retries (with Polly or Microsoft.Extensions.Http.Resilience). In a test project I create one client per base URL with a logging handler.

**Memory cue**  
Reuse HttpClient; add behaviour with DelegatingHandlers.

**Common trap**  
`using var client = new HttpClient()` inside every test.

**Possible follow-up questions**
- How would you log every request and response?
- What is a DelegatingHandler?

**Вопрос на русском**  
Как правильно использовать HttpClient в API-тестах и что такое IHttpClientFactory?

**Ответ на русском**  
HttpClient нужно переиспользовать, а не создавать и освобождать на каждый запрос — так исчерпываются сокеты, — но единственный статический экземпляр не подхватывает изменения DNS, если не задать PooledConnectionLifetime в SocketsHttpHandler. IHttpClientFactory управляет временем жизни обработчиков и позволяет регистрировать типизированные клиенты с DelegatingHandler для авторизации, логирования и повторов (через Polly или Microsoft.Extensions.Http.Resilience). В тестовом проекте я создаю один клиент на базовый URL с обработчиком логирования.

**Подсказка для запоминания**  
Переиспользовать HttpClient; поведение добавлять через DelegatingHandler.

**Типичная ловушка**  
`using var client = new HttpClient()` внутри каждого теста.

**Уточняющие вопросы**
- Как бы вы логировали каждый запрос и ответ?
- Что такое DelegatingHandler?

### How do you serialize and deserialize JSON in .NET tests?

**English interview answer**  
System.Text.Json is built in and fast: `JsonSerializer.Deserialize<T>(json, options)` with options for camelCase naming, enum as strings and case-insensitive properties; `HttpClient.GetFromJsonAsync<T>` and `ReadFromJsonAsync<T>` combine HTTP and JSON. Newtonsoft.Json is older but more flexible and still common. For negative tests I send raw JSON strings or JsonNode to put invalid types or missing fields that a typed model cannot express.

**Memory cue**  
Typed models for happy path, raw JSON for negatives.

**Common trap**  
Not noticing that unknown or missing fields silently become default values.

**Possible follow-up questions**
- How do you make deserialization fail on missing required fields?
- How do you validate a JSON schema in .NET?

**Вопрос на русском**  
Как сериализовать и десериализовать JSON в .NET-тестах?

**Ответ на русском**  
System.Text.Json встроен и быстр: `JsonSerializer.Deserialize<T>(json, options)` с настройками camelCase, перечислений как строк и нечувствительности к регистру свойств; `HttpClient.GetFromJsonAsync<T>` и `ReadFromJsonAsync<T>` объединяют HTTP и JSON. Newtonsoft.Json старше, но гибче и всё ещё распространён. Для негативных тестов я отправляю сырые JSON-строки или JsonNode, чтобы передать неверные типы или пропущенные поля, которые типизированная модель выразить не может.

**Подсказка для запоминания**  
Типизированные модели для успешного сценария, сырой JSON для негативных.

**Типичная ловушка**  
Не замечать, что неизвестные или пропущенные поля тихо становятся значениями по умолчанию.

**Уточняющие вопросы**
- Как сделать, чтобы десериализация падала при отсутствии обязательных полей?
- Как проверить JSON-схему в .NET?

### How do you mock dependencies in .NET tests (Moq, NSubstitute, WireMock.Net)?

**English interview answer**  
For unit tests I mock interfaces with Moq (`mock.Setup(x => x.Get(1)).ReturnsAsync(user)`, `Verify`) or NSubstitute (`sub.Get(1).Returns(user)`). For HTTP dependencies in integration tests I run WireMock.Net as a fake server with stubbed responses, delays and errors, then verify which requests it received. Mocks check interactions; stubs only return data — prefer asserting outcomes over verifying every call.

**Memory cue**  
Interface → Moq/NSubstitute. HTTP dependency → WireMock.Net.

**Common trap**  
Mocking everything and testing only the mocks.

**Possible follow-up questions**
- What is the difference between a mock, a stub and a fake?
- How do you simulate a timeout with WireMock?

**Вопрос на русском**  
Как мокировать зависимости в .NET-тестах (Moq, NSubstitute, WireMock.Net)?

**Ответ на русском**  
В юнит-тестах я мокирую интерфейсы через Moq (`mock.Setup(x => x.Get(1)).ReturnsAsync(user)`, `Verify`) или NSubstitute (`sub.Get(1).Returns(user)`). Для HTTP-зависимостей в интеграционных тестах я запускаю WireMock.Net как фейковый сервер с заглушенными ответами, задержками и ошибками, а затем проверяю, какие запросы он получил. Моки проверяют взаимодействия, заглушки (стабы) только возвращают данные: лучше проверять результат, а не каждый вызов.

**Подсказка для запоминания**  
Интерфейс → Moq/NSubstitute. HTTP-зависимость → WireMock.Net.

**Типичная ловушка**  
Мокировать всё и тестировать только сами моки.

**Уточняющие вопросы**
- В чём разница между моком, стабом и фейком?
- Как смоделировать таймаут в WireMock?

### What is Testcontainers and how do you use it in .NET integration tests?

**English interview answer**  
Testcontainers for .NET starts real dependencies — PostgreSQL, SQL Server, Kafka, Redis, WireMock — in Docker from test code, with random ports and automatic cleanup. I start them once per test run or fixture (OneTimeSetUp, IAsyncLifetime, ICollectionFixture), apply migrations or seed data, and point the system under test to them. Tests become reproducible locally and in CI without shared environments.

**Memory cue**  
Real dependency in Docker, started from the test.

**Common trap**  
Starting a new container for every single test.

**Possible follow-up questions**
- How do you speed up container startup?
- What does Docker need in CI for this?

**Вопрос на русском**  
Что такое Testcontainers и как использовать его в .NET-интеграционных тестах?

**Ответ на русском**  
Testcontainers для .NET запускает настоящие зависимости (PostgreSQL, SQL Server, Kafka, Redis, WireMock) в Docker из кода тестов, со случайными портами и автоматической очисткой. Я запускаю их один раз на прогон или фикстуру (OneTimeSetUp, IAsyncLifetime, ICollectionFixture), применяю миграции или загружаю данные и направляю на них тестируемую систему. Тесты становятся воспроизводимыми локально и в CI без общих окружений.

**Подсказка для запоминания**  
Настоящая зависимость в Docker, запускается из теста.

**Типичная ловушка**  
Запускать новый контейнер для каждого теста.

**Уточняющие вопросы**
- Как ускорить запуск контейнеров?
- Что нужно Docker в CI для этого?

### How do you test an ASP.NET Core API in-process with WebApplicationFactory?

**English interview answer**  
WebApplicationFactory<TProgram> from Microsoft.AspNetCore.Mvc.Testing starts the API in memory with a TestServer and gives an HttpClient to call it. In ConfigureWebHost I override services — replace the DB with Testcontainers or an in-memory option, replace external clients with fakes, change configuration. It gives fast, realistic integration tests including middleware, routing, serialization and auth.

**Memory cue**  
In-memory API + real pipeline + replaced dependencies.

**Common trap**  
Using the EF Core InMemory provider and missing real SQL behaviour.

**Possible follow-up questions**
- How do you authenticate in WebApplicationFactory tests?
- How is it different from testing a deployed API?

**Вопрос на русском**  
Как тестировать ASP.NET Core API внутри процесса через WebApplicationFactory?

**Ответ на русском**  
WebApplicationFactory<TProgram> из Microsoft.AspNetCore.Mvc.Testing запускает API в памяти через TestServer и даёт HttpClient для обращения к нему. В ConfigureWebHost я переопределяю сервисы: заменяю БД на Testcontainers или in-memory вариант, заменяю внешние клиенты фейками, меняю конфигурацию. Получаются быстрые и реалистичные интеграционные тесты, включающие middleware, маршрутизацию, сериализацию и авторизацию.

**Подсказка для запоминания**  
API в памяти + реальный конвейер + подменённые зависимости.

**Типичная ловушка**  
Использовать провайдер EF Core InMemory и упустить реальное поведение SQL.

**Уточняющие вопросы**
- Как авторизоваться в тестах WebApplicationFactory?
- Чем это отличается от тестирования развёрнутого API?

### What is Playwright for .NET and how do you structure tests with it?

**English interview answer**  
Microsoft.Playwright gives async APIs for Chromium, Firefox and WebKit with auto-waiting locators (`page.GetByRole(AriaRole.Button, new() { Name = "Pay" })`), web-first assertions (`await Expect(locator).ToHaveTextAsync(...)`), browser contexts for isolation, network interception and tracing. Microsoft.Playwright.NUnit or MSTest base classes provide a page per test; storage state reuses login; traces are saved on failure.

**Memory cue**  
async locators + Expect + context per test + trace on failure.

**Common trap**  
Using Thread.Sleep or synchronous wrappers with Playwright.

**Possible follow-up questions**
- How do you reuse a logged-in state?
- How do you mock a network response in Playwright?

**Вопрос на русском**  
Что такое Playwright для .NET и как структурировать с ним тесты?

**Ответ на русском**  
Microsoft.Playwright даёт асинхронные API для Chromium, Firefox и WebKit с локаторами с автоожиданием (`page.GetByRole(AriaRole.Button, new() { Name = "Pay" })`), web-first проверками (`await Expect(locator).ToHaveTextAsync(...)`), контекстами браузера для изоляции, перехватом сети и трассировкой. Базовые классы Microsoft.Playwright.NUnit или MSTest выдают страницу на каждый тест; storage state переиспользует вход; трассировки сохраняются при падении.

**Подсказка для запоминания**  
async-локаторы + Expect + контекст на тест + трассировка при падении.

**Типичная ловушка**  
Использовать Thread.Sleep или синхронные обёртки с Playwright.

**Уточняющие вопросы**
- Как переиспользовать состояние выполненного входа?
- Как подменить сетевой ответ в Playwright?

### How do you manage configuration and secrets in a .NET test project?

**English interview answer**  
I use Microsoft.Extensions.Configuration: appsettings.json, then appsettings.{Environment}.json, then environment variables, then user secrets locally; bind to a typed options class once. The environment is selected with one variable, for example TEST_ENV. Secrets come from CI variables or a vault, never from committed files. Optionally .runsettings passes parameters through `dotnet test`.

**Memory cue**  
appsettings → env file → env vars → typed options.

**Common trap**  
Committing appsettings.Development.json with real passwords.

**Possible follow-up questions**
- What are user secrets?
- How do you pass parameters to dotnet test?

**Вопрос на русском**  
Как управлять конфигурацией и секретами в тестовом .NET-проекте?

**Ответ на русском**  
Я использую Microsoft.Extensions.Configuration: appsettings.json, затем appsettings.{Environment}.json, затем переменные окружения, затем локально user secrets; привязываю их один раз к типизированному классу параметров. Окружение выбирается одной переменной, например TEST_ENV. Секреты берутся из переменных CI или хранилища, а не из закоммиченных файлов. При желании `.runsettings` передаёт параметры через `dotnet test`.

**Подсказка для запоминания**  
appsettings → файл окружения → переменные окружения → типизированные параметры.

**Типичная ловушка**  
Закоммитить appsettings.Development.json с настоящими паролями.

**Уточняющие вопросы**
- Что такое user secrets?
- Как передать параметры в dotnet test?

### What are reporting options for .NET tests?

**English interview answer**  
`dotnet test` produces TRX or JUnit XML through loggers, which CI systems display. Allure.NUnit, Allure.Xunit or Allure.Reqnroll give rich reports with steps, attachments and history. ExtentReports and ReportPortal are other options. I attach request/response logs, screenshots and Playwright traces on failure.

**Memory cue**  
TRX/JUnit for CI, Allure for humans.

**Common trap**  
Relying only on console output in CI.

**Possible follow-up questions**
- How do you add a step to an Allure report in NUnit?
- How do you publish reports in GitHub Actions?

**Вопрос на русском**  
Какие есть варианты отчётности для .NET-тестов?

**Ответ на русском**  
`dotnet test` через логгеры создаёт TRX или JUnit XML, которые показывают CI-системы. Allure.NUnit, Allure.Xunit или Allure.Reqnroll дают богатые отчёты с шагами, вложениями и историей. ExtentReports и ReportPortal — другие варианты. При падении я прикладываю логи запросов и ответов, скриншоты и трассировки Playwright.

**Подсказка для запоминания**  
TRX/JUnit для CI, Allure для людей.

**Типичная ловушка**  
Полагаться только на вывод в консоль в CI.

**Уточняющие вопросы**
- Как добавить шаг в отчёт Allure в NUnit?
- Как опубликовать отчёты в GitHub Actions?

### What are SpecFlow and Reqnroll?

**English interview answer**  
SpecFlow was the main BDD framework for .NET: Gherkin feature files bound to C# step definitions. It is end-of-life since the end of 2024, and Reqnroll is its open-source, community-maintained successor with nearly the same syntax, so migration is easy. Both work with NUnit, xUnit or MSTest and support hooks, context injection and Allure.

**Memory cue**  
SpecFlow retired → Reqnroll.

**Common trap**  
Recommending SpecFlow for a new project today.

**Possible follow-up questions**
- How do you share state between steps?
- When is BDD worth the overhead?

**Вопрос на русском**  
Что такое SpecFlow и Reqnroll?

**Ответ на русском**  
SpecFlow был основным BDD-фреймворком для .NET: файлы Gherkin, привязанные к определениям шагов на C#. Поддержка прекращена в конце 2024 года, а Reqnroll — его открытый, поддерживаемый сообществом преемник почти с тем же синтаксисом, поэтому миграция проста. Оба работают с NUnit, xUnit или MSTest и поддерживают хуки, внедрение контекста и Allure.

**Подсказка для запоминания**  
SpecFlow закрыт → Reqnroll.

**Типичная ловушка**  
Рекомендовать SpecFlow для нового проекта сегодня.

**Уточняющие вопросы**
- Как делить состояние между шагами?
- Когда BDD оправдывает накладные расходы?

### What are dependency injection and service lifetimes (Singleton, Scoped, Transient) in ASP.NET Core?

**English interview answer**  
DI means a class receives its dependencies through the constructor instead of creating them; the container builds the graph. Lifetimes: Singleton — one instance for the whole app; Scoped — one per request (or per scope); Transient — a new instance each time. A Scoped or Transient service must not be captured by a Singleton (a captive dependency), which ASP.NET Core can detect with scope validation.

**Memory cue**  
Singleton = app. Scoped = request. Transient = every time.

**Common trap**  
Registering DbContext as Singleton.

**Possible follow-up questions**
- Why is DbContext Scoped?
- Can you use the .NET DI container in a test project?

**Вопрос на русском**  
Что такое внедрение зависимостей (DI) и время жизни сервисов (Singleton, Scoped, Transient) в ASP.NET Core?

**Ответ на русском**  
DI означает, что класс получает зависимости через конструктор, а не создаёт их сам; контейнер строит граф. Времена жизни: Singleton — один экземпляр на всё приложение; Scoped — один на запрос (или область); Transient — новый экземпляр каждый раз. Scoped- или Transient-сервис нельзя захватывать в Singleton («пленная» зависимость, captive dependency), и ASP.NET Core может это обнаружить через проверку областей.

**Подсказка для запоминания**  
Singleton = приложение. Scoped = запрос. Transient = каждый раз.

**Типичная ловушка**  
Зарегистрировать DbContext как Singleton.

**Уточняющие вопросы**
- Почему DbContext регистрируют как Scoped?
- Можно ли использовать DI-контейнер .NET в тестовом проекте?

### What parts of ASP.NET Core are useful for a QA engineer to understand?

**English interview answer**  
The middleware pipeline (authentication, authorization, exception handling, CORS — the order matters), routing and controllers or minimal APIs, model binding and validation returning 400 with ProblemDetails, configuration and environments, DI, logging with correlation ids, health checks, and BackgroundService for asynchronous jobs. This helps to design better tests and read logs and stack traces.

**Memory cue**  
Pipeline, routing, validation, config, DI, background jobs.

**Common trap**  
Ignoring the backend structure and testing only through black-box requests.

**Possible follow-up questions**
- What is ProblemDetails?
- How would you test a BackgroundService?

**Вопрос на русском**  
Какие части ASP.NET Core полезно понимать QA-инженеру?

**Ответ на русском**  
Конвейер middleware (аутентификация, авторизация, обработка исключений, CORS: порядок важен), маршрутизацию и контроллеры или minimal API, привязку модели и валидацию с ответом 400 и ProblemDetails, конфигурацию и окружения, DI, логирование с идентификаторами корреляции, health checks и BackgroundService для фоновых задач. Это помогает проектировать более удачные тесты и читать логи и стек-трейсы.

**Подсказка для запоминания**  
Конвейер, маршрутизация, валидация, конфигурация, DI, фоновые задачи.

**Типичная ловушка**  
Игнорировать устройство бэкенда и тестировать только запросами как чёрный ящик.

**Уточняющие вопросы**
- Что такое ProblemDetails?
- Как бы вы тестировали BackgroundService?

### What is middleware and what is the difference between controllers and minimal APIs?

**English interview answer**  
Middleware are components in the request pipeline, each can inspect or change the request and response or short-circuit it — for example exception handling, auth, logging. Controllers group endpoints in classes with attributes, filters and model binding; minimal APIs map endpoints with lambdas in Program.cs and are lighter. For testing they behave the same over HTTP; the difference matters for reading code and for where validation and filters run.

**Memory cue**  
Middleware = pipeline steps. Controllers = classes. Minimal APIs = lambdas.

**Common trap**  
Not knowing that middleware order changes behaviour (auth before endpoints).

**Possible follow-up questions**
- Where would you add correlation id logging?
- What is an endpoint filter?

**Вопрос на русском**  
Что такое middleware и чем отличаются контроллеры от minimal API?

**Ответ на русском**  
Middleware — компоненты в конвейере запроса: каждый может проверять или менять запрос и ответ либо прервать цепочку, например обработка исключений, авторизация, логирование. Контроллеры группируют эндпоинты в классах с атрибутами, фильтрами и привязкой модели; minimal API описывают эндпоинты лямбдами в Program.cs и легче. Для тестирования по HTTP они ведут себя одинаково; разница важна для чтения кода и для понимания, где выполняются валидация и фильтры.

**Подсказка для запоминания**  
Middleware = шаги конвейера. Контроллеры = классы. Minimal API = лямбды.

**Типичная ловушка**  
Не знать, что порядок middleware меняет поведение (авторизация перед эндпоинтами).

**Уточняющие вопросы**
- Где вы добавили бы логирование идентификатора корреляции?
- Что такое фильтр эндпоинта (endpoint filter)?
