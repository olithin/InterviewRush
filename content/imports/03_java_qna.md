# Java for QA Automation

Format for each question:
- English interview answer
- Простое объяснение на русском
- Memory cue
- Common trap
- Possible follow-up questions

`**Tracks**` under a block heading sets the coach tracks (csharp, java, python, oop) for every question in the block.

## Java 01. Java Core & OOP in Java

**Tracks** java

### What are JDK, JRE and JVM?

**English interview answer**  
The JVM (Java Virtual Machine) executes bytecode, manages memory with the garbage collector and compiles hot code with the JIT. The JRE is the JVM plus the standard libraries needed to run programs. The JDK is the JRE plus development tools: javac, jar, javadoc, debuggers. Since Java 11 there is no separate JRE download from Oracle; you install a JDK (for example Temurin) and can build a slim runtime with jlink.

**Простое объяснение на русском**  
JVM исполняет байт-код и управляет памятью. JRE — JVM плюс библиотеки для запуска. JDK — JRE плюс инструменты разработки (javac и др.).

**Memory cue**  
JDK ⊃ JRE ⊃ JVM.

**Common trap**  
Saying Java is compiled directly to machine code.

**Possible follow-up questions**
- What is bytecode?
- Which Java version do you use and why (LTS)?

### What are the main features of the recent LTS Java versions (11, 17, 21)?

**English interview answer**  
Java 11: `var` in lambdas, the standard HttpClient, String methods like isBlank and lines. Java 17: records, sealed classes, pattern matching for instanceof, text blocks, switch expressions. Java 21: virtual threads, record patterns, pattern matching for switch, sequenced collections. Test projects benefit from records for DTOs, text blocks for JSON, and switch expressions for readability.

**Простое объяснение на русском**  
11 — var в лямбдах, HttpClient. 17 — records, sealed, pattern matching для instanceof, текстовые блоки, switch-выражения. 21 — виртуальные потоки, pattern matching в switch, sequenced collections.

**Memory cue**  
11 HttpClient, 17 records + text blocks, 21 virtual threads.

**Common trap**  
Not knowing which Java version your project uses.

**Possible follow-up questions**
- How would text blocks help in API tests?
- What are sealed classes for?

### What are the access modifiers in Java?

**English interview answer**  
private — visible only inside the class. Package-private (no modifier) — visible inside the same package. protected — same package plus subclasses. public — everywhere. Fields should usually be private with methods or records exposing data; test classes and methods in JUnit 5 can be package-private.

**Простое объяснение на русском**  
private — только класс, без модификатора — пакет, protected — пакет и наследники, public — везде.

**Memory cue**  
private < package < protected < public.

**Common trap**  
Thinking protected means "only subclasses" — it also includes the package.

**Possible follow-up questions**
- Why can JUnit 5 test methods be package-private?
- What is the default access for interface methods?

### What does `static` mean in Java and when is it dangerous in tests?

**English interview answer**  
A static field or method belongs to the class, not to an instance, and is shared by all objects; static methods cannot use instance fields. Static nested classes do not hold a reference to the outer instance. In tests, static mutable state — a static WebDriver, a static current user — is shared between tests and threads, which breaks parallel execution; ThreadLocal or per-test instances are safer.

**Простое объяснение на русском**  
static принадлежит классу и общий для всех объектов. Статический драйвер или пользователь ломает параллельный запуск — используйте ThreadLocal или экземпляр на тест.

**Memory cue**  
static = shared by all = dangerous in parallel.

**Common trap**  
`public static WebDriver driver;` in a base test class.

**Possible follow-up questions**
- What is a static initialization block?
- Why is a static method hard to mock?

### What is the difference between `final`, `finally` and `finalize`?

**English interview answer**  
`final` on a variable means it is assigned once, on a method that it cannot be overridden, on a class that it cannot be extended. `finally` is the block after try/catch that always runs, used for cleanup. `finalize()` was a method called by the GC before collecting an object; it is deprecated since Java 9 and scheduled for removal — use try-with-resources or Cleaner instead.

**Простое объяснение на русском**  
final — нельзя переназначить, переопределить или унаследовать. finally — блок, который выполняется всегда. finalize — устаревший метод, вызывался GC перед удалением объекта.

**Memory cue**  
final = cannot change. finally = always runs. finalize = deprecated GC hook.

**Common trap**  
Thinking a final reference makes the object immutable.

**Possible follow-up questions**
- Does finally run if you return from try?
- What replaces finalize?

### Interface vs abstract class in Java — what changed with default methods?

**English interview answer**  
Before Java 8 interfaces had only abstract methods and constants. Since Java 8 they can have default and static methods, and since Java 9 private methods, so they can share some behaviour. They still cannot have instance state or constructors, and a class can implement many interfaces but extend only one class. Use an interface for a contract and an abstract class for shared state and code in a close family of classes.

**Простое объяснение на русском**  
С Java 8 в интерфейсах есть default и static методы, с Java 9 — private. Но состояния и конструкторов там нет, а реализовать можно много интерфейсов. Абстрактный класс — для общего состояния и кода.

**Memory cue**  
Interface = contract (+ default methods). Abstract class = state + code.

**Common trap**  
Saying interfaces cannot contain any code in modern Java.

**Possible follow-up questions**
- What happens if two interfaces have the same default method?
- What is a functional interface?

### Can you override a static or private method in Java? What about overloading rules?

**English interview answer**  
No. Static methods are resolved at compile time by the reference type, so a static method with the same signature in a subclass hides the parent's one rather than overriding it. Private methods are not visible to subclasses, so they cannot be overridden either. Overloading requires a different parameter list — a different return type alone is not enough. With overriding you can return a subtype (covariant return) and cannot reduce visibility or throw broader checked exceptions.

**Простое объяснение на русском**  
Static и private методы переопределить нельзя: static скрывается (method hiding), private не виден наследнику. Перегрузка требует другой список параметров, одного возвращаемого типа мало.

**Memory cue**  
static = hidden, private = invisible, override = instance + visible.

**Common trap**  
Expecting polymorphic behaviour from a static method.

**Possible follow-up questions**
- What is @Override for?
- What is a covariant return type?

### Why is Java pass-by-value even for objects?

**English interview answer**  
Java always passes a copy of the value. For primitives it is a copy of the number; for objects it is a copy of the reference. So a method can change the object's fields through the copied reference, and the caller will see it, but reassigning the parameter to a new object does not change the caller's variable.

**Простое объяснение на русском**  
Java всегда передаёт копию значения. Для объектов это копия ссылки: поля объекта поменять можно, а переназначить переменную вызывающего — нельзя.

**Memory cue**  
Copy of the reference, not the reference itself.

**Common trap**  
Saying "objects are passed by reference".

**Possible follow-up questions**
- What happens if a method sets its parameter to null?
- How does this affect test data shared between methods?

### What are records and sealed classes in Java?

**English interview answer**  
A record (Java 16+) is a concise immutable data carrier: `record Payment(String id, BigDecimal amount) {}` generates a constructor, accessors, equals, hashCode and toString. It is ideal for DTOs and expected results in tests. A sealed class or interface (Java 17) restricts which classes can extend it with `permits`, which helps model a closed set of variants and enables exhaustive switch.

**Простое объяснение на русском**  
record — неизменяемый класс данных с автоматическими конструктором, геттерами, equals, hashCode и toString. sealed — ограничивает список наследников через permits.

**Memory cue**  
record = data + equals/hashCode/toString for free. sealed = closed hierarchy.

**Common trap**  
Expecting setters on a record.

**Possible follow-up questions**
- Can Jackson deserialize records?
- How does a sealed hierarchy help with switch?

### What are inner, static nested, anonymous and local classes?

**English interview answer**  
A static nested class is like a top-level class placed inside another for grouping (a Builder inside a DTO). An inner (non-static) class has an implicit reference to its outer instance, which can cause memory leaks. An anonymous class is an inline one-off implementation, mostly replaced by lambdas for functional interfaces. A local class is declared inside a method.

**Простое объяснение на русском**  
Статический вложенный класс — просто группировка (Builder внутри DTO). Внутренний класс держит ссылку на внешний объект. Анонимный — разовая реализация, обычно заменяется лямбдой.

**Memory cue**  
Builder → static nested. Inner = holds outer reference.

**Common trap**  
Using a non-static inner class for a builder and leaking the outer object.

**Possible follow-up questions**
- Why is Builder usually a static nested class?
- When would you still use an anonymous class?

### What is the difference between `this` and `super`, and what is constructor chaining in Java?

**English interview answer**  
`this` refers to the current object and `this(...)` calls another constructor of the same class; `super` refers to the parent and `super(...)` calls the parent's constructor. The call must be the first statement of the constructor, and if you do not write it, the compiler inserts `super()`. Chaining avoids duplicated initialization.

**Простое объяснение на русском**  
this — текущий объект, this(...) — другой конструктор этого класса. super — родитель, super(...) — конструктор родителя; должен быть первой строкой.

**Memory cue**  
this(...) or super(...) must come first.

**Common trap**  
Calling an overridable method from a constructor.

**Possible follow-up questions**
- What if the parent has no no-arg constructor?
- What is an instance initializer block?

### What is immutability in Java and how do you create an immutable class?

**English interview answer**  
An immutable object cannot change after construction. To create one: make the class final, all fields private final, no setters, initialize everything in the constructor, make defensive copies of mutable inputs and outputs (lists, dates), or use a record with immutable components (List.copyOf). Immutable objects are thread-safe and safe to share as test data and map keys.

