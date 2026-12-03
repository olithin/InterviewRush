# C# / .NET for QA Automation

Format for each question:
- English interview answer
- Простое объяснение на русском
- Memory cue
- Common trap
- Possible follow-up questions

`**Tracks**` under a block heading sets the coach tracks (csharp, java, python, oop) for every question in the block.

## C# 01. Language Fundamentals

**Tracks** csharp

### What is the difference between C# and .NET?

**English interview answer**  
C# is a programming language. .NET is the platform: the runtime (CLR) that executes compiled code, the base class libraries, and the SDK and tools. C# compiles to IL, which runs on .NET; other languages like F# and VB.NET run on the same platform. Modern .NET (5+) is cross-platform, unlike the old Windows-only .NET Framework.

**Простое объяснение на русском**  
C# — язык, .NET — платформа: среда выполнения CLR, библиотеки и инструменты. C# компилируется в IL, который исполняет .NET.

**Memory cue**  
C# = language. .NET = runtime + libraries + tools.

**Common trap**  
Saying they are the same thing, or that .NET is Windows-only today.

**Possible follow-up questions**
- What is the difference between .NET Framework and .NET 8?
- What is IL?

### What is the difference between value types and reference types in C#?

**English interview answer**  
Value types (int, double, decimal, bool, struct, enum) hold their data directly, and assignment copies the value. Reference types (class, string, array, delegate, record class) hold a reference to an object on the managed heap, and assignment copies the reference, so two variables can point to the same object. Value types cannot be null unless they are nullable (`int?`).

**Простое объяснение на русском**  
Значимые типы хранят само значение и копируются при присваивании. Ссылочные хранят ссылку на объект в куче, и две переменные могут указывать на один объект.

**Memory cue**  
Value = copy the data. Reference = copy the address.

**Common trap**  
Saying "value types always live on the stack" — a value type field inside a class lives on the heap.

**Possible follow-up questions**
- Is string a value type?
- What happens when you pass a struct to a method?

### Where are the stack and the heap used in .NET?

**English interview answer**  
The stack holds method call frames: local variables, parameters and return addresses; it is cleaned automatically when the method returns. The managed heap holds objects created with `new` for reference types and is cleaned by the garbage collector. Where a value type lives depends on its context: a local int is on the stack, but an int field of a class is on the heap together with the object.

**Простое объяснение на русском**  
Стек — кадры вызовов методов, локальные переменные, очищается при выходе из метода. Куча — объекты ссылочных типов, очищается сборщиком мусора. Где лежит значимый тип, зависит от контекста.

**Memory cue**  
Stack = method frames. Heap = objects managed by GC.

**Common trap**  
Memorizing "value types on stack, reference on heap" as an absolute rule.

**Possible follow-up questions**
- What is a StackOverflowException?
- What makes an object eligible for GC?

### What is boxing and unboxing and what does it cost?

**English interview answer**  
Boxing converts a value type to `object` or an interface by allocating a new object on the heap and copying the value into it. Unboxing casts it back to the exact value type and copies the value out. It costs allocations and GC pressure and can throw InvalidCastException on a wrong type. It happens with non-generic collections like ArrayList, string formatting of value types into object, and interfaces on structs; generics avoid it.

**Простое объяснение на русском**  
Boxing — упаковка значимого типа в object: выделение памяти в куче и копирование. Unboxing — обратное приведение к точному типу. Стоит памяти и нагрузки на GC; дженерики этого избегают.

**Memory cue**  
Box = value → heap object. Generics avoid it.

**Common trap**  
Unboxing to a different type, like `(long)(object)5`, which throws.

**Possible follow-up questions**
- Why do generic collections avoid boxing?
- Where can boxing hide in ordinary code?

### What is the difference between `var`, `object` and `dynamic`?

**English interview answer**  
`var` is compile-time type inference — the variable has a fixed static type that the compiler infers from the right side. `object` is the base type of everything; you need casts to use specific members and value types get boxed. `dynamic` skips compile-time checking and binds members at runtime, so errors appear only when the code runs; it is useful for COM or quick JSON exploration but unsafe in normal code.

**Простое объяснение на русском**  
var — тип выводит компилятор, он фиксирован. object — базовый тип, нужны приведения. dynamic — проверки переносятся в рантайм, ошибки видны только при выполнении.

**Memory cue**  
var = compiler knows. object = needs casts. dynamic = runtime decides.

**Common trap**  
Thinking `var` makes C# dynamically typed.

**Possible follow-up questions**
- When is dynamic acceptable in tests?
- Can you write `var x = null;`?

### What is string immutability and why is StringBuilder useful?

**English interview answer**  
A .NET string cannot be changed after creation; methods like Replace or concatenation return a new string. This makes strings safe to share and use as dictionary keys, but building a string in a loop creates many temporary objects. StringBuilder keeps a mutable buffer and appends in place, so it is better for many concatenations, for example building a large report or CSV in a loop.

**Простое объяснение на русском**  
Строка в .NET неизменяема — любые изменения создают новую строку. Это безопасно, но в цикле создаёт много мусора. StringBuilder дописывает в изменяемый буфер.

**Memory cue**  
Strings never change; loop concatenation → StringBuilder.

**Common trap**  
Using StringBuilder for two or three concatenations — no benefit.

**Possible follow-up questions**
- What is string interning?
- What does `string.Join` use internally?

### What is the difference between `const` and `readonly`?

**English interview answer**  
`const` is a compile-time constant: the value must be known at compile time, it is implicitly static, and its value is copied into every assembly that uses it. `readonly` is a field assigned at declaration or in a constructor and cannot change afterwards; its value can be computed at runtime and it can be per instance or static. For values that may change between versions, `static readonly` is safer than public `const`.

**Простое объяснение на русском**  
const — константа времени компиляции, неявно static и вшивается в вызывающий код. readonly — задаётся при объявлении или в конструкторе и потом не меняется, может вычисляться в рантайме.

**Memory cue**  
const = compile time, baked in. readonly = set once at runtime.

**Common trap**  
Thinking a readonly reference field makes the object itself immutable.

**Possible follow-up questions**
- Can a const be a DateTime?
- What is `static readonly`?

### What is the difference between fields, properties and methods, and auto-properties versus full properties?

**English interview answer**  
A field stores data directly and should usually be private. A property exposes data through get and set accessors, so you can add validation, lazy loading or make it read-only without changing callers. An auto-property `public string Name { get; set; }` lets the compiler create the hidden backing field; a full property has an explicit backing field and logic. Methods represent actions or computations.

**Простое объяснение на русском**  
Поле хранит данные и обычно приватное. Свойство даёт доступ через get/set и позволяет добавить логику. Автосвойство — компилятор сам создаёт поле. Методы — действия.

**Memory cue**  
Field = storage. Property = controlled access. Method = action.

**Common trap**  
Exposing public fields instead of properties in models.

**Possible follow-up questions**
- What is `init`?
- When does a property become a method?

### What are nullable value types and nullable reference types?

