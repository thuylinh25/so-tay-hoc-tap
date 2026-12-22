# Trang 1 — Python Basics + Syntax

## What is Python?

Python is a high-level, interpreted, general-purpose programming language. It is designed to be easy to read and easy to use.

## What is indentation in Python?

Indentation is used to define a code block in Python. It is mandatory, and Python does not use curly braces {} like other languages.

```python
if True:
    print("This is inside the block")
    print("Indentation matters")
print("This is outside the block")
```

# Trang 2 — Variables + Data Types

## What is the difference between = and ==?

`=` is used for assignment. `==` is used for comparison.

```python
x = 10      # assignment
y = 10
print(x == y)   # comparison -> True
```

## What are the basic data types in Python?

The basic data types in Python are: int, float, str, bool, list, tuple, set, dict.

| Type | Description | Example |
|---|---|---|
| int | Integer | 10, -5, 1000 |
| float | Real number (decimal) | 3.14, -0.001, 2.5e3 |
| str | Text / String | "Hello", 'Python' |
| bool | Boolean (True / False) | True, False |
| list | Ordered, mutable collection | [1, 2, 3] |
| tuple | Ordered, immutable collection | (1, 2, 3) |
| set | Unordered, unique collection | {1, 2, 3} |
| dict | Key-Value pairs (mapping) | {'a': 1, 'b': 2} |

# Trang 3 — Strings + String Methods

## How do you slice a string?

We use the slicing syntax: `s[start:end:step]`

```python
s = "Python Programming"
print(s[0:6])    # Python
print(s[7:])     # Programming
print(s[:6])     # Python
print(s[::2])    # Pto rgamn
print(s[::-1])   # gnimmargorP nohtyP
```

## How do you format a string in Python?

We can use f-strings, the format() method, or the % operator.

```python
name = "Alice"
age = 25
print(f"My name is {name} and age is {age}")
print("My name is {} and age is {}".format(name, age))
print("My name is %s and age is %d" % (name, age))
```

# Trang 4 — List + Tuple + Set

## What is a set in Python?

A set is an unordered, mutable collection that does not allow duplicate values.

```python
s = {10, 20, 30, 20, 10}   # duplicates removed
print(s)            # {10, 20, 30}
print(type(s))      # <class 'set'>
```

## What is the difference between List, Tuple, and Set?

| Feature | List | Tuple | Set |
|---|---|---|---|
| Ordered | Yes | Yes | No |
| Mutable | Yes | No | Yes |
| Allows duplicates | Yes | Yes | No |
| Syntax | [] | () | {} |
| Indexing | Yes | Yes | No |
| Use case | General use | Fixed data | Unique elements |

# Trang 5 — Dictionaries + Comprehensions

## What is a dictionary in Python?

A dictionary is an unordered, mutable collection that stores key-value pairs. Keys must be unique and immutable.

```python
d = {'name': 'Alice', 'age': 25, 'city': 'Delhi'}
print(type(d))   # <class 'dict'>
```

## How does a list comprehension work?

A list comprehension creates a new list from an existing iterable.

```python
squares = [x**2 for x in range(6)]
print(squares)   # [0, 1, 4, 9, 16, 25]

even = [x for x in range(10) if x % 2 == 0]
print(even)      # [0, 2, 4, 6, 8]
```

# Trang 6 — Conditions + Loops

## What is the difference between a for loop and a while loop?

| for loop | while loop |
|---|---|
| Used when the number of iterations is known in advance | Used when the number of iterations is not known in advance |
| Iterates over a sequence | Repeats while the condition is still true |
| Example: list, string, range | Suitable for indefinite loops |
| Suitable for definite loops | The variable must be updated manually |

## What are break, continue, and pass in Python?

These are loop control statements.

| Statement | Description |
|---|---|
| break | Stops the loop completely |
| continue | Skips the current iteration and moves to the next one |
| pass | Does nothing. Used as a placeholder |

# Trang 7 — Functions + Lambda + Recursion

## How does a lambda function differ from a regular function?

| Feature | Regular function | Lambda |
|---|---|---|
| Syntax | Uses def | Uses lambda |
| Name | Has a name | No name (anonymous) |
| Body | Multiple statements | Only one expression |
| Return | return is optional | Implicit return |
| Usage | General purpose | Short, simple functions |

## What is recursion in Python?

Recursion is a technique where a function calls itself to solve smaller subproblems. Important: there must always be a base condition, otherwise it causes infinite recursion.

```python
def factorial(n):
    if n == 0:
        return 1
    else:
        return n * factorial(n-1)

print(factorial(5))   # 120
```

# Trang 8 — OOP + Classes + Inheritance

## What are the four pillars of OOP?

The four main principles of OOP are:

- Encapsulation
- Abstraction
- Inheritance
- Polymorphism

## What is inheritance in Python?

Inheritance allows one class (the child) to inherit attributes and methods from another class (the parent). It helps reuse code. Benefits: code reuse, easy extension, easy maintenance.

```python
class Parent:
    def show(self):
        return "This is parent"

class Child(Parent):   # Child inherits from Parent
    pass

c = Child()
print(c.show())   # This is parent
```

# Trang 9 — Exceptions + Files + Modules

## What are try, except, else, and finally?

- **try**: The block of code to be checked
- **except**: Runs when an exception occurs
- **else**: Runs if there is no exception
- **finally**: Always runs (cleanup)

## What is __name__ in Python?

It is a special variable whose value is "__main__" when the script is run directly.

```python
if __name__ == "__main__":
    print("Program is run directly")
```

# Trang 10 — Coding Problems + Interview Cheat Sheet

## Two Sum: Given a list of numbers and a target, return the indices of the two numbers that add up to the target.

The problem: given a list of numbers and a target, return the indices of the two numbers that add up to the target. Input: nums=[2,7,11,15], target=9 → Output: [0, 1]. The approach in the document uses a dictionary `seen` to store the numbers already visited: for each number, if the complement (target - num) is already in `seen`, return the pair of indices.

```python
def two_sum(nums, target):
    seen = {}
    for i, num in enumerate(nums):
        if target - num in seen:
            return [seen[target-num], i]
        seen[num] = i
```

## FizzBuzz: Print the numbers from 1 to n, printing "Fizz" if divisible by 3, "Buzz" if divisible by 5, and "FizzBuzz" if divisible by both.

The problem: print the numbers from 1 to n, printing "Fizz" if the number is divisible by 3, "Buzz" if divisible by 5, and "FizzBuzz" if divisible by both. Input: n=15 → Output: 1 2 Fizz 4 Buzz...

```python
def fizz_buzz(n):
    for i in range(1, n+1):
        if i%3==0 and i%5==0:
            print('FizzBuzz')
        elif i%3==0:
            print('Fizz')
        elif i%5==0:
            print('Buzz')
        else:
            print(i)
```