**Простое объяснение на русском**  
Неизменяемый объект не меняется после создания: final-класс, private final поля, без сеттеров, защитные копии изменяемых полей. Потокобезопасен и удобен для тестовых данных.

**Memory cue**  
final class, final fields, no setters, defensive copies.

**Common trap**  
Returning the internal mutable list from a getter.

**Possible follow-up questions**
- Why is String immutable?
- Is a record with a List field immutable?

### What is the `Object` class and which methods does every Java object have?

**English interview answer**  
Every class extends java.lang.Object. Key methods: equals and hashCode (equality and hashing), toString (text representation), getClass, clone (rarely used, prefer copy constructors), wait, notify and notifyAll (low-level thread coordination). Overriding toString on DTOs makes test failure messages readable.

**Простое объяснение на русском**  
Все классы наследуют Object: equals, hashCode, toString, getClass, clone, wait/notify. Переопределённый toString делает сообщения в тестах понятными.

**Memory cue**  
equals, hashCode, toString — the three you override.

**Common trap**  
Relying on the default toString like `Payment@1b6d3586` in reports.

**Possible follow-up questions**
- Why is clone considered broken?
- What do wait and notify do?

### What are enums in Java and how are they useful in tests?

**English interview answer**  
A Java enum is a full class with a fixed set of instances; it can have fields, constructors and methods, and implement interfaces. In tests enums model statuses, environments, browsers or user roles, can carry data (like a role's credentials key) and work well with switch and JUnit's `@EnumSource` for data-driven tests.

**Простое объяснение на русском**  
enum в Java — полноценный класс с фиксированным набором экземпляров, может иметь поля и методы. В тестах — статусы, окружения, браузеры, роли и @EnumSource для параметризации.

**Memory cue**  
Enum = typed constants with data.

**Common trap**  
Using raw strings for statuses and making typos.

**Possible follow-up questions**
- How would you map an enum to a JSON value with Jackson?
- What is EnumMap?

## Java 02. Strings, Equality, Wrappers

**Tracks** java

### What is the difference between == and equals() in Java?

**English interview answer**  
For primitives `==` compares values. For objects `==` compares references — whether both variables point to the same object — while equals compares logical content, if the class overrides it (String, wrappers, records and collections do). So strings and wrapper objects must be compared with equals, or `Objects.equals(a, b)` to be null-safe.

**Простое объяснение на русском**  
Для примитивов == сравнивает значения, для объектов — ссылки. equals сравнивает содержимое, если переопределён. Строки и обёртки сравниваем через equals или Objects.equals.

**Memory cue**  
`==` = same object. equals = same content.

**Common trap**  
Comparing strings with `==` because it "worked in a test" thanks to the string pool.

**Possible follow-up questions**
- Why might `"a" == "a"` be true?
- What does Objects.equals do?

### What is the String Pool (String Interning) in Java?

**English interview answer**  
String literals are stored in a special pool in the heap, so identical literals share one object. `new String("abc")` creates a separate object outside the pool; `intern()` returns the pooled instance. This saves memory and is possible because strings are immutable. It is also why `==` sometimes accidentally works for literals and fails for strings built at runtime.

**Простое объяснение на русском**  
Строковые литералы хранятся в пуле, одинаковые литералы — это один объект. new String создаёт отдельный объект. Поэтому == иногда случайно работает для литералов и не работает для строк из рантайма.

**Memory cue**  
Literals are pooled; runtime strings are not.

**Common trap**  
Using `==` on a string read from a JSON response.

**Possible follow-up questions**
- Where is the string pool located?
- What does intern() do?

### Why is String immutable and what is the difference between String, StringBuilder and StringBuffer?

**English interview answer**  
String is immutable for security (it is used in class loading, URLs, file paths), thread safety, caching of its hash code, and the string pool. Each modification creates a new object. StringBuilder is a mutable, non-synchronized builder for efficient concatenation in one thread. StringBuffer is the old synchronized version, slower and rarely needed.

**Простое объяснение на русском**  
String неизменяем ради безопасности, потокобезопасности, кэша хеша и пула строк. StringBuilder — изменяемый и быстрый для одного потока, StringBuffer — синхронизированный и медленнее.

**Memory cue**  
String = immutable. StringBuilder = fast mutable. StringBuffer = synchronized legacy.

**Common trap**  
Using StringBuffer in new code "for safety".

**Possible follow-up questions**
- Does the compiler optimize `a + b + c`?
- When is concatenation in a loop a problem?

### What are wrapper classes and autoboxing, and what is the Integer cache trap?

**English interview answer**  
Each primitive has a wrapper class (int → Integer, double → Double). Autoboxing converts automatically between them. Integer.valueOf caches values from −128 to 127, so `Integer a = 127, b = 127; a == b` is true, but with 128 it is false because they are different objects. Unboxing a null wrapper throws NullPointerException. Compare wrappers with equals and watch for nulls from JSON.

**Простое объяснение на русском**  
Обёртки: int → Integer и т.д. Автоупаковка преобразует автоматически. Integer кэширует значения от −128 до 127, поэтому == для 127 даёт true, а для 128 — false. Распаковка null — NullPointerException.

**Memory cue**  
Wrappers: equals, not ==. Null unboxing = NPE.

**Common trap**  
Comparing Long ids from two API responses with `==`.

**Possible follow-up questions**
- Why does unboxing null throw?
- What are the costs of autoboxing in loops?

### Explain autoboxing and unboxing. What are the performance pitfalls?

**English interview answer**  
Autoboxing wraps a primitive into an object when needed (adding an int to a List<Integer>); unboxing extracts it back. Pitfalls: extra allocations and GC pressure in loops (summing into a Long instead of a long), hidden NullPointerException on unboxing null, and `==` comparing references. Use primitives in hot code and primitive streams (IntStream) for numeric operations.

**Простое объяснение на русском**  
Автоупаковка — оборачивание примитива в объект, распаковка — обратно. Подводные камни: лишние аллокации в циклах, NPE при распаковке null, == сравнивает ссылки. Используйте примитивы и IntStream.

**Memory cue**  
Box in loops = garbage. Null unbox = NPE.

**Common trap**  
`Long sum = 0L; for (...) sum += x;` creating millions of objects.

**Possible follow-up questions**
- What is IntStream for?
- How can a null Integer field from JSON break a test?

### How does the equals/hashCode contract work?

**English interview answer**  
If two objects are equal by equals, they must have the same hashCode; equal hash codes do not require equal objects. equals must be reflexive, symmetric, transitive, consistent and return false for null. HashMap and HashSet use hashCode to find the bucket and equals to find the key, so overriding only equals breaks them. Records and IDE or Lombok generation create both consistently.

**Простое объяснение на русском**  
Равные по equals объекты обязаны иметь одинаковый hashCode, но не наоборот. equals должен быть рефлексивным, симметричным, транзитивным и согласованным. Если переопределить только equals, HashMap и HashSet сломаются.

**Memory cue**  
Override both or neither.

**Common trap**  
Using mutable fields in hashCode for objects stored in a HashSet.

**Possible follow-up questions**
- What happens if you put an object in a HashSet and then change a field used in hashCode?
- Can hashCode always return 1?

### How should you compare floating-point numbers and money in Java?

**English interview answer**  
double and float are binary and cannot represent many decimals exactly (0.1 + 0.2 != 0.3), so compare them with a tolerance or use BigDecimal. For money use BigDecimal created from a String or `BigDecimal.valueOf(double)`, not `new BigDecimal(0.1)`, which captures the binary error. Compare with compareTo, because equals also compares scale (2.0 vs 2.00 are not equal by equals). Always set a RoundingMode when dividing.

**Простое объяснение на русском**  
double не хранит десятичные дроби точно. Для денег — BigDecimal из строки или valueOf, не new BigDecimal(0.1). Сравнение через compareTo (equals учитывает масштаб). При делении всегда RoundingMode.

**Memory cue**  
Money = BigDecimal("0.10"), compare with compareTo.

**Common trap**  
`new BigDecimal("2.0").equals(new BigDecimal("2.00"))` is false.

**Possible follow-up questions**
- What happens when you divide BigDecimals without RoundingMode?
- How do you assert amounts in AssertJ (isEqualByComparingTo)?

### What are text blocks and String formatting features useful in tests?

**English interview answer**  
Text blocks (Java 15+) are multi-line string literals with triple quotes, perfect for JSON request bodies and SQL in tests without escaping. `String.formatted(...)`, `String.format` and `String.join`, plus methods like isBlank, strip, lines and repeat (Java 11) cover most needs. For complex JSON a builder or POJO is still better than string templates.

**Простое объяснение на русском**  
Текстовые блоки (""" ... """) — многострочные строки без экранирования, удобны для JSON и SQL. Плюс formatted, isBlank, strip, lines.

**Memory cue**  
Triple quotes for JSON and SQL.

**Common trap**  
Building JSON by concatenating strings with escaped quotes.

**Possible follow-up questions**
- How do you insert variables into a text block?
- When is a POJO better than a text block?

## Java 03. Collections Framework

**Tracks** java

### What is the structure of the Java Collections Framework?

**English interview answer**  
The root interface is Iterable, then Collection with three main branches: List (ordered, duplicates — ArrayList, LinkedList), Set (unique — HashSet, LinkedHashSet, TreeSet) and Queue/Deque (ArrayDeque, PriorityQueue, LinkedList). Map is a separate hierarchy (HashMap, LinkedHashMap, TreeMap, ConcurrentHashMap) because it stores key-value pairs. Utility classes are Collections and Arrays; Java 21 added SequencedCollection.

**Простое объяснение на русском**  
Iterable → Collection → List, Set, Queue/Deque. Map — отдельная иерархия. Утилиты — Collections и Arrays.

**Memory cue**  
Collection: List / Set / Queue. Map stands apart.

**Common trap**  
Saying Map extends Collection.

**Possible follow-up questions**
- Why does Map not extend Collection?
- What is a Deque?

### ArrayList vs LinkedList — when to choose which?

**English interview answer**  
ArrayList is backed by an array: O(1) get by index, amortized O(1) add at the end, O(n) insert or remove in the middle, and it is cache-friendly. LinkedList is a doubly linked list: O(1) add or remove at the ends or through an iterator, O(n) get by index, and more memory per element. In practice ArrayList is almost always faster; for queue or stack use ArrayDeque instead of LinkedList.

**Простое объяснение на русском**  
ArrayList — массив: get по индексу O(1), вставка в середину O(n). LinkedList — двусвязный список: быстро на концах, но get O(n) и больше памяти. На практике почти всегда ArrayList, а для очереди — ArrayDeque.

**Memory cue**  
Default ArrayList. Queue/stack → ArrayDeque.

**Common trap**  
Claiming LinkedList is better for inserts in general.

**Possible follow-up questions**
- What is the initial capacity of ArrayList and how does it grow?
- Why is ArrayDeque better than Stack?

### How does HashMap work internally? What happens during collision?

**English interview answer**  
HashMap keeps an array of buckets. For put, it computes the key's hashCode, spreads the bits, and picks a bucket by index; if the bucket is empty, it stores the node, otherwise it walks the bucket and uses equals to replace an existing key or append a new node. Since Java 8 a bucket with more than 8 entries (and a table of at least 64) turns into a red-black tree, so the worst case becomes O(log n). When size exceeds capacity × load factor (default 16 × 0.75), the table doubles and entries are redistributed. One null key is allowed.

**Простое объяснение на русском**  
HashMap — массив бакетов. hashCode ключа выбирает бакет, equals ищет ключ внутри. При коллизии элементы образуют цепочку; с Java 8 длинная цепочка (> 8) превращается в красно-чёрное дерево. При заполнении > 75% таблица удваивается.

**Memory cue**  
hashCode → bucket → equals. Chain → tree after 8. Resize at 0.75.

**Common trap**  
Saying HashMap keeps insertion order.

**Possible follow-up questions**
- What is the load factor?
- Why must keys be immutable?

### What is the difference between HashMap, LinkedHashMap and TreeMap?

**English interview answer**  
HashMap gives O(1) average operations and no ordering guarantee. LinkedHashMap keeps insertion order (or access order, useful for LRU caches) with a small overhead. TreeMap keeps keys sorted by natural order or a Comparator, with O(log n) operations and range methods like headMap and ceilingKey. In tests LinkedHashMap gives predictable iteration order for reports and comparisons.

**Простое объяснение на русском**  
HashMap — O(1) без порядка. LinkedHashMap — порядок вставки (или доступа для LRU). TreeMap — ключи отсортированы, O(log n).

**Memory cue**  
Hash = fast. Linked = insertion order. Tree = sorted.

**Common trap**  
Asserting on the iteration order of a HashMap.

**Possible follow-up questions**
- How would you build an LRU cache?
- What does TreeMap need from keys?

### What is the difference between HashSet, LinkedHashSet and TreeSet?

**English interview answer**  
HashSet is backed by a HashMap: unique elements, O(1) operations, no order. LinkedHashSet keeps insertion order — useful to remove duplicates while keeping order. TreeSet is backed by a TreeMap: sorted elements, O(log n), and uniqueness is determined by compareTo or the Comparator, not by equals.

**Простое объяснение на русском**  
HashSet — уникальность без порядка. LinkedHashSet — уникальность с порядком вставки. TreeSet — отсортированные элементы, уникальность по compareTo.

**Memory cue**  
Remove duplicates keeping order → LinkedHashSet.

**Common trap**  
A TreeSet with a Comparator that returns 0 for different objects silently drops them.

**Possible follow-up questions**
- How do you remove duplicates from a list keeping order?
- Why can TreeSet ignore equals?

### What is the difference between HashMap, Hashtable and ConcurrentHashMap?

**English interview answer**  
HashMap is not synchronized and allows one null key and null values. Hashtable is a legacy class where every method is synchronized — thread-safe but slow — and it does not allow nulls. ConcurrentHashMap is the modern thread-safe map: fine-grained locking and CAS, high concurrency, no nulls, and atomic operations like putIfAbsent, computeIfAbsent and merge.

**Простое объяснение на русском**  
HashMap — не потокобезопасный, допускает null. Hashtable — устаревший, синхронизированный целиком. ConcurrentHashMap — современный потокобезопасный с атомарными операциями, без null.

**Memory cue**  
Single thread → HashMap. Many threads → ConcurrentHashMap. Hashtable → legacy.

**Common trap**  
Wrapping a HashMap in Collections.synchronizedMap and iterating without a lock.

**Possible follow-up questions**
- Why does ConcurrentHashMap forbid null?
- How would you count results from parallel tests?

### What is the difference between Comparable and Comparator?

**English interview answer**  
Comparable is implemented by the class itself with compareTo and defines its natural order (String, Integer, LocalDate). Comparator is a separate object that defines an external order, so you can have many orders for one class. Since Java 8 you build comparators fluently: `Comparator.comparing(Payment::getAmount).thenComparing(Payment::getCreatedAt).reversed()`.

**Простое объяснение на русском**  
Comparable реализует сам класс (естественный порядок). Comparator — внешний объект, порядков может быть много. С Java 8 их удобно строить через comparing и thenComparing.

**Memory cue**  
Comparable = natural order inside. Comparator = custom order outside.

**Common trap**  
Writing compareTo as `a - b`, which can overflow.

**Possible follow-up questions**
- How do you sort nulls last?
- How would you assert a list is sorted in AssertJ (isSortedAccordingTo)?

### What is the difference between fail-fast and fail-safe iterators?

**English interview answer**  
Fail-fast iterators (ArrayList, HashMap) track a modification count and throw ConcurrentModificationException if the collection is structurally modified during iteration by anything except the iterator itself — even in a single thread inside a for-each loop. Fail-safe or weakly consistent iterators (ConcurrentHashMap, CopyOnWriteArrayList) iterate over a snapshot or tolerate concurrent changes. To remove while iterating, use iterator.remove() or removeIf.

**Простое объяснение на русском**  
Fail-fast итераторы бросают ConcurrentModificationException, если коллекцию изменили во время обхода — даже в одном потоке в for-each. Fail-safe (ConcurrentHashMap, CopyOnWriteArrayList) работают со снимком. Удалять — через iterator.remove() или removeIf.

**Memory cue**  
Modify during for-each → CME. Use removeIf.

**Common trap**  
Thinking CME only happens with multiple threads.

**Possible follow-up questions**
- How does removeIf avoid the problem?
- When is CopyOnWriteArrayList a good choice?

### What are immutable collections in Java (List.of, Collections.unmodifiableList)?

**English interview answer**  
List.of, Set.of and Map.of (Java 9+) create truly immutable collections: any modification throws UnsupportedOperationException and they do not allow nulls. Collections.unmodifiableList returns a read-only view — the underlying list can still change. List.copyOf creates an immutable copy. Immutable collections are ideal for shared test data and constants.

**Простое объяснение на русском**  
List.of и подобные создают по-настоящему неизменяемые коллекции без null. Collections.unmodifiableList — только «вид» только для чтения, исходный список может меняться. List.copyOf — неизменяемая копия.

**Memory cue**  
List.of = immutable. unmodifiableList = read-only view.

**Common trap**  
Calling add on List.of(...) and getting UnsupportedOperationException in a test helper.

**Possible follow-up questions**
- Does Arrays.asList allow add?
- Why does List.of reject nulls?

### What are Queue, Deque and PriorityQueue used for?

**English interview answer**  
Queue is FIFO with offer, poll and peek. Deque is a double-ended queue that can work as both a queue and a stack (push, pop); ArrayDeque is the standard implementation and replaces the legacy Stack class. PriorityQueue orders elements by natural order or a Comparator and returns the smallest first; it is a binary heap with O(log n) insert and poll.

**Простое объяснение на русском**  
Queue — FIFO. Deque — двусторонняя очередь, работает и как очередь, и как стек (ArrayDeque вместо Stack). PriorityQueue отдаёт минимальный элемент первым.

**Memory cue**  
ArrayDeque for stack and queue. PriorityQueue = heap.

**Common trap**  
Using the legacy Stack class (synchronized, extends Vector).

**Possible follow-up questions**
- How do you validate brackets with a Deque?
- What is the difference between poll and remove?

### What is the difference between Arrays.asList, List.of and new ArrayList<>(...)?

**English interview answer**  
Arrays.asList returns a fixed-size list backed by the original array: set works and changes the array, add and remove throw. List.of returns an immutable list with no nulls. `new ArrayList<>(collection)` returns a regular independent mutable list. In tests I use List.of for expected values and new ArrayList when I need to modify.

**Простое объяснение на русском**  
Arrays.asList — фиксированный размер, связан с массивом (set можно, add нельзя). List.of — неизменяемый. new ArrayList — обычный изменяемый список.

**Memory cue**  
asList = fixed view. List.of = immutable. new ArrayList = mutable copy.

**Common trap**  
Calling add on Arrays.asList and getting UnsupportedOperationException.

**Possible follow-up questions**
- What happens to the array if you call set on Arrays.asList?
- Does List.of preserve order?

### How do you choose the right collection in a Java interview task?

**English interview answer**  
I pick by the main operation: index access and order → ArrayList; uniqueness → HashSet, keeping order → LinkedHashSet; counting or lookup by key → HashMap (with getOrDefault or merge); sorted data → TreeMap or TreeSet; queue or stack → ArrayDeque; top-k → PriorityQueue; concurrent access → ConcurrentHashMap. Then I state the time and space complexity.

**Простое объяснение на русском**  
По главной операции: порядок и индексы — ArrayList, уникальность — HashSet/LinkedHashSet, подсчёт — HashMap с merge, сортировка — TreeMap, очередь/стек — ArrayDeque, параллельный доступ — ConcurrentHashMap.

**Memory cue**  
Main operation decides the collection.

**Common trap**  
Using a List for everything.

**Possible follow-up questions**
- How do you count character frequencies in one line?
- Which collection would you use for unique failed tests in a parallel run?

### What is the Iterator and how does for-each work?

**English interview answer**  
Iterator has hasNext, next and remove. The enhanced for loop works on any Iterable and is compiled into iterator calls (or an index loop for arrays). ListIterator adds backward traversal and set or add. The iterator is the only safe way to remove elements during a classic loop over most collections.

**Простое объяснение на русском**  
Iterator — hasNext, next, remove. for-each компилируется в работу с итератором. Удалять элементы во время обхода безопасно только через итератор.

**Memory cue**  
for-each = Iterator under the hood.

**Common trap**  
Calling list.remove inside for-each.

**Possible follow-up questions**
- What is Spliterator?
- How would you implement Iterable for a custom class?

## Java 04. Exceptions

**Tracks** java

### What is the exception hierarchy in Java?

**English interview answer**  
Throwable is the root with two branches. Error represents serious JVM problems (OutOfMemoryError, StackOverflowError) that applications normally do not catch. Exception represents conditions a program may handle; its subclass RuntimeException and its children (NullPointerException, IllegalArgumentException, IllegalStateException) are unchecked, while all other Exceptions (IOException, SQLException) are checked.

**Простое объяснение на русском**  
Throwable → Error (проблемы JVM, не ловим) и Exception. RuntimeException и наследники — непроверяемые, остальные Exception — проверяемые.

**Memory cue**  
Throwable → Error | Exception → RuntimeException (unchecked) | others (checked).

**Common trap**  
Catching Throwable or Error in normal code.

**Possible follow-up questions**
- Is AssertionError an Exception?
- Why should you not catch OutOfMemoryError?

### Checked vs unchecked exceptions — how do you decide?

**English interview answer**  
Checked exceptions must be declared with throws or caught, so the compiler forces the caller to handle them; they fit recoverable, expected conditions at API boundaries like file or network I/O. Unchecked exceptions (RuntimeException) signal programming errors or invalid state and do not need to be declared. Modern code and frameworks prefer unchecked exceptions, often wrapping checked ones with the cause preserved, because checked exceptions do not work well with lambdas and streams.

**Простое объяснение на русском**  
Проверяемые исключения компилятор заставляет обработать или объявить — для ожидаемых, восстанавливаемых ситуаций (I/O). Непроверяемые — ошибки программиста и неверное состояние. Современный код чаще использует непроверяемые, оборачивая проверяемые с сохранением cause.

**Memory cue**  
Checked = caller must handle. Unchecked = bug or invalid state.

**Common trap**  
Wrapping and losing the original cause.

**Possible follow-up questions**
- Why are checked exceptions awkward in streams?
- Is AssertionError checked?

### What is try-with-resources?

**English interview answer**  
try-with-resources (Java 7+) automatically closes resources that implement AutoCloseable at the end of the block, in reverse order, even when an exception is thrown. If close also throws, that exception is added as suppressed to the main one instead of hiding it. It replaces manual finally blocks for streams, DB connections, HTTP responses and Playwright objects.

**Простое объяснение на русском**  
try-with-resources автоматически закрывает ресурсы, реализующие AutoCloseable, даже при исключении. Исключение из close добавляется как suppressed и не скрывает основное.

**Memory cue**  
try (resource) { } = auto close.

**Common trap**  
Closing resources manually in finally and hiding the original exception.

**Possible follow-up questions**
- What are suppressed exceptions?
- What is the difference between Closeable and AutoCloseable?

### What happens if both try and finally contain a return statement?

**English interview answer**  
The finally block always runs before the method returns, and a return in finally overrides the return value from try and even swallows an exception thrown in try. That is why returning or throwing from finally is considered bad practice. Changing a returned object's fields in finally is visible, but reassigning a returned primitive variable is not.

**Простое объяснение на русском**  
finally выполняется перед возвратом, и return в finally перекрывает return из try и даже «съедает» исключение. Поэтому return в finally — плохая практика.

**Memory cue**  
return in finally wins — and hides exceptions.

**Common trap**  
Thinking the value from try is returned.

**Possible follow-up questions**
- When does finally not execute (System.exit)?
- What does the compiler warn here?

### How do you write and wrap custom exceptions in a test framework?

**English interview answer**  
A custom exception extends RuntimeException (or Exception if callers must handle it), has constructors that accept a message and a cause, and adds context fields — URL, status, response body, locator. Framework code catches low-level exceptions where it can add context and throws the custom one with the original as the cause, so the report shows both.

**Простое объяснение на русском**  
Своё исключение наследует RuntimeException, принимает message и cause, добавляет контекст (URL, статус, тело, локатор). Низкоуровневое исключение оборачиваем, передавая cause.

**Memory cue**  
Extend RuntimeException, keep the cause, add context.

**Common trap**  
`throw new FrameworkException(e.getMessage())` without the cause.

**Possible follow-up questions**
- How do you get the root cause of a chain?
- When is a custom exception unnecessary?

### What are the most common runtime exceptions and how do you avoid NullPointerException?

**English interview answer**  
Common ones: NullPointerException, IllegalArgumentException, IllegalStateException, IndexOutOfBoundsException, ClassCastException, NumberFormatException, UnsupportedOperationException, ConcurrentModificationException. To avoid NPE: validate inputs with Objects.requireNonNull, return empty collections instead of null, use Optional for return values that may be absent, and be careful with unboxing. Java 14+ helpful NPE messages show which variable was null.

**Простое объяснение на русском**  
Частые: NPE, IllegalArgumentException, IllegalStateException, IndexOutOfBounds, ClassCast, NumberFormat, UnsupportedOperation, ConcurrentModification. Против NPE: requireNonNull, пустые коллекции вместо null, Optional, осторожность с распаковкой.

**Memory cue**  
Validate early, return empty not null.

**Common trap**  
Catching NullPointerException instead of fixing the null.

**Possible follow-up questions**
- What are helpful NullPointerExceptions?
- When should a method throw IllegalArgumentException vs IllegalStateException?

### How do you test that code throws an exception in JUnit 5 and AssertJ?

**English interview answer**  
JUnit 5: `var ex = assertThrows(IllegalArgumentException.class, () -> service.pay(-1));` then assert on `ex.getMessage()`. AssertJ: `assertThatThrownBy(() -> service.pay(-1)).isInstanceOf(IllegalArgumentException.class).hasMessageContaining("amount")`, or `assertThatCode(...).doesNotThrowAnyException()`. Avoid try/catch with fail() — it is verbose and easy to get wrong.

**Простое объяснение на русском**  
JUnit 5 — assertThrows с проверкой сообщения. AssertJ — assertThatThrownBy(...).isInstanceOf(...).hasMessageContaining(...). Не писать try/catch с fail().

**Memory cue**  
assertThrows or assertThatThrownBy.

**Common trap**  
Using @Test(expected = ...) from JUnit 4, which passes if any line throws.

**Possible follow-up questions**
- How do you assert the cause of an exception?
- How do you assert no exception?

### What are bad exception handling practices in Java test code?

**English interview answer**  
Empty catch blocks, catching Exception or Throwable broadly, printStackTrace instead of logging, throwing from finally, losing the cause when wrapping, using exceptions for control flow (catching NoSuchElementException to check if an element is absent), and declaring `throws Exception` everywhere in framework APIs.

**Простое объяснение на русском**  
Пустой catch, перехват Exception или Throwable, printStackTrace вместо логов, throw из finally, потеря cause, исключения как управление потоком, throws Exception повсюду.

**Memory cue**  
Never swallow, always keep the cause.

**Common trap**  
Catching NoSuchElementException in a loop as the main wait mechanism.

**Possible follow-up questions**
- How do you check that an element is absent without exceptions?
- When is `throws Exception` on a test method acceptable?

## Java 05. Java 8+: Streams, Lambdas, Optional, Generics

**Tracks** java

### What are lambdas and functional interfaces in Java?

**English interview answer**  
A lambda is a short anonymous function `(a, b) -> a + b` that implements a functional interface — an interface with exactly one abstract method, optionally marked @FunctionalInterface. Lambdas can capture local variables only if they are effectively final. Method references (`Payment::getAmount`, `String::isBlank`) are a shorter form when a lambda just calls one method.

**Простое объяснение на русском**  
Лямбда — короткая анонимная функция, реализующая функциональный интерфейс (ровно один абстрактный метод). Захватывать можно только effectively final переменные. Ссылки на методы — сокращённая форма.

**Memory cue**  
Lambda implements a one-method interface.

**Common trap**  
Trying to modify a captured local variable inside a lambda.

**Possible follow-up questions**
- Why must captured variables be effectively final?
- What are the four kinds of method references?

### What are functional interfaces? Explain Predicate, Function, Supplier, Consumer.

**English interview answer**  
They are the main built-in functional interfaces in java.util.function. Predicate<T> takes T and returns boolean (filtering, conditions). Function<T, R> transforms T into R (mapping). Supplier<T> takes nothing and returns T (lazy creation, test data factories). Consumer<T> takes T and returns nothing (actions like logging). There are also BiFunction, UnaryOperator, BinaryOperator and primitive versions like IntPredicate.

**Простое объяснение на русском**  
Predicate — проверка (T → boolean), Function — преобразование (T → R), Supplier — создание без аргументов (→ T), Consumer — действие без результата (T →).

**Memory cue**  
Predicate tests, Function maps, Supplier gives, Consumer takes.

**Common trap**  
Mixing up Supplier and Consumer.

**Possible follow-up questions**
- Where would you use Supplier in a test framework?
- How do you combine predicates (and, or, negate)?

### How does the Stream API work? Explain intermediate vs terminal operations and short-circuiting.

**English interview answer**  
A stream is a lazy pipeline over a data source: you chain intermediate operations (filter, map, flatMap, sorted, distinct) that return a new stream and do nothing until a terminal operation (collect, forEach, count, reduce, findFirst, anyMatch) runs the pipeline. Elements flow through the pipeline one by one. Short-circuiting operations like findFirst, anyMatch and limit stop as soon as the result is known. A stream can be consumed only once.

**Простое объяснение на русском**  
Stream — ленивый конвейер: промежуточные операции (filter, map, sorted) ничего не делают до терминальной (collect, count, findFirst). Короткое замыкание (findFirst, anyMatch, limit) останавливает обработку. Поток можно использовать один раз.

**Memory cue**  
Intermediate = lazy. Terminal = runs it. Short-circuit = stops early.

**Common trap**  
Reusing a stream and getting IllegalStateException.

**Possible follow-up questions**
- What is the difference between map and flatMap?
- When would parallelStream hurt?

### What is the difference between map and flatMap, and how do you use Collectors?

**English interview answer**  
map transforms each element into exactly one element; flatMap transforms each element into a stream and flattens them into one stream — for example all items of all orders. Collectors build results: toList, toSet, toMap (throws on duplicate keys unless you give a merge function), joining, groupingBy (with counting, summingInt, mapping) and partitioningBy.

**Простое объяснение на русском**  
map — один элемент в один. flatMap — каждый элемент в поток и склейка в один. Collectors: toList, toMap (падает на дубликатах ключей без merge-функции), joining, groupingBy, partitioningBy.

**Memory cue**  
map = 1→1. flatMap = 1→many, flattened. groupingBy + counting = frequency.

**Common trap**  
Using toMap on data with duplicate keys and getting IllegalStateException.

**Possible follow-up questions**
- Count words by frequency with streams.
- What is the difference between toList() and Collectors.toList()?

### Explain Optional — correct usage and common misuses

**English interview answer**  
Optional<T> is a container for a value that may be absent, intended mainly as a method return type to force callers to handle "not found". Good usage: map, filter, orElse, orElseGet (lazy), orElseThrow, ifPresent. Misuses: calling get() without checking, using Optional for fields, parameters or collections, returning null instead of Optional.empty(), and using orElse with an expensive call that runs even when the value is present.

**Простое объяснение на русском**  
Optional — контейнер для значения, которого может не быть, в основном как тип возврата. Правильно: map, orElseGet, orElseThrow. Ошибки: get() без проверки, Optional в полях и параметрах, возврат null вместо Optional.empty(), дорогой вызов в orElse.

**Memory cue**  
Return type only; never get() blindly.

**Common trap**  
`optional.orElse(createUser())` always creates the user.

**Possible follow-up questions**
- What is the difference between orElse and orElseGet?
- Should a repository return Optional or null?

### Explain generics, type erasure, and wildcards (? extends / ? super)

**English interview answer**  
Generics give compile-time type safety and remove casts: List<Payment>. Type erasure means generic types are removed at runtime — List<String> and List<Integer> are the same class, so you cannot do `new T()` or `instanceof List<String>`, which is why Jackson needs a TypeReference for generic types. Wildcards: `? extends T` for reading producers (covariant), `? super T` for writing consumers (contravariant) — PECS: Producer Extends, Consumer Super.

**Простое объяснение на русском**  
Дженерики дают проверку типов на этапе компиляции. Стирание типов — в рантайме List<String> и List<Integer> один и тот же класс, поэтому Jackson нужен TypeReference. ? extends — читаем, ? super — пишем (PECS).

**Memory cue**  
Erasure: generics vanish at runtime. PECS: Producer Extends, Consumer Super.

**Common trap**  
Trying `new T()` or `instanceof List<String>`.

**Possible follow-up questions**
- How do you deserialize List<Payment> with Jackson?
- Why is List<Integer> not a List<Number>?

### What are default and static methods in interfaces and why were they added?

**English interview answer**  
Default methods (Java 8) let interfaces provide an implementation, mainly to evolve APIs without breaking existing implementations — that is how Collection got stream() and forEach(). Static interface methods hold helpers related to the interface (Comparator.comparing). If a class inherits the same default method from two interfaces, it must override it and can call `InterfaceName.super.method()`.

**Простое объяснение на русском**  
Default-методы позволили добавлять методы в интерфейсы без поломки реализаций (так появились stream и forEach). Статические методы — хелперы интерфейса. Конфликт двух default-методов решается переопределением.

**Memory cue**  
Default = evolve interfaces safely.

**Common trap**  
Using default methods to put state-like logic into interfaces.

**Possible follow-up questions**
- How do you resolve a diamond conflict of default methods?
- Can a default method be final?

### What is the Date and Time API (java.time) and why should you use it?

**English interview answer**  
java.time (Java 8) replaced Date and Calendar with immutable, thread-safe types: LocalDate and LocalDateTime (no time zone), ZonedDateTime and OffsetDateTime (with zone or offset), Instant (a point on the UTC timeline), Duration and Period. For tests, Clock can be injected to control "now", and comparing timestamps from APIs should use Instant or OffsetDateTime with a tolerance.

**Простое объяснение на русском**  
java.time — неизменяемые потокобезопасные типы: LocalDate, LocalDateTime, ZonedDateTime, OffsetDateTime, Instant, Duration. В тестах «сейчас» контролируют через Clock, время сравнивают с допуском.

**Memory cue**  
Instant for timestamps, Clock for testable now.

**Common trap**  
Comparing LocalDateTime values from different time zones.

**Possible follow-up questions**
- How do you test code that depends on the current time?
- How do you assert a timestamp is "close to now" in AssertJ?

### What is the difference between stream().forEach and a for loop, and when is parallelStream a bad idea?

**English interview answer**  
For simple iteration a for loop is clearer and easier to debug, and supports break and checked exceptions; streams shine for declarative transformations. parallelStream splits work over the common ForkJoinPool; it is a bad idea for small collections, I/O or blocking calls (it starves the shared pool), ordered operations, and code with side effects on shared state — which includes most test code.

**Простое объяснение на русском**  
Для простого перебора цикл понятнее. Стримы хороши для преобразований. parallelStream плох для маленьких коллекций, I/O и блокирующих вызовов, порядка и побочных эффектов — то есть почти всегда в тестах.

**Memory cue**  
Streams transform; loops do. parallelStream rarely in tests.

**Common trap**  
Making API calls inside parallelStream and blocking the common pool.

**Possible follow-up questions**
- What pool does parallelStream use?
- How would you run API calls in parallel instead?

### What are var and switch expressions in modern Java?

**English interview answer**  
`var` (Java 10) infers the type of a local variable at compile time — Java stays statically typed; it improves readability for long generic types but should not hide unclear types. Switch expressions (Java 14) return a value with arrow syntax and no fall-through: `var label = switch (status) { case CAPTURED -> "done"; case FAILED, DECLINED -> "error"; default -> "pending"; };`. Pattern matching for switch (Java 21) can switch on types and record patterns.

**Простое объяснение на русском**  
var выводит тип локальной переменной на этапе компиляции — Java остаётся статически типизированной. Switch-выражения со стрелками возвращают значение и не проваливаются дальше.

**Memory cue**  
var = compiler infers. switch -> = expression, no fall-through.

**Common trap**  
Thinking var makes Java dynamically typed.

**Possible follow-up questions**
- Where is var not allowed?
- What is pattern matching for instanceof?

## Java 06. JVM, Memory, Concurrency

**Tracks** java

### What is the difference between the JVM heap and stack?

**English interview answer**  
Each thread has its own stack holding frames for method calls with local primitives and references; it is small and freed automatically when methods return — infinite recursion gives StackOverflowError. The heap is shared by all threads and holds all objects and arrays; it is managed by the garbage collector and running out gives OutOfMemoryError: Java heap space. Metaspace (outside the heap) stores class metadata.

**Простое объяснение на русском**  
Стек — у каждого потока свой, хранит кадры методов, локальные примитивы и ссылки; переполнение — StackOverflowError. Куча — общая, хранит все объекты, управляется GC; нехватка — OutOfMemoryError. Метаданные классов — в Metaspace.

**Memory cue**  
Stack = per thread frames. Heap = shared objects. Metaspace = classes.

**Common trap**  
Saying objects can live on the stack in Java (escape analysis aside).

**Possible follow-up questions**
- How do you set heap size (-Xmx)?
- What causes OutOfMemoryError in a test run?

### Explain the garbage collection model: generations, GC algorithms, and tuning basics

**English interview answer**  
The JVM GC frees objects that are not reachable from GC roots (thread stacks, static fields). The heap is split into a young generation (Eden plus survivor spaces) where most objects die quickly, and an old generation for long-lived objects; minor GCs are frequent and cheap, major or full GCs are expensive. Collectors: G1 (default since Java 9, balanced pauses), ZGC and Shenandoah (very low pauses), Parallel (throughput), Serial (small heaps). Basic tuning: set -Xms and -Xmx, choose the collector, and analyze GC logs before changing anything.

**Простое объяснение на русском**  
GC освобождает объекты, недостижимые от корней. Куча делится на молодое поколение (Eden и survivor) и старое. Коллекторы: G1 по умолчанию, ZGC и Shenandoah с минимальными паузами, Parallel. Настройка начинается с -Xms, -Xmx и анализа GC-логов.

**Memory cue**  
Young dies fast, old lives long. G1 default, ZGC low pause.

**Common trap**  
Calling System.gc() to fix memory problems.

**Possible follow-up questions**
- What is a stop-the-world pause?
- How would you find a memory leak (heap dump, VisualVM, Eclipse MAT)?

### What is JIT compilation? How do C1 and C2 compilers work in HotSpot?

**English interview answer**  
The JVM starts by interpreting bytecode and profiling it. Frequently executed (hot) methods are compiled to native code by the JIT. HotSpot uses tiered compilation: C1 compiles quickly with light optimizations to speed up warm-up, and C2 later recompiles the hottest code with aggressive optimizations based on the collected profile (inlining, escape analysis); it can deoptimize if assumptions break. This is why performance measurements need warm-up (JMH).

**Простое объяснение на русском**  
JVM сначала интерпретирует байт-код и собирает профиль. Горячие методы компилирует JIT: C1 — быстро и с простыми оптимизациями, C2 — позже и агрессивно. Поэтому замеры производительности требуют прогрева.

**Memory cue**  
Interpret → C1 fast → C2 optimized.

**Common trap**  
Measuring performance on the first few calls without warm-up.

**Possible follow-up questions**
- What is JMH?
- What is GraalVM native image?

### What is the difference between Thread, Runnable and Callable, and what is ExecutorService?

**English interview answer**  
Thread is the actual thread object. Runnable is a task with `void run()`; Callable<V> is a task that returns a value and can throw checked exceptions. ExecutorService manages a pool of threads: you submit Runnable or Callable tasks and get a Future for the result, and you must shut it down. Creating threads manually for each task is expensive and hard to control.

**Простое объяснение на русском**  
Thread — сам поток. Runnable — задача без результата, Callable — с результатом и исключениями. ExecutorService управляет пулом потоков и возвращает Future; его нужно закрывать.

**Memory cue**  
Runnable = void task. Callable = result task. Executor = pool.

**Common trap**  
Forgetting to shut down an ExecutorService, which keeps the JVM alive.

**Possible follow-up questions**
- What does Future.get() do?
- How do you wait for all tasks (invokeAll)?

### Explain the Executor framework. What types of thread pools are there?

**English interview answer**  
Executors provides factory methods: newFixedThreadPool(n) for a bounded number of workers, newCachedThreadPool for many short tasks (unbounded threads — risky), newSingleThreadExecutor for sequential processing, newScheduledThreadPool for delayed and periodic tasks, newWorkStealingPool (ForkJoinPool) and newVirtualThreadPerTaskExecutor (Java 21). In production code teams often create ThreadPoolExecutor directly to control the queue size and rejection policy.

**Простое объяснение на русском**  
Executors: фиксированный пул, кэшируемый (неограниченный — рискованно), однопоточный, с расписанием, work-stealing и виртуальные потоки на задачу (Java 21). В продакшене часто настраивают ThreadPoolExecutor вручную.

**Memory cue**  
Fixed for control, scheduled for timers, virtual for I/O.

**Common trap**  
Using newCachedThreadPool for thousands of blocking calls.

**Possible follow-up questions**
- What is a rejection policy?
- How would you run 100 API calls with at most 10 at a time?

### What is the difference between synchronized, volatile, and AtomicInteger?

**English interview answer**  
synchronized gives mutual exclusion and visibility: only one thread runs the block for a given monitor, and changes are visible to the next thread that takes the lock. volatile guarantees visibility and ordering of reads and writes to a single variable but not atomicity of compound actions like count++. AtomicInteger provides lock-free atomic operations (incrementAndGet, compareAndSet) based on CAS — ideal for counters.

**Простое объяснение на русском**  
synchronized — взаимное исключение и видимость. volatile — только видимость и порядок для одной переменной, без атомарности count++. AtomicInteger — атомарные операции без блокировок (CAS).

**Memory cue**  
synchronized = lock + visibility. volatile = visibility only. Atomic = lock-free atomic.

**Common trap**  
Thinking volatile makes count++ thread-safe.

**Possible follow-up questions**
- What is CAS?
- What is LongAdder?

### What is the Java Memory Model (JMM)? Explain happens-before.

**English interview answer**  
The JMM defines how threads see each other's writes. Without synchronization, the compiler and CPU may reorder operations and threads may see stale values from caches. Happens-before rules define when a write is guaranteed visible: unlocking a monitor happens-before a later lock of the same monitor, a volatile write happens-before a later read of that variable, Thread.start happens-before actions in the started thread, and actions in a thread happen-before another thread's successful join on it.

**Простое объяснение на русском**  
JMM описывает, когда потоки видят записи друг друга. Без синхронизации возможны переупорядочивание и устаревшие значения. happens-before: unlock → lock того же монитора, запись volatile → чтение, start() → действия потока, действия потока → join().

**Memory cue**  
No happens-before = no visibility guarantee.

**Common trap**  
Assuming a plain boolean flag set in one thread is always seen by another.

**Possible follow-up questions**
- Why is double-checked locking broken without volatile?
- What does final guarantee in the JMM?

### What are deadlocks? How do you detect and prevent them?

**English interview answer**  
A deadlock happens when threads each hold a lock and wait for a lock held by another, forming a cycle, so none can proceed. Detect it with a thread dump (jstack, jcmd Thread.print, VisualVM), which reports "Found one Java-level deadlock". Prevent it by acquiring locks in a consistent global order, keeping critical sections short, using tryLock with a timeout from java.util.concurrent.locks, and preferring higher-level concurrency utilities.

**Простое объяснение на русском**  
Deadlock — потоки держат блокировки и ждут друг друга по кругу. Обнаружить — thread dump через jstack или VisualVM. Предотвратить — единый порядок захвата, короткие секции, tryLock с таймаутом.

**Memory cue**  
Cycle of waiting. Thread dump to see it. Same lock order to avoid it.

**Common trap**  
Confusing a deadlock with a slow or hanging HTTP call.

**Possible follow-up questions**
- How do you take a thread dump?
- What is ReentrantLock.tryLock?

### What are CompletableFuture and its composition methods?

**English interview answer**  
CompletableFuture represents an asynchronous result that can be completed later and composed without blocking. supplyAsync starts a task; thenApply transforms the result; thenCompose chains another async call (like flatMap); thenCombine joins two independent futures; allOf and anyOf wait for many; exceptionally and handle deal with errors; orTimeout and completeOnTimeout add timeouts. Without an explicit executor it uses the common ForkJoinPool, which is bad for blocking I/O.

**Простое объяснение на русском**  
CompletableFuture — асинхронный результат, который можно комбинировать без блокировки: supplyAsync, thenApply, thenCompose, thenCombine, allOf, exceptionally, orTimeout. Для блокирующего I/O нужен свой executor.

**Memory cue**  
thenApply = map, thenCompose = flatMap, allOf = wait all.

**Common trap**  
Calling join() right after supplyAsync everywhere, which makes it synchronous anyway.

**Possible follow-up questions**
- How do you run three API calls in parallel and combine the results?
- What is the difference between join and get?

### What are Java Virtual Threads (Project Loom) and how do they differ from platform threads?

**English interview answer**  
Virtual threads (final in Java 21) are lightweight threads managed by the JVM and scheduled onto a small number of carrier platform threads. When a virtual thread blocks on I/O, it is unmounted and the carrier runs another virtual thread, so you can have millions of them and write simple blocking code that scales. Platform threads map one-to-one to OS threads and are expensive. Virtual threads do not speed up CPU-bound work, and pinning (for example inside synchronized blocks in Java 21) can reduce their benefit.

**Простое объяснение на русском**  
Виртуальные потоки (Java 21) — лёгкие потоки JVM поверх небольшого числа платформенных. При блокировке на I/O виртуальный поток «снимается», и носитель выполняет другой. Можно писать простой блокирующий код, который масштабируется. CPU-задачи они не ускоряют.

**Memory cue**  
Cheap threads for blocking I/O; not faster CPU.

**Common trap**  
Pooling virtual threads — you create one per task.

**Possible follow-up questions**
- What is pinning?
- How could virtual threads help a load-generating test tool?

### What are the concurrent collections and synchronizers in java.util.concurrent?

**English interview answer**  
Collections: ConcurrentHashMap, CopyOnWriteArrayList (good for rarely modified lists like listeners), ConcurrentLinkedQueue, and BlockingQueue implementations (ArrayBlockingQueue, LinkedBlockingQueue) for producer-consumer. Synchronizers: CountDownLatch (wait until N events happen), CyclicBarrier (threads wait for each other), Semaphore (limit concurrent access) and ReentrantLock / ReadWriteLock.

**Простое объяснение на русском**  
Коллекции: ConcurrentHashMap, CopyOnWriteArrayList, BlockingQueue для producer-consumer. Синхронизаторы: CountDownLatch, CyclicBarrier, Semaphore, ReentrantLock.

**Memory cue**  
Latch = wait for N. Semaphore = limit N. BlockingQueue = producer-consumer.

**Common trap**  
Using a plain ArrayList to collect results from parallel threads.

**Possible follow-up questions**
- How would you wait in a test until a Kafka consumer received 3 messages?
- When is CopyOnWriteArrayList a bad choice?

### How do you keep a WebDriver per thread in parallel Java tests?

**English interview answer**  
Store the driver in a `ThreadLocal<WebDriver>`: create it in a before-method hook, get it through a static accessor, and in the after-method hook call quit() and ThreadLocal.remove() to avoid leaks between tests sharing pool threads. Alternatively use framework support: Selenide manages a driver per thread automatically, and Playwright gives a browser context per test.

**Простое объяснение на русском**  
Драйвер хранят в ThreadLocal<WebDriver>: создают в before, достают через статический метод, в after — quit() и remove(). Selenide делает это сам, в Playwright — контекст на тест.

**Memory cue**  
ThreadLocal + quit + remove.

**Common trap**  
Forgetting ThreadLocal.remove() and leaking drivers between tests on reused threads.

**Possible follow-up questions**
- Why is remove() important with thread pools?
- How does JUnit 5 parallel execution assign threads?

## Java 07. Java Test Stack

**Tracks** java

### What is the difference between JUnit 5 and TestNG?

**English interview answer**  
JUnit 5 is made of Platform, Jupiter (the API) and Vintage (JUnit 4 support). It uses @Test, @BeforeEach/@AfterEach, @BeforeAll/@AfterAll (static by default), @Tag, @Nested, @DisplayName, @ParameterizedTest and an extension model. TestNG uses @BeforeMethod/@BeforeClass/@BeforeSuite, groups, dependsOnMethods, @DataProvider and testng.xml suites, with built-in parallel options and listeners. Both are widely used; TestNG is more common in older Selenium frameworks, JUnit 5 in Spring-based and newer projects.

**Простое объяснение на русском**  
JUnit 5: Platform, Jupiter, Vintage; аннотации @BeforeEach, @BeforeAll, @Tag, @Nested, @ParameterizedTest, расширения. TestNG: @BeforeMethod/@BeforeClass/@BeforeSuite, группы, зависимости, @DataProvider, testng.xml.

**Memory cue**  
JUnit 5 = extensions + tags. TestNG = groups + XML suites + DataProvider.

**Common trap**  
Using dependsOnMethods to create chains of dependent tests.

**Possible follow-up questions**
- How do you run only smoke tests in each?
- Why is @BeforeAll static in JUnit 5?

### How do you write parameterized tests in JUnit 5 and TestNG?

**English interview answer**  
JUnit 5: `@ParameterizedTest` with sources — @ValueSource for simple values, @CsvSource or @CsvFileSource for tables, @EnumSource, @MethodSource for complex objects (a static method returning Stream<Arguments>), and @ArgumentsSource for custom providers; names via `name = "{0} -> {1}"`. TestNG: `@DataProvider` returning Object[][] or Iterator<Object[]>, referenced by @Test(dataProvider = "..."), optionally parallel.

**Простое объяснение на русском**  
JUnit 5: @ParameterizedTest с @ValueSource, @CsvSource, @EnumSource, @MethodSource. TestNG: @DataProvider, возвращающий Object[][], и @Test(dataProvider = ...).

**Memory cue**  
JUnit MethodSource ≈ TestNG DataProvider.

**Common trap**  
Looping over data inside one test.

**Possible follow-up questions**
- How do you load cases from a JSON file?
- How do you give readable names to parameterized cases?

### How do you run tests in parallel with JUnit 5, TestNG and Maven?

**English interview answer**  
JUnit 5: enable `junit.jupiter.execution.parallel.enabled=true` in junit-platform.properties, set mode (concurrent or same_thread) and strategy (fixed or dynamic), and use @Execution and @ResourceLock for control. TestNG: `parallel="methods|classes|tests"` with thread-count in testng.xml, and parallel data providers. Maven Surefire can also fork JVMs (forkCount). Tests must be isolated — ThreadLocal driver and unique data.

**Простое объяснение на русском**  
JUnit 5 — параметры в junit-platform.properties, @Execution и @ResourceLock. TestNG — parallel и thread-count в testng.xml. Maven Surefire может запускать несколько JVM (forkCount).

**Memory cue**  
Turn on parallel + isolate tests.

**Common trap**  
Enabling parallelism with a static WebDriver.

**Possible follow-up questions**
- What is @ResourceLock for?
- Threads vs forked JVMs — trade-offs?

### How do you use AssertJ and soft assertions?

**English interview answer**  
AssertJ gives fluent, readable assertions with good messages: `assertThat(payment.getStatus()).isEqualTo("CAPTURED")`, `assertThat(list).hasSize(3).extracting(Payment::getId).containsExactlyInAnyOrder(...)`, `usingRecursiveComparison().ignoringFields("id", "createdAt")` for object graphs, and `isEqualByComparingTo` for BigDecimal. SoftAssertions (or `assertSoftly`) collect several failures and report them together — useful for checking many fields of one response.

**Простое объяснение на русском**  
AssertJ — читаемые fluent-ассерты: extracting, containsExactlyInAnyOrder, usingRecursiveComparison с игнорированием полей, isEqualByComparingTo для BigDecimal. SoftAssertions собирают несколько ошибок сразу.

**Memory cue**  
assertThat(...).fluent; recursive comparison; soft for many fields.

**Common trap**  
Forgetting assertAll() with manual SoftAssertions, so nothing is reported.

**Possible follow-up questions**
- How do you compare two DTOs ignoring generated fields?
- When are soft assertions a bad idea?

### How do you test REST APIs with RestAssured?

**English interview answer**  
RestAssured uses a given/when/then DSL: `given().spec(requestSpec).body(request).when().post("/payments").then().statusCode(201).body("status", equalTo("CREATED")).extract().as(PaymentResponse.class)`. RequestSpecification and ResponseSpecification hold the base URI, auth, headers and common checks; filters add logging (RequestLoggingFilter, AllureRestAssured); JSON schema validation uses matchesJsonSchemaInClasspath. Response bodies are mapped to POJOs or records through Jackson.

**Простое объяснение на русском**  
RestAssured: given/when/then, спецификации для общих настроек, фильтры для логов и Allure, проверка схемы через matchesJsonSchemaInClasspath, извлечение ответа в POJO.

**Memory cue**  
given (spec, body) → when (method) → then (status, body) → extract.

**Common trap**  
Writing base URL and headers in every test instead of a spec.

**Possible follow-up questions**
- How do you log only failed requests?
- How do you handle auth tokens in a spec?

### How do you use Jackson for JSON in tests?

**English interview answer**  
ObjectMapper serializes and deserializes POJOs and records: readValue(json, Payment.class), writeValueAsString(obj). For generic types use TypeReference: `readValue(json, new TypeReference<List<Payment>>() {})`. Annotations: @JsonProperty for names, @JsonIgnoreProperties(ignoreUnknown = true) to tolerate new fields, @JsonInclude(NON_NULL) to skip nulls, JavaTimeModule for java.time types. Configure FAIL_ON_UNKNOWN_PROPERTIES deliberately: strict for contract tests, lenient for functional ones.

**Простое объяснение на русском**  
ObjectMapper: readValue и writeValueAsString. Для generic-типов — TypeReference. Аннотации: @JsonProperty, @JsonIgnoreProperties(ignoreUnknown = true), @JsonInclude. Для java.time — JavaTimeModule.

**Memory cue**  
ObjectMapper + TypeReference + ignoreUnknown decision.

**Common trap**  
Unknown properties failing all tests after the backend adds a field — or never noticing a contract change.

**Possible follow-up questions**
- Should unknown fields fail your tests?
- How do you send invalid JSON types in a negative test?

### What is Lombok and what are its pros and cons in a test project?

**English interview answer**  
Lombok generates boilerplate at compile time from annotations: @Getter, @Setter, @Data (getters, setters, equals, hashCode, toString), @Builder for fluent builders of test data, @Value for immutable classes, @Slf4j for loggers. Pros: less code, easy builders. Cons: hidden generated code, IDE plugin and annotation processing needed, @Data on entities with relations can cause issues, and Java records now cover many simple DTO cases.

**Простое объяснение на русском**  
Lombok генерирует шаблонный код по аннотациям: @Data, @Builder, @Value, @Slf4j. Плюсы — меньше кода и удобные билдеры. Минусы — скрытый код, нужен плагин, records уже закрывают простые DTO.

**Memory cue**  
@Builder for test data, records for simple DTOs.

**Common trap**  
Using @Data where immutability is needed.

**Possible follow-up questions**
- How do @Builder and default values work (@Builder.Default)?
- Record vs Lombok @Value?

### How do you mock with Mockito and when do you use WireMock instead?

**English interview answer**  
Mockito mocks Java objects in unit and component tests: `when(repo.findById(1L)).thenReturn(Optional.of(user))`, `verify(client).send(any())`, ArgumentCaptor to inspect arguments, @Mock and @InjectMocks with MockitoExtension. A spy wraps a real object. WireMock runs a real HTTP server that stubs external APIs — status, body, delays, faults — and verifies received requests, so it fits integration and API tests of services that call other services.

**Простое объяснение на русском**  
Mockito подменяет Java-объекты в unit-тестах: when/thenReturn, verify, ArgumentCaptor, @Mock и @InjectMocks. WireMock — настоящий HTTP-сервер-заглушка для внешних API с задержками и ошибками.

**Memory cue**  
Java dependency → Mockito. HTTP dependency → WireMock.

**Common trap**  
Mocking static methods everywhere instead of improving the design.

**Possible follow-up questions**
- What is the difference between mock and spy?
- How do you simulate a timeout in WireMock?

### How would you test a Spring service with JUnit 5 and Mockito?

**English interview answer**  
For a unit test I do not start Spring: use @ExtendWith(MockitoExtension.class), @Mock for dependencies like repositories and clients, @InjectMocks for the service, stub with when(...).thenReturn(...), call the method and assert the result with AssertJ and the interactions with verify. For slices or integration I use @WebMvcTest or @DataJpaTest, or @SpringBootTest with @MockitoBean (formerly @MockBean) and Testcontainers for real dependencies.

**Простое объяснение на русском**  
Unit-тест без Spring: MockitoExtension, @Mock для зависимостей, @InjectMocks для сервиса, when/thenReturn, AssertJ и verify. Для интеграции — @WebMvcTest, @DataJpaTest или @SpringBootTest с @MockitoBean и Testcontainers.

**Memory cue**  
Unit = Mockito only. Integration = Spring test slices + Testcontainers.

**Common trap**  
Starting the whole Spring context for every small unit test.

**Possible follow-up questions**
- What does @WebMvcTest load?
- Why was @MockBean replaced by @MockitoBean?

### How does Spring Dependency Injection work? Explain IoC container and bean lifecycle.

**English interview answer**  
Inversion of Control means the Spring container creates objects (beans) and injects their dependencies instead of classes creating them. Beans are declared with @Component, @Service, @Repository or @Bean methods, and injected preferably through constructors. Lifecycle: instantiation, dependency injection, aware callbacks, BeanPostProcessors, @PostConstruct, ready to use, then @PreDestroy on shutdown. Default scope is singleton; prototype, request and session scopes also exist. Test frameworks can use Spring for config and clients too.

**Простое объяснение на русском**  
IoC — контейнер Spring сам создаёт бины и внедряет зависимости (лучше через конструктор). Жизненный цикл: создание → внедрение → @PostConstruct → работа → @PreDestroy. По умолчанию scope — singleton.

**Memory cue**  
Container creates and wires; constructor injection.

**Common trap**  
Field injection with @Autowired everywhere, which makes classes hard to test.

**Possible follow-up questions**
- Why is constructor injection preferred?
- Why can singleton beans with state be dangerous in parallel tests?

### What are Selenide and Playwright for Java, and how do they compare with plain Selenium?

**English interview answer**  
Selenide is a wrapper over Selenium with concise API (`$("#pay").shouldBe(visible).click()`), built-in smart waits, automatic driver management and screenshots, and a driver per thread — popular for fast and stable UI tests. Playwright for Java offers auto-waiting locators, browser contexts, network interception and tracing with Chromium, Firefox and WebKit. Plain Selenium gives maximum control and compatibility but needs more framework code for waits and driver management.

**Простое объяснение на русском**  
Selenide — обёртка над Selenium с короткими командами, умными ожиданиями и скриншотами из коробки. Playwright для Java — автоожидание, контексты, перехват сети и трейсы. Чистый Selenium даёт контроль, но требует больше своего кода.

**Memory cue**  
Selenide = Selenium made easy. Playwright = modern all-in-one.

**Common trap**  
Building custom wait utilities on top of Selenide, which already waits.

**Possible follow-up questions**
- How does Selenide's should() wait?
- How do you reuse a login state in Playwright for Java?

### What are Maven and Gradle, and how do Surefire and Failsafe differ?

**English interview answer**  
Maven (pom.xml, conventions and lifecycle phases: validate, compile, test, package, verify, install) and Gradle (Groovy or Kotlin DSL, incremental builds, faster) manage dependencies and builds. In Maven, the Surefire plugin runs unit tests in the test phase and fails the build immediately; Failsafe runs integration tests (*IT) in the integration-test and verify phases so post-integration cleanup can still run. Tests are selected with -Dtest, groups or tags, and profiles switch environments.

**Простое объяснение на русском**  
Maven (pom.xml и фазы жизненного цикла) и Gradle (DSL, быстрее за счёт инкрементальной сборки). Surefire запускает unit-тесты в фазе test, Failsafe — интеграционные в integration-test и verify, чтобы успела пройти очистка.

**Memory cue**  
Surefire = unit (test phase). Failsafe = IT (verify phase).

**Common trap**  
Running integration tests with Surefire and skipping cleanup on failure.

**Possible follow-up questions**
- How do you run only tagged tests from the command line?
- What is a Maven profile?

### How do you build reporting with Allure in Java?

**English interview answer**  
Add the Allure adapter for JUnit 5 or TestNG and the AspectJ agent; mark steps with @Step, attach data with @Attachment or Allure.addAttachment, add metadata with @Epic, @Feature, @Story, @Severity, @Owner and links to issues. AllureRestAssured and Selenide listeners attach requests and screenshots automatically. Results go to allure-results, and `allure serve` or a CI plugin generates a report with history and categories.

**Простое объяснение на русском**  
Allure для JUnit 5/TestNG: @Step, @Attachment, @Epic/@Feature/@Severity, фильтр AllureRestAssured и listener Selenide для автоматических вложений. Отчёт строится из allure-results в CI с историей.

**Memory cue**  
@Step + attachments + CI history.

**Common trap**  
Forgetting the AspectJ agent so @Step annotations do nothing.

**Possible follow-up questions**
- How do you categorize failures in Allure?
- How do you keep history between CI runs?

### How do you use Testcontainers in Java tests?

**English interview answer**  
Testcontainers starts Docker containers from tests: @Testcontainers with @Container fields for JUnit 5, ready-made modules like PostgreSQLContainer, KafkaContainer and MockServer, dynamic ports passed to the app with @DynamicPropertySource in Spring, and reusable singleton containers to start them once per run. It gives realistic integration tests locally and in CI without shared environments.

**Простое объяснение на русском**  
Testcontainers запускает Docker-контейнеры из тестов: @Testcontainers и @Container, готовые модули (PostgreSQL, Kafka), @DynamicPropertySource для Spring, переиспользуемые контейнеры на весь прогон.

**Memory cue**  
Real DB/Kafka in Docker, ports injected into the app.

**Common trap**  
A new container per test method.

**Possible follow-up questions**
- How do you share one container across test classes?
- What is Ryuk?

### How do you manage configuration and environments in a Java test framework?

**English interview answer**  
Typical options: properties or YAML files per environment selected by a system property (`-Denv=stage`), Owner library or Typesafe Config for typed config interfaces, Spring profiles if the framework uses Spring, and environment variables from CI for secrets. Config is loaded once and immutable, and tests never hard-code URLs or credentials.

**Простое объяснение на русском**  
Файлы properties или YAML для окружений, выбор через -Denv=stage, библиотеки Owner или Typesafe Config, профили Spring, секреты из переменных CI. Конфиг загружается один раз.

**Memory cue**  
-Denv + typed config + secrets from CI.

**Common trap**  
Hard-coding URLs in test classes.

**Possible follow-up questions**
- How do you pass parameters from Maven to tests?
- How do you avoid committing secrets?

### How do you structure a Java test automation project?

**English interview answer**  
Standard Maven/Gradle layout: src/main/java for the framework (clients, page objects, models, config, utilities) and src/test/java for tests, src/test/resources for config, schemas and test data. Packages by layer or feature: api.clients, api.models, ui.pages, ui.components, data.builders, config. Tests are grouped by feature with tags for smoke and regression, and a base layer provides hooks and extensions.

**Простое объяснение на русском**  
Стандартная структура: src/main/java — фреймворк (клиенты, страницы, модели, конфиг), src/test/java — тесты, src/test/resources — конфиги, схемы и данные. Пакеты по слоям или фичам, теги smoke и regression.

**Memory cue**  
main = framework, test = tests, resources = data and config.

**Common trap**  
Putting all helpers into one Utils class in the test folder.

**Possible follow-up questions**
- Why put the framework in src/main?
- How do you share the framework between repositories?

### How would you write a quick API test on a live coding interview in Java?

**English interview answer**  
I write a JUnit 5 test with RestAssured: set the base URI, send the request with a JSON body from a record or a Map, assert status, a couple of fields and the response time, and extract the response into a POJO for further checks. Then I mention what I would add in a real framework: specs, config, logging filters, schema validation and data cleanup.

**Простое объяснение на русском**  
JUnit 5 + RestAssured: base URI, запрос с телом, проверка статуса и пары полей, извлечение в POJO. И сказать, что добавила бы в реальном фреймворке: спецификации, конфиг, логи, схему, очистку данных.

**Memory cue**  
given → when → then → extract, then talk about the framework.

**Common trap**  
Spending the whole time on setup and never reaching assertions.

**Possible follow-up questions**
- How would you test the negative case for the same endpoint?
- How would you parametrize it?