**English interview answer**  
Nullable value types like `int?` (Nullable<int>) let a value type hold null, with HasValue and Value or `??` for a default. Nullable reference types (C# 8+) are a compiler feature: with `<Nullable>enable</Nullable>` a `string` is non-nullable and `string?` may be null, and the compiler warns about possible null dereferences. At runtime nothing changes — it is static analysis only.

**Простое объяснение на русском**  
int? позволяет значимому типу быть null. Nullable reference types — это анализ компилятора: string не должна быть null, string? может, и компилятор предупреждает о возможном NullReferenceException.

**Memory cue**  
int? = real wrapper. string? = compiler warnings only.

**Common trap**  
Thinking nullable reference types prevent null at runtime.

**Possible follow-up questions**
- What does the `!` (null-forgiving) operator do?
- What do `?.` and `??` do?

### What does `default` mean in C#?

**English interview answer**  
`default` or `default(T)` gives the default value of a type: 0 for numbers, false for bool, null for reference types and nullable types, and a struct with all fields set to their defaults. It is useful in generic code where you do not know T, and for initializing variables. In tests, an unexpected default value often reveals missing deserialization or mapping.

**Простое объяснение на русском**  
default даёт значение по умолчанию: 0, false, null или структура с полями по умолчанию. Удобно в дженериках. В тестах неожиданный default часто означает, что поле не десериализовалось.

**Memory cue**  
default = 0 / false / null / zeroed struct.

**Common trap**  
Missing that a JSON field which failed to map silently becomes default.

**Possible follow-up questions**
- What is `default` for DateTime?
- How would you detect a field that was not deserialized?

### What is the difference between `==` and `Equals()` in C#?

**English interview answer**  
For reference types `==` compares references by default, unless the operator is overloaded — string overloads it to compare values. `Equals()` is a virtual method that types override to define value equality; records and structs get value-based equality. For strings both compare content; for custom classes without overrides both compare references. `ReferenceEquals` always compares references.

**Простое объяснение на русском**  
Для ссылочных типов == по умолчанию сравнивает ссылки, если не перегружен; у string он сравнивает содержимое. Equals — виртуальный метод для значимого сравнения; у record и struct сравнение по значению.

**Memory cue**  
`==` = operator (overloadable). Equals = virtual method. ReferenceEquals = same object.

**Common trap**  
Comparing two DTOs with `==` in a test and expecting field comparison.

**Possible follow-up questions**
- How do you compare two objects field by field in a test?
- What is `string.Equals(a, b, StringComparison.OrdinalIgnoreCase)`?

### What is the purpose of GetHashCode() and ToString()?

**English interview answer**  
GetHashCode returns a number used by hash-based collections (Dictionary, HashSet) to choose a bucket; equal objects must return equal hash codes. ToString returns a human-readable representation; overriding it on models makes test failure messages and logs much more readable. Records generate both automatically.

**Простое объяснение на русском**  
GetHashCode нужен Dictionary и HashSet для выбора бакета; равные объекты обязаны давать одинаковый хеш. ToString — читаемое представление; переопределение делает сообщения об ошибках в тестах понятнее.

**Memory cue**  
Hash for collections; ToString for humans and logs.

**Common trap**  
Using a mutable field in GetHashCode for an object used as a dictionary key.

**Possible follow-up questions**
- What does `HashCode.Combine` do?
- What does a record's ToString look like?

### What is the difference between `is` and `as`, and what is pattern matching?

**English interview answer**  
`is` checks whether an object is of a type and can declare a variable: `if (response is ErrorResponse error)`. `as` tries a reference or nullable conversion and returns null instead of throwing. Pattern matching extends this with switch expressions, property patterns and relational patterns — for example `status switch { >= 500 => "server", >= 400 => "client", _ => "ok" }`.

**Простое объяснение на русском**  
is проверяет тип и может сразу объявить переменную. as пытается привести и возвращает null вместо исключения. Pattern matching — switch-выражения, шаблоны свойств и сравнений.

**Memory cue**  
`is` = check (+ bind). `as` = try cast, null on fail.

**Common trap**  
Using `as` and then not checking for null.

**Possible follow-up questions**
- What is a property pattern?
- When does a direct cast throw?

### What is the difference between implicit and explicit conversion, and checked versus unchecked?

**English interview answer**  
Implicit conversions are safe and automatic, like int to long. Explicit conversions need a cast because data can be lost, like double to int (truncation) or long to int (overflow). By default integer overflow silently wraps around (unchecked); in a `checked` block or with the compiler option it throws OverflowException. For money and counters overflow checks matter.

**Простое объяснение на русском**  
Неявное преобразование безопасно (int → long). Явное требует приведения и может терять данные (double → int). По умолчанию переполнение целых тихо «заворачивается»; в checked выбрасывается OverflowException.

**Memory cue**  
Implicit = safe. Explicit = possible loss. checked = throw on overflow.

**Common trap**  
Not knowing that `int.MaxValue + 1` silently becomes negative.

**Possible follow-up questions**
- How do Convert.ToInt32 and a cast differ for 2.5?
- When would you enable checked arithmetic?

### What is the difference between compile-time and runtime errors, and what does the C# compiler do?

**English interview answer**  
The compiler checks syntax and types and compiles C# into IL in an assembly; compile-time errors (type mismatch, missing member) stop the build. Runtime errors happen while the code runs: NullReferenceException, InvalidCastException, timeouts, wrong data. Strong typing, nullable analysis and analyzers move many errors from runtime to compile time.

**Простое объяснение на русском**  
Компилятор проверяет синтаксис и типы и превращает C# в IL. Ошибки компиляции останавливают сборку, ошибки выполнения происходят во время работы. Строгая типизация переносит ошибки в компиляцию.

**Memory cue**  
Compile time = build fails. Runtime = exception while running.

**Common trap**  
Treating compiler warnings as noise — nullable warnings often predict real NullReferenceExceptions.

**Possible follow-up questions**
- What are Roslyn analyzers?
- Would you treat warnings as errors in a test project?

### What are namespaces and `using` directives?

**English interview answer**  
A namespace groups related types and avoids name collisions, like `MyTests.Api.Clients`. A `using` directive imports a namespace so you can use short type names; aliases solve conflicts (`using Json = System.Text.Json`). Global usings and implicit usings (in .NET 6+) reduce repetition. This is different from the `using` statement, which disposes resources.

**Простое объяснение на русском**  
Пространство имён группирует типы и защищает от конфликтов имён. using-директива подключает namespace. Это не то же самое, что оператор using для освобождения ресурсов.

**Memory cue**  
Namespace = folder for types. using directive = import.

**Common trap**  
Confusing the using directive with the using statement.

**Possible follow-up questions**
- What are global usings?
- How do you resolve two types with the same name?

## C# 02. Types & Class Design

**Tracks** csharp

### What is the difference between class and struct in C#?

**English interview answer**  
A class is a reference type, supports inheritance and is allocated on the heap. A struct is a value type: copied on assignment, cannot inherit from another struct or class (only implement interfaces), and is good for small, immutable data like a Point or Money. Large or mutable structs cause confusing copy bugs and extra copying cost.

**Простое объяснение на русском**  
Класс — ссылочный тип с наследованием. Структура — значимый тип, копируется при присваивании, без наследования; подходит для маленьких неизменяемых значений.

**Memory cue**  
Class = identity, reference. Struct = small immutable value.

**Common trap**  
Making a mutable struct and changing a copy instead of the original.

**Possible follow-up questions**
- When would you choose struct over class?
- What is a `readonly struct`?

### What is the difference between class and record, and between record and record struct?

**English interview answer**  
A record (record class) is a reference type with value-based equality, a generated ToString, deconstruction and non-destructive mutation with `with`; it is great for DTOs and test data. A class uses reference equality by default. A record struct is a value type with the same record features. Positional records `record Payment(decimal Amount, string Currency)` are concise and immutable by default.

**Простое объяснение на русском**  
record — ссылочный тип со сравнением по значению, ToString и with. Идеален для DTO и тестовых данных. record struct — то же, но значимый тип.

**Memory cue**  
record = data with value equality. with = copy with changes.

**Common trap**  
Thinking `with` mutates the original record.

**Possible follow-up questions**
- Why are records handy for comparing API responses?
- Are positional record properties mutable?

### When would you choose struct, record or class for test automation code?

**English interview answer**  
Class for objects with behaviour and identity: page objects, API clients, services. Record for immutable data: request and response DTOs, test data, expected results, because equality and ToString make assertions easy. Struct rarely — only for tiny value objects where allocation matters, which is unusual in test code.

**Простое объяснение на русском**  
Класс — для объектов с поведением (page objects, клиенты). Record — для неизменяемых данных (DTO, ожидаемые результаты). Struct в тестах почти не нужен.

**Memory cue**  
Behaviour → class. Data → record. Tiny value → struct.

**Common trap**  
Using mutable classes for test data shared between tests.

**Possible follow-up questions**
- How do records help with `Assert.That(actual, Is.EqualTo(expected))`?
- Can records inherit?

### What is the difference between `virtual`, `override`, `abstract`, `new` and `sealed`?

**English interview answer**  
`virtual` allows a method to be overridden; `override` replaces it in a derived class, and the call is chosen by the runtime type. `abstract` declares a member without implementation that derived classes must override. `new` hides a base member — the call depends on the variable's compile-time type, which is confusing. `sealed` forbids further inheritance or overriding.

**Простое объяснение на русском**  
virtual разрешает переопределение, override переопределяет (выбор по реальному типу), abstract требует реализации, new скрывает метод (выбор по типу переменной), sealed запрещает наследование.

**Memory cue**  
override = polymorphism. new = hiding, avoid.

**Common trap**  
Using `new` by accident and getting base behaviour through a base reference.

**Possible follow-up questions**
- What happens when you call a `new` method through a base reference?
- Why seal a class?

### What is constructor chaining and object initialization order?

**English interview answer**  
Constructor chaining calls another constructor with `this(...)` in the same class or `base(...)` in the base class, avoiding duplicated initialization. Order: field initializers of the derived class, then base class field initializers and constructor, then the derived constructor body. Calling virtual methods from a base constructor is risky because the derived object is not fully initialized.

**Простое объяснение на русском**  
Цепочка конструкторов — вызов this(...) или base(...), чтобы не дублировать инициализацию. Вызов виртуальных методов из базового конструктора опасен — наследник ещё не готов.

**Memory cue**  
this(...) same class, base(...) parent.

**Common trap**  
Calling an overridable method from a base constructor.

**Possible follow-up questions**
- What is a primary constructor in C# 12?
- What is a static constructor?

### What is a static class and when is it appropriate?

**English interview answer**  
A static class cannot be instantiated or inherited and contains only static members. It fits stateless helpers and extension methods — string utilities, assertion extensions. It is inappropriate for anything with state or dependencies, because static code cannot be replaced in tests and static state breaks parallel runs.

**Простое объяснение на русском**  
Статический класс нельзя создать и наследовать. Подходит для helper-ов без состояния и extension-методов. Не подходит для состояния и зависимостей.

**Memory cue**  
Static class = stateless helpers + extensions only.

**Common trap**  
Putting the WebDriver or config cache with mutable state in a static class.

**Possible follow-up questions**
- What are extension methods?
- How do you replace static helpers in tests?

### What are partial classes and sealed classes used for?

**English interview answer**  
A partial class splits one class across several files; it is mostly used with generated code (designers, source generators, gRPC or OpenAPI clients) so you can extend generated types without editing them. A sealed class cannot be inherited; it communicates intent, prevents fragile inheritance and can allow small runtime optimizations.

**Простое объяснение на русском**  
partial — один класс в нескольких файлах, обычно для расширения сгенерированного кода. sealed — запрет наследования, показывает намерение и защищает от хрупких иерархий.

**Memory cue**  
partial = extend generated code. sealed = no subclasses.

**Common trap**  
Using partial to hide a God class across many files.

**Possible follow-up questions**
- Where have you seen partial classes in practice?
- Should test classes be sealed?

### What are generics and generic constraints?

**English interview answer**  
Generics let you write type-safe reusable code with type parameters — `List<T>`, `ApiResponse<T>`, `Repository<TEntity>` — without casts or boxing. Constraints limit what T can be so the code can use its capabilities: `where T : class`, `where T : struct`, `where T : new()` (has a parameterless constructor), `where T : IEntity`, `where T : notnull`.

**Простое объяснение на русском**  
Дженерики — типобезопасный переиспользуемый код с параметрами типа без приведений и упаковки. Ограничения (where) задают, каким может быть T.

**Memory cue**  
Generics = reuse with type safety. where = what T must support.

**Common trap**  
Using `object` everywhere instead of generics.

**Possible follow-up questions**
- How would you write a generic `Deserialize<T>` helper?
- What is covariance (`IEnumerable<out T>`)?

### What are covariance and contravariance at a high level?

**English interview answer**  
Covariance (`out T`) lets you use a more derived type where a base type is expected for outputs — `IEnumerable<string>` can be used as `IEnumerable<object>`. Contravariance (`in T`) works for inputs — an `Action<object>` can be used as `Action<string>`. They apply to generic interfaces and delegates, not to classes like List<T>.

**Простое объяснение на русском**  
Ковариантность (out) — можно отдать IEnumerable<string> туда, где ждут IEnumerable<object>. Контравариантность (in) — для входных параметров, например Action<object> как Action<string>.

**Memory cue**  
out = producers (covariant). in = consumers (contravariant).

**Common trap**  
Expecting `List<string>` to be assignable to `List<object>`.

**Possible follow-up questions**
- Why is List<T> not covariant?
- Where does Func<in T, out TResult> use both?

### What are extension methods and how are they used in test code?

**English interview answer**  
Extension methods are static methods in a static class with `this` on the first parameter, so they can be called like instance methods: `response.ShouldBeSuccess()`. They are useful for readable assertion helpers, fluent builders and LINQ itself. Overusing them hides where logic lives and can collide with library methods.

**Простое объяснение на русском**  
Extension-методы — статические методы с this у первого параметра, вызываются как методы экземпляра. Удобны для читаемых ассертов и билдеров.

**Memory cue**  
static class + this parameter = fluent helpers.

**Common trap**  
Putting business logic in extensions where nobody can find it.

**Possible follow-up questions**
- How does LINQ use extension methods?
- Can an extension method access private members?

### What is a primary constructor and what are `init` and `required` members?

**English interview answer**  
Primary constructors (C# 12 for classes) declare constructor parameters on the type itself — `class PaymentClient(HttpClient http)` — handy for dependency injection. `init` accessors allow setting a property only during object initialization, which gives immutable objects with initializer syntax. `required` (C# 11) forces callers to set a member in the initializer, catching missing fields at compile time.

**Простое объяснение на русском**  
Primary constructor — параметры конструктора прямо в объявлении класса, удобно для DI. init — свойство можно задать только при создании. required — компилятор заставляет его задать.

**Memory cue**  
init = set once. required = must set.

**Common trap**  
Assuming primary constructor parameters are readonly fields — they can be reassigned.

**Possible follow-up questions**
- How would you use required in a request DTO?
- When to use records instead?

## C# 03. Collections, Generics, Equality

**Tracks** csharp

### What is the difference between List<T> and an array?

**English interview answer**  
An array has a fixed length set at creation and is slightly faster and lighter. `List<T>` wraps an array that grows automatically (doubling capacity), supports Add, Remove and Insert, and is the default choice for collections of unknown size. Both give O(1) index access; Insert or Remove in the middle of a list is O(n).

**Простое объяснение на русском**  
Массив фиксированной длины, List<T> — динамический массив, который растёт автоматически. Доступ по индексу O(1) у обоих, вставка и удаление в середине списка O(n).

**Memory cue**  
Fixed size → array. Growing → List<T>.

**Common trap**  
Calling `list.Remove` in a loop over a big list — O(n²).

**Possible follow-up questions**
- What is Capacity in List<T>?
- When would you return IReadOnlyList<T>?

### What is the difference between List<T>, LinkedList<T> and HashSet<T>?

**English interview answer**  
List<T> is a dynamic array: fast index access, ordered, allows duplicates, Contains is O(n). LinkedList<T> is a doubly linked list: O(1) insert and remove when you already have the node, but no index access. HashSet<T> stores unique items with average O(1) Add and Contains, has no index access and no guaranteed order.

**Простое объяснение на русском**  
List — динамический массив, порядок, дубли, Contains за O(n). LinkedList — двусвязный список, редко нужен. HashSet — уникальные элементы и Contains за O(1), без порядка.

**Memory cue**  
Ordered with duplicates → List. Unique + fast contains → HashSet.

**Common trap**  
Using list.Contains in a loop where a HashSet would be O(n) total.

**Possible follow-up questions**
- How do you get the unique values of a list?
- What does HashSet.Add return for a duplicate?

### How does Dictionary<TKey, TValue> work and how is it different from Hashtable?

**English interview answer**  
Dictionary computes the key's hash code to find a bucket, then uses Equals to find the exact key; lookups, inserts and deletes are O(1) on average. Keys must be unique and not null. Hashtable is the old non-generic version storing object keys and values — it boxes value types and needs casts — so Dictionary is preferred. Indexer access to a missing key throws KeyNotFoundException; TryGetValue avoids it.

**Простое объяснение на русском**  
Dictionary берёт хеш ключа, находит бакет и сравнивает ключ через Equals — в среднем O(1). Hashtable — старая необобщённая версия с упаковкой и приведениями.

**Memory cue**  
Hash → bucket → Equals. Use TryGetValue.

**Common trap**  
Using `dict[key]` for a key that may be missing.

**Possible follow-up questions**
- How do you count word frequencies with a dictionary?
- What happens on Add with an existing key?

### How does HashSet<T> work and what are its typical uses in tests?

**English interview answer**  
HashSet uses the same hashing mechanism as Dictionary but stores only keys. It is used to check uniqueness (Add returns false for duplicates), fast membership tests, and set operations — IntersectWith, UnionWith, ExceptWith, SetEquals. In tests it helps compare unordered collections or collect unique failed test names.

**Простое объяснение на русском**  
HashSet работает как Dictionary без значений. Нужен для уникальности, быстрых проверок и операций над множествами. В тестах — для сравнения неупорядоченных коллекций.

**Memory cue**  
Unique + fast contains + set operations.

**Common trap**  
Comparing two lists with SequenceEqual when order does not matter.

**Possible follow-up questions**
- How would you check that two API lists contain the same ids?
- What is SetEquals?

### What is the difference between reference equality and value equality, and what is IEquatable<T>?

**English interview answer**  
Reference equality means two variables point to the same object. Value equality means two objects have the same data. Classes use reference equality by default; records and structs use value equality. Implementing `IEquatable<T>` gives a strongly typed Equals(T) without boxing and is used by generic collections; you must override Equals(object) and GetHashCode consistently.

**Простое объяснение на русском**  
Ссылочное равенство — один и тот же объект. Значимое — одинаковые данные. IEquatable<T> даёт типизированный Equals без упаковки; Equals и GetHashCode должны быть согласованы.

**Memory cue**  
Same object vs same data. IEquatable<T> + GetHashCode together.

**Common trap**  
Overriding Equals but not GetHashCode.

**Possible follow-up questions**
- What happens in a Dictionary if GetHashCode is wrong?
- How do records implement equality?

### What is the difference between Queue<T> and Stack<T>, and when would you use SortedDictionary or SortedSet?

**English interview answer**  
Queue<T> is FIFO with Enqueue and Dequeue; Stack<T> is LIFO with Push and Pop; both are O(1). SortedDictionary and SortedSet keep items ordered by key through a balanced tree, giving O(log n) operations — useful when you need ordered iteration or range queries, for example events sorted by timestamp. PriorityQueue<TElement, TPriority> (.NET 6+) returns the item with the smallest priority first.

**Простое объяснение на русском**  
Queue — первым пришёл, первым ушёл; Stack — последним пришёл, первым ушёл. SortedDictionary и SortedSet хранят элементы отсортированными (O(log n)).

**Memory cue**  
FIFO Queue, LIFO Stack, sorted tree O(log n).

**Common trap**  
Sorting a Dictionary and expecting it to keep the order.

**Possible follow-up questions**
- How would you implement bracket validation?
- What is PriorityQueue used for?

### When should you use IEnumerable<T>, ICollection<T>, IList<T> or IReadOnlyList<T> in signatures?

**English interview answer**  
IEnumerable<T> means "can be iterated", possibly lazily and possibly only once. ICollection<T> adds Count, Add and Remove. IList<T> adds index access. IReadOnlyList<T> and IReadOnlyCollection<T> give Count and index access without modification. I accept the most general type I need in parameters and return read-only types from methods to protect internal data.

**Простое объяснение на русском**  
IEnumerable — только перебор (возможно ленивый). ICollection — плюс Count и изменение. IList — плюс индексы. IReadOnlyList — чтение с индексами без изменения. Принимаю самый общий тип, возвращаю read-only.

**Memory cue**  
Accept general, return read-only.

**Common trap**  
Returning IEnumerable from a lazy query and enumerating it several times.

**Possible follow-up questions**
- What is the danger of passing IEnumerable around?
- Is IReadOnlyList truly immutable?

### What are immutable and frozen collections in .NET?

**English interview answer**  
`ImmutableList<T>`, `ImmutableDictionary<TKey, TValue>` and others (System.Collections.Immutable) never change; modifications return new instances, so they are safe to share between threads and tests. `FrozenDictionary` and `FrozenSet` (.NET 8) are read-only collections optimized for very fast lookups after one-time creation — good for static reference data.

**Простое объяснение на русском**  
Immutable-коллекции никогда не меняются, изменения возвращают новую копию — безопасно делить между потоками. Frozen-коллекции (.NET 8) оптимизированы для быстрого чтения неизменяемых данных.

**Memory cue**  
Immutable = new copy on change. Frozen = built once, read fast.

**Common trap**  
Using ReadOnlyCollection and assuming the underlying list cannot change.

**Possible follow-up questions**
- Where would you use a frozen dictionary in a framework?
- What is the cost of immutable collections?

### What are the complexity trade-offs of List, Dictionary and HashSet?

**English interview answer**  
List: index O(1), Add amortized O(1), Contains and Remove O(n), Insert in the middle O(n). Dictionary and HashSet: Add, Remove and lookup O(1) on average, but more memory and no order or index. Sorted collections: O(log n) with ordering. Choice depends on the main operation.

**Простое объяснение на русском**  
List: индекс O(1), Contains O(n). Dictionary и HashSet: поиск O(1) в среднем, но больше памяти и нет порядка. Sorted-коллекции — O(log n) с порядком.

**Memory cue**  
List scans, hash looks up, tree sorts.

**Common trap**  
Forgetting that hash-based collections use more memory.

**Possible follow-up questions**
- What is amortized O(1)?
- Which would you use to store test results by id?

## C# 04. LINQ

**Tracks** csharp

### What is LINQ and what is the difference between query syntax and method syntax?

**English interview answer**  
LINQ (Language Integrated Query) is a set of extension methods and query syntax for working with sequences — in-memory collections, databases through EF Core, XML. Query syntax looks like SQL (`from p in payments where p.Amount > 100 select p`); method syntax uses chained lambdas (`payments.Where(p => p.Amount > 100)`). The compiler translates query syntax into method calls; method syntax is more common and complete.

**Простое объяснение на русском**  
LINQ — методы и синтаксис запросов для работы с коллекциями, БД, XML. Синтаксис запросов похож на SQL, методный — цепочки лямбд. Компилятор превращает первый во второй.

**Memory cue**  
Query syntax compiles into method calls.

**Common trap**  
Thinking query syntax is faster.

**Possible follow-up questions**
- Which operators exist only in method syntax?
- What is IQueryable?

### What is deferred execution and why can it be dangerous?

**English interview answer**  
Most LINQ operators (Where, Select, OrderBy) build a query that runs only when it is enumerated — by foreach, ToList, Count, First. If the source changes before enumeration, you get different results; if you enumerate twice, the work and side effects run twice — for example two API calls or DB queries. Materialize with ToList or ToArray when you need a stable snapshot.

**Простое объяснение на русском**  
Большинство операторов LINQ откладывают выполнение до перебора. Если источник изменился — другой результат; если перебрать дважды — работа (и запросы к API/БД) выполнится дважды. Нужен снимок — ToList.

**Memory cue**  
Query runs when enumerated, every time it is enumerated.

**Common trap**  
Enumerating an IEnumerable built from an API call twice and calling the API twice.

**Possible follow-up questions**
- Which operators execute immediately?
- What does ReSharper's "possible multiple enumeration" warning mean?

### What is the difference between Select and Where, and between Select and SelectMany?

**English interview answer**  
Where filters elements by a condition and keeps the same type. Select projects each element into something else — `payments.Select(p => p.Id)`. SelectMany flattens nested collections — from a list of orders, each with a list of items, `orders.SelectMany(o => o.Items)` gives one flat list of items.

**Простое объяснение на русском**  
Where фильтрует, Select преобразует каждый элемент, SelectMany разворачивает вложенные коллекции в один плоский список.

**Memory cue**  
Where = filter. Select = transform. SelectMany = flatten.

**Common trap**  
Using Select for nested lists and getting IEnumerable<IEnumerable<T>>.

**Possible follow-up questions**
- How would you get all error messages from a list of responses?
- What is projection?

### What is the difference between First, FirstOrDefault, Single and SingleOrDefault?

**English interview answer**  
First returns the first match and throws if there is none. FirstOrDefault returns the default (null or 0) if there is none. Single returns the only match and throws if there are zero or more than one. SingleOrDefault returns the default for zero and throws for more than one. In tests Single is valuable because it asserts uniqueness.

**Простое объяснение на русском**  
First — первый, исключение если нет. FirstOrDefault — default если нет. Single — ровно один, иначе исключение. SingleOrDefault — default для нуля, исключение если больше одного.

**Memory cue**  
First = at least one. Single = exactly one.

**Common trap**  
Using FirstOrDefault and then dereferencing null.

**Possible follow-up questions**
- Why is Single useful in API tests?
- What does FirstOrDefault return for an int list?

### What is the difference between Any, All and Count?

**English interview answer**  
Any returns true if at least one element matches and stops at the first match. All returns true if every element matches (and true for an empty sequence). Count counts all matching elements, enumerating the whole sequence. To check existence use Any, not `Count() > 0`.

**Простое объяснение на русском**  
Any — есть ли хотя бы один (останавливается на первом). All — все ли подходят (для пустой коллекции true). Count перебирает всё. Для проверки наличия — Any.

**Memory cue**  
Any for existence, Count for numbers.

**Common trap**  
Forgetting that All() is true for an empty list, which hides empty API responses.

**Possible follow-up questions**
- How would you assert that every payment in a list is captured?
- Why might All be misleading?

### How do OrderBy/ThenBy, GroupBy and Join work?

**English interview answer**  
OrderBy sorts by a key and ThenBy adds a secondary key for ties (calling OrderBy twice discards the first sort). GroupBy groups elements by a key into IGrouping<TKey, T> — useful for counting by status. Join matches elements from two sequences by keys, like an inner join in SQL; GroupJoin gives a left-join-like result.

**Простое объяснение на русском**  
OrderBy сортирует, ThenBy — вторичная сортировка (два OrderBy подряд сбрасывают первый). GroupBy группирует по ключу. Join соединяет две последовательности по ключам, как INNER JOIN.

**Memory cue**  
OrderBy + ThenBy. GroupBy → groups. Join = inner join.

**Common trap**  
Calling OrderBy twice instead of OrderBy + ThenBy.

**Possible follow-up questions**
- How do you count payments by status with LINQ?
- How do you do a left join in LINQ?

### What are aggregation operators and what is yield return?

**English interview answer**  
Aggregation operators reduce a sequence to a value: Sum, Count, Min, Max, Average, Aggregate. `yield return` lets a method return an IEnumerable lazily, producing items one by one without building a whole list; the compiler generates a state machine. It is useful for streaming large data or generating test cases.

**Простое объяснение на русском**  
Агрегаты (Sum, Count, Min, Max, Average, Aggregate) сводят коллекцию к одному значению. yield return лениво отдаёт элементы по одному, компилятор делает из метода машину состояний.

**Memory cue**  
Aggregate = reduce to one. yield = lazy generator.

**Common trap**  
Calling Max on an empty sequence of non-nullable numbers, which throws.

**Possible follow-up questions**
- How would you use yield for NUnit TestCaseSource?
- What happens if you never enumerate a yield method?

### What is the difference between Cast<T> and OfType<T>, and what is AsEnumerable used for?

**English interview answer**  
Cast<T> casts every element and throws if one cannot be cast. OfType<T> filters and returns only elements that are of type T. AsEnumerable switches from IQueryable (translated to SQL by EF Core) to in-memory LINQ, so the rest of the query runs in C# — useful for logic the database provider cannot translate, but it can load too much data.

**Простое объяснение на русском**  
Cast<T> приводит каждый элемент и падает на неподходящем. OfType<T> отбирает только подходящие. AsEnumerable переключает запрос из SQL в память.

**Memory cue**  
Cast = all or throw. OfType = filter by type.

**Common trap**  
Calling AsEnumerable too early and loading a whole table into memory.

**Possible follow-up questions**
- What is the difference between IQueryable and IEnumerable?
- Where can EF Core fail to translate LINQ?

### When should you materialize with ToList and what are common LINQ mistakes in test code?

**English interview answer**  
Materialize when you enumerate more than once, need a stable snapshot, or want to run the query at a specific moment (for example before the data changes). Common mistakes: multiple enumeration, side effects inside Select, FirstOrDefault without a null check, Count() > 0 instead of Any(), OrderBy twice, and very long chained queries that are hard to debug.

**Простое объяснение на русском**  
ToList — когда перебираете несколько раз или нужен снимок. Ошибки: многократный перебор, побочные эффекты в Select, FirstOrDefault без проверки null, Count() > 0 вместо Any(), OrderBy дважды.

**Memory cue**  
Enumerate once or materialize.

**Common trap**  
Putting API calls inside Select and executing them lazily at an unexpected moment.

**Possible follow-up questions**
- How would you debug a long LINQ chain?
- Does ToList hurt performance?

### Why can LINQ hurt performance?

**English interview answer**  
LINQ adds delegate calls, iterator allocations and sometimes hidden repeated enumeration; nested Where/Contains on lists can become O(n²); with EF Core a bad query can load whole tables or cause N+1 queries. In test code this is rarely critical, but large data sets and repeated enumeration should be watched.

**Простое объяснение на русском**  
LINQ добавляет делегаты и аллокации, может скрыто перебирать коллекцию многократно, а Contains по списку внутри Where даёт O(n²). В EF Core — N+1 запросы.

**Memory cue**  
Watch repeated enumeration and O(n²) lookups.

**Common trap**  
Optimizing LINQ in tests before measuring anything.

**Possible follow-up questions**
- How would you fix a Where + list.Contains O(n²) query?
- What is the N+1 problem?

## C# 05. Exceptions & IDisposable

**Tracks** csharp

### How does exception handling work in C# with try, catch and finally?

**English interview answer**  
Code that may fail goes into try; catch blocks handle specific exception types from most specific to most general, optionally with filters (`catch (HttpRequestException ex) when (ex.StatusCode == 503)`); finally always runs, whether an exception happened or not, and is used for cleanup. Unhandled exceptions bubble up the call stack.

**Простое объяснение на русском**  
try — опасный код, catch — обработка конкретных исключений (от частных к общим, можно с фильтром when), finally выполняется всегда и нужен для очистки.

**Memory cue**  
try → catch specific → finally always.

**Common trap**  
Catching Exception everywhere and swallowing it.

**Possible follow-up questions**
- What is an exception filter?
- When does finally not run?

### When should you throw an exception and why should exceptions not be used for normal control flow?

**English interview answer**  
Throw when a method cannot do what its name promises — invalid arguments, broken invariants, failed external calls. Do not use exceptions for expected outcomes like "item not found" in a search; use return values like TryGet, null or a result type. Exceptions are expensive and make the flow hard to read.

**Простое объяснение на русском**  
Исключение — когда метод не может выполнить обещанное. Для ожидаемых ситуаций (не нашли элемент) — TryGet, null или Result. Исключения дорогие и запутывают логику.

**Memory cue**  
Exceptional = throw. Expected = return value.

**Common trap**  
Using try/catch around element lookup as an if-statement.

**Possible follow-up questions**
- What is the TryParse pattern?
- When would a test helper throw?

### What is the difference between `throw` and `throw ex`, and how can a stack trace be lost?

**English interview answer**  
`throw;` rethrows the current exception and preserves the original stack trace. `throw ex;` resets the stack trace to the current line, so you lose where the error really happened. Stack traces are also lost when you wrap an exception without passing it as InnerException or when you log and throw a new one without the original.

**Простое объяснение на русском**  
throw; сохраняет оригинальный стек-трейс, throw ex; обнуляет его на текущую строку. Ещё стек теряется, если обернуть исключение, не передав InnerException.

**Memory cue**  
`throw;` keeps the trace. `throw ex;` loses it.

**Common trap**  
Writing `throw ex;` in framework code and debugging the wrong line.

**Possible follow-up questions**
- How do you wrap an exception correctly?
- What is ExceptionDispatchInfo?

### What is the purpose of custom exceptions and how would you wrap low-level exceptions in framework code?

**English interview answer**  
Custom exceptions express domain meaning — `ElementNotInteractableAfterRetriesException`, `ApiContractException` — and carry extra context like URL, locator or response body. Framework code catches low-level exceptions where it can add useful context and rethrows a custom one with the original as InnerException, so the test report shows both what failed and why.

**Простое объяснение на русском**  
Свои исключения дают смысл и контекст (URL, локатор, тело ответа). Фреймворк ловит низкоуровневое исключение, добавляет контекст и бросает своё с InnerException.

**Memory cue**  
Wrap with context, keep InnerException.

**Common trap**  
Wrapping and discarding the original exception.

**Possible follow-up questions**
- What context would you add to an API exception?
- When is a custom exception overkill?

### When should test code catch exceptions, and when should it fail fast?

**English interview answer**  
Test code should mostly fail fast — let exceptions fail the test with a clear message. Catch only when the exception is the expected behaviour (assert with `Assert.Throws` or `Should().Throw`), when you add context and rethrow, or in cleanup so a teardown failure does not hide the original one. Never swallow exceptions silently.

**Простое объяснение на русском**  
Тесты должны падать быстро. Ловить — только если исключение ожидаемо (Assert.Throws), чтобы добавить контекст, или в очистке. Никогда не глотать молча.

**Memory cue**  
Fail fast; catch only to assert, enrich or clean up.

**Common trap**  
`try { ... } catch { }` in a test that then passes.

**Possible follow-up questions**
- How do you assert an async method throws?
- How do you avoid teardown errors hiding the real failure?

### What are bad exception handling patterns in automation?

**English interview answer**  
Empty catch blocks, catching Exception and returning false, logging and continuing as if nothing happened, `throw ex;`, retrying on every exception including assertion failures, and putting try/catch around the whole test. They make tests pass when the product is broken or make failures impossible to debug.

**Простое объяснение на русском**  
Пустые catch, catch (Exception) с return false, логирование и продолжение работы, throw ex, ретраи на любом исключении, try/catch вокруг всего теста.

**Memory cue**  
Swallowed exception = hidden bug.

**Common trap**  
Retrying assertion failures as if they were transient errors.

**Possible follow-up questions**
- How do you review exception handling in a PR?
- When is catching Exception acceptable?

### What is the difference between business failure and technical failure in tests?

**English interview answer**  
A business failure means the product did something wrong — wrong amount, wrong status, a validation that should reject but accepted; it is a product bug. A technical failure means the test could not check the behaviour — timeout, environment down, locator not found, test data missing. Reports should separate them so the team reacts correctly.

**Простое объяснение на русском**  
Бизнес-падение — продукт сделал неправильно (баг). Техническое — тест не смог проверить (таймаут, окружение, локатор, данные). В отчётах их нужно различать.

**Memory cue**  
Wrong result = business. Could not check = technical.

**Common trap**  
Reporting technical failures as product bugs.

**Possible follow-up questions**
- How would you mark technical failures in NUnit?
- What is Assert.Inconclusive?

### What is IDisposable and why is it needed if there is a garbage collector?

**English interview answer**  
The GC frees managed memory, but not unmanaged or external resources — file handles, sockets, DB connections, browser processes — and it runs at an unpredictable time. IDisposable.Dispose releases these resources deterministically. In tests, WebDriver, Playwright browsers, HttpResponseMessage, streams and DB connections must be disposed, otherwise you leak processes and connections.

**Простое объяснение на русском**  
GC освобождает только управляемую память и в непредсказуемый момент. Dispose освобождает файлы, сокеты, соединения, процессы браузера сразу. В тестах драйвер, браузер, потоки и соединения нужно закрывать.

**Memory cue**  
GC = memory, later. Dispose = resources, now.

**Common trap**  
Not disposing WebDriver and ending with dozens of zombie chromedriver processes.

**Possible follow-up questions**
- What resources should usually be disposed?
- What happens if Dispose is called twice?

### What is the purpose of the using statement and `using var`?

**English interview answer**  
The using statement calls Dispose automatically at the end of the block, even if an exception is thrown — it compiles to try/finally. `using var x = ...;` (C# 8) disposes at the end of the enclosing scope without extra braces. `await using` does the same for IAsyncDisposable.

**Простое объяснение на русском**  
using вызывает Dispose в конце блока даже при исключении (это try/finally). using var освобождает в конце области видимости. await using — для асинхронного освобождения.

**Memory cue**  
using = try/finally + Dispose.

**Common trap**  
Returning an object from inside a using block that is already disposed.

**Possible follow-up questions**
- What is IAsyncDisposable?
- When would you dispose HttpClient?

### What is the dispose pattern and the difference between a finalizer and Dispose?

**English interview answer**  
Dispose releases resources deterministically when the caller is done. A finalizer (~ClassName) is called by the GC before reclaiming the object, at an unpredictable time, as a safety net for unmanaged resources; it delays collection. The classic dispose pattern has `Dispose(bool disposing)`, calls `GC.SuppressFinalize(this)` in Dispose, and releases managed resources only when disposing is true. Most classes only wrap other disposables and need a simple Dispose without a finalizer.

**Простое объяснение на русском**  
Dispose освобождает ресурсы сразу и детерминированно. Финализатор вызывает GC в неизвестный момент как страховка для неуправляемых ресурсов. Большинству классов финализатор не нужен.

**Memory cue**  
Dispose = now and explicit. Finalizer = later, safety net.

**Common trap**  
Adding finalizers to ordinary classes.

**Possible follow-up questions**
- What does GC.SuppressFinalize do?
- What is SafeHandle?

### How would you handle cleanup in a failed UI test?

**English interview answer**  
Cleanup goes into teardown (`[TearDown]`, `IAsyncLifetime.DisposeAsync`, fixtures), which runs even if the test fails: first collect artifacts (screenshot, trace, logs), then close the browser or context, then delete test data via the API. Each step is protected so one failing cleanup step does not skip the others or hide the original test failure.

**Простое объяснение на русском**  
Очистка — в teardown, который выполняется и при падении: сначала артефакты, потом закрытие браузера, потом удаление данных. Каждый шаг защищён, чтобы ошибка очистки не скрыла исходное падение.

**Memory cue**  
Artifacts → close → delete data, each step guarded.

**Common trap**  
Closing the browser before taking the failure screenshot.

**Possible follow-up questions**
- How do you know in teardown that the test failed?
- What if data deletion fails?

## C# 06. Delegates, Lambdas, Events

**Tracks** csharp

### What is a delegate in C# and how is it different from a method?

**English interview answer**  
A delegate is a type-safe reference to a method with a specific signature; you can store it in a variable, pass it as a parameter and invoke it later. A method is the code itself; a delegate is an object pointing to one or more methods. Delegates enable callbacks, strategies and events — for example passing a condition into a wait helper.

**Простое объяснение на русском**  
Делегат — типобезопасная ссылка на метод с определённой сигнатурой: её можно хранить, передавать и вызывать позже. Метод — сам код, делегат — объект, указывающий на метод.

**Memory cue**  
Delegate = method in a variable.

**Common trap**  
Thinking delegates are only for events.

**Possible follow-up questions**
- How would you pass a wait condition as a delegate?
- What is a multicast delegate?

### What are Func, Action and Predicate?

**English interview answer**  
They are built-in generic delegate types. `Action<T1..>` takes parameters and returns nothing. `Func<T1.., TResult>` takes parameters and returns a result — the last type argument is the return type. `Predicate<T>` takes one argument and returns bool, equivalent to `Func<T, bool>`. Example: `WaitUntil(Func<bool> condition, TimeSpan timeout)`.

**Простое объяснение на русском**  
Action — без возвращаемого значения, Func — с результатом (последний тип — возвращаемый), Predicate<T> — проверка, возвращающая bool.

**Memory cue**  
Action = void. Func = returns (last type). Predicate = bool.

**Common trap**  
Forgetting that the last generic argument of Func is the return type.

**Possible follow-up questions**
- Write a signature for a retry helper using Func.
- Why does LINQ use Func instead of Predicate?

### What is a lambda expression and what is a closure?

**English interview answer**  
A lambda is an inline anonymous function: `x => x.Amount > 100`. A closure happens when a lambda captures variables from the surrounding scope — the compiler moves them into a hidden class so the lambda can use them later. Captured variables are shared, not copied, so changing them after creating the lambda changes what the lambda sees.

**Простое объяснение на русском**  
Лямбда — анонимная функция прямо в коде. Замыкание — лямбда захватывает внешние переменные; они не копируются, а разделяются, поэтому их изменение видно в лямбде.

**Memory cue**  
Lambda = inline function. Closure = captures variables by reference.

**Common trap**  
Capturing a loop variable or shared state and being surprised later.

**Possible follow-up questions**
- What does the compiler generate for a closure?
- How can closures cause memory leaks?

### What are common mistakes with lambdas and variable capture?

**English interview answer**  
Capturing a variable that changes later (for example a counter or a shared test context), capturing large objects and keeping them alive longer than expected, async lambdas passed to Action (becoming async void), and heavy logic inside lambdas that is hard to debug. In old C# versions, capturing the `for` loop variable was a classic bug; `foreach` was fixed in C# 5.

**Простое объяснение на русском**  
Захват переменной, которая потом меняется; удержание больших объектов в памяти; async-лямбда, переданная в Action (превращается в async void); сложная логика внутри лямбды.

**Memory cue**  
Captured = shared. async lambda into Action = async void.

**Common trap**  
Passing an async lambda to a method that expects Action.

**Possible follow-up questions**
- How do you safely capture a loop variable in a `for` loop?
- What is a static lambda?

### What is an event and how is it different from a delegate field?

**English interview answer**  
An event is a delegate-based publish/subscribe mechanism with restrictions: outside the class, code can only subscribe (+=) or unsubscribe (-=); only the owning class can raise it or reset it. A public delegate field could be invoked or overwritten by anyone. The standard pattern uses `EventHandler<TEventArgs>` with sender and event args.

**Простое объяснение на русском**  
Событие — подписка/отписка на основе делегата: снаружи можно только += и -=, вызвать может только владелец. Публичный делегат кто угодно может вызвать или перезаписать.

**Memory cue**  
Event = delegate with guard rails.

**Common trap**  
Exposing a public Action field instead of an event.

**Possible follow-up questions**
- What is EventHandler<T>?
- How would you raise an event safely?

### How can event subscriptions cause memory leaks?

**English interview answer**  
The publisher's event keeps references to subscribers' handlers. If a long-lived publisher (static service, singleton) has subscribers that never unsubscribe, those subscribers cannot be garbage-collected. In a test framework this happens with static listeners subscribing per test. Fix it by unsubscribing in Dispose or teardown, or by using weak events.

**Простое объяснение на русском**  
Издатель события хранит ссылки на подписчиков. Если долгоживущий издатель держит подписчиков, которые не отписались, их не соберёт GC.

**Memory cue**  
Long-lived publisher + no unsubscribe = leak.

**Common trap**  
Subscribing in every test to a static event and never unsubscribing.

**Possible follow-up questions**
- How do you detect such a leak?
- What is a weak event?

### What are multicast delegates and how does the invocation list work?

**English interview answer**  
A delegate can hold several methods; += adds to its invocation list and -= removes. Invoking it calls all methods in order. If it returns a value, you get only the last method's result; if one handler throws, the remaining handlers are not called unless you iterate GetInvocationList and call each one with its own try/catch.

**Простое объяснение на русском**  
Делегат может хранить несколько методов, вызываются по порядку. Возвращается результат только последнего; исключение в одном обработчике останавливает остальные.

**Memory cue**  
+= adds, -= removes, last result wins.

**Common trap**  
Assuming you get results from all handlers.

**Possible follow-up questions**
- How would you call every handler even if one throws?
- Are delegates immutable?

### When would you use delegates and events in automation code?

**English interview answer**  
Delegates: passing conditions to wait or retry helpers, strategies for data generation, custom assertions, configuring builders with `Action<T>`. Events: framework lifecycle notifications — test started, step finished, request sent — so reporters, loggers and screenshot services can subscribe without the core knowing about them.

**Простое объяснение на русском**  
Делегаты — условия для ожиданий и ретраев, стратегии, настройка билдеров через Action<T>. События — уведомления жизненного цикла, на которые подписываются отчёты и логгеры.

**Memory cue**  
Delegate = pass behaviour. Event = notify listeners.

**Common trap**  
Building a custom event system when the test framework already has hooks.

**Possible follow-up questions**
- Show a builder that takes Action<T> for overrides.
- How would a reporter subscribe to HTTP calls?

## C# 07. Async / Await / Task

**Tracks** csharp

### What is async/await and what does await actually do?

**English interview answer**  
async/await is the task-based model for non-blocking asynchronous code. When execution hits `await` on an incomplete Task, the method returns to its caller, the current thread is freed, and the rest of the method is registered as a continuation that runs when the task completes. The compiler turns the method into a state machine. The code reads sequentially but does not block threads while waiting for I/O.

**Простое объяснение на русском**  
async/await — неблокирующий асинхронный код. На await незавершённой задачи метод возвращает управление, поток освобождается, а продолжение выполнится после завершения задачи. Компилятор строит машину состояний.

**Memory cue**  
await = pause the method, free the thread, resume later.

**Common trap**  
Saying await creates a new thread.

**Possible follow-up questions**
- What happens if the task is already completed?
- What does the compiler generate?

### What happens to the thread when await is hit?

**English interview answer**  
The thread is not blocked — it returns to the caller and then to the thread pool (or the UI loop) and can do other work. When the awaited operation finishes, the continuation runs on a captured synchronization context if one exists, otherwise on any thread pool thread. So code after await may run on a different thread than code before it.

**Простое объяснение на русском**  
Поток не блокируется: он возвращается в пул и делает другую работу. Продолжение выполнится на захваченном контексте синхронизации или на любом потоке из пула.

**Memory cue**  
No thread is waiting during I/O.

**Common trap**  
Using thread-static state and expecting it to be the same after await.

**Possible follow-up questions**
- What is SynchronizationContext?
- Why use AsyncLocal instead of ThreadStatic?

### What is the difference between synchronous and asynchronous code, and CPU-bound versus I/O-bound work?

**English interview answer**  
Synchronous code blocks the thread until the operation finishes; asynchronous code lets the thread do other work while waiting. I/O-bound work (HTTP calls, DB, files) benefits most from async/await because nothing needs to run while waiting. CPU-bound work (heavy calculations) needs a thread to execute; you can offload it with Task.Run or parallelize, but async alone does not make it faster.

**Простое объяснение на русском**  
Синхронный код блокирует поток, асинхронный — нет. I/O-задачи (HTTP, БД, файлы) выигрывают от async. CPU-задачи требуют поток; их можно вынести в Task.Run, но async сам по себе их не ускоряет.

**Memory cue**  
I/O-bound → async/await. CPU-bound → Task.Run / parallel.

**Common trap**  
Wrapping an I/O call in Task.Run "to make it async".

**Possible follow-up questions**
- Is an HTTP call I/O-bound?
- Where is Task.Run useful in tests?

### What is the difference between Task, Task<T>, ValueTask and async void?

**English interview answer**  
Task represents an asynchronous operation without a result; Task<T> with a result. ValueTask<T> avoids an allocation when the result is often available synchronously, but it must be awaited only once. async void cannot be awaited, exceptions from it crash the process or are lost, and test frameworks cannot know when it finishes; it is only for event handlers.

**Простое объяснение на русском**  
Task — асинхронная операция без результата, Task<T> — с результатом. ValueTask экономит аллокацию, но его можно ждать только один раз. async void нельзя дождаться и его исключения теряются — только для обработчиков событий.

**Memory cue**  
Task / Task<T> by default. async void only for events.

**Common trap**  
Writing `async void` test methods.

**Possible follow-up questions**
- Why do test frameworks fail with async void?
- When is ValueTask worth it?

### What happens if you forget to await a task?

**English interview answer**  
The method continues without waiting, so the operation may still be running when the test asserts or finishes; exceptions from it are not observed and get lost; and cleanup can run before the operation completes. The compiler warns (CS4014). In tests this creates false passes and random failures in other tests.

**Простое объяснение на русском**  
Метод идёт дальше, не дождавшись: ассерт выполняется раньше операции, исключение теряется, очистка может пройти раньше времени. В тестах — ложные зелёные и случайные падения.

**Memory cue**  
Not awaited = not finished, not observed.

**Common trap**  
Ignoring the CS4014 warning.

**Possible follow-up questions**
- How do you make forgotten awaits a build error?
- What is fire-and-forget and when is it acceptable?

### What are Task.WhenAll and Task.WhenAny used for?

**English interview answer**  
WhenAll starts waiting for several tasks and completes when all complete — useful for running independent API setup calls concurrently. If several fail, `await` throws the first exception, while the task's Exception property holds all of them. WhenAny completes when the first task completes — useful for timeouts or "first response wins"; the other tasks keep running unless you cancel them.

**Простое объяснение на русском**  
WhenAll ждёт завершения всех задач — удобно для параллельной подготовки данных. WhenAny завершается на первой задаче — для таймаутов; остальные продолжают работать, если их не отменить.

**Memory cue**  
WhenAll = all done. WhenAny = first done.

**Common trap**  
Using WhenAny for a timeout and forgetting to cancel the remaining task.

**Possible follow-up questions**
- How do you get all exceptions from WhenAll?
- How would you limit concurrency of 100 calls?

### How are exceptions handled in async methods?

**English interview answer**  
An exception thrown in an async method is stored in the returned Task and rethrown when the task is awaited, so normal try/catch around await works. If the task is never awaited, the exception is unobserved. `.Result` and `.Wait()` wrap exceptions in AggregateException, while await unwraps the first one.

**Простое объяснение на русском**  
Исключение из async-метода сохраняется в Task и выбрасывается при await, поэтому обычный try/catch работает. .Result и .Wait() оборачивают его в AggregateException.

**Memory cue**  
await rethrows; .Result wraps in AggregateException.

**Common trap**  
Expecting try/catch around a call without await to catch the exception.

**Possible follow-up questions**
- What is AggregateException?
- How do you assert an async exception in NUnit?

### What is a deadlock in async code and what mistakes happen with .Result and .Wait()?

**English interview answer**  
Blocking on async code with .Result or .Wait() in an environment with a single-threaded synchronization context (old ASP.NET, WinForms, WPF, some test runners) can deadlock: the thread waits for the task, and the task's continuation waits for that same thread. Even without a context, blocking wastes threads and can starve the pool. The fix is "async all the way" — await instead of blocking.

**Простое объяснение на русском**  
Блокировка через .Result или .Wait() при однопоточном контексте синхронизации даёт deadlock: поток ждёт задачу, а продолжение задачи ждёт этот поток. Решение — async до конца, await вместо блокировки.

**Memory cue**  
Async all the way. Never .Result in async code.

**Common trap**  
Using .Result in a test helper because "it is simpler".

**Possible follow-up questions**
- Why does ASP.NET Core not deadlock in the same way?
- What is thread pool starvation?

### What is ConfigureAwait(false)?

**English interview answer**  
ConfigureAwait(false) tells await not to resume on the captured synchronization context, so the continuation can run on any thread pool thread. In libraries it avoids deadlocks and context overhead. In ASP.NET Core and most test code there is no special synchronization context, so it matters mainly for shared libraries; in UI apps you must not use it if the continuation touches UI elements.

**Простое объяснение на русском**  
ConfigureAwait(false) говорит не возвращаться на захваченный контекст синхронизации. В библиотеках это защищает от deadlock. В ASP.NET Core и большинстве тестов контекста нет, поэтому эффект небольшой.

**Memory cue**  
ConfigureAwait(false) = do not come back to the context.

**Common trap**  
Thinking it makes code run in parallel.

**Possible follow-up questions**
- When must you not use it?
- Does it matter in xUnit tests?

### When should you use Task.Run and when should you avoid it?

**English interview answer**  
Use Task.Run to move CPU-bound work off a UI thread or to run several CPU-heavy operations in parallel. Avoid it for I/O-bound operations that are already async (HttpClient, DB), and in ASP.NET Core request handling, where it only switches threads and adds overhead. Never use `Task.Run(...).Result` to "make async code sync".

**Простое объяснение на русском**  
Task.Run — для CPU-задач, чтобы не блокировать UI или распараллелить вычисления. Не нужен для асинхронного I/O и в ASP.NET Core. Task.Run(...).Result — антипаттерн.

**Memory cue**  
CPU work → Task.Run. I/O → just await.

**Common trap**  
Wrapping HttpClient calls in Task.Run.

**Possible follow-up questions**
- How would you run 10 CPU-heavy data generators in parallel?
- What does Task.Run return?

### What is CancellationToken and how should cooperative cancellation be implemented?

**English interview answer**  
A CancellationToken is a signal from a CancellationTokenSource that work should stop. Cancellation is cooperative: methods accept the token, pass it to async APIs (HttpClient, DB) and check `token.ThrowIfCancellationRequested()` in loops. When cancelled, they throw OperationCanceledException, which callers treat as cancellation, not failure. Timeouts are often implemented with `CancellationTokenSource(TimeSpan)` or CancelAfter.

**Простое объяснение на русском**  
CancellationToken — сигнал остановить работу. Отмена кооперативная: метод принимает токен, передаёт его в асинхронные API и проверяет в циклах. При отмене — OperationCanceledException.

**Memory cue**  
Accept the token, pass it down, check it in loops.

**Common trap**  
Accepting a token and never passing it to the HTTP call.

**Possible follow-up questions**
- How do you implement a polling helper with timeout?
- Timeout vs cancellation — what is the difference?

### What is the difference between timeout and cancellation?

**English interview answer**  
Cancellation is a general request to stop, from any source — user action, shutdown, another task finishing first. A timeout is one specific reason to cancel: time ran out. In .NET timeouts are often implemented as cancellation, so you need to distinguish them in error messages — HttpClient throws TaskCanceledException on its timeout, which is confusing in test logs.

**Простое объяснение на русском**  
Отмена — общий запрос остановиться по любой причине. Таймаут — частный случай: время вышло. В .NET таймауты часто реализованы через отмену, поэтому в сообщениях об ошибке их нужно различать.

**Memory cue**  
Timeout is one reason for cancellation.

**Common trap**  
Reporting "task was cancelled" without saying it was an HttpClient timeout.

**Possible follow-up questions**
- How do you tell an HttpClient timeout from a user cancellation?
- What is the default HttpClient timeout?

### How is async used in API and UI automation, and what are common anti-patterns?

**English interview answer**  
HttpClient, Playwright for .NET and most DB clients are async, so tests and helpers should be `async Task` all the way. Anti-patterns: async void tests, .Result or .Wait(), forgotten awaits, Task.Run around I/O, Thread.Sleep instead of `await Task.Delay` or proper polling, not passing cancellation tokens, and running unbounded parallel tasks against an environment.

**Простое объяснение на русском**  
HttpClient, Playwright и клиенты БД асинхронные, поэтому тесты и хелперы — async Task до конца. Антипаттерны: async void, .Result, забытый await, Task.Run вокруг I/O, Thread.Sleep, неограниченный параллелизм.

**Memory cue**  
async Task all the way; no .Result, no async void, no sleep.

**Common trap**  
Mixing sync wrappers over async APIs in a framework.

**Possible follow-up questions**
- How would you review async test code?
- How do you limit parallel async calls (SemaphoreSlim, Parallel.ForEachAsync)?

## C# 08. Threading & Synchronization

**Tracks** csharp

### What is the difference between Task, Thread and ThreadPool?

**English interview answer**  
A Thread is an OS thread with its own stack — expensive to create. The ThreadPool keeps reusable worker threads for short work items. A Task is a higher-level representation of an asynchronous operation; it may run on a thread pool thread, or represent I/O with no thread at all. In modern code you use Tasks and rarely create Threads directly.

**Простое объяснение на русском**  
Thread — поток ОС, дорогой в создании. ThreadPool — пул переиспользуемых потоков. Task — абстракция асинхронной операции, может выполняться на потоке пула или вообще не занимать поток (I/O).

**Memory cue**  
Thread = OS worker. Pool = reused workers. Task = operation.

**Common trap**  
Saying every Task is a new thread.

**Possible follow-up questions**
- When would you create a Thread manually?
- What is thread pool starvation?

### What is `lock` and when would you use it?

**English interview answer**  
`lock (obj) { ... }` ensures only one thread at a time executes the block for that lock object; it is based on Monitor. Use it to protect short critical sections over shared mutable state — like adding to a shared results list. Lock on a private readonly object, not on `this` or a string, keep the block short, and never await inside a lock (the compiler forbids it).

**Простое объяснение на русском**  
lock пускает в блок только один поток (на основе Monitor). Нужен для коротких критических секций над общим изменяемым состоянием. Блокируемся на приватном объекте, не делаем await внутри.

**Memory cue**  
Private lock object, short block, no await inside.

**Common trap**  
Locking on `this`, a type or a string.

**Possible follow-up questions**
- Why can you not await inside a lock?
- What is Monitor.TryEnter?

### What is the difference between lock and SemaphoreSlim, and why is SemaphoreSlim useful in async code?

**English interview answer**  
lock allows one thread at a time and cannot be used with await. SemaphoreSlim allows up to N concurrent entries and has WaitAsync, so it works with async code — for example limiting parallel API calls to 5 or protecting an async token refresh so only one refresh happens at once. Always release it in a finally block.

**Простое объяснение на русском**  
lock — один поток и без await. SemaphoreSlim пускает до N и умеет WaitAsync, поэтому подходит для асинхронного кода: ограничить параллельные вызовы или защитить обновление токена.

**Memory cue**  
lock = 1, sync. SemaphoreSlim = N, async-friendly.

**Common trap**  
Forgetting Release in finally and blocking everything after an exception.

**Possible follow-up questions**
- How would you implement a thread-safe async token cache?
- What is SemaphoreSlim(1,1)?

### When would you use ConcurrentDictionary and other concurrent collections? Are List and Dictionary thread-safe?

**English interview answer**  
List<T> and Dictionary are not thread-safe for writes — concurrent modifications can corrupt them or throw. ConcurrentDictionary, ConcurrentQueue, ConcurrentBag and BlockingCollection or Channels are designed for concurrent access. For example, a ConcurrentDictionary can collect test results by test id from parallel tests. Compound operations still need atomic methods like GetOrAdd or AddOrUpdate.

**Простое объяснение на русском**  
List и Dictionary не потокобезопасны на запись. Для параллельного доступа есть ConcurrentDictionary, ConcurrentQueue, ConcurrentBag, Channels. Составные операции — через GetOrAdd и AddOrUpdate.

**Memory cue**  
Shared writes → Concurrent* collection with atomic methods.

**Common trap**  
Doing `if (!dict.ContainsKey(k)) dict[k] = v;` on a ConcurrentDictionary and calling it thread-safe.

**Possible follow-up questions**
- Is the GetOrAdd factory called only once?
- What are Channels?

### What are Interlocked, volatile and ReaderWriterLockSlim at a high level?

**English interview answer**  
Interlocked provides atomic operations on simple values — Increment, Add, CompareExchange — without a lock, ideal for counters. volatile ensures reads and writes are not cached or reordered for a field, but it does not make compound operations atomic. ReaderWriterLockSlim allows many concurrent readers or one writer, useful for read-heavy shared data.

**Простое объяснение на русском**  
Interlocked — атомарные операции над числами без lock (счётчики). volatile — запрет кэширования и переупорядочивания, но не атомарность. ReaderWriterLockSlim — много читателей или один писатель.

**Memory cue**  
Counter → Interlocked. Many readers → ReaderWriterLockSlim.

**Common trap**  
Thinking `volatile int count; count++` is thread-safe.

**Possible follow-up questions**
- How do you count parallel test failures safely?
- What is CompareExchange?

### What is Parallel.ForEachAsync and how do you limit concurrency for API calls?

**English interview answer**  
Parallel.ForEachAsync (.NET 6+) runs an async body for each item with a configurable MaxDegreeOfParallelism, which is a simple way to create 1,000 test records with at most 10 concurrent calls. Alternatives are SemaphoreSlim with Task.WhenAll, or Channels for producer-consumer flows. Limits protect the environment and avoid rate limiting.

**Простое объяснение на русском**  
Parallel.ForEachAsync выполняет асинхронную работу для каждого элемента с ограничением MaxDegreeOfParallelism. Альтернатива — SemaphoreSlim с Task.WhenAll. Ограничение защищает окружение от перегрузки.

**Memory cue**  
Many async calls → limit the degree of parallelism.

**Common trap**  
Starting 1,000 tasks at once against a test environment.

**Possible follow-up questions**
- How do you collect results from Parallel.ForEachAsync?
- How do you handle 429 responses in such a loop?

### How does test parallelization work in NUnit, xUnit and MSTest?

**English interview answer**  
NUnit runs in parallel only when you add `[Parallelizable]` with a scope (Self, Children, Fixtures, All) and sets the number of workers with `[LevelOfParallelism]`. xUnit runs test collections (by default each class) in parallel and tests within a class sequentially; shared state goes into class or collection fixtures. MSTest uses `[assembly: Parallelize(Workers, Scope)]`. In all cases tests must be isolated.

**Простое объяснение на русском**  
NUnit — атрибут [Parallelizable] с уровнем и [LevelOfParallelism]. xUnit — классы (коллекции) параллельно, тесты внутри класса последовательно. MSTest — атрибут Parallelize на сборку. Тесты должны быть изолированы.

**Memory cue**  
NUnit opt-in attribute; xUnit collections by default; MSTest assembly attribute.

**Common trap**  
Assuming xUnit runs tests inside one class in parallel.

**Possible follow-up questions**
- How do you share an expensive resource in xUnit?
- How do you exclude one fixture from parallel runs?

### What is AsyncLocal and ThreadLocal, and how do you keep a driver per test?

**English interview answer**  
ThreadLocal<T> gives each thread its own value, which breaks with async code because continuations may move to other threads. AsyncLocal<T> flows the value with the async execution context, so it survives awaits. For a driver per test, the cleanest options are a fixture or DI scope per test (NUnit instance-per-test-case, xUnit class instance per test), or AsyncLocal for an ambient test context.

**Простое объяснение на русском**  
ThreadLocal — своё значение на поток, но ломается с async. AsyncLocal «течёт» вместе с асинхронным контекстом. Драйвер на тест лучше держать в фикстуре или DI-скоупе.

**Memory cue**  
async code → AsyncLocal, not ThreadLocal.

**Common trap**  
Using [ThreadStatic] for the WebDriver in async tests.

**Possible follow-up questions**
- What is FixtureLifeCycle.InstancePerTestCase in NUnit?
- Why does xUnit create a new class instance per test?

## C# 09. CLR, GC, Performance

**Tracks** csharp

### What is the CLR, managed code and JIT compilation?

**English interview answer**  
The CLR (Common Language Runtime) loads assemblies, verifies types, compiles IL to machine code with the JIT compiler at runtime, manages memory with the GC, and handles exceptions and threading. Managed code is code running under the CLR; unmanaged code (native libraries) manages its own memory. Tiered compilation first produces quick code and later optimizes hot methods; ReadyToRun and Native AOT precompile to reduce startup time.

**Простое объяснение на русском**  
CLR загружает сборки, JIT-ом компилирует IL в машинный код, управляет памятью через GC, обрабатывает исключения. Управляемый код работает под CLR, неуправляемый сам управляет памятью.

**Memory cue**  
C# → IL → JIT → machine code, under CLR with GC.

**Common trap**  
Saying C# is interpreted.

**Possible follow-up questions**
- What is Native AOT?
- What is the difference between IL and machine code?

### How does the garbage collector work and what are GC generations?

**English interview answer**  
The GC finds objects that are no longer reachable from roots (static fields, local variables, CPU registers) and reclaims their memory, compacting the heap. It uses generations: Gen 0 for new short-lived objects (collected often and cheaply), Gen 1 as a buffer, Gen 2 for long-lived objects (collected rarely). Most objects die young, so this is efficient. Objects of 85,000 bytes or more go to the Large Object Heap, which is collected with Gen 2 and is not compacted by default.

**Простое объяснение на русском**  
GC находит объекты, недостижимые от корней, освобождает память и уплотняет кучу. Поколения: Gen 0 — молодые объекты (собираются часто), Gen 1 — буфер, Gen 2 — долгоживущие. Большие объекты (≥ 85 000 байт) — в LOH.

**Memory cue**  
Unreachable from roots → collected. Most objects die in Gen 0.

**Common trap**  
Calling GC.Collect() in tests to "fix" memory problems.

**Possible follow-up questions**
- What is a GC root?
- What is the Large Object Heap?

### What is a memory leak in managed code and how would you investigate high memory usage in tests?

**English interview answer**  
A managed leak means objects stay reachable when they should not: static collections that only grow, event subscriptions not removed, caches without limits, undisposed resources like drivers, streams or HttpResponseMessage. To investigate I watch memory with dotnet-counters, take dumps with dotnet-gcdump or dotnet-dump, open them in Visual Studio or dotMemory and see which roots keep objects alive.

**Простое объяснение на русском**  
Утечка в .NET — объекты остаются достижимыми: растущие статические коллекции, неотписанные события, кэши без ограничений, неосвобождённые драйверы и потоки. Исследую через dotnet-counters, dotnet-gcdump и профилировщик памяти.

**Memory cue**  
Still referenced = not collected. Find the root.

**Common trap**  
Saying ".NET has a GC so there are no leaks".

**Possible follow-up questions**
- How do event handlers cause leaks?
- What tools does .NET provide for diagnostics?

### What affects performance in C# code and what are allocations?

**English interview answer**  
Performance is affected by algorithm complexity, unnecessary allocations (each `new` adds GC work), boxing, string concatenation in loops, LINQ in hot paths, blocking on async, excessive logging, and I/O patterns like many small DB or HTTP calls. Allocations are cheap individually but lots of short-lived objects cause frequent GCs. In test frameworks the main costs are usually waiting, I/O and setup, not CPU.

**Простое объяснение на русском**  
На производительность влияют сложность алгоритма, лишние аллокации, упаковка, конкатенация строк в цикле, LINQ в горячих местах, блокировки на async, много мелких I/O-вызовов. В тестах обычно тормозят ожидания и I/O.

**Memory cue**  
Measure first: algorithm, allocations, I/O.

**Common trap**  
Micro-optimizing test code that spends 99% of its time waiting for the browser.

**Possible follow-up questions**
- How would you find what makes a test suite slow?
- What does BenchmarkDotNet do?

### What are Span<T> and ArrayPool<T> at a high level?

**English interview answer**  
Span<T> is a stack-only view over contiguous memory — an array, part of a string, or stack memory — that lets you slice and parse without allocating new arrays or strings. ArrayPool<T> rents and returns reusable arrays to reduce allocations for temporary buffers. They are important in high-performance libraries and servers; in test automation you rarely need them, but you should recognize them.

**Простое объяснение на русском**  
Span<T> — «окно» на непрерывную память без копирования и аллокаций. ArrayPool<T> позволяет брать массивы в аренду и возвращать. Важно в высоконагруженных библиотеках, в автотестах редко нужно.

**Memory cue**  
Span = slice without copying. ArrayPool = rent buffers.

**Common trap**  
Storing a Span in a class field — it is stack-only (ref struct).

**Possible follow-up questions**
- What is Memory<T>?
- Why can Span not be used across await?

### What is profiling and how do you reason about performance before optimizing?

**English interview answer**  
Profiling measures where time and memory are actually spent — with Visual Studio profiler, dotTrace, dotMemory, PerfView or dotnet-trace. I first define the goal and measure a baseline, find the biggest bottleneck, fix one thing, and measure again. Premature optimization — making code complex for a speed-up nobody measured — hurts readability for little gain.

**Простое объяснение на русском**  
Профилирование показывает, где реально тратятся время и память. Сначала цель и базовый замер, потом самое узкое место, одно изменение и повторный замер. Преждевременная оптимизация вредит читаемости.

**Memory cue**  
Measure → fix the biggest → measure again.

**Common trap**  
Optimizing based on intuition.

**Possible follow-up questions**
- Which profiler have you used?
- What is the difference between performance tuning and premature optimization?

### What performance issues are common in automation frameworks?

**English interview answer**  
Logging in through the UI in every test, setting up data through the UI, fixed sleeps, creating a new browser instead of a new context, sequential execution, too much logging or screenshots in every step, repeated config or file loading, creating many HttpClient instances, and waiting for full timeouts on expected-absent elements.

**Простое объяснение на русском**  
Логин через UI в каждом тесте, подготовка данных через UI, sleep, новый браузер вместо контекста, последовательный запуск, скриншоты на каждом шаге, повторная загрузка конфига, много HttpClient, ожидание полного таймаута отсутствующего элемента.

**Memory cue**  
Setup via API, reuse auth, no sleeps, parallel.

**Common trap**  
Assuming slow tests mean a slow product.

**Possible follow-up questions**
- How do you check that an element is absent without waiting 30 seconds?
- How would you profile a test run?

## C# 10. .NET Test Stack & ASP.NET Core

**Tracks** csharp

### What is the difference between NUnit, xUnit and MSTest?

**English interview answer**  
All three are .NET test frameworks run by `dotnet test`. NUnit uses `[TestFixture]`, `[Test]`, `[TestCase]`, `[SetUp]`, `[OneTimeSetUp]`, has a rich constraint model (`Assert.That(x, Is.EqualTo(y))`) and opt-in parallelism. xUnit uses `[Fact]` and `[Theory]` with `[InlineData]` or `[MemberData]`, creates a new class instance per test, uses the constructor and IDisposable instead of setup attributes, and shares state through fixtures. MSTest uses `[TestClass]` and `[TestMethod]` and is common in Microsoft-centric teams.

**Простое объяснение на русском**  
Все три запускаются через dotnet test. NUnit — [Test], [TestCase], [SetUp], богатые Assert.That. xUnit — [Fact] и [Theory], новый экземпляр класса на тест, конструктор и Dispose вместо SetUp, фикстуры. MSTest — [TestClass] и [TestMethod].

**Memory cue**  
NUnit = attributes + constraints. xUnit = Fact/Theory + fixtures. MSTest = TestClass/TestMethod.

**Common trap**  
Looking for [SetUp] in xUnit.

**Possible follow-up questions**
- How do you share a browser across tests in xUnit?
- Which one do you prefer and why?

### How do you write data-driven tests in NUnit and xUnit?

**English interview answer**  
NUnit: `[TestCase(1, 2, 3)]` for inline values, `[TestCaseSource(nameof(Cases))]` for computed cases or cases from files, `[Values]` and `[Combinatorial]` for combinations. xUnit: `[Theory]` with `[InlineData]`, `[MemberData]` or `[ClassData]`, or `TheoryData<T>` for typed data. Each case appears as a separate test in the report, so names should be meaningful.

**Простое объяснение на русском**  
NUnit: [TestCase] для простых значений, [TestCaseSource] для вычисляемых или из файла. xUnit: [Theory] с [InlineData], [MemberData], [ClassData] или TheoryData. Каждый кейс — отдельный тест в отчёте.

**Memory cue**  
NUnit TestCase/TestCaseSource; xUnit Theory + InlineData/MemberData.

**Common trap**  
Looping over cases inside one test and stopping at the first failure.

**Possible follow-up questions**
- How do you load test cases from JSON?
- How do you give test cases readable names?

### How do setup, teardown and fixtures work in NUnit and xUnit?

**English interview answer**  
NUnit: `[OneTimeSetUp]` and `[OneTimeTearDown]` run once per fixture; `[SetUp]` and `[TearDown]` around each test; `[SetUpFixture]` once per namespace or assembly. xUnit: the class constructor and Dispose or IAsyncLifetime run per test; `IClassFixture<T>` shares an object for one class; `ICollectionFixture<T>` shares across classes in a collection. Expensive shared objects (DB container, auth token) go into one-time setup or fixtures.

**Простое объяснение на русском**  
NUnit: OneTimeSetUp на фикстуру, SetUp и TearDown на каждый тест, SetUpFixture на сборку. xUnit: конструктор и Dispose на тест, IClassFixture и ICollectionFixture для общего ресурса.

**Memory cue**  
Per test vs per class vs per run.

**Common trap**  
Creating a database container in per-test setup.

**Possible follow-up questions**
- What is IAsyncLifetime?
- How do you pass a fixture into an xUnit test?

### Which assertion approaches do you use in .NET tests?

**English interview answer**  
NUnit constraint model: `Assert.That(actual, Is.EqualTo(expected))`, `Has.Count.EqualTo(3)`, `Does.Contain`; `Assert.Multiple(() => ...)` for soft assertions. xUnit `Assert.Equal`. FluentAssertions or Shouldly for readable messages: `payment.Status.Should().Be("CAPTURED")`, `response.Should().BeEquivalentTo(expected, o => o.Excluding(x => x.CreatedAt))` for object graphs. Note that FluentAssertions 8 changed its license, so some teams moved to AwesomeAssertions or Shouldly.

**Простое объяснение на русском**  
NUnit Assert.That и Assert.Multiple для soft-ассертов, xUnit Assert.Equal, FluentAssertions или Shouldly для читаемых сообщений и сравнения объектов (BeEquivalentTo с исключением полей).

**Memory cue**  
Readable assertion + clear message + BeEquivalentTo for objects.

**Common trap**  
Using Assert.IsTrue(a == b) and getting "Expected True but was False".

**Possible follow-up questions**
- How do you compare two JSON responses ignoring ids and dates?
- What is Assert.Multiple?

### How should HttpClient be used in API tests and what is IHttpClientFactory?

**English interview answer**  
HttpClient should be reused, not created and disposed per request — that exhausts sockets — but a single static instance does not pick up DNS changes unless you set PooledConnectionLifetime on SocketsHttpHandler. IHttpClientFactory manages handler lifetimes and lets you register typed clients with DelegatingHandlers for auth, logging and retries (with Polly or Microsoft.Extensions.Http.Resilience). In a test project I create one client per base URL with a logging handler.

**Простое объяснение на русском**  
HttpClient нужно переиспользовать: новый на каждый запрос исчерпывает сокеты. IHttpClientFactory управляет обработчиками и позволяет добавить DelegatingHandler для авторизации, логов и ретраев.

**Memory cue**  
Reuse HttpClient; add behaviour with DelegatingHandlers.

**Common trap**  
`using var client = new HttpClient()` inside every test.

**Possible follow-up questions**
- How would you log every request and response?
- What is a DelegatingHandler?

### How do you serialize and deserialize JSON in .NET tests?

**English interview answer**  
System.Text.Json is built in and fast: `JsonSerializer.Deserialize<T>(json, options)` with options for camelCase naming, enum as strings and case-insensitive properties; `HttpClient.GetFromJsonAsync<T>` and `ReadFromJsonAsync<T>` combine HTTP and JSON. Newtonsoft.Json is older but more flexible and still common. For negative tests I send raw JSON strings or JsonNode to put invalid types or missing fields that a typed model cannot express.

**Простое объяснение на русском**  
System.Text.Json встроен и быстр, есть GetFromJsonAsync и ReadFromJsonAsync. Newtonsoft.Json старше и гибче. Для негативных тестов шлю «сырой» JSON или JsonNode, чтобы передать неверные типы.

**Memory cue**  
Typed models for happy path, raw JSON for negatives.

**Common trap**  
Not noticing that unknown or missing fields silently become default values.

**Possible follow-up questions**
- How do you make deserialization fail on missing required fields?
- How do you validate a JSON schema in .NET?

### How do you mock dependencies in .NET tests (Moq, NSubstitute, WireMock.Net)?

**English interview answer**  
For unit tests I mock interfaces with Moq (`mock.Setup(x => x.Get(1)).ReturnsAsync(user)`, `Verify`) or NSubstitute (`sub.Get(1).Returns(user)`). For HTTP dependencies in integration tests I run WireMock.Net as a fake server with stubbed responses, delays and errors, then verify which requests it received. Mocks check interactions; stubs only return data — prefer asserting outcomes over verifying every call.

**Простое объяснение на русском**  
В unit-тестах интерфейсы мокаю через Moq или NSubstitute. Для HTTP-зависимостей поднимаю WireMock.Net с заглушками, задержками и ошибками и проверяю полученные запросы.

**Memory cue**  
Interface → Moq/NSubstitute. HTTP dependency → WireMock.Net.

**Common trap**  
Mocking everything and testing only the mocks.

**Possible follow-up questions**
- What is the difference between a mock, a stub and a fake?
- How do you simulate a timeout with WireMock?

### What is Testcontainers and how do you use it in .NET integration tests?

**English interview answer**  
Testcontainers for .NET starts real dependencies — PostgreSQL, SQL Server, Kafka, Redis, WireMock — in Docker from test code, with random ports and automatic cleanup. I start them once per test run or fixture (OneTimeSetUp, IAsyncLifetime, ICollectionFixture), apply migrations or seed data, and point the system under test to them. Tests become reproducible locally and in CI without shared environments.

**Простое объяснение на русском**  
Testcontainers запускает реальные зависимости (Postgres, Kafka, Redis) в Docker прямо из тестов и сам их удаляет. Поднимаю один раз на прогон или фикстуру и направляю туда тестируемую систему.

**Memory cue**  
Real dependency in Docker, started from the test.

**Common trap**  
Starting a new container for every single test.

**Possible follow-up questions**
- How do you speed up container startup?
- What does Docker need in CI for this?

### How do you test an ASP.NET Core API in-process with WebApplicationFactory?

**English interview answer**  
WebApplicationFactory<TProgram> from Microsoft.AspNetCore.Mvc.Testing starts the API in memory with a TestServer and gives an HttpClient to call it. In ConfigureWebHost I override services — replace the DB with Testcontainers or an in-memory option, replace external clients with fakes, change configuration. It gives fast, realistic integration tests including middleware, routing, serialization and auth.

**Простое объяснение на русском**  
WebApplicationFactory поднимает API в памяти и даёт HttpClient. В ConfigureWebHost подменяю сервисы: БД, внешние клиенты, конфигурацию. Быстрые реалистичные интеграционные тесты с middleware и роутингом.

**Memory cue**  
In-memory API + real pipeline + replaced dependencies.

**Common trap**  
Using the EF Core InMemory provider and missing real SQL behaviour.

**Possible follow-up questions**
- How do you authenticate in WebApplicationFactory tests?
- How is it different from testing a deployed API?

### What is Playwright for .NET and how do you structure tests with it?

**English interview answer**  
Microsoft.Playwright gives async APIs for Chromium, Firefox and WebKit with auto-waiting locators (`page.GetByRole(AriaRole.Button, new() { Name = "Pay" })`), web-first assertions (`await Expect(locator).ToHaveTextAsync(...)`), browser contexts for isolation, network interception and tracing. Microsoft.Playwright.NUnit or MSTest base classes provide a page per test; storage state reuses login; traces are saved on failure.

**Простое объяснение на русском**  
Playwright для .NET: асинхронный API, локаторы с автоожиданием, Expect-ассерты, контексты браузера, перехват сети и трейсы. Базовые классы для NUnit/MSTest дают страницу на тест.

**Memory cue**  
async locators + Expect + context per test + trace on failure.

**Common trap**  
Using Thread.Sleep or synchronous wrappers with Playwright.

**Possible follow-up questions**
- How do you reuse a logged-in state?
- How do you mock a network response in Playwright?

### How do you manage configuration and secrets in a .NET test project?

**English interview answer**  
I use Microsoft.Extensions.Configuration: appsettings.json, then appsettings.{Environment}.json, then environment variables, then user secrets locally; bind to a typed options class once. The environment is selected with one variable, for example TEST_ENV. Secrets come from CI variables or a vault, never from committed files. Optionally .runsettings passes parameters through `dotnet test`.

**Простое объяснение на русском**  
Конфигурация через Microsoft.Extensions.Configuration: appsettings, затем appsettings.{env}, затем переменные окружения и user secrets. Привязываю к типизированному классу. Секреты — из CI или vault.

**Memory cue**  
appsettings → env file → env vars → typed options.

**Common trap**  
Committing appsettings.Development.json with real passwords.

**Possible follow-up questions**
- What are user secrets?
- How do you pass parameters to dotnet test?

### What are reporting options for .NET tests?

**English interview answer**  
`dotnet test` produces TRX or JUnit XML through loggers, which CI systems display. Allure.NUnit, Allure.Xunit or Allure.Reqnroll give rich reports with steps, attachments and history. ExtentReports and ReportPortal are other options. I attach request/response logs, screenshots and Playwright traces on failure.

**Простое объяснение на русском**  
dotnet test даёт TRX или JUnit XML для CI. Allure для NUnit/xUnit/Reqnroll — шаги, вложения, история. Прикладываю логи запросов, скриншоты и трейсы.

**Memory cue**  
TRX/JUnit for CI, Allure for humans.

**Common trap**  
Relying only on console output in CI.

**Possible follow-up questions**
- How do you add a step to an Allure report in NUnit?
- How do you publish reports in GitHub Actions?

### What are SpecFlow and Reqnroll?

**English interview answer**  
SpecFlow was the main BDD framework for .NET: Gherkin feature files bound to C# step definitions. It is end-of-life since the end of 2024, and Reqnroll is its open-source, community-maintained successor with nearly the same syntax, so migration is easy. Both work with NUnit, xUnit or MSTest and support hooks, context injection and Allure.

**Простое объяснение на русском**  
SpecFlow — BDD-фреймворк для .NET (Gherkin и шаги на C#), с конца 2024 года больше не поддерживается. Reqnroll — его open-source преемник почти с тем же синтаксисом.

**Memory cue**  
SpecFlow retired → Reqnroll.

**Common trap**  
Recommending SpecFlow for a new project today.

**Possible follow-up questions**
- How do you share state between steps?
- When is BDD worth the overhead?

### What are dependency injection and service lifetimes (Singleton, Scoped, Transient) in ASP.NET Core?

**English interview answer**  
DI means a class receives its dependencies through the constructor instead of creating them; the container builds the graph. Lifetimes: Singleton — one instance for the whole app; Scoped — one per request (or per scope); Transient — a new instance each time. A Scoped or Transient service must not be captured by a Singleton (a captive dependency), which ASP.NET Core can detect with scope validation.

**Простое объяснение на русском**  
DI — класс получает зависимости через конструктор. Singleton — один на приложение, Scoped — один на запрос, Transient — новый каждый раз. Нельзя внедрять Scoped в Singleton.

**Memory cue**  
Singleton = app. Scoped = request. Transient = every time.

**Common trap**  
Registering DbContext as Singleton.

**Possible follow-up questions**
- Why is DbContext Scoped?
- Can you use the .NET DI container in a test project?

### What parts of ASP.NET Core are useful for a QA engineer to understand?

**English interview answer**  
The middleware pipeline (authentication, authorization, exception handling, CORS — the order matters), routing and controllers or minimal APIs, model binding and validation returning 400 with ProblemDetails, configuration and environments, DI, logging with correlation ids, health checks, and BackgroundService for asynchronous jobs. This helps to design better tests and read logs and stack traces.

**Простое объяснение на русском**  
Пайплайн middleware (порядок важен), роутинг, контроллеры и minimal API, валидация и ProblemDetails, конфигурация, DI, логирование, health checks и фоновые сервисы.

**Memory cue**  
Pipeline, routing, validation, config, DI, background jobs.

**Common trap**  
Ignoring the backend structure and testing only through black-box requests.

**Possible follow-up questions**
- What is ProblemDetails?
- How would you test a BackgroundService?

### What is middleware and what is the difference between controllers and minimal APIs?

**English interview answer**  
Middleware are components in the request pipeline, each can inspect or change the request and response or short-circuit it — for example exception handling, auth, logging. Controllers group endpoints in classes with attributes, filters and model binding; minimal APIs map endpoints with lambdas in Program.cs and are lighter. For testing they behave the same over HTTP; the difference matters for reading code and for where validation and filters run.

**Простое объяснение на русском**  
Middleware — звенья пайплайна запроса: могут изменить запрос и ответ или прервать обработку. Контроллеры — классы с атрибутами и фильтрами, minimal API — лёгкие эндпоинты-лямбды. Снаружи по HTTP ведут себя одинаково.

**Memory cue**  
Middleware = pipeline steps. Controllers = classes. Minimal APIs = lambdas.

**Common trap**  
Not knowing that middleware order changes behaviour (auth before endpoints).

**Possible follow-up questions**
- Where would you add correlation id logging?
- What is an endpoint filter?
