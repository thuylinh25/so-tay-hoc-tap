# Lesson 1 — Variables and data types

## What does it mean that Java is a statically typed language, and how does that help in automation?

Every variable must declare its type before use, and that type cannot change over the variable's lifetime: once you declare `int soCase = 177;`, assigning `soCase = "180";` is a compile error. The price is more typing, but the compiler catches type errors at build time instead of letting them surface while a test is running on a real device.

## Which four data types cover about 90% of automation code in Java, and why is String capitalized while the others are lowercase?

The four most commonly used types are `int` (integer), `double` (floating-point number), `boolean` (only `true`/`false`), and `String` (character string). Java has 8 primitive types — byte, short, int, long, float, double, char, boolean — but in real automation work you only occasionally need `long` and `char` on top of those. String is capitalized because it is not a primitive type but a class, whereas int, double, and boolean are primitives, so they are lowercase.

## Why does the pass-rate calculation `double tiLe = casePass / tongCase * 100;` with casePass = 170 and tongCase = 177 print 0.0, and how do you fix it?

Because both operands are `int`, Java performs integer division and discards the fractional part: `170 / 177` gives `0`, and then `0 * 100` is still `0`. Declaring the variable that holds the result as `double` does not save you, because the calculation on the right-hand side of `=` finishes before the assignment, and Java computes based on the type of the operands, not the type of the variable holding the result. Fix it by casting one operand to double before dividing:

```java
double tiLe = (double) casePass / tongCase * 100; // 96.04519774011299
```

## How does division by zero differ between int and double in Java, and does casting a double to int round the value?

With integers, `5 / 0` throws an `ArithmeticException` at runtime and the program stops; with floating-point numbers, `5.0 / 0` produces `Infinity` and `0.0 / 0` produces `NaN` with no error at all, so rate-calculation code can easily produce silently wrong results if you do not check the denominator first. Casting from double to int truncates the fractional part rather than rounding: `(int) 96.9` gives `96`; to actually round, you need `(int) Math.round(96.9)`, which gives `97`.

# Lesson 2 — String

## Strings in Java are immutable — what very common silent bug does this cause?

Immutable means the original String cannot be changed: every method such as `trim()`, `toLowerCase()`, and `concat()` returns a new String rather than modifying the old one. The common bug is calling the method and forgetting to reassign:

```java
String s = " Login Failed ";
s.trim();
System.out.println(s); // still " Login Failed " — nothing changed
s = s.trim(); // you must reassign for it to take effect
```

This bug raises no error at all; the program simply does not do what you expected.

## Why must Strings be compared with equals() instead of ==, even though == sometimes gives the right result?

Because `==` compares addresses — whether two variables point to the same object — while `.equals()` compares content. Two identical literals are reused by Java as a single object in the string pool, so `==` happens to return `true`, but text taken from the screen with `getText()` or created with `new String(...)` is a different object, so `==` returns `false` even though the content is identical. The safe rule is to always use `.equals()` for Strings, along with useful variants such as `equalsIgnoreCase()` and `trim().equals(...)` to strip whitespace before comparing.

## In Java, what do you need to watch out for with special characters when using split() on a string, and what is the risk with Integer.parseInt()?

The argument to `split()` is a regular expression, not a plain string, so characters with special meaning in regex must be escaped: `"a.b.c".split(".")` is wrong because the dot means "any character"; you must write `"a.b.c".split("\\.")`. And `Integer.parseInt(s)` throws a `NumberFormatException` at runtime if the string is not a number — for example when data read from Excel/JSON is empty or has stray whitespace — so you need to `.trim()` before converting.

# Lesson 3 — Operators and conditions

## What is short-circuit evaluation, and why is it the standard way to avoid NullPointerException?

With `&&`, if the left side is already `false`, Java does not evaluate the right side; with `||`, if the left side is already `true`, the right side is not evaluated either. That is why the null-check pattern always puts the null condition first:

```java
if (element != null && element.isDisplayed()) { ... }
```

If you reverse the order, when `element` is null, `element.isDisplayed()` gets called and throws a NullPointerException. The order of conditions here is not a minor detail — it decides whether the code crashes or not.

## When writing an if / else if / else chain, how important is the order of the conditions?

Java checks from top to bottom and stops at the first true branch, so the strictest condition must come first. For example, when classifying by pass rate: if you put the `>= 80` branch before the `>= 95` branch, the 95 branch is never reached, no matter how high the rate is. Also, the condition in an `if` must be a boolean — `if (n)` with `n` as an int is a compile error — and for a boolean variable you write `if (daPass)` directly rather than the redundant `if (daPass == true)`.

# Lesson 4 — Loops

## When do you use while instead of for, and what condition must a retry loop in automation always have?

