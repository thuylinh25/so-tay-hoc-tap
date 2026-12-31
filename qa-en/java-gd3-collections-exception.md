# Lesson 1 — List and ArrayList

## Why do we need List instead of an array when processing results from a web page, and how does counting elements differ between List, array, and String?

An array has a fixed size, so it is not suitable when retrieving the rows of a table without knowing in advance how many rows there are. A `List` lets you add as many elements as you want with `add()` without declaring the count beforehand. The way you count also differs by type and is very easy to mix up: an array uses the attribute `arr.length` (no parentheses), a String uses the method `s.length()`, and a List uses the method `list.size()`. The standard declaration is to declare by the interface and instantiate with the concrete class, for example `List<String> ketQua = new ArrayList<>();` — this is polymorphism: List is the interface, ArrayList is the class that implements it, and the `<>` on the right-hand side is the diamond operator, which lets Java infer the type from the left-hand side.

## How do findElement and findElements differ when no element is found, and what existence-check pattern does that difference produce?

The two methods behave in opposite ways when nothing is found. `findElement` (singular) throws `NoSuchElementException`, while `findElements` (plural) never throws an exception and instead returns an empty list with `size() == 0`. Thanks to that, checking whether an element exists can be written concisely without try/catch:

```java
public boolean isPresent(By locator) {
    return !driver.findElements(locator).isEmpty();
}
```

This design has a reason: findElement is for when you are sure the element must be there, while findElements is for when the count itself is the answer — 0 is a valid answer, not an error.

## Why does removing an element while iterating with an enhanced for loop crash, and what are the ways to fix it?

Removing an element from a list right inside an enhanced for loop throws `ConcurrentModificationException` at runtime, because the structure of the list is modified while it is being traversed. The documentation gives three correct approaches: using `removeIf(...)` is the most concise, using an `Iterator` and calling `it.remove()` is the classic way, or iterating backwards by index from the end to the beginning — this works because removing at position `i` only shifts the elements after it, and those elements have already been passed. A related trap is with `List<Integer>`: `remove(1)` removes by position, while `remove(Integer.valueOf(20))` removes by value, and these two overloads are very easy to call by mistake.

# Lesson 2 — Generics at a reading-comprehension level

## What benefit do generics bring over raw types, and how do they change when errors are detected?

The angle brackets in a declaration like `List<String>` or `Map<String, Integer>` tell the compiler what type of element the collection holds. Thanks to that, adding the wrong type — for example adding an integer to a `List<String>` — is a compile error right away, and retrieving elements requires no casting. If you use a raw type without generics, the compiler allows mixing different types in the same list, and the error only surfaces at runtime as a `ClassCastException` when casting. In other words, generics move errors from runtime to compile time — in automation, that is the difference between the compiler reporting it immediately and a test failing on CI at midnight. The principle is to always write the type in the angle brackets.

## Why can't you write `List<int>`, and what NullPointerException trap does autoboxing hide?

Generics only accept reference types, not primitives, so you have to use the corresponding wrapper class: `int` becomes `Integer`, `double` becomes `Double`, `boolean` becomes `Boolean`, `char` becomes `Character`, and `long` becomes `Long`. Java automatically converts back and forth between a primitive and its wrapper, which is called autoboxing, so adding the number 5 to a `List<Integer>` still works. The trap is that a wrapper is a reference, so it can be null: `Map.get(...)` with a non-existent key returns null, and assigning that null to an `int` variable throws a NullPointerException even though the line of code looks like an ordinary numeric assignment. Also, because they are references, comparing two Integers must use `.equals()` rather than `==`.

# Lesson 3 — Map and HashMap

## How does the counting-occurrences pattern with Map work, and why does it replace many separate counter variables?

The counting pattern uses a single line inside the loop, combining `getOrDefault` to get the current count or 0 if the key is not there yet, adding 1, then `put`ting it back:

```java
for (String kq : ketQua) {
    dem.put(kq, dem.getOrDefault(kq, 0) + 1);
}
```

With a list of test results, this snippet produces a map like `{PASS=3, FAIL=2, BLOCKED=1}`. The advantage is that it works with any set of values, including values not known in advance, such as counting bugs by severity or by assignee, instead of having to declare a separate counter variable for each kind. Note that keys in a Map are unique: `put`ting the same key again overwrites the old value rather than adding a new key.

