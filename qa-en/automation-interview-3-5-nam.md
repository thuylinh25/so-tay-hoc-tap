# Easy Level Questions (Fundamentals & Core)

## What are the four pillars of OOPs? Explain each with an example.

Object-Oriented Programming (OOPs) relies on four fundamental principles: **Encapsulation** (wrapping data and methods together inside a class, using private modifiers and public getters/setters), **Inheritance** (acquiring parent properties using extends), **Polymorphism** (performing a single action in different forms via overloading/overriding), and **Abstraction** (hiding internal implementation details using abstract classes or interfaces).

Real-world examples: encapsulation in POM (keeping locator variables private inside page classes and exposing them via public methods like enterUsername(String user)); inheritance in test frameworks (inheriting a common BaseTest class across all functional test classes to reuse browser setup logic); polymorphism in wrappers (polymorphic action methods that handle both standard WebElements and mobile elements); abstraction in Selenium itself (tests call the WebDriver interface without knowing how ChromeDriver or FirefoxDriver implements it).

## What is Selenium WebDriver, and why do we use it?

Selenium WebDriver is an open-source, robust automation framework designed to validate web applications across diverse browsers and operating systems. It interacts directly with browser drivers using native browser protocols, eliminating the need for intermediary injection servers and supporting multi-language bindings like Java and Python. Industry uses include cross-browser regression in parallel CI/CD pipelines, validating complex enterprise banking portals, e-commerce checkouts and dynamic single-page applications, and replacing manual regression effort to achieve rapid feedback loops.

## What is the difference between findElement() and findElements()?

- findElement() returns a single WebElement matching the locator. If the element is absent, it immediately throws a NoSuchElementException.
- findElements() returns a `List<WebElement>` matching the locator. If no elements match, it returns an empty list (size 0) without throwing any exception.

## What is the difference between Implicit Wait and Explicit Wait?

- **Implicit Wait:** Tells the WebDriver to poll the DOM for a fixed duration globally when trying to locate any element.
- **Explicit Wait:** Applied conditionally to a specific element and condition (e.g., elementToBeClickable) up to a max timeout, offering dynamic synchronization and preventing unnecessary delays.

## What is the difference between GET and POST requests in API testing?

- **GET:** Retrieves resource data from the server. It is safe, idempotent, and appends parameters in the URL query string.
- **POST:** Submits new data to create a resource on the server. It is non-idempotent and transmits payload data inside the HTTP request body. The body keeps data out of the URL, but it is only encrypted in transit when HTTPS is used.

# Medium Level Questions (Frameworks & Logic)

## What is the difference between Method Overloading and Method Overriding?

- **Method Overloading:** Occurs within the same class with identical method names but different parameter signatures. It is compile-time (static) polymorphism.
- **Method Overriding:** Occurs across parent and child classes with identical method names and parameter signatures. It is run-time (dynamic) polymorphism.

## How do you handle dynamic web elements in Selenium?

Dynamic elements whose IDs or XPaths change across page refreshes are handled by avoiding brittle absolute locators and instead using robust relative XPaths with functions like contains(), starts-with(), or traversing parent-child axes, alongside explicit waits. For example, using //button[contains(@id, 'submit_')] when numeric suffixes change on every page load, and re-locating dynamic elements inside try-catch blocks when DOM elements re-render asynchronously (stale element reference mitigation).

## What is Page Object Model, or POM? How have you implemented it in your automation framework?

Page Object Model is a design pattern where every web page is represented by a corresponding Page Class. UI locators and action methods are isolated inside these page classes, decoupling test scripts from page markup to enhance maintainability and code reusability. Implementation examples: creating LoginPage.java containing username/password locators and login action methods, invoked inside LoginTest.java; using PageFactory.initElements(driver, this) inside constructors to bind web elements via @FindBy annotations; updating locators in a single page class when UI developers modify element attributes, avoiding test script rewrites.

## How do you validate an API response? What different things do you verify?

API responses are validated using testing frameworks like RestAssured by verifying the HTTP Status Code (e.g., 200, 201), Response Body parameters (JSON path evaluations), Response Header values (Content-Type, Cache-Control), and Response Latency (performance threshold). Scenarios include asserting status code 200 OK and validating JSON schema compliance, extracting JSON node values using JsonPath (e.g., response.jsonPath().getString("data.email")) and comparing against expected test data, and ensuring API response time is under 500 milliseconds during load validation tests.

## What is the difference between INNER JOIN and LEFT JOIN in SQL? Explain with an example.

- **INNER JOIN:** Returns only the matching rows that exist in both tables.
- **LEFT JOIN:** Returns all records from the left table, and the matched records from the right table (returning NULL for right table columns if no match exists).

```sql
-- Inner Join Example
SELECT e.name, d.dept_name FROM employees e
INNER JOIN departments d ON e.dept_id = d.id;
-- Left Join Example
SELECT e.name, d.dept_name FROM employees e
LEFT JOIN departments d ON e.dept_id = d.id;
```

# Hard Level Questions (Troubleshooting & Architecture)

## Your Selenium tests are passing locally but failing on Jenkins. How would you troubleshoot the issue step by step?