Use `while` when you do not know the number of iterations in advance — the classic case is the retry pattern: loop until it succeeds, but always with a clear limit on the number of attempts, for example `while (!thanhCong && soLanThu < 3)`. Without an exit condition like `soLanThu < 3`, the loop runs forever if the operation never succeeds. `for` fits when the number of iterations is known in advance, with its three parts: initialization runs once, the condition is checked before each iteration, and the increment step runs after each iteration.

## How do break and continue differ inside a loop?

`continue` skips the rest of the current iteration and moves on to the next one, while `break` exits the loop entirely. For example, in a `for` loop from 0 to 9, when `i == 3` hits `continue`, the number 3 is not printed; when `i == 6` hits `break`, the loop stops — so the output is `0 1 2 4 5`.

# Lesson 5 — Arrays

## What limitations and default values of Java arrays do you need to remember?

An array has a fixed size: once created with 3 elements, you cannot add a fourth; if you need a resizable list, you must use an ArrayList. When created with `new`, the elements carry default values by type: integers and floating-point numbers are `0`, `boolean` is `false`, and `String` and every other object type are `null` — so `new String[3]` creates 3 null slots, not 3 empty strings, and calling a method on those slots throws a NullPointerException.

## What is the classic off-by-one error when looping over an array in Java, and why does printing an array directly produce meaningless characters?

The valid positions of a 3-element array are 0, 1, 2, and the last element is always at position `length - 1`. Writing the loop condition as `i <= devices.length` crashes on the final iteration with an `ArrayIndexOutOfBoundsException`; the correct form is `i < devices.length`. And `System.out.println(devices)` prints something like `[Ljava.lang.String;@1b6d3586` because that is the default display form of an array object; to print the contents you must use `Arrays.toString(devices)`. One more note: an array's `length` is a property with no parentheses, while a String's `length()` is a method with parentheses.

# Lesson 6 — Methods

## What components make up a method declaration in Java, and how do you declare a method that returns nothing?

Take the example `public static double tinhTiLePass(int soPass, int tongCase)`: `public` is the access modifier, `static` means it belongs to the class and needs no object, `double` is the return type, then comes the method name in camelCase, which should be a verb, and then the parameter list, where each parameter must declare its own type. The `return` statement both returns the value and ends the method immediately. A method that returns nothing uses the `void` type in place of a return type. The principles of writing good methods are DRY — code repeated three times is a sign to extract a method — and each method should do one thing, usually in under 20 lines.

## What is overloading, and how does Java distinguish methods with the same name?

Overloading is when a class has several methods with the same name but different parameter lists, for example `login(String email, String password)` and `login(String email)` using a default password. Java distinguishes them by the number and types of the parameters, not by the return type. A common pattern in automation frameworks is `click(element)` and `click(element, timeout)`, where the short version usually calls the long version so the real logic lives in only one place.

## How do static and non-static methods differ, and where does the error "non-static cannot be referenced from a static context" come from?

A static method belongs to the class and is called through the class name, like `TestUtils.getTimestamp()`, without creating an object; a non-static method belongs to a specific object, so you must create the object first and call through it. The rule for choosing: a method that only takes input, processes it, and returns output without needing the object's own data should be static (a utility function), while a method that depends on the object's state, like `login()` needing to know which page's driver to use, should not be static. Because a static method exists before any object does, it cannot access non-static variables or methods — that is exactly the source of the compile error above, and also why `main` must be static: Java needs to run it when no object exists yet.

# Lesson 7 — Primitive vs Reference

## How do primitive variables and reference variables differ when assigned to another variable?

A primitive variable holds the value directly, so assignment copies the value and the two variables are completely independent: modifying `b` does not affect `a`. A reference variable holds the address of an object located elsewhere in memory, so assignment only copies the address:

```java
int[] x = {1, 2, 3};
int[] y = x; // y points to the SAME array as x
y[0] = 99;
System.out.println(x[0]); // 99
```

A consequence is that for arrays, both `a == b` and `a.equals(b)` compare addresses and return `false` for two different arrays even if their contents are identical; to compare contents you must use `Arrays.equals(a, b)`.

## How does Java pass parameters into a method, and why can a method modify an array's contents but not replace the caller's array?

Java always passes a copy of the value: with a primitive, modifying the parameter inside the method does not affect the outside variable (assigning `x = x + 100` inside the method leaves the original variable unchanged). With a reference, what gets copied is the address, so if the method modifies the contents of the object both sides point to, the outside sees the change — for example `arr[0] = 999`. But if the method assigns `arr = new int[]{7, 8, 9}`, only the local variable points to the new array; the outside variable still points to the old array and is completely unaffected.