## How do HashMap, LinkedHashMap, and TreeMap differ, and which one should you choose for reporting?

All three are Maps, but they differ in element ordering. `HashMap` guarantees no order at all; the printed order depends on internals and should not be relied on even if it looks stable. `LinkedHashMap` preserves the exact insertion order, while `TreeMap` sorts by key. For a report that needs a stable order between runs, you should use LinkedHashMap or TreeMap instead of HashMap; otherwise the report prints in a jumbled order that can change when the data changes, making it hard to read and compare.

# Lesson 4 — Set and equals/hashCode

## In Java, how does Set differ from List, and how is the return value of add() put to use?

A Set is a collection that contains no duplicate elements: adding `"TC001"` twice means `size()` still counts that value only once. The `add()` method returns a boolean — `true` if the element is new, `false` if it is already there — so the duplicate-check pattern is very concise: `if (!daXuLy.add(caseId))` means this case has already run. A Set has no positional order, so there is no `get(index)`. The three common types are HashSet (fastest, no order), LinkedHashSet (preserves insertion order), and TreeSet (sorted). A practical application is deduplicating a list of case ids or finding duplicated ids in a test case file.

## Why does a HashSet containing custom objects need correct equals and hashCode, and what is its two-step mechanism?

HashSet and HashMap work in two steps: first they use `hashCode()` to determine the storage bucket, then they use `equals()` to compare within that bucket. If two objects are equal according to `equals()` but have different `hashCode()` values, they land in two different buckets and `equals()` is never called, which leads to putting an object into the Set and then having `contains()` return false. That is why the rule "if you override equals, you must override hashCode" exists. With a custom class like Bug where neither is overridden, two objects with the same id are still considered different by HashSet because the default equals only compares addresses; overriding both correctly based on id is what lets the Set recognize them as one.

# Lesson 5 — Exceptions: the basics

## What are the branches of Java's exception hierarchy that matter most to someone doing automation?

The root is `Throwable`, which splits into `Error` and `Exception`. The Error branch is for system errors that should not be caught, and notably `AssertionError` — exactly what TestNG/JUnit throws when an assert fails — belongs to the Error branch, not Exception. The Exception branch includes checked exceptions such as `IOException` and `InterruptedException`, plus the `RuntimeException` branch, which is unchecked and contains NullPointerException, IllegalArgumentException, and all of Selenium's exceptions, since `WebDriverException` also belongs to this branch. Two practical consequences: all Selenium exceptions are unchecked, so calling `findElement` requires no try/catch or throws declaration, and `catch (Exception e)` does not catch a TestNG assertion failure.

## How do checked exceptions and unchecked exceptions differ in compiler requirements and in the nature of the error?

A checked exception must be handled as enforced by the compiler: either caught with try/catch on the spot or declared with `throws` in the method; otherwise it is a compile error. For unchecked exceptions, the compiler does not care — nobody has to declare throws for a NullPointerException. The idea behind this is that checked exceptions are for things that can fail for external reasons, such as a file not existing or the network dropping, forcing the programmer to think about them in advance; unchecked exceptions are for logic errors in your own code, where the right fix is to fix the code rather than catch the exception.

## When catching multiple exception types, what rule must the order of catch blocks follow, and what property does finally have?

Catch blocks must be ordered from specific to general, for example `NoSuchElementException` before `WebDriverException`, and only then `Exception`. Reversing the order is a compile error, because if the parent branch catches everything, the child branch can never be reached. When multiple exception types are handled identically, they can be combined with multi-catch using `|` between the types. The `finally` block always runs — even when there is a `return` in the try, even when the exception is not caught — so it is used for cleanup such as closing files or calling `driver.quit()`. A related taboo is to never `return` in finally, because it will swallow the return in the try block.

# Lesson 6 — throw and custom exceptions

## How do throw and throws differ?

