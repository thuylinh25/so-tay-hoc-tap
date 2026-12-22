# Trang 1 — What Java is and its main characteristics

## What is Java? Why is Java said to be "write once, run anywhere" (WORA)?

Java is a high-level, class-based, object-oriented programming language, developed by Sun Microsystems (now owned by Oracle) and officially released in 1995. Java is platform-independent thanks to the JVM: the same program runs on every platform that has a JVM, true to the motto "Write Once, Run Anywhere". This is also one of Java's main characteristics, alongside being simple, secure, and robust.

# Trang 2 — JDK, JRE and JVM

## Distinguish JDK, JRE, and JVM in Java?

The JDK (Java Development Kit) provides the tools to develop Java applications, including the JRE plus the compiler (javac), the debugger, and other tools. The JRE (Java Runtime Environment) provides the libraries and files needed to run a Java program, including the JVM and the core classes. The JVM (Java Virtual Machine) is the engine that runs Java bytecode and creates platform independence; each platform has its own JVM.

# Trang 3 — Variables, data types and type casting

## What is a variable in Java? List the primitive data types and their sizes.

A variable is a named location in memory used to store data that can change while the program runs, declared with the syntax `data_type variable_name = value;`. The primitive types include: byte (1 byte, −128 to 127), short (2 bytes), int (4 bytes), long (8 bytes), float (4 bytes), double (8 bytes), char (2 bytes), and boolean (1 bit, only takes true/false). There are also non-primitive (reference) types such as String, Arrays, Classes, Objects, and Interfaces.

## How do widening and narrowing type casting in Java differ?

Widening is implicit conversion, performed automatically by the compiler, for example assigning `int i = 10;` to `double d = i;`. Narrowing is explicit conversion performed manually by the programmer, for example `int i = (int) d;` when converting from double back to int. The widening direction follows the order byte → short → int → long → float → double and is safe, with no data loss, while narrowing carries a risk of data loss.

# Trang 5 — Loops and arrays

## When do you use the for, while, do-while, and enhanced for loops in Java?

The `for` loop is used when the number of iterations is known in advance, with the syntax `for(init; cond; update)`. The `while` loop is used when the number of iterations is not known in advance and depends on a condition, with the syntax `while(condition)`. The `do-while` loop executes at least once before checking the condition, with the syntax `do {} while(cond);`. The enhanced for (for-each) is used to iterate over an array or collection, with the syntax `for(type v : arr)`.

## What is an array in Java and where does array indexing start?

An array is a collection of elements of the same type, stored at contiguous memory locations. It is declared as `dataType[] arrayName = new dataType[size];`, for example `int[] marks = new int[5];` followed by assigning `marks[0] = 85;`. Array indexing always starts from 0, so an array of 5 elements has indexes from 0 to 4.

# Trang 6 — OOP concepts, class, object and constructor

## What are the four pillars of OOP in Java?

The four pillars of OOP are: Encapsulation — bundling data and code into a single unit; Abstraction — hiding internal details and showing only the necessary features; Inheritance — inheriting the properties of one class into another class; and Polymorphism — the ability to exist in many different forms. OOP makes code more reliable, flexible, and easier to maintain, where a class is the blueprint and an object is an instance of the class.

## What is a constructor in Java? What types of constructors are there?

A constructor is a special method used to initialize an object; it has the same name as the class and no return type. There are two types: the Default Constructor, which has no parameters, for example `Student() { id = 0; name = "Unknown"; }`, and the Parameterized Constructor, which has parameters, for example `Student(int id, String name)` using `this.id = id;` to assign values to the instance variables.

# Trang 7 — Inheritance and polymorphism

## What is inheritance in Java and what types are there?

Inheritance allows one class (the child) to inherit fields and methods from another class (the parent), using the `extends` keyword, for example `class Dog extends Animal`. The types of inheritance include: Single (one child, one parent), Multilevel (a child inheriting from another child), Hierarchical (many children, one parent), and Hybrid (a combination of the above, via interfaces).

# Trang 8 — Exception handling

## What are the try, catch, finally, throw, and throws keywords in exception handling used for?

An exception is an unwanted event that disrupts the normal flow of a program. The `try` keyword wraps code that may throw an exception, `catch` catches and handles the exception, `finally` is a block that always executes whether or not there is an exception, `throw` is used to throw an exception manually, and `throws` is used to declare an exception in the method signature. For example, dividing by 0 inside a try block throws an ArithmeticException, which is then handled by catch.

# Trang 9 — StringBuilder, StringBuffer and ArrayList

## How do StringBuilder and StringBuffer differ? What are the characteristics of ArrayList?

Both StringBuilder and StringBuffer are used to create mutable strings, with common methods such as append() to add to the end, insert() to insert at a position, and reverse() to reverse the string. The difference: StringBuilder is non-synchronized (non-sync), so it is faster but not thread-safe, and is used in single-threaded environments; StringBuffer is synchronized (sync), so it is slower but thread-safe, and is used in multi-threaded environments. ArrayList, meanwhile, is a resizable array that implements the List interface, preserves insertion order, allows duplicate elements, and supports access by index.

# Trang 13 — String Pool

## What is the String Pool in Java? Why does s1 == s2 give true but s1 == s3 give false when they have the same content "Hello"?

The String Pool is a special memory area in the heap where string literals are stored. If a literal already exists in the pool, Java returns the same reference instead of creating a new one, while the `new` keyword always creates a new object in the heap. Therefore, with `String s1 = "Hello"; String s2 = "Hello"; String s3 = new String("Hello");`, s1 == s2 gives true (the same reference in the pool), while s1 == s3 gives false (s3 is a new object). Note that String is immutable — once created, it cannot be changed.
