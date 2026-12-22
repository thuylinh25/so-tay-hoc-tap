# Trang 2 — Introduction to Java

## Distinguish JDK, JRE, and JVM in Java.
JDK (Java Development Kit) is the complete toolkit for developing Java, including the JRE, the JVM, and Development Tools such as `javac`, `java`, and `javadoc`. JRE (Java Runtime Environment) consists of the JVM plus Core Libraries and other runtime components, used to run Java programs. JVM (Java Virtual Machine) consists of the Class Loader, Bytecode Verifier, Execution Engine, and Runtime Data Areas, and is the component that directly executes bytecode. In short, as the document puts it: you develop in the JDK, run in the JRE, and execution happens in the JVM.

# Trang 3 — JDK, JRE & JVM

## What is bytecode, and how does JIT help the JVM improve performance?
Bytecode is the output of the Java compiler (`javac`), stored in files with the `.class` extension. Bytecode is platform-independent and is executed by the JVM rather than directly by the operating system. At runtime, the JVM converts bytecode into machine code using the JIT (Just-In-Time) compiler to improve performance. Thanks to the JVM being available on every major operating system, Java achieves the property of "Write Once, Run Anywhere".

# Trang 4 — Variables & Data Types

## How do primitive and non-primitive data types differ?
Primitive types store a single value (the actual value) and comprise 8 types: `byte` (1 byte), `short` (2 bytes), `int` (4 bytes), `long` (8 bytes), `float` (4 bytes), `double` (8 bytes), `char` (2 bytes), and `boolean`, with default values such as `0`, `0L`, `0.0f`, `0.0d`, the character `'\u0000'`, and `false` respectively. Non-primitive types such as String, Array, Class, Interface, Objects, or Collections (List, Set, Map) do not store the actual value but store a reference (address) to the object in memory. Each variable occupies memory depending on its data type.

# Trang 5 — Operators & Type Casting

## How do widening and narrowing type casting differ?
Type casting is converting from one data type to another. Widening (implicit) converts from a smaller type to a larger type and happens automatically, for example assigning `int` to `double` as in `double a = 10;`, following the order `byte → short → int → long → float → double`. Narrowing (explicit) converts from a larger type down to a smaller type and must be done manually with a cast, for example `int b = (int)a;` when `a` is the `double` 25.6. Care is needed because narrowing conversion can cause data loss.

# Trang 7 — Methods in Java

## What is Method Overloading? Give an example.
Method Overloading means having multiple methods with the same name but different parameters, where the difference depends on the number, type, or order of the parameters. For example, in the document, the method `add(int a, int b)` returns `a + b`, while `add(int a, int b, int c)` returns `a + b + c` — the same name `add` but a different number of parameters. Methods in general make code reusable, easier to maintain, and modular.

# Trang 9 — Strings in Java

## Compare String, StringBuilder, and StringBuffer.
String is immutable (it cannot be changed after creation) and thread-safe, but its performance is slow when many modifications are needed, so it suits cases with few modifications. StringBuilder is mutable (it can be changed) and not synchronized, so it is not thread-safe, but it is faster and more efficient in a single-threaded environment. StringBuffer is also mutable and similar to StringBuilder, but it is synchronized, so it is thread-safe and safe for multi-threading, albeit slower than StringBuilder. This is the direct comparison table in the document across the criteria of mutability, thread safety, performance, and use case.

# Trang 10 — Class & Object in Java

## How do Class and Object differ?
A Class is a blueprint or template that defines the fields (attributes) and methods (behaviors) of an object, and a class does not occupy memory. An Object is a real-world entity, an instance of a Class, and it occupies memory in the heap. For example, with the class `Student` having the fields `name` and `age` and the method `display()`, you create an object with the `new` keyword, as in `Student s1 = new Student();` — both s1 ("Alice", 20) and s2 ("Bob", 22) are instances of the Student class, but each object has its own copy of the fields.

# Trang 12 — Encapsulation & Inheritance

## What is Encapsulation, and what role do getters and setters play?
Encapsulation is wrapping data (fields) and the methods that operate on that data into a single unit, the class, while restricting direct access to some of the object's components in order to protect the data. Its benefits include data hiding, better security, better data control, and increased flexibility. In practice, fields are declared `private`, and getters and setters are public methods used to access and update those private fields: the setter updates the value, and the getter retrieves and returns the value.

# Trang 13 — Polymorphism & Abstraction

## How do Abstract class and Interface differ?
An Abstract class can contain both abstract methods and concrete methods, cannot be instantiated, and is used to provide a common base and partial implementation for subclasses. An Interface contains only abstract methods (before Java 8); from Java 8 it can also have default and static methods, and it is described as fully abstract, supporting multiple inheritance of type. The document also advises preferring interfaces when defining a contract and using abstraction to hide the implementation and show only the behavior.

# Trang 14 — Collections Framework Overview

## When should you use List, Set, Queue, and Map?
List is an ordered collection that allows duplicate elements and access by index, so it is used when order matters and index access is needed, for example storing a list of students or products. Set is a collection of unique elements that does not allow duplicates and has no index access, so it is used when uniqueness matters, for example unique IDs, emails, or visited URLs. Queue processes elements in FIFO order (first in, first out) and is used in scheduling and buffering, such as a printer queue or task scheduling. Map stores data as key-value pairs and retrieves quickly by key, for example `userId → user` or `countryCode → country`.

# Trang 17 — Exception Handling in Java

## How do Checked exceptions and Unchecked exceptions differ?
Checked exceptions are checked at compile time, so they must be handled or declared; examples in the document are `IOException` (I/O operation errors) and `ClassNotFoundException` (class not found at runtime). Unchecked exceptions occur at runtime and are not checked at compile time, belonging to the RuntimeException group; examples are `ArithmeticException` (division by 0), `NullPointerException` (accessing a null object), `ArrayIndexOutOfBoundsException` (invalid index in an array), and `NumberFormatException`. The root hierarchy of both is Object → Throwable → Exception, separate from Error, which represents serious errors that code does not need to handle.

# Trang 19 — JDBC Fundamentals

## Why should you prefer PreparedStatement over Statement when working with JDBC?
Statement is used to execute simple SQL statements and suits static SQL queries, but it is not safe against SQL Injection. PreparedStatement, by contrast, has precompiled SQL and is a parameterized query using `?` placeholders, for example `conn.prepareStatement("SELECT * FROM Student WHERE id = ?")` and then assigning the value with `ps.setInt(1, 101)`. As a result, PreparedStatement is both safe against SQL Injection and better in performance, so the document advises preferring it for dynamic queries instead of Statement.
