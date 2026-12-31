# Trang 1 — Introduction and Structure of a C Program

## What is the C language and what characteristics does it have?

C is a general-purpose, procedural programming language developed by Dennis Ritchie in 1972 at Bell Labs. The characteristics of C include: simple and easy to learn, portable (can be compiled on many platforms), a mid-level language (supporting both high-level and low-level programming), fast and efficient, modular (supports functions), and rich library support.

## What parts does a C program consist of? What is the role of the main() function?

A C program consists of the parts: Documentation Section (comments), Link Section (preprocessor directives `#include`), Definition Section (`#define`...), Global Declaration Section (global variables), the main() function, and User Defined Functions. The program starts running from the main() function, and every C program must have a main() function; a basic example is `#include <stdio.h>` followed by `int main() { printf("Hello, World!"); return 0; }`, where `return 0;` is the exit status.

# Trang 2 — Variables and Data Types

## What is a variable in C? What are the basic data types and their format specifiers?

A variable is a named memory location used to store data, and the value stored in a variable can change during program execution; it is declared in the form `data_type variable_name;` and must always be declared before use. The basic types include: int (4 bytes, format specifier `%d`), float (4 bytes, `%f`), double (8 bytes, `%lf`), char (1 byte, `%c`), and void (0 bytes, no value). There are also derived types such as Array, Pointer, Structure, and Union, and type modifiers short, long, signed, and unsigned.

# Trang 3 — Constants, Keywords, and Identifiers

## What are the rules for naming identifiers in C?

An identifier is a user-defined name used to identify a variable, function, array, structure, or other user-defined element. The rules: an identifier can contain letters (a–z, A–Z), digits (0–9), and underscores (_); it must start with a letter or underscore and cannot start with a digit; special characters are not allowed except the underscore; it cannot be the same as a keyword; and C is case-sensitive, so age, Age, and AGE are different. Valid examples: age, _value, total_sum, mark1; invalid: 2value (starts with a digit), total-sum (invalid character), int (is a keyword).

# Trang 4 — Data Input and Output

## What input functions are there in C? Why should fgets() be used instead of gets()?

The input functions include: `scanf()` reads formatted data in the form `scanf("format", &var);`, `getchar()` reads a single character, `getch()` reads a single character without needing to press Enter, `gets()` reads a line (string), and `fgets()` reads a line safely in the form `fgets(str, n, stdin);`. The gets() function is unsafe because it puts no limit on how many characters it reads, so input longer than the array overflows the buffer; it was removed in C11. Use fgets() instead, because its `n` parameter limits the length. Note that when using scanf() you must put & before an ordinary variable (int, float, char, etc.), but not before a character array read with `%s`; with `%s`, scanf() stops reading when it encounters whitespace (space, tab, newline).

# Trang 5 — Operators and Expressions

## What types of operators are there in C? What is their order of precedence?

Operators are special symbols used to perform operations on operands (variables, constants, expressions, etc.). The types include: arithmetic operators (+, −, *, /, %), relational (==, !=, >, <, >=, <=), logical (&&, ||, !), assignment (=, +=, −=, *=, /=, %=), increment/decrement (++, −−), bitwise (&, |, ^, ~, <<, >>), conditional/ternary (?:), and special operators (sizeof, &, *). Regarding precedence, the highest is `() [] -> .`, followed by unary operators, then `* / %` higher than `+ -`, while the assignment and comma operators are at the lowest level; parentheses can be used to change the order of evaluation.

## How do the prefix increment (++a) and postfix increment (a++) operators differ?

Both are increment-by-one operators but differ in when the value is used. With a++ (postfix), the value used is the old value and then the variable increments, for example, if a = 7, then the expression a++ evaluates to 7 and a becomes 8. With ++a (prefix), the variable increments first and then the new value is used, for example, if a = 8, then ++a makes a become 9 and evaluates to 9. A common mistake is using the = sign instead of == in conditions.

# Trang 6 — Conditional Statements

## What types of conditional statements are there in C and when is each used?

A condition in C is evaluated as 0 (false) or non-zero (true). The types of conditional statements include: `if` used for a single condition, executing the block of statements if the condition is true; `if-else` used for two possibilities, executing one block if true and the other block if false; the `if-else if` chain used to check multiple conditions; nested `if` is an if statement located inside another if or else block, used for a condition within a condition; and `switch` used when a variable is compared against multiple constant values.

# Trang 7 — Loops and Loop Control

## How do the for, while, and do-while loops differ in C? What are the break, continue, goto, and return statements used for?

The `for` loop is used when the number of iterations is known in advance, with syntax `for (initialization; condition; update)`. The `while` loop is used when the number of iterations is not known in advance and the number of iterations can be 0 because the condition is checked first. The `do-while` loop is used when the block of statements must run at least once, because the statements run first and the condition is checked at the end. Regarding loop control: `break` stops the loop immediately, `continue` skips the current iteration and continues with the next, `goto` jumps to a label in the program (use with care), and `return` exits the current function.

# Trang 8 — Functions and Parameters

## What components does a function in C consist of? How does a function declaration (prototype) differ from a function definition?

A function is a block of statements that performs a specific task, helping divide a large program into smaller modules, with the components: return type (return_type), function name (function_name), parameter list (parameter_list), and the function body containing the statements along with `return value;` if the return type is not void. A function declaration (prototype) only informs the compiler about the function, written in the form `return_type function_name(type1, type2, ...);`, for example `int add(int, int);`. A function definition contains the actual body of the function, for example the body of add() computes the sum and returns the result.

## How do passing parameters by value and by reference in C differ?

Call by Value passes a copy of the value, so changes inside the function do not affect the original value — this is the default in C. Call by Reference (using pointers) passes the address of the variable, so changes inside the function will affect the original value. C only natively supports call by value; to pass by reference you must use pointers with the & and * operators.

# Trang 9 — Arrays

## What is an array in C? State the important points and common mistakes when using arrays.

An array is a collection of elements of the same data type, stored at contiguous memory locations, used to store multiple values under a single name, declared in the form `data_type array_name[size];`, for example `int arr[5];`. The important points: array indices always start from 0 and must lie in the range 0 to size−1; the array size must be a constant, known at compile time; the array name represents the base address (the address of arr[0]); and arrays are passed to functions by reference (address). Common mistakes include accessing an array with an out-of-range index, using uninitialized elements, and forgetting the array size causing buffer overflow.
