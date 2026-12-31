# Trang 1 — What JavaScript Is and How It Runs

## What is JavaScript? Where does JavaScript run and with which engines?

JavaScript is a lightweight, interpreted or just-in-time compiled programming language with first-class functions. It is the language of the web, making web pages interactive and lively, running on every modern browser without installation, and usable for Frontend, Backend (Node.js), Mobile, Desktop, and Games. JavaScript runs in the browser using the engine built into it, for example V8 (Chrome, Edge, Node.js), SpiderMonkey (Firefox), and JavaScriptCore (Safari).

# Trang 2 — Variables, Data Types, and Type Conversion

## What data types does JavaScript have? How do undefined and null differ?

JavaScript has 8 data types: 7 primitives, namely String (textual data), Number (numeric values such as 42, 3.14), Boolean (true or false), Undefined, Null, BigInt (very large integers), and Symbol (unique identifiers), plus Object (complex key-value data, arrays, etc.). Undefined is a variable that has been declared but not yet assigned a value, for example `let x;` gives undefined, while Null is the intentional absence of a value, assigned directly with `null`. Variables are declared with let, const, or var (var is outdated), and types are checked with the typeof operator — note that `typeof null` returns "object", a quirk of JavaScript.

## What is type coercion (implicit type conversion) in JavaScript? Give examples.

Type coercion is JavaScript automatically converting data types in certain cases. For example, `"5" + 2` gives `"52"` of type string because the + operator concatenates strings, while `"5" - 2` gives 3 of type number, and `true + 1` gives 2 of type number. Be careful, because implicit coercion can cause unexpected results; when explicit conversion is needed, use String()/toString() to convert to string, Number()/parseInt()/parseFloat() to number, and Boolean() to boolean.

# Trang 3 — Comparison Operators

## How do the == and === operators in JavaScript differ?

The `==` operator is loose equality, while `===` is strict equality. For example, `5 == "5"` gives true because it only compares values after type conversion, while `5 === "5"` gives false because the data types differ (number versus string). Similarly, `!=` is not equal and `!==` is strictly not equal, for example `5 !== "5"` gives true.

# Trang 5 — Loops

## How do the for, while, do...while, for...in, and for...of loops in JavaScript differ?

The `for` loop is best when you know in advance how many iterations are needed, with syntax consisting of initialization, condition, and update. The `while` loop is used when you don't know how many times the loop will run, and you must remember to update the counter variable, otherwise the loop will run forever. The `do...while` loop runs the code at least once and then checks the condition. Meanwhile, `for...in` is used to iterate over the keys of an object, while `for...of` is used to iterate over the values of iterable objects such as arrays, strings, maps, and sets.

# Trang 6 — Functions

## How do Function Declarations and Function Expressions differ? What are the characteristics of arrow functions?

A Function Declaration is declared in the form `function add(a, b) { return a + b; }` and is hoisted, while a Function Expression assigns a function to a variable, in the form `const multiply = function(a, b) { return a * b; };`, and is not hoisted. Arrow functions (ES6) such as `const square = (n) => n * n;` have shorter syntax and do not have their own `this`. In addition, functions can accept ES6 default parameters, for example `function greet(name = "Guest")`, and use `return` to end the function and send a value back to where it was called.

# Trang 7 — Arrays and Common Methods

## What are the methods for adding and removing elements of an array in JavaScript?

To add elements: `push()` adds element(s) to the end of the array, `unshift()` adds to the beginning, and `splice()` adds/removes elements at any position. To remove elements: `pop()` removes the last element, `shift()` removes the first element, for example `arr.splice(1, 1)` removes one element at index 1. Values in an array are stored in indexed order, and the index starts from 0, with `length` returning the number of elements in the array.

# Trang 8 — Objects and Object Methods

## What is an object in JavaScript? How do dot notation and bracket notation for accessing properties differ?

An object is a collection of key-value pairs, where the key (property) is a string (or Symbol) and the value can be any data type. Accessing with dot notation such as `person.name` is used when the key is known, while bracket notation such as `person["name"]` or `person[key]` is used when the key is a variable or contains special characters. Object properties can be added (`person.city = "Pune"`), updated (`person.age = 29`), and deleted (`delete person.email`) at any time.

# Trang 10 — DOM Manipulation

## What is the DOM? What methods are there for selecting elements in the DOM?

The DOM (Document Object Model) represents the structure of an HTML document, and JavaScript can access and update the page's content, structure, and style through the DOM. Element selection methods include: `getElementById()` selects by id and returns a single element, `getElementsByClassName()` and `getElementsByTagName()` return an HTMLCollection, `querySelector()` selects the first matching element and returns a single element, while `querySelectorAll()` selects all matching elements and returns a NodeList. After selecting, content can be changed using innerHTML, textContent, or innerText.

# Trang 11 — Events and Event Handling

## What is an event in JavaScript? How do you add an event listener and what information does the event object contain?

An event is something that happens in the browser that JavaScript can respond to, for example a click, a key press, a mouse move, or a page load. We add a listener with the syntax `element.addEventListener('event', callback)`, where callback is the function that runs when the event occurs, and multiple listeners can be added for the same event. When the event occurs, an event object is passed into the callback function, containing useful properties such as event.type, event.target (the element that triggered the event), event.currentTarget (the element the listener is attached to), and event.clientX/clientY (mouse coordinates).

# Trang 13 — Closures

## What is a closure in JavaScript and what is it used for?

A closure is a function that "remembers" the variables from its enclosing scope, even after the outer function has finished running; the inner function has access to the outer function's variables, parameters, and functions. Closures help create private data and maintain state, for example a createCounter() counter keeps a count variable incrementing with each call, or bankAccount() hides the balance variable so it can only be accessed through the deposit() and getBalance() methods.

# Trang 14 — Asynchronous JavaScript, Promises, and Async/Await

## What is a Promise in JavaScript? How does Async/Await differ from plain Promises?

A Promise is an object representing the eventual result (success or failure) of an asynchronous operation. A Promise has three states: Pending, Fulfilled, and Rejected, and once settled it cannot change state; we use then() on success, catch() on failure, and finally() always runs. Async/Await is syntactic sugar over Promises, making asynchronous code look and behave like synchronous code, easier to read and write; a function declared async always returns a Promise, await can only be used inside an async function, and errors are handled neatly with try...catch.
