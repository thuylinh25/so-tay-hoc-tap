# Trang 1 — C++ Basics

## What steps does the compilation process of a C++ program go through?
The compilation process goes through these steps in order: source code (`.cpp` file) → preprocessing (expansion) → compiler (translation) → assembler (assembly) → linker (linking) → executable file (`.exe`). This is the diagram stated clearly in the document for a basic C++ program. The sample program starts with the preprocessor directive `#include <iostream>`, the line `using namespace std;`, and the `int main()` function containing a statement that prints to the screen.

# Trang 2 — C++ Input & Output

## Why do you usually have to call `cin.ignore()` between `cin >>` and `getline()`?
`cin >>` reads input until it hits the first whitespace, and after using `cin >>`, the newline character (`\n`) is still left in the buffer. So a `getline()` called right after may read that empty line instead of what the user typed. The solution, per the document, is to use `cin.ignore()` to clear the buffer — that is, remove the leftover newline character — before calling `getline()`, so that `getline()` reads the full line as expected.

# Trang 4 — Arrays & Strings in C++

## How do C-style strings and `std::string` differ?
A C-style string is an array of characters terminated by the null character `'\0'`, using the `<cstring>` header with functions such as `strlen` (string length, not counting `'\0'`), `strcpy` (copies the source string into the destination), `strcat` (appends a string to the end), and `strcmp` (compares, returning 0 if equal). For example, the string `"Hello"` occupies 6 positions: H, e, l, l, o, and `'\0'`. In contrast, `std::string` is a class in the C++ standard library (the `<string>` header) that makes string handling easier and safer, with member functions such as `length()`, `empty()`, `append()`, `insert()`, `erase()`, `substr()`, and string concatenation with the `+` operator.

# Trang 5 — Pointers & References in C++

## How do pointers and references differ?
A pointer is a variable that stores the address of another variable: with `int a = 10; int *p = &a;`, `p` holds the address of `a` and `*p` is the value 10 at that address. A reference is another name (alias) for an existing variable, for example `int &r = a;` — assigning `r = 30` also makes `a` become 30. The key points about references, per the document, are: they must be initialized at declaration, cannot be NULL, cannot be changed to reference a different variable, and take no extra memory. Both help use memory and function arguments efficiently.

# Trang 6 — Functions in C++

## How do pass by value and pass by reference differ?
With pass by value, a copy of the actual value is passed into the function, so changes inside the function do not affect the original value — for example, the function `changeValue(int x)` adds 10 to `x`, but the variable `a = 5` at the call site remains 5. With pass by reference, the address of the actual value is passed into the function via a reference (`&`), so changes inside the function directly affect the original value — in the same example with `changeValue(int &x)`, `a` becomes 15 after the function call.

# Trang 7 — Struct, Union & Enum in C++

## What is the main difference between Struct and Union in terms of memory?
A struct is used to group different data types under one name, and each member of the struct has its own memory, so all members can be initialized and hold values at the same time. A union is similar to a struct in syntax, but all its members share the same memory region — every member starts at the same memory location — so only one member holds a value at a time. The consequence is illustrated in the document: with `union Data { int i; float f; char ch; }`, after assigning `d.f = 3.14`, reading back `d.i` gives a "garbage" value because the memory region is shared.

# Trang 8 — Object-Oriented Programming in C++

## How do Constructor and Destructor in C++ differ?
A constructor is a special member function with the same name as the class, called automatically when an object is created and used to initialize the object; for example, `Student(string n, int a)` is called when you write `Student s1("Nikhil", 20);`. A destructor is a special member function with a tilde (`~`) before the class name, for example `~Student()`, called automatically when the object is destroyed and used to release resources. The document summarizes: the constructor is called when the object is created, the destructor when the object is destroyed.

# Trang 9 — Inheritance & Polymorphism

## What role does a virtual function play in runtime polymorphism?
A virtual function is a function declared with the `virtual` keyword in the base class so the compiler knows the function call needs to be resolved at runtime, and it is the essential ingredient for runtime polymorphism. Thanks to virtual functions, a base-class pointer or reference can call the correct overridden function of the derived class: for example, an `Animal*` pointer pointing to a `Dog` object — when `ptr->speak()` is called, the program checks at runtime which object it points to and calls `Dog::speak()`, producing the output "Dog barks". The document also notes that constructors cannot be virtual, while destructors should be virtual in the base class.

# Trang 10 — Abstraction & Advanced OOP

## What is a pure virtual function and how does it turn a class into an abstract class?
A pure virtual function is declared in the base class by assigning `= 0`, following the syntax `virtual kiểu_trả_về tên_hàm(tham_số) = 0;`, for example `virtual void draw() = 0;`. Because this function has no body, the class containing it becomes an abstract class and objects of that class cannot be created — writing `Shape s;` is an error. A pure virtual function forces derived classes to override it and provide the implementation, such as the `Circle` class having to define its own `draw()`, while also supporting runtime polymorphism.

# Trang 11 — Templates & Exception Handling

## How does the try, catch, throw mechanism in C++ exception handling work?
In exception handling, the `try` block monitors the code that might cause an error. When an error occurs, the `throw` statement throws an exception; for example, a division function that checks for a zero denominator does `throw runtime_error("Chia cho 0!");`. The corresponding `catch` block catches and handles that exception, and `catch (...)` catches all other remaining exceptions; the error message is obtained via `e.what()`. After handling, the program keeps running instead of crashing, because exceptions separate error-handling code from normal code.

# Trang 12 — STL (Standard Library)

## How do Vector and List in the STL differ, and when do you use each?
Vector is a dynamic array that stores elements contiguously in memory, giving O(1) random access and fast access, but slow insertion/deletion; the document recommends using vector when fast access is needed. List is a doubly linked list that stores elements non-contiguously, with efficient insertion/deletion at any position but no random access support (access is O(n)). So list is suitable when the program inserts/deletes frequently. Both belong to the STL Sequence container group, alongside deque, stack, queue, and priority_queue.

# Trang 14 — Modern C++

## How do the three types of smart pointers in Modern C++ differ in ownership?
Smart pointers manage memory automatically based on RAII, helping prevent memory leaks and dangling pointers without manual `delete`. `unique_ptr<T>` has exclusive ownership and cannot be copied. `shared_ptr<T>` has shared ownership based on reference counting, so multiple pointers can own one object together. `weak_ptr<T>` only observes without owning, works together with `shared_ptr`, and accesses the object via `wp.lock()` if the object is still valid.
