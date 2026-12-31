# Trang 1 — Manual Tester interview questions

## Introduce yourself and describe your most recent project (role, tasks, main business flow).

I have X years of experience in software testing, mainly Web and API testing. On my most recent project I was a tester on a banking/fintech system. My role covered requirement analysis, writing test cases, running functional, integration and regression tests, and reporting bugs. The main business flow was, for example, money transfer: the user logs in → enters the recipient's details → confirms with an OTP → the system processes the transaction and returns the result.

## Have you done Integration Testing? Describe some integration test cases (happy / unhappy case).

I have done integration testing between modules such as UI – API – Database, and between services. Take the money transfer flow:

- **Happy case:** correct details entered → valid OTP → transaction succeeds → the DB stores the transaction.
- **Unhappy case:** wrong OTP → the system returns an error; insufficient balance → the transaction is rejected; payment service timeout → the system shows an appropriate error.

## When testing a function, which test cases do you usually design?

I usually cover these groups of test cases: happy path, input validation, boundary value, negative case, business rule, permission/role, exception handling and basic UI/UX. For a login form, for example: successful login, wrong password, empty fields, and the account being locked after several wrong passwords.

## How do you make sure your test cases have good coverage?

I read the requirement carefully, analyse the business flow, apply test design techniques (equivalence partitioning, boundary value, decision table), and check both positive and negative cases. I also trace test cases back to requirements or user stories to make sure no function is missed.

# Trang 2 — Manual Tester interview questions

## Which test techniques do you use when writing test cases?

The techniques I use most are Equivalence Partitioning, Boundary Value Analysis, Decision Table, State Transition, Error Guessing and Pairwise testing. They reduce the number of test cases while still keeping good coverage.

## Give an example of test cases using Equivalence Partitioning.

Suppose an “Age” field accepts values from 18 to 60. The partitions are: <18 (invalid), 18–60 (valid), >60 (invalid). Test cases: enter 15 → error, enter 30 → accepted, enter 65 → error.

## List the test cases for a business flow you have tested.

For the login flow: successful login, wrong password, wrong username, empty fields, account locked after more than 5 wrong passwords, session timeout after login, and login with a disabled account.

## Have you tested APIs, Web, Mobile or databases?

I have tested Web and APIs. For APIs I use Postman to send requests and verify the response code, the response body and the data in the DB. For Web I test the UI, functional flows, validation and compatibility.

## What does an API test case consist of?
<!-- hidden: duplicate of a question in another document -->

An API test case usually contains: the API endpoint, method (GET/POST...), request parameters, request body, expected status code, expected response body and validation rules.

## What are the states in the bug life cycle?

A typical bug life cycle is: New → Assigned → Open → Fixed → Retest → Closed. If the bug has not been fixed properly, it can be moved to Reopen.

## What issues do you often run into on a project, and how do you handle them?

Common issues are unclear requirements, a broken test environment or an unstable build. In these cases I talk to the BA/Dev to clarify the requirement, log bugs clearly and follow up on the fixes. If the environment is broken, I report it to the DevOps team.

## What information does a test report usually include?

A test report usually includes: the test scope, the test environment, the number of test cases (pass/fail/block), the list of important bugs, the remaining risks and a conclusion on the quality of the build.

# Trang 3 — Manual Tester interview questions

## Do you have testing experience in the Banking domain?

I have worked on a banking/fintech project with functions such as login, account management, money transfer and transaction history. This domain requires thorough testing of the business rules and of the system's security.
