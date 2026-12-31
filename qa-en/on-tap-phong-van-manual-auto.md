# Trang 1 — Manual Testing: Fundamentals and test techniques

## For a specific case, which test technique would you use?

Answer according to the specific case: Equivalence Partitioning for input fields, Boundary Value Analysis for amounts/dates, Decision Table for complex logic, State Transition for transaction statuses. Give a concrete example from your project.

## Walk me through one flow in your project
<!-- hidden: duplicate of another question in this set -->

Describe it in detail: the bill payment flow — Maker enters the information → Validate → Save draft → Submit → Checker approves → Call the third-party API → Update the status → Debit the account → Write the log. State the roles, conditions and validation at each step.

## What do you do when you find a bug?

1. Retest to confirm it
2. Check the logs/take screenshots
3. Write a detailed bug report (Title, Steps, Expected, Actual, Screenshot, Environment)
4. Assign it to a developer
5. Follow up
6. Retest once the developer has fixed it
7. Close or reopen it

# Trang 1 — Automation: Framework and Technical

## How long have you been doing automation testing?

Answer with your real number of years. For example: "I have 2 years of automation testing experience, mainly with Selenium, Appium and API testing with Rest Assured."

## Which automation framework do you use? Describe its structure.

**Framework:** Serenity BDD + Cucumber + Page Object Model

**Structure:**

- src/test/java: step definitions, page objects, runners
- src/test/resources: features (Gherkin), config files, test data
- pom.xml: dependencies
- serenity.properties: config

**Pattern:** Page Object, Singleton for the WebDriver, Factory for test data

## How do you organise your code when writing automation scripts?

**Structure:**

- Page Objects: hold locators and actions
- Step Definitions: implement the Gherkin steps
- Utils/Helpers: common functions
- Test Data: centralised data
- Config: environment settings

**Best practice:** DRY principle, Single Responsibility, reusable methods

## Do you know any design patterns? Which ones do you apply?

Patterns used:

- Page Object Model: separates out the UI logic
- Singleton: WebDriver instance
- Factory: creates test data objects
- Builder: constructs complex objects
- Strategy: switches between browser types

## What is POM? What are its benefits?
<!-- hidden: duplicate of another question in this set -->

**POM:** Page Object Model — a pattern that organises code by page/screen.

**Benefits:**

- Easy to maintain when the UI changes
- Reusable
- Separates test logic from UI logic
- Easy to read and understand
- Less duplicated code

# Trang 2 — Automation: Framework and Technical

## What is Selenium WebDriver?