Troubleshooting local vs. CI/CD failures involves: 1) Checking Jenkins console logs and stack traces, 2) Inspecting test execution screenshots and video artifacts, 3) Verifying environment disparities (headless mode settings, browser version mismatches, screen resolution differences), and 4) Analyzing network latency or missing explicit waits on headless runner instances. Typical fixes: explicitly setting window size in headless Chrome options (options.addArguments("--window-size=1920,1080")), resolving driver version mismatches using WebDriverManager, and adding robust explicit waits for slower CI environments.

## An API is returning a 200 status code, but the UI is displaying incorrect data. How would you identify whether the issue is with the UI, API, or database?

Isolation requires a systematic divide-and-conquer approach: 1) Inspect network payload responses in browser Developer Tools to check what data the API actually returned, 2) Query the database directly using SQL to verify underlying data integrity, and 3) Debug front-end JavaScript console logs and state management to see if mapping or transformation errors occurred on the UI. For example, the backend API may return the correct user currency format while front-end JavaScript renders NaN due to a client-side parsing bug.

## Your automation suite contains 500 test cases and takes several hours to execute. How would you reduce the execution time?

Execution time is optimized by: 1) Implementing parallel test execution using TestNG XML thread pools or Maven Surefire plugin, 2) Leveraging Selenium Grid or cloud testing platforms (BrowserStack/SauceLabs), 3) Eliminating unnecessary static sleeps and replacing them with dynamic explicit waits, and 4) Restructuring the suite to run smoke tests on every build and full regression nightly. For example, configuring TestNG XML parallel="tests" thread-count="6" can cut execution time from 3 hours to 30 minutes.

## A developer rejects your critical defect and says, "It is working as expected." How would you handle this situation?

Handling developer pushback professionally involves: 1) Re-verifying the ticket requirements against official user stories, acceptance criteria, and Figma design specs, 2) Reproducing the bug consistently and capturing detailed logs, screenshots, and video recordings, and 3) Scheduling a collaborative walkthrough or involving the QA Lead/Product Owner for final clarification. For example, the developer may have referenced an outdated acceptance criterion — sharing the latest signed-off sprint story proves non-compliance.

## A critical production defect was found that your automation suite failed to catch. As a Senior Automation Test Engineer, what steps would you take for RCA and prevention?

Addressing a production leakage involves: 1) Conducting a thorough Root Cause Analysis (RCA) to understand why the test scenario was missed (e.g., missing test data, boundary condition gap, environment difference), 2) Immediately writing a regression automation script covering the scenario, 3) Updating test coverage matrices, and 4) Presenting learnings in sprint retrospective meetings. For example, if production payment gateway timeout edge cases were never simulated in staging, automated mock stub tests for payment gateway failure states should be added into the core regression pack within 24 hours.

# Managerial Round (Behavioral & Situational)

## Tell me about yourself and your experience as a QA/Automation Test Engineer.

Guidance for 3-5 years experience: Introduce your professional background, technical stack (Java, Selenium, TestNG, REST Assured, CI/CD Jenkins, SQL), and your experience designing and maintaining robust automation frameworks following the Page Object Model. Highlight your contribution to reducing manual testing effort and ensuring high release quality — for example, summarizing 4 years of hands-on expertise in building hybrid automation frameworks for enterprise clients, and highlighting how your automation suite reduced regression cycle time by 70% in previous projects.

## Why are you looking for a change, and why do you want to join Deloitte?

Guidance: Frame your transition positively around seeking new technical challenges, complex enterprise digital transformation projects, and opportunities to scale your automation expertise. Express admiration for Deloitte's consulting excellence, global scale, and innovative engineering culture.

## Tell me about a challenging situation you faced in your project and how you handled it.

Guidance (use STAR Method — Situation, Task, Action, Result): Describe a major roadblock — such as a last-minute requirement change before a critical release. Explain how you prioritized critical test scenarios, automated smoke tests overnight, and collaborated with developers to sign off successfully. For example, managing a major API schema refactoring 48 hours before production deployment by rapidly updating test assertions, achieving zero production defects upon release through proactive risk assessment and team collaboration.

## How do you handle pressure when there is a tight release deadline?

Guidance: Explain your structured approach under pressure: 1) Prioritize testing using risk-based analysis (focusing on high-impact core features), 2) Communicate transparently with stakeholders regarding trade-offs, 3) Automate repetitive verification tasks, and 4) Maintain calm composure while ensuring quality standards are never compromised. For example, focusing QA bandwidth on core checkout and payment flows when time is severely constrained, and providing daily transparent test status reports to engineering managers during crunch sprints.

## If a team member is not completing their assigned task and it is impacting the sprint, how would you handle the situation?

Guidance: Demonstrate empathy and leadership maturity: 1) Initiate a private, supportive one-on-one conversation to understand if they are facing technical blockers or personal hurdles, 2) Offer assistance or pair programming support, and 3) If roadblocks persist or impact team commitments, proactively discuss mitigation strategies with the Scrum Master or Manager — for example, collaborating with the Scrum Master early to reassign or share workload before sprint goals are compromised.