These two words are completely different despite being spelled similarly. `throws` appears in the method declaration and is the list of checked exceptions that the method may throw for the caller to handle. `throw` is a statement inside the method body that actually throws a specific exception at that moment, for example `throw new IllegalArgumentException("Thời gian không thể âm: " + giay);` when a setter receives a negative value. Only checked exceptions need to be declared in `throws`; throwing a RuntimeException requires no declaration. The principle when throwing your own is to fail early and fail clearly: when you detect bad data, stop right there instead of letting it travel on and cause an error somewhere completely different.

## Why should a custom exception for a test framework extend RuntimeException, and what must be preserved when wrapping an exception?

A custom exception is usually created by extending `RuntimeException` with two constructors: one that takes only a message, and one that takes both a message and a cause, both calling `super(...)`. Choosing unchecked is the right decision for a test framework, because if a locator is wrong the test must fail and no handling can save it; forcing every call to use try/catch only makes the code messier. The value of a custom exception is an error message phrased in business language — for example "Không tìm thấy nút Đăng nhập" is far more useful than Selenium's raw locator message when reading a failure log on CI. When wrapping another exception, you must pass the original exception as the cause parameter so the stack trace still shows the `Caused by:` line; leaving it out loses all information about the root cause.

# Lesson 7 — Selenium exceptions

## By what mechanism does StaleElementReferenceException occur, and what is the principle for avoiding it?

`findElement` returns a reference to a specific node in the DOM. If the page then re-renders — Ajax reloads a table, React updates state, a form redraws after validation — the old node is replaced by a new node, but the WebElement variable still points to the old node that has left the DOM, so calling a method on it throws StaleElementReferenceException. The confusing part is that the element still appears on screen looking exactly the same, but it is actually a different node. The principle for avoiding it is to find the element as close as possible to when you use it: do not store a WebElement in a field, do not cache it and reuse it after the page changes; instead, find it again after every page change. In a loop where each click makes the table re-render, you must loop by index and re-find the list on every iteration.

## By what proxy mechanism does PageFactory handle element lookup, and how dangerous is @CacheLookup?

With PageFactory, a field declared with `@FindBy` is not a real WebElement but an intermediary proxy. When `PageFactory.initElements(driver, this)` runs, no element has been found yet; the element is only found when you call the first method on it, so errors do not appear at initialization but later, at the line where it is used. By default, the proxy calls findElement again for every method call, so it always gets the current DOM node and staleness happens less often. The `@CacheLookup` annotation does the opposite: the proxy remembers the element after the first lookup and reuses it forever, so a single page re-render almost guarantees staleness — it should only be used for elements that never change, such as a logo or a static header. If you encounter a puzzling stale error in PageFactory code, `@CacheLookup` is the number one suspect to check.

## Why is Thread.sleep() considered a bad sign, and in what ways is explicit wait better?

`Thread.sleep(3000)` always waits the full 3 seconds regardless of whether the page is ready: it over-waits when the page is fast — multiplied by hundreds of test cases, that is a lot of wasted time — and still under-waits when the network is slow, so the test remains flaky. Explicit wait with WebDriverWait waits for one specific condition and moves on as soon as the condition is met, for example waiting for an element to be visible with `ExpectedConditions.visibilityOf(...)`. On top of that, Thread.sleep also throws the checked exception InterruptedException, so it makes the code messier by itself because of the required try/catch or throws declaration. With PageFactory, note that you must choose the right family of ExpectedConditions methods: the version taking a WebElement, such as `visibilityOf(element)`, is for proxies, while `visibilityOfElementLocated(By)` is only for when you have a By at hand.

# Lesson 8 — Principles for handling exceptions in tests

## What is the root principle for handling exceptions in test code, and in which cases is catch actually reasonable?

The root principle is that a failing test must fail: the purpose of a test is to detect problems, so catching an exception and ignoring it creates a test that always passes even when the feature is broken — worse than having no test at all, because it creates a false sense of security. Catch is only reasonable in a few specific cases: retrying an unstable action with a limited number of attempts where the last attempt still throws the exception; cleanup in teardown so that an error when closing the driver does not mask the test's real error; or adding contextual information and then rethrowing, keeping the original exception as the cause. For checking whether an element exists, you do not use catch at all — you use `findElements(...).isEmpty()`. A related trap is SoftAssert: if you forget to call `assertAll()` at the end, the test always passes even though the inner asserts failed, so that line is mandatory.