It is a web application automation tool that provides an API for interacting with browsers (Chrome, Firefox, Safari). It supports many languages (Java, Python, C#) and runs directly on the browser without needing a plugin.

## What is the difference between findElement and findElements?

**findElement:**

- Returns one WebElement
- Throws NoSuchElementException if nothing is found

**findElements:**

- Returns a `List<WebElement>`
- Returns an empty list if nothing is found

## How do you handle dynamic elements?

- Use an explicit wait (WebDriverWait)
- FluentWait with polling
- Use a dynamic XPath with parameters
- Wait until the element is visible/clickable
- Retry mechanism
- Custom wait conditions

## What types of wait are there in Selenium?

- **Implicit Wait:** a global wait for all elements
- **Explicit Wait:** waits for a specific element with a condition
- **Fluent Wait:** polling interval + ignored exceptions

**Best practice:** Use Explicit Wait

## How do you handle iframes in Selenium?

- `driver.switchTo().frame(index/name/WebElement)`
- Interact with elements inside the iframe
- `driver.switchTo().defaultContent()` to return to the main page
- `driver.switchTo().parentFrame()` to return to the parent frame

## How do you handle browser alerts/popups in Selenium?

```java
Alert alert = driver.switchTo().alert();
alert.accept();        // OK
alert.dismiss();       // Cancel
alert.getText();       // Get text
alert.sendKeys("text"); // Input
```

## How do you handle multiple windows/tabs in Selenium?

- Get the handles: `Set<String> handles = driver.getWindowHandles()`
- Switch: `driver.switchTo().window(handle)`
- Close a window: `driver.close()`
- Switch back to the main window

## What is TestNG? What annotations does it have?

**TestNG:** a testing framework for Java

**Annotations:** @Test, @BeforeMethod, @AfterMethod, @BeforeClass, @AfterClass, @BeforeSuite, @AfterSuite, @DataProvider, @Parameters

**Features:** grouping, dependency, parallel, report

## What is data-driven testing? How do you implement it?

**Concept:** Run the same test with different data

**Implementation:**

- TestNG @DataProvider
- Read from Excel/CSV/JSON
- Parameterise the test
- Loop through the data set

**Benefit:** More coverage, less duplicated code

## What is Cucumber/BDD?

**BDD:** Behavior Driven Development — writing test cases in plain English (Gherkin)

**Cucumber:** a tool that implements BDD

**Syntax:** Given-When-Then

**Benefits:** Non-technical people can read and understand it; better collaboration

## What is the Gherkin syntax?

Keywords:

- Feature: describes the feature
- Scenario: a test case
- Given: precondition
- When: action
- Then: expected result
- And, But: add more steps
- Background: common steps
- Scenario Outline: data-driven with Examples

## What is a step definition?

It is a Java method that implements a Gherkin step, mapping the step to the code that executes it. It uses the @Given, @When and @Then annotations with a regex/Cucumber expression to match the step text.

# Trang 2 — Automation: API Testing

## What is Rest Assured?

A Java library for testing RESTful APIs. It supports HTTP methods (GET, POST, PUT, DELETE), response verification (status code, body, header), authentication, and serialization/deserialization.

## How do you verify an API response?

- Status code: `.statusCode(200)`
- Response body: `.body("key", equalTo("value"))`
- Header: `.header("Content-Type", "application/json")`
- Response time: `.time(lessThan(2000L))`
- JSON path: `.body("data[0].id", equalTo(1))`

## How does authentication work in API testing?

Types:

- Basic Auth: `.auth().basic(username, password)`
- Bearer Token: `.header("Authorization", "Bearer " + token)`
- OAuth 2.0: get the token first, then use it
- API Key: `.header("API-Key", key)`

## What are Serialize and Deserialize?

- **Serialize:** Convert a Java object → JSON (sending a request)
- **Deserialize:** Convert JSON → a Java object (parsing a response)

**Tool:** Jackson, Gson

```java
.body(objectPOJO)              // serialize
Response.as(ClassName.class)   // deserialize
```

# Trang 3 — Automation: Mobile Testing (Appium)

## What is Appium?

An open-source tool for automating mobile apps (Android, iOS). It supports native, hybrid and mobile web apps, uses the WebDriver protocol, and allows cross-platform testing.

## What are Desired Capabilities?

Key-value pairs that configure an Appium session. Examples: platformName, deviceName, app path, appPackage, appActivity, automationName, udid.

## How do you find elements on mobile?

**Android:**

- ID: `AppiumBy.id("com.app:id/button")`
- XPath, Accessibility ID
- UiAutomator: `AppiumBy.androidUIAutomator("new UiSelector().text(\"Login\")")`

**iOS:**

- Accessibility ID
- XPath, Class name
- iOS Predicate, Class Chain

## How do you perform gestures in Appium?

Appium now uses W3C Actions or the `mobile:` commands (the old `TouchAction` class has been removed):

- Swipe: `PointerInput` + `Sequence`, or `mobile: swipeGesture` (Android) / `mobile: swipe` (iOS)
- Scroll: `driver.findElement(AppiumBy.androidUIAutomator("new UiScrollable(...).scrollIntoView(...)"))`
- Tap: `element.click()` or `mobile: clickGesture`
- Long press: `mobile: longClickGesture` (Android) / `mobile: touchAndHold` (iOS)
- Drag and drop: `mobile: dragGesture` (Android)

## How do you handle notification/permission popups in Appium?

**Android:**

- autoGrantPermissions capability
- Or handle them at runtime with UiAutomator

**iOS:**

- autoAcceptAlerts capability
- Or handle them with XCUITest

## How do you run tests in parallel on multiple devices?

- Set up Appium servers on different ports
- Configure the desired capabilities with device IDs
- TestNG parallel execution
- Use a Grid or a cloud service (BrowserStack, Sauce Labs)

# Trang 3 — Automation: CI/CD and DevOps

## What is CI/CD?

- **CI:** Continuous Integration — merge code frequently, build & test automatically
- **CD:** Continuous Delivery/Deployment — deploy automatically

**Benefit:** Bugs are found early, releases are faster, quality is better

## How do you integrate automation tests with Jenkins/GitLab CI?

**Jenkins:**

1. Create a job
2. Configure the SCM (Git)
3. Build trigger (webhook/schedule)
4. Build step (mvn clean verify)
5. Post action (publish report, send email)

**GitLab CI:**

1. Create .gitlab-ci.yml
2. Define the stages
3. Run the mvn command
4. Archive the report artifacts

## What is the automation testing process when starting on a project?
<!-- hidden: duplicate of another question in this set -->

1. Review requirements and test cases
2. Set up the framework and environment
3. Define the automation strategy (scope, priority)
4. Write scripts by priority
5. Code review
6. Run and debug
7. Integrate with CI/CD
8. Maintain and update scripts when things change

# Trang 4 — Automation: CI/CD and DevOps

## What is the process from receiving a set of test cases to writing automation scripts?

1. Review the test cases with the BA/team
2. Assess which cases can be automated (stable, frequently repeated)
3. Prioritise the cases (critical, high frequency)
4. Design the framework structure
5. Write the scripts
6. Run them and verify the results
7. Code review
8. Check in the code
9. Set up CI/CD

## When you receive a set of test cases, how do you judge which ones can and cannot be automated?

**Can be automated:**

- Stable requirements
- Easy data setup
- Repeated many times
- Regression
- Critical flows

**Should not be automated:**

- The UI changes constantly
- Manual judgment needed (UX)
- One-time tests
- Complex cases (automation cost > benefit)
- Human validation needed

## How many threads do you use for parallel automation? What problems come up, and how do you solve them?

**Number of threads:** 3-5 threads (depending on resources)

**Problems:**

- Data conflicts (same account)
- Race conditions
- Resource limitations

**Solutions:**

- Each thread uses its own data
- Make the code thread-safe (ThreadLocal for the WebDriver)
- Set up data isolation
- Retry mechanism
- Proper cleanup in @AfterMethod

# Trang 4 — Automation: Business flows and Verification

## Describe in detail a batch transaction flow that you automated

1. Log in as Maker → upload the Excel file of batch transactions
2. Validate the file format and data
3. Display the preview list of transactions
4. Maker submits
5. Log out as Maker, log in as Checker
6. Checker finds the batch → views the details
7. Approve
8. The system calls the batch processing API
9. The status of each transaction is updated
10. Verify: status, balance, log, notification

## How do you know the money was debited after a transaction was approved successfully?

**Option 1:** Query the DB

- Get the balance before
- Perform the transaction
- Query the balance after
- Verify: balance_after = balance_before - amount - fee

**Option 2:** Call the get-balance API before and after approval, then compare as above (take the amount and fee from the transaction detail API)

**Option 3:** Compare the balance shown on the UI before and after, and cross-check it with the transaction history

## Write an end-to-end test case for creating and approving a transaction (Maker/Checker) in Gherkin format

**Gherkin format:**

- Given (precondition)
- When (action)
- Then (expected result)

**Example:**

- Given user logged in as Maker
- When user create transaction with amount 1000000
- And submit transaction
- And login as Checker
- And approve transaction
- Then transaction status is SUCCESS
- And balance decreased by 1000000

## What do you do when the expected result in the test case file differs from the actual result?

1. Recheck that the actual result is correct
2. Review the requirement
3. Discuss with the BA whether the expected result needs updating
4. If it is a bug, log it
5. If the requirement has changed, update the test case
6. Update the automation script accordingly

# Trang 5 — Automation: Test Strategy

## Once you receive a set of test cases, what is your test strategy?

1. Analyse the set of TCs (functional, regression, integration)
2. Prioritise (critical, high, medium, low)
3. Define the automation vs manual scope
4. Split the test phases (smoke, sanity, full regression)
5. Estimate the effort
6. Assign tasks
7. Set up the environment
8. Define the entry/exit criteria

## For smoke testing with a set of 30k TCs, do you just run them all, or what?

Do not run them all.

**Strategy:**

1. Pick the critical paths (happy flow) — about 1-2%, i.e. 300-500 cases, finished within 1-2 hours
2. Cover all the main modules
3. Prioritise by business impact
4. Create a separate smoke test suite
5. Automate the smoke tests
6. Run the smoke suite after every deployment

## When you review a set of test cases supplied by the bank, how do you judge whether it covers every case?

Check:

- Whether all requirements are covered (traceability matrix)
- Enough positive/negative cases
- Boundary values
- Integration tests
- Roles/permissions
- Varied test data
- Edge cases
- Performance/security tests
- Do a gap analysis and report what is missing

# Trang 5 — Automation: Projects and Experience

## Describe your current project and where your module sits (banking project)

- **Project:** Internet Banking for a bank
- **Module:** Payment & Transfer (bill payment, money transfer)
- **Position:** A core module that integrates with several services (Core banking, Bill payment gateway, SMS gateway)
- **Tech:** Java, Serenity BDD, Appium, Rest Assured

## Describe the process from the start of the project (from reviewing test cases to writing scripts, ...)
<!-- hidden: duplicate of another question in this set -->

1. Kickoff meeting
2. Receive the requirements and test cases
3. Review with the BA
4. Set up the framework and environment
5. Define the test data strategy
6. Write automation scripts sprint by sprint
7. Daily sync-up
8. Code review
9. Run tests, fix bugs
10. Report progress
11. Deploy the scripts to CI/CD
12. Maintenance

## Describe one flow of the module you work on

Bill payment:

1. Log in
2. Choose the Payment menu
3. Enter the customer code
4. The system calls an API to get the bill info
5. The amount is displayed
6. Maker confirms
7. Submit
8. Checker logs in
9. Search for the transaction
10. Approve
11. The system calls the payment API
12. The account is debited
13. The status is updated
14. A notification is sent

## Besides writing scripts, what else do you do?

- Review test cases
- Join daily meetings and grooming sessions
- Help other members fix script bugs
- Refactor code
- Update the test report
- Sync with the BA about requirement changes
- Set up the CI/CD pipeline
- Knowledge sharing
- Improve the framework

## How should you choose locators for web and mobile so that they do not break when the UI changes?
<!-- hidden: duplicate of another question in this set -->

Best practice:

1. Ask the developers to set a unique ID (data-test-id)
2. Priority: ID > name > css > xpath
3. Avoid absolute XPath
4. Use relative xpath/css with parent-child relationships
5. Avoid indexes
6. Centralise locators in Page Objects
7. Use dynamic locators with parameters

# Trang 7 — Automation (part 3): Framework and Technology

## Which automation framework are you using? Describe its structure
<!-- hidden: duplicate of another question in this set -->

**Framework:** Serenity BDD + Cucumber + TestNG

**Structure:**

- src/test/java: Step definitions, runners
- src/main/java: Page objects, utils, models
- src/test/resources: Features, test data, config
- Design pattern: Page Object Model + Screenplay
- Report: Serenity HTML report

## Why did the project choose Serenity BDD + Cucumber as its automation framework?

Reasons:

- BDD approach, easy for non-technical people to understand
- Living documentation
- Rich reports with screenshots
- Supports parallel execution
- Integrates well with CI/CD
- Strong community support
- Easy to maintain

## Explain the Page Object Model

**POM:** a design pattern that separates the page structure from the test logic

**Benefits:**

- Code reusability
- Easy maintenance
- Readable code

**Structure:**

- The Page class holds locators and methods
- The Test class only calls methods
- When the UI changes, only the Page class needs editing

## Compare XPath and CSS selectors

**CSS:**

- ✅ Faster
- ✅ Shorter syntax
- ❌ Cannot traverse back up to the parent

**XPath:**

- ✅ Powerful, traverses in every direction
- ✅ Supports text(), contains()
- ❌ Slower than CSS
- ❌ More complex syntax

**Best practice:** Prefer CSS; use XPath when complex traversal is needed

# Trang 8 — Automation (part 3): CI/CD and Jenkins

## Do you have experience setting up Jenkins? Describe the process

Yes. The process:

1. Install Jenkins and plugins (Git, Maven, Allure)
2. Create a Jenkins job
3. Configure the SCM (Git repository)
4. Build triggers (schedule, webhook)
5. Build steps (Maven clean test)
6. Post-build actions (publish report)
7. Email notification
8. Archive artifacts

## How do you run tests in parallel on Jenkins?

- **Option 1:** TestNG parallel in the XML suite
- **Option 2:** Jenkins Pipeline with parallel stages
- **Option 3:** Maven Surefire plugin config

Example (Maven Surefire, inside `<configuration>`):

```xml
<parallel>methods</parallel>
<threadCount>5</threadCount>
```

## What do you do when a test fails on Jenkins?

1. Check the console log
2. Download the Serenity report
3. Look at the screenshot/video
4. Reproduce it locally
5. Debug
6. Fix the bug (fix the script, or report the bug in the app)
7. Re-run
8. Update the test case if needed
9. Commit the fix

# Trang 8 — Automation (part 3): Test Data Management

## How do you manage test data?

Approach:

- **Excel/CSV:** For data-driven testing
- **JSON:** API test data
- **Properties file:** Config, credentials
- **Database:** Query directly when needed
- **Faker library:** Generate random data
- Data isolation for parallel execution

## How do you test with many different data sets?

Data-driven testing:

- Cucumber: Scenario Outline with Examples
- TestNG: @DataProvider
- Excel reader utility
- Loop through the datasets

Example:

```java
@DataProvider
public Object[][] loginData() {
  return new Object[][] {{"user1","pass1"},{"user2","pass2"}};
}
```

# Trang 8 — Automation (part 3): Handling difficult situations

## How do you handle waits effectively?

**Avoid:** Thread.sleep() — hard coded

**Use instead:**

- **Implicit Wait:** Global timeout
- **Explicit Wait:** Waits for a specific condition
- **Fluent Wait:** Custom polling interval

**Best practice:**

```java
WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(10));
wait.until(ExpectedConditions.elementToBeClickable(element));
```

## How do you handle dynamic elements such as loading indicators and popups?

Solutions:

- Wait for the loading indicator to disappear
- Handle alerts/popups in @Before
- Synchronise with explicit waits
- Custom wait method
- Try-catch for optional elements

Example: `wait.until(ExpectedConditions.invisibilityOfElementLocated(loadingLocator));`

## What do you do when an element is not clickable (covered by another element)?

Solutions:

1. Wait for the overlay to disappear
2. Scroll the element into view: JavascriptExecutor
3. Click with JS: `executeScript("arguments[0].click()", element)`
4. Actions class: moveToElement
5. Wait for the animation to complete

# Trang 9 — Automation (part 3): Handling difficult situations

## How do you handle StaleElementReferenceException?

**Cause:** The element was changed/reloaded after it was located

**Solutions:**

- Re-locate the element before interacting with it
- Use a By locator instead of a WebElement
- Implement a retry mechanism
- Refresh the page object
- Wait for the page to be stable

# Trang 9 — Automation (part 3): Mobile Testing (Appium)

## Do you have mobile testing experience? With which framework?

Yes. Appium + Java + TestNG

**Setup:**

- Appium Server
- Desired Capabilities (platformName, deviceName, app path)
- Android SDK / Xcode
- Page Objects for mobile
- Supports both Android and iOS

## What are the differences between mobile and web automation?

**Mobile:**

- Gestures (swipe, scroll, tap)
- Device-specific capabilities
- App installation/launch
- Native, hybrid, web context
- Slower execution
- Locator: AccessibilityId, UIAutomator, XCUITest

**Web:**

- Browser driver
- Standard web locators
- Faster execution

## How do you test on multiple devices?

Solutions:

- Cloud platforms: BrowserStack, Sauce Labs
- Emulator/Simulator farm
- Real device farm
- Parallel execution with different capabilities
- Device configuration in a properties file

# Trang 9 — Automation (part 3): API Testing

## Which tools/frameworks do you use to test APIs?

**Tools:**

- **Rest Assured:** Java library for API automation
- **Postman:** Manual testing, collection runner
- **Serenity Rest:** Integration with the Serenity framework

**What to test:**

- Status code
- Response body validation
- Response time
- Header validation
- JSON schema validation

## Write a sample API test case with Rest Assured

```java
given()
  .header("Authorization", "Bearer " + token)
  .contentType(ContentType.JSON)
  .body(requestBody)
.when()
  .post("/api/payment")
.then()
  .statusCode(200)
  .body("status", equalTo("SUCCESS"))
  .body("transactionId", notNullValue())
  .time(lessThan(2000L));
```

## How do you validate a JSON response?

Methods:

- JsonPath to extract values
- Hamcrest matchers
- JSON Schema validation
- POJO mapping

Example:

```java
String status = response.jsonPath().getString("data.status");
Assert.assertEquals(status, "APPROVED");
```

# Trang 10 — Automation (part 3): Reporting and Logging

## Which reports do you use? How do you customise them?

**Report:**

- **Serenity:** Rich HTML report by default
- **Extent Report:** Customisable with charts
- **Allure:** Beautiful report, CI/CD friendly

**Customise:**

- Add screenshots on failure
- Custom test metadata
- Embed logs
- Execution summary
- Trend analysis

## How do you capture a screenshot on failure?

Approach:

- @AfterMethod in TestNG
- Serenity auto capture
- TestNG's `ITestListener` (`onTestFailure`), or Selenium 4's `WebDriverListener`

Example:

```java
if (result.getStatus() == ITestResult.FAILURE) {
  File screenshot = ((TakesScreenshot) driver).getScreenshotAs(OutputType.FILE);
  FileUtils.copyFile(screenshot, new File(path));
}
```

## What is your logging strategy in automation?

**Framework:** Log4j / SLF4J

**Log levels:** INFO, DEBUG, ERROR, WARN

**Best practice:**

- Log before/after each action
- Log test data
- Log API requests/responses
- Separate log file per test
- Include timestamp, thread ID
- Archive old logs

# Trang 10 — Soft Skills: Teamwork and Communication

## How do you handle a critical bug found close to the deadline?

Process:

1. Report the bug immediately with high priority
2. Notify the PM/Team Lead
3. Provide evidence (screenshots, video, logs)
4. Propose a workaround if there is one
5. Discuss the impact and risk
6. Follow up on the fix
7. Retest thoroughly after the fix

## How do you handle a conflict with a developer over a bug?

Approach:

- Stay professional and focus on the issue
- Provide clear evidence (steps, screenshots, logs)
- Reproduce it in front of the developer if needed
- Listen to the developer's perspective
- Escalate to the lead if it cannot be resolved
- Document all discussions
- Focus on quality, not personal matters

## How do you estimate testing time?

**Factors:**

- Complexity of the feature
- Number of test cases
- Test data preparation time
- Environment setup
- Regression scope
- Risk level
- Team capacity

**Buffer:** Add 20-30% for unexpected issues

# Trang 11 — Soft Skills: Time management and Prioritisation

## When you have several tasks at once, how do you prioritise?

**Criteria:**

- Priority: Critical bugs first
- Deadline: Urgent tasks first
- Impact: What affects more users first
- Dependencies: Tasks blocking others first
- Effort: Quick wins when priorities are equal

**Communication:** Inform the lead about your workload, ask for support if needed

## What do you do when there is not enough time to test everything?

Risk-based testing:

- Focus on critical features
- High/medium priority test cases first
- Smoke test low priority features
- Communicate the risk to stakeholders
- Document untested areas
- Propose a timeline extension if needed
- Leverage automation for regression

## Have you ever missed a deadline? How did you handle it?

**Prevention:**

- Estimate realistically with a buffer
- Track progress daily
- Raise a flag early when you see a risk
- Ask for help when needed

**If it happened:**

- Inform stakeholders as early as possible
- Explain the root cause
- Propose a solution/revised timeline
- Learn the lesson, improve estimation

# Trang 11 — Supplement: In-depth Manual Testing

## When you see a bug, do you log it right away?

**Process:** Reproduce it 2-3 times to confirm, capture evidence (screenshot, video, logs), check whether it is caused by the environment/test data, log the bug with full information (Steps, Expected, Actual, Evidence, Severity), assign it to the right developer, and follow up until it is resolved.

## When the deadline is tight, which cases do you choose to automate?

**Priority for automation:** Critical happy path flows, regression test cases that run often, stable cases that rarely change, cases that take a lot of effort to test manually, data-driven test cases.

**Do not automate:** New features that are not yet stable, UI that changes frequently, complex cases with low ROI.

## When a feature is modified, which cases do you choose for regression testing?

**Regression scope:** A full test of the modified feature, related features with dependencies, integration points with other modules, related critical business flows, previous bug areas, and risk-based selection — focus on high priority flows.

**Optimise:** Leverage automation for the regression suite.

## How do you know the information displayed for a transaction is correct? Do you check it through the API?

**Verification layers:**

1. API Response — validate the JSON structure, data types, business logic
2. Database — query the DB to check the data was saved correctly
3. UI — verify the displayed data matches the DB/API
4. Log — check the application log
5. Compare the API response vs the DB vs the UI display

**Tools:** Postman, SQL query, browser DevTools

## After a batch is approved successfully, what do you verify?

**Verification points:** The status of each transaction in the batch (SUCCESS/FAILED), the number of transactions Sent vs Processed vs Success, the account balance before/after for each transaction, a complete transaction log/history, notifications/emails sent correctly, an accurate report summary, database records for each transaction, and the audit trail.

## In a set of test cases, how do you handle the normal cases and the unexpected cases?

**Normal cases (Positive):** Happy path with valid data, standard business flows, expected user behavior.

**Unexpected cases (Negative):** Invalid input (wrong format, out of range), boundary values, special characters / SQL injection, missing required fields, unauthorized access, network issues / timeout, concurrent actions.

**Coverage:** Apply test design techniques.

## When elements share the same tag, how do you avoid duplicate locators?

**Solutions:**

1. Use unique attributes: ID, name, data-testid
2. Combine multiple attributes: XPath with multiple conditions
3. Use the parent-child relationship: locate the parent, then find the child
4. Index as a last resort: `(//button)[2]`
5. Text content: contains text for differentiation
6. CSS nth-child
7. Custom attributes: ask the developers to add a test-id

**Best practice:** Ask the developers to add unique identifiers

# Trang 12 — Supplement: In-depth Manual Testing

## For the bill payment and top-up module, how do you manage the service data of each customer code?

**Data management:** Maintain a test data matrix of customer codes and available services, prepare master data for each scenario, set up reference data in the test DB, document the mapping rules, use a data-driven approach, and verify the service validation logic.

**Example:** Customer 01 → Services [Electric, Water]. Test valid services vs invalid services.

## For a module that involves a third-party service, how do you check that a transaction succeeded?

**Verification approach:**

1. API Response — check the status from the third party
2. Callback/Webhook — verify the notification was received
3. Database — check the transaction status was updated
4. Account balance — verify the amount was debited
5. Transaction log — check the log entries
6. UI status — verify the correct status is displayed
7. Reconciliation — match against the third-party report

**Tools:** API testing, DB query, log monitoring

## How do you get the ID of the bill you just paid when several people are using the same account?

**Solutions:**

1. Unique identifier — generate a unique reference per test
2. Timestamp — filter by creation time
3. User/Session ID — query by the current user session
4. Test data isolation — each user/thread uses its own data
5. Order by — query the latest transaction DESC LIMIT 1, only after filtering by the reference/user above; otherwise you will pick up someone else's transaction
6. Custom marker — add a unique note/description field

**Best practice:** Parallel test data management

## How do you check the balance before and after a successful payment?

**Process:**

1. Get the balance before — API call or DB query
2. Store the value — save it in a variable
3. Execute the transaction — perform the payment
4. Get the balance after — query the API/DB again
5. Calculate — Expected = Before - Amount - Fee
6. Verify — Assert Actual = Expected

```java
balanceBefore = getBalance(accountId);
executePayment(amount);
balanceAfter = getBalance(accountId);
assertEquals(balanceAfter, balanceBefore - amount - fee);
```

## Which cases do you test for Data Migration?

**Test cases:** Data completeness (all records migrated), data accuracy (values match the source), data format (correct format in the target), data mapping (the logic maps correctly), referential integrity (FK relationships), data transformation (complex logic), performance (migration time acceptable), rollback (ability to revert), incremental migration, error handling and logging.

## How do you know the migrated data is correct and complete?

**Verification methods:**

1. Record count — compare source vs target
2. Data sampling — check random records
3. Checksum — hash comparison
4. SQL queries — compare aggregations (SUM, COUNT, AVG)
5. Business rules — validate the logic
6. Key fields — match critical data
7. Reconciliation report — auto compare tool
8. NULL values — check mandatory fields

**Tools:** ETL testing tools, SQL scripts

## When testing data migration, what complex mapping logic is there beyond 1:1 mapping?

**Complex mapping scenarios:** Many-to-One (multiple source → 1 target record), One-to-Many (1 source → multiple target records), conditional mapping (based on business rules), data transformation (format/type conversion), lookup tables (reference data mapping), derived fields (calculated from multiple sources), default values (when the source is NULL).

**Test:** Verify logic, edge cases, data integrity.

## How do you set up a migration job?

**Setup process:** Prepare the source and target environments, configure the connection strings, create the mapping configuration file, set up the job scheduler (Cron / ETL tool), configure logging and monitoring, set up an error handling mechanism, prepare a rollback plan, test on a non-prod environment, tune performance, execute the migration, and validate after migration.

## What API methods are there? List them. Compare POST and PATCH

**HTTP Methods:** GET (retrieve data), POST (create a new resource), PUT (update the entire resource), PATCH (partial update), DELETE (delete a resource), HEAD (like GET but with no body), OPTIONS (allowed methods).

**POST vs PATCH:**

| | POST | PATCH |
|---|---|---|
| Purpose | Create new | Partial update |
| Body | Full object | Only changed fields |
| Status | 201 Created | 200 OK |
| URL | /api/users | /api/users/123 |

POST is not idempotent; PATCH is usually not idempotent.

## What needs to be tested when testing an API?

**API Testing checklist:**

1. Functionality — correct response for a valid request, error handling, business logic
2. Status Codes — 200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 404 Not Found, 500 Server Error
3. Response — JSON/XML structure, data types, required fields, schema validation
4. Headers — Content-Type, Authorization, custom headers
5. Performance — response time threshold, timeout handling
6. Security — authentication, authorization, input sanitization
7. Data Integrity — database validation, data consistency
8. Edge Cases — boundary values, null/empty values, special characters

## How do you know an API response is correct? How do you know the DB saved the data correctly?
<!-- hidden: duplicate of another question in this set -->

**API Response validation:** Status code (assert 200/201), response body (JsonPath extraction), field validation (data type check), schema (JSON schema validation), business logic (calculate the expected value), compare with the input (request vs response).

**Database validation:** Query the DB (executeQuery), compare the API response vs the DB record (all fields match, data types correct, timestamps reasonable), assertions (assertEquals for each field).

**Best practice:** Test at multiple layers (API, DB, UI), automate DB validation, use transaction isolation.

# Trang 13 — Supplement: In-depth Automation Testing

## In Selenium, how do you fill in a list of textboxes?

- **Approach 1 — Loop through the list:**

```java
List<WebElement> textboxes = driver.findElements(By.xpath("//input[@type='text']"));
for (int i = 0; i < textboxes.size(); i++) {
  textboxes.get(i).clear();
  textboxes.get(i).sendKeys(testData.get(i));
}
```

- **Approach 2 — Data-driven:** Read from Excel/JSON into a list, then fill in order
- **Note:** wait for the textboxes to be displayed before entering data, and check that the number of textboxes matches the number of data items

**Best practice:** A reusable method with a `List<String>` parameter

## What do you verify on a screen after a successful approval?

**Verification points:**

- The success message is displayed correctly
- The status badge/icon is Approved
- The transaction list is updated
- The history/audit trail records it
- Buttons are enabled/disabled correctly
- The balance is updated (if applicable)

## Given the text "Giao dịch thành công với mã ABC" ("Transaction successful with code ABC"), how do you extract only the code ABC in a Java script?

In the Vietnamese message, the word "mã" ("code") comes right before the value to extract.

- **Solution 1 — Regex:**

```java
String text = element.getText();
Matcher matcher = Pattern.compile("mã\\s+(\\w+)").matcher(text);
if (matcher.find()) {
  String code = matcher.group(1); // ABC
}
```

- **Solution 2 — Split:** `String code = text.split("mã ")[1].trim();`
- **Solution 3 — Substring:** `String code = text.substring(text.indexOf("mã ") + 3).trim();`

## How is the source code structured?
<!-- hidden: duplicate of another question in this set; source text cut off -->

See the equivalent question on how the project's source code is organised.

## When doing automation, do you write your own shared functions (custom methods)? Give examples

**Examples of custom methods:**

1. Wait utility — custom wait with retry logic
2. Data generator — generate random data
3. API helper — reusable API calls
4. Screenshot — capture on failure
5. File handler — read/write Excel, JSON

**Reusability:** Create a base class with common methods

## When reviewing a set of TCs supplied by the bank, how do you judge whether it covers every case?
<!-- hidden: duplicate of another question in this set; source text cut off -->

See the equivalent question on reviewing test cases supplied by the bank.

## What is the process from the start of the project - from reviewing test cases to writing automation scripts?
<!-- hidden: duplicate of another question in this set; source text cut off -->

See the equivalent question on the automation testing process when starting on a project.

## How do you find an XPath (on both web and mobile)?

- **Web:** Browser DevTools (F12) → Elements → Right-click → Copy XPath; the SelectorsHub extension; or write it yourself: `//tagname[@attribute='value']`
- **Android:** Appium Inspector, UIAutomatorViewer. Besides XPath you can use UIAutomator `new UiSelector().text("Login")`
- **iOS:** Appium Inspector, Xcode Accessibility Inspector. Prefer AccessibilityId over XPath

**Tips:** Avoid absolute paths; use relative XPath with stable attributes

## When writing automation for iOS (Appium), how else can you locate elements besides XPath?

**iOS locator strategies:**

1. AccessibilityId — most stable
2. iOSClassChain — faster than XPath
3. iOSNsPredicate — filters by attribute
4. Name / Class name

```java
driver.findElement(AppiumBy.accessibilityId("loginButton"));
driver.findElement(AppiumBy.iOSClassChain("**/XCUIElementTypeButton[`label == 'Login'`]"));
driver.findElement(AppiumBy.iOSNsPredicateString("label == 'Login'"));
driver.findElement(AppiumBy.className("XCUIElementTypeButton"));
```

**Priority:** AccessibilityId → iOSClassChain / iOSNsPredicate → XPath (last resort)

## What do you need to declare when moving automation scripts from web to mobile (Appium)?

**Configuration changes:**

1. Device and app capabilities:

```java
UiAutomator2Options options = new UiAutomator2Options();
options.setDeviceName("emulator-5554");
options.setApp("/path/to/app.apk");
AndroidDriver driver = new AndroidDriver(new URL("http://localhost:4723"), options);
```

2. Driver type — AndroidDriver / IOSDriver instead of ChromeDriver
3. Locator — use mobile-specific locators (AccessibilityId, resource-id)
4. Actions — W3C Actions or the `mobile:` commands for gestures
5. Context switch — NATIVE_APP / WEBVIEW for hybrid apps

**Note:** Appium 1 used `DesiredCapabilities`, and its URL ended with `/wd/hub`.

## How do you know the money was debited after a transaction was approved successfully?
<!-- hidden: duplicate of another question in this set; source text cut off -->

See the equivalent question on checking that the money was debited.

## How many threads do you use for parallel automation?
<!-- hidden: duplicate of another question in this set; source text cut off -->

See the equivalent question on parallel automation threads.

# Trang 14 — Supplement: In-depth Automation Testing

## What problems come up when running in parallel, and what are the solutions?
<!-- hidden: duplicate of another question in this set; source text cut off -->

See the equivalent question on parallel automation threads.

## When you receive a set of test cases, how do you judge which ones can and cannot be automated?
<!-- hidden: duplicate of another question in this set; source text cut off -->

See the equivalent question on choosing which cases to automate.

## Once you receive a set of test cases, what is your test strategy?
<!-- hidden: duplicate of another question in this set; source text cut off -->

See the equivalent question on test strategy.

## For smoke testing with a set of 30k TCs, do you just run them all, or what?
<!-- hidden: duplicate of another question in this set; source text cut off -->

See the equivalent question on smoke testing with 30k test cases.

## Which automation framework are you using, and was it chosen by the company or the client? What have you contributed to it?

**Framework:** Serenity BDD + Selenium + Appium + RestAssured.

**Who chose it:** State what actually happened on your project (company or client) and the reason for the choice.

**Contributions (pick only what you really did):**

1. Enhanced reporting — custom report templates
2. Utility classes — Date, String, File handlers
3. Test data management
4. Waits — replaced with explicit waits
5. Error handling — try-catch wrappers
6. Logging mechanism — Log4j integration
7. CI/CD integration
8. Documentation — framework guide
9. Training — onboarding new members

## What do you do when the expected result in the test case file differs from the actual result? (detailed analysis)
<!-- hidden: duplicate of another question in this set; source text cut off -->

See the equivalent question on expected vs actual results.

## What are the components of an API? List the API test cases for one feature

**API structure:**

1. Endpoint — URL path
2. Method — GET, POST, PUT, DELETE, PATCH
3. Headers — Authorization, Content-Type
4. Request body — JSON/XML
5. Parameters — `?param=value`
6. Response — status code, body, headers

**Test cases for one feature:**

1. Positive — valid request, returns 200/201
2. Invalid input — missing field, wrong format: 400
3. Authentication — missing/invalid token: 401
4. Authorization — no permission: 403
5. Not found — invalid ID: 404
6. Boundary values
7. Performance — response time threshold
8. Data integrity — DB verification
9. Schema validation

## Which libraries do the API functions in Serenity come from?

**Libraries:**

1. Serenity Rest — built on Rest Assured: `import net.serenitybdd.rest.SerenityRest;`
2. Rest Assured: `import io.restassured.response.Response;`
3. Hamcrest — matchers for assertions: `import static org.hamcrest.Matchers.*;`

**Usage:**

```java
SerenityRest.given()
  .contentType(ContentType.JSON)
  .body(request)
.when()
  .post("/api/payment")
.then()
  .statusCode(200)
  .body("status", equalTo("SUCCESS"));
```

**Advantage:** Serenity auto-generates API test reports

## What is an API?

**Definition:** An API (Application Programming Interface) is a set of rules that lets applications communicate with each other. The caller only needs to know the request and response, not the implementation details inside.

**Types:** REST API (the most common), SOAP API, GraphQL.

**Components:** Endpoint (URL path), Request (method, headers, body), Response (status code, headers, body).

**Testing focus:** Functionality, Performance, Security, Reliability

## Which command runs tests in Serenity, and why use Maven to run them?

**Commands:**

- Run everything and generate the report: `mvn clean verify`
- Run by tag: `mvn clean verify -Dcucumber.filter.tags="@smoke"`

**Why Maven:**

1. Dependency management — auto download libs
2. Build lifecycle — clean, compile, test, verify
3. Centralised configuration — pom.xml, serenity.properties
4. CI/CD integration — standard build tool
5. Plugins — the Serenity Maven plugin generates the report

Maven is not mandatory; you can use Gradle: `gradle clean test aggregate`

## How do you set up and run tests through CI/CD?
<!-- hidden: duplicate of another question in this set; source text cut off -->

See the equivalent question on integrating automation tests with Jenkins/GitLab CI.

## What configuration, tools and platforms do you need to run mobile automation (Appium)?

**Configuration info:**

- platformName (Android/iOS), platformVersion, deviceName (Emulator/Device name), udid (real device)
- app (path to the .apk/.ipa file)
- appPackage, appActivity (Android)
- bundleId (iOS)
- automationName (UiAutomator2 / XCUITest)
- noReset true/false

**Tools needed:** Appium Server, Appium Inspector (finding elements), Android Studio/Emulator, Xcode/Simulator (Mac only), Java JDK, Node.js (to install Appium).

**Platform requirements:** Android SDK, Platform Tools (adb); iOS requires a Mac with Xcode.

# Trang 15 — Supplement: In-depth Automation Testing

## Write the test cases for an account's minimum balance rule during a transaction

**Rule:** The balance after the transaction must be ≥ the minimum balance (Min).

**Test cases:**

1. Valid — remaining balance = Min + 100 → SUCCESS
2. Boundary — remaining balance = Min (transaction amount = Balance - Min) → SUCCESS
3. Invalid — remaining balance = Min - 1 (transaction amount = Balance - Min + 1) → FAIL, with the error Insufficient balance
4. Multiple transactions — T1 OK, T2 takes the balance below Min → T2 FAIL
5. Different account types — Savings and Current have different minimums

**Technique:** Boundary Value Analysis

## Write an end-to-end test case for the bill payment flow (Maker/Checker). Which test techniques do you apply?

**Techniques applied:** Equivalence Partitioning for input groups, Boundary Value Analysis for the min/max amount, State Transition for the transaction statuses in the workflow.

**Full flow test case — Bill Payment:**

- **Precondition:** Maker logged in, sufficient balance.
- **Steps:**
  1. Open the bill payment menu
  2. Enter a valid customer code
  3. Enter an amount within the limit
  4. Check the information displayed
  5. Submit for approval
  6. Log in as Checker and find the transaction
  7. View the details and Approve
  8. Check that the status is SUCCESS
- **Expected:** The correct amount is debited and the notification is sent. Verify that the UI, DB and API balance match.

# Trang 15 — Supplement: Java & OOP Fundamentals

## What is OOP, what are its properties, and can you give an example of each?

**OOP:** Object-Oriented Programming.

**4 properties:**

1. **Encapsulation:** Hides data and exposes it only through methods. Example: `private String password; public getPassword()`
2. **Inheritance:** A child class inherits from a parent class. Example: `class AndroidDriver extends AppiumDriver`
3. **Polymorphism:** One method, many implementations. Example: `@Override click()` method in each page
4. **Abstraction:** Hides the implementation and shows only the essentials. Example: `interface WebDriver`, `abstract class BasePage`

## If a parent class has a private method and the child class still wants to call it, what can you do?

**Answer:** A parent class's private method CANNOT be accessed directly.

**Solutions:**

1. Change it to protected — allows child class access
2. Public getter — the parent provides a public method
3. Reflection (not recommended):

```java
Method method = ParentClass.class.getDeclaredMethod("methodName");
method.setAccessible(true);
method.invoke(objectInstance);
```

**Best practice:** Use a protected or public method.

**Reason:** Private = internal implementation, which should not be exposed.

## What are the similarities and differences between TestNG and JUnit?

**Similarities:** Both are testing frameworks, using annotations (@Test, setup/teardown), assertions and test execution.

**Differences:**

- TestNG has dependency tests (dependsOnMethods); JUnit does not
- TestNG has built-in parallel execution; JUnit's is limited
- TestNG has grouping with @Test(groups); JUnit 5 has @Tag (JUnit 4 has @Category)
- TestNG has parametrization with @DataProvider; JUnit 5 has @ParameterizedTest
- TestNG has a rich HTML report; JUnit's is basic
- TestNG uses @BeforeMethod; JUnit 5 uses @BeforeEach (JUnit 4 uses @Before)

**Preference:** TestNG for automation testing because it has richer features.

## What is the difference between String and StringBuilder?

**String:** Immutable (cannot be changed), every change creates a new object, thread-safe, slow when concatenating many times. Example: `String s = "Hello"; s = s + " World";` → new object created.

**StringBuilder:** Mutable (can be changed), modifies the same object, NOT thread-safe, fast for multiple concatenations. Example: `StringBuilder sb = new StringBuilder("Hello"); sb.append(" World");` → same object modified.

**When to use:** String for immutable data and few changes; StringBuilder for multiple string operations and loops.

## Distinguish between Map, HashMap and the Collection interface

**Collection Interface:** The root interface of the Java Collection Framework, with the subinterfaces List, Set, Queue.

**Map Interface:** Does NOT extend Collection, holds key-value pairs, with the implementations HashMap, TreeMap, LinkedHashMap.

**HashMap:** An implementation of Map, no order guarantee, allows one null key and null values, fast O(1) for get/put, NOT thread-safe.

**Comparison:**

| | Order | Null key | Performance |
|---|---|---|---|
| HashMap | No order | Yes | O(1) |
| TreeMap | Sorted by key | No | O(log n) |
| LinkedHashMap | Insertion order | Yes | O(1) |

**Usage:** `Map<String, String> testData = new HashMap<>(); testData.put("username", "testuser");`

## Java access levels: Private, Protected, Public, Default. How do they differ?

**Access Modifiers:**

| | Same Class | Same Package | Subclass | Other Package |
|---|---|---|---|---|
| private | Yes | No | No | No |
| default | Yes | Yes | No | No |
| protected | Yes | Yes | Yes | No |
| public | Yes | Yes | Yes | Yes |

**Examples:** private: `private String password;` (only within the class), default: `String username;` (within the package), protected: `protected void setUp();` (for subclasses), public: `public void login();` (everywhere).

**Best practice:** Variables private; methods public (API), protected (inheritance), private (internal); classes public or default.

# Trang 16 — Supplement: Platform & Tools

## How should you choose locators for web and mobile so that they do not break when the UI changes?

**Best practices:**

1. Priority order: ID (best, most stable), Name, CSS Selector, XPath (last resort)
2. Avoid: absolute XPath `/html/body/div[1]/div[2]`, index-based `(//button)[3]`, text-based (the text may change)
3. Prefer: unique attributes such as data-testid, aria-label; relative XPath `//button[@id='submit']`; CSS with a stable class `.login-button`
4. Mobile specific: AccessibilityId (iOS/Android), resource-id (Android), contains for partial match
5. Framework approach: centralise locators in Page Objects, use By objects rather than Strings, add comments explaining the locator logic

**Example:** `By loginButton = By.cssSelector("button[data-testid='login-btn']");`

## Which automation framework does the project use, and what do you know about it?

**Example answer:** The project uses the Serenity BDD framework.

**About Serenity BDD:** An open-source BDD framework built on Selenium, RestAssured and Appium, with Screenplay pattern support, rich HTML reporting with screenshots, Cucumber (BDD) integration and parallel execution support, and it is CI/CD friendly.

**Key features used:** Page Object Model, Cucumber feature files (Gherkin), step definitions, automatic reporting, screenshot capture on failure, test data management, multiple platform support (Web, Mobile, API).

**Advantages:** Living documentation, detailed execution reports, easy maintenance, good community support.

## You have tested the front end; how do you test the back end?

**Backend testing approaches:**

1. API Testing — RestAssured/Postman: validate request/response, status codes, response time, JSON/XML structure
2. Database Testing — JDBC connection, query validation, data integrity, stored procedures
3. Business Logic — unit tests, integration tests, calculation verification
4. Performance — load testing, response time, throughput
5. Security — authentication/authorization, input validation, SQL injection

**Example API test:**

```java
Response response = given().header("Authorization", token)
  .when().get("/api/balance/" + accountId)
  .then().statusCode(200).extract().response();
// DB validation
String query = "SELECT balance FROM accounts WHERE id = " + accountId;
double dbBalance = executeQuery(query);
assertEquals(dbBalance, response.jsonPath().getDouble("balance"));
```

## Which frameworks do you know? Why use Serenity, Selenium, Appium and RestAssured?

**Frameworks known:**

- Test Automation: Selenium WebDriver (Web), Appium (Mobile), Serenity BDD (Wrapper), Cypress, Playwright
- API: RestAssured (Java), Postman, Karate
- BDD: Cucumber, Serenity BDD
- Unit Test: JUnit, TestNG

**Why the current stack was chosen:**

- Serenity BDD — rich reporting, BDD support, integrates all the tools
- Selenium — industry standard for web, stable, large community
- Appium — cross-platform mobile (iOS + Android), WebDriver protocol
- RestAssured — easy API testing in Java, readable syntax, good assertions

**Alternatives considered:** Cypress (web only), Karate (unified framework).

**Decision factors:** Client requirement, team skill, project needs.

## What is the automation testing process when starting on a project?

**Process:**

1. Kick-off — understand the requirements, scope, timeline
2. Framework selection — choose based on project needs
3. Environment setup — install tools, configure environments
4. Framework structure — design the POM, utilities, config
5. Test case review — identify automatable cases
6. Test data preparation — create master test data
7. Development — write page objects, step definitions, tests
8. Unit testing — test individual components
9. Integration — execute end-to-end flows
10. CI/CD setup — Jenkins pipeline configuration
11. Execution — smoke, regression runs
12. Reporting — generate and share reports
13. Maintenance — update scripts, fix failures
14. Handover — documentation, knowledge transfer

## How do you know an API response is correct? How do you know the DB saved the data correctly?

**API Response validation:**

1. Status code — assert 200/201
2. Response body — JsonPath extraction, field validation, data type check
3. Schema — JSON schema validation
4. Business logic — calculate the expected value
5. Compare with the input — request vs response

**Database validation:**

1. Query the DB:

```java
String query = "SELECT * FROM transactions WHERE id = '" + transId + "'";
ResultSet rs = executeQuery(query);
```

2. Compare the API response vs the DB record — all fields match, data types correct, timestamps reasonable
3. Assertions:

```java
assertTrue(rs.next()); // the record must exist
assertEquals(apiResponse.getString("status"), rs.getString("status"));
assertEquals(apiResponse.getDouble("amount"), rs.getDouble("amount"));
```

**Best practice:** Test at multiple layers (API, DB, UI), automate DB validation in the test scripts, use transaction isolation for test data.

# Trang 16 — Supplement: Projects & Business domain

## Describe your most recent project: what was it about, was it automation or also manual, and on which platforms?

**Example:** An Internet Banking project for a bank.

- **Domain:** Banking, Core Banking System
- **Role:** Tester
- **Scope:** Manual Testing (design test cases, execute, log bugs) and Automation Testing (write scripts)
- **Platform:** Web (Chrome, Firefox), Mobile (Android, iOS), API
- **Modules in charge of:** Payment, Fund Transfer, Bill Payment
- **Responsibilities:** Review the bank's requirements and test cases, design additional test scenarios, write automation scripts (Serenity BDD), execute test rounds (Smoke, Sanity, Regression), API testing with RestAssured, bug tracking, reporting, test data management
- **Achievements:** Give your own real figures (percentage of cases automated, regression time saved, critical bugs found before production)

# Trang 17 — Supplement: Projects & Business domain

## Describe a main flow in your module
<!-- hidden: duplicate of another question in this set; source text cut off -->

See the equivalent question describing one flow of the module you work on.

## For a Maker/Checker transaction, is it enough to verify on the Maker's account and then the Checker's, or do you need to verify elsewhere too?

It is not enough; do not verify only on the Maker/Checker UI!

**Additional verification points:**

1. Database — the transaction record is created correctly, the timestamp is recorded
2. Account Balance — query the balance table, verify the deduction is correct
3. Core banking — check the transaction in the core system, balance synchronized
4. Audit Trail — all actions are logged, with user information
5. Third party — payment confirmation from the provider, reconciliation report
6. Notification — Email/SMS sent, content correct
7. Report — the transaction appears in the report and the totals are updated

**Why important:** The UI can display wrong information, so you must verify at the source system.

## Did you teach yourself the automation frameworks? If you had to learn a new one, would you be OK with that?

Yes, I taught myself the frameworks, for example Serenity, Appium and RestAssured.

**Learning approach:**

1. Official documentation — read the docs
2. Online courses — for example Pluralsight
3. Practice projects — hands-on coding
4. Community — forums, Stack Overflow
5. Code review
6. Trial and error — experiment and learn

**If I had to learn a new framework:** Absolutely OK! I am ready to learn: grasp the core concepts, compare with known frameworks, do hands-on practice, build a sample project, then apply it to the real project.

**Attitude:** Technology changes fast, continuous learning is essential.

## Does your project only automate the UI? Do you have API automation experience?

Not only the UI; there is API automation too.

**API Automation experience:**

- Framework: RestAssured with Serenity
- Test types: functional, performance, security
- Coverage: CRUD operations, authentication, error handling
- Validation: status code, response body, schema, performance thresholds
- Integration: DB validation, cross-checking UI and API data

**Example:**

```java
given()
  .header("Authorization", token)
  .contentType(ContentType.JSON)
  .body(requestBody)
.when()
  .post("/api/payment")
.then()
  .statusCode(200)
  .body("status", equalTo("SUCCESS"))
  .time(lessThan(2000L));
```

**Benefits:** Faster than UI tests, more stable

## Which tools and frameworks does your current mobile automation project need?

**Tools & Framework:**

- **Core:** Appium — cross-platform automation, Serenity BDD — test framework and reporting, Java — programming language, TestNG — test runner
- **Mobile specific:** Android Studio, Android SDK, Emulator; Xcode, iOS Simulator; Appium Inspector and UIAutomatorViewer (Android) to get locators; Node.js — Appium dependency
- **Additional:** Maven — build, Git — version control, Jenkins — CI/CD, BrowserStack/Sauce Labs — cloud devices
- **Configuration:** Desired Capabilities, Page Object Model for structure, test data in Excel/JSON files
- **Execution:** Run on local real devices/emulators, or in the cloud for wider device coverage

## Which model is your current automation project built on? Describe how the source code is organised

**Build model:** A Maven project with the Page Object Model + BDD pattern.

**Source code organization:**

- src/main/java: pages (Page Objects for UI elements and actions), models (Data models, POJOs), utils (Helper classes for DB, API, File handler), config (Configuration readers), constants (Static values)
- src/test/java: tests (Test classes), steps (BDD step definitions), runners (TestNG/Cucumber runners)
- src/test/resources: features (Gherkin feature files), testdata (Excel, JSON), config (properties)
- Root: pom.xml (dependencies, plugins), serenity.properties (Serenity config)

**Advantages:** Clear separation of concerns, reusability, easy maintenance, scalability

## Do you have experience testing core banking?

Yes, I have experience testing a core banking system.

**Understanding:** Core banking is a bank's centralised processing system: account management, transaction processing, real-time processing, and integration with channels such as Internet Banking and ATMs.

**Testing focus:**

- Account operations (create, update, close)
- Transaction processing (debit, credit, transfer), real-time updates
- Integration testing (channel to core), data consistency across systems
- Performance (volume, concurrent users)
- Security (access control, encryption)

**Challenges:** Complex business rules, data sensitivity, high availability requirement.

**Domain knowledge:** Banking operations, regulatory compliance.

## Why does the automation project cover only web and Android rather than all 3 platforms (web, Android, iOS)?

**Reasons:**

1. Project scope — the client only requires Web and Android; iOS is not in the current scope
2. Resource — iOS testing needs a Mac, and the team does not have one
3. Priority — Web and Android cover the majority of users, iOS is lower priority
4. Phased scope — focus on the critical platforms first, iOS planned for the next phase
5. Complexity — iOS automation is more complex
6. Business decision — cost-benefit analysis

**Capability:** I have knowledge of iOS automation (Appium, XCUITest); if the project needs it, the framework already supports iOS and only needs configuration.

**Future:** Plan to add iOS automation in an upcoming phase.

## When leading a test team, what are you responsible for and what difficulties do you face?

**Team Lead responsibilities:**

- **Planning:** Sprint planning, task allocation, effort estimation, timeline, risk assessment
- **Technical:** Framework setup and maintenance, code review, resolving technical issues, mentoring members, enforcing best practices
- **Coordination:** Daily standup, communication with Dev, BA, PM
- **Quality:** Review test cases, monitor automation coverage, defect analysis, process improvement
- **Reporting:** Execution status, metrics (pass rate, coverage), risks and issues, recommendations

**Challenges faced:** Time management (prioritization), skill gap (training, pair programming), tool issues (researching workarounds).

**Leadership style:** Supportive, hands-on

# Trang 18 — Supplement: Projects & Business domain

## Name the test rounds, test phases, test techniques and test environments a project usually has

**Test Rounds:**

1. Smoke Test — critical paths, build stability
2. Sanity Test — specific fix verification
3. Functional Test — checks each function
4. Integration Test — module interactions
5. Regression Test — ensures no side effects
6. UAT — user acceptance

**Phases:** Unit testing (Dev) → Integration testing → System testing (QA) → UAT → Production verification.

**Test Techniques:** Equivalence Partitioning, Boundary Value Analysis, Decision Table, State Transition, Use Case Testing.

**Test Environments:** DEV — development testing, SIT — System Integration Test, UAT — User Acceptance Test, STAGING — pre-production, PRODUCTION — live (limited test).

**Environment config:** Each environment has its own DB, API endpoints and test accounts.

## Describe in detail a batch transaction flow that you automated (detailed)
<!-- hidden: duplicate of another question in this set; source text cut off -->

See the equivalent question describing a batch transaction flow.

## On the project, besides writing scripts, what else do you do? (detailed)
<!-- hidden: duplicate of another question in this set; source text cut off -->

See the equivalent question on what you do besides writing scripts.
