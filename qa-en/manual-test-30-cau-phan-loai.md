# Trang 1 — Introduction & Project experience

## Introduce yourself and your testing experience

I have X years of experience in software testing, mainly Web and API testing. My work includes analysing requirements, writing test cases, executing tests, reporting bugs and working with developers to get them fixed.

## Describe the most recent project you worked on

My most recent project was a web banking/fintech system. I was responsible for writing test cases and running functional, integration and regression tests.

## What was the main business flow of your most recent project?

For example, the money transfer flow: log in → enter the recipient's details → verify the OTP → the system processes the transaction → the result is displayed.

## Your specific role in the project

I was responsible for analysing requirements, writing test cases, executing tests, reporting bugs and verifying them after the developers fixed them.

# Trang 1 — Test case & Test design

## When testing a function, how do you design the test cases?
<!-- hidden: duplicate of a question in another document -->

I analyse the requirement, identify the business rules, and design test cases for the happy path, input validation, boundary values, negative cases and exception cases.

## How do you make sure your test cases have good coverage?
<!-- hidden: duplicate of a question in another document -->

Apply test design techniques, check positive and negative cases, and trace test cases to requirements so that none are missing.

## What information does a test case usually contain?

Test case ID, title, pre-condition, test steps, test data, expected result, actual result, status.

## The test techniques you usually use
<!-- hidden: duplicate of a question in another document -->

Equivalence Partitioning, Boundary Value Analysis, Decision Table, State Transition, Error Guessing.

## Explain Equivalence Partitioning

It is a technique that divides input data into valid and invalid groups, reducing the number of test cases while still maintaining coverage.

## An example of Equivalence Partitioning
<!-- hidden: duplicate of a question in another document -->

An age field accepting 18–60: <18 invalid, 18–60 valid, >60 invalid.

## Explain Boundary Value Analysis

Test the values at the edges of the input range, because that is where defects are most likely to occur.

## An example of Boundary Value Analysis

Input 1–100 → test: 0, 1, 2, 99, 100, 101.

# Trang 2 — Functional testing

## List the test cases for a login function

Successful login, wrong password, wrong username, empty fields, account locked after several wrong passwords.

## What do you test on an input form?

Data validation, input format, boundary values, error messages and basic security.

## How do you test business logic?

Read the requirement, identify the rules and write test cases that check each rule.

## What are a happy case and an unhappy case?

A happy case is the flow that works correctly along the expected path. Unhappy cases are error or exception situations.

# Trang 3 — Integration testing

## What is integration testing?

It is testing the interaction between modules or services within a system.

## Have you ever done integration testing?
<!-- hidden: duplicate of a question in another document -->

I have tested the integration between UI – API – Database.

## An example of an integration test
<!-- hidden: duplicate of a question in another document -->

The UI sends a request → the API processes it → the DB stores the data → the API returns a response → the UI displays the result.

# Trang 3 — API testing

## Have you ever tested APIs?

I use Postman to test APIs.

## The structure of an API test case
<!-- hidden: duplicate of a question in another document -->

Endpoint, method, request param/body, expected status code, expected response body.

## What do you check when testing an API?
<!-- hidden: duplicate of a question in another document -->

Status code, response body, schema, DB data and response time.

# Trang 3 — Bug management

## The bug life cycle
<!-- hidden: duplicate of a question in another document -->

New → Assigned → Open → Fixed → Retest → Closed.

## What does a good bug report need?

Summary, steps to reproduce, expected result, actual result, severity, priority, screenshots/logs.

## What is the difference between Severity and Priority?

Severity is how much impact the bug has; Priority is how urgently it should be fixed.

# Trang 4 — Issues & work experience

## What difficulties have you faced on a project?
<!-- hidden: duplicate of a question in another document -->

Unclear requirements or a broken test environment.

## How do you handle issues?
<!-- hidden: duplicate of a question in another document -->

Talk to the BA/Dev to clarify the requirement, or notify the team in charge of the environment.

## What do you do when a developer says a bug is not a bug?

I review the requirement, provide evidence and discuss it again with the team.

# Trang 4 — Test report & QA process

## What does a test report include?
<!-- hidden: duplicate of a question in another document -->

Test scope, number of passed/failed test cases, bug list, risks and conclusion.

## The types of testing you have done

Functional testing, integration testing, regression testing, smoke testing and UAT support.
