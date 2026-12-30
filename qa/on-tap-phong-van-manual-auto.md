# Trang 1 — Manual Testing: Kiến thức cơ bản và kỹ thuật test

## Với 1 case cụ thể thì em dùng kỹ thuật test gì?

Trả lời theo case cụ thể: Equivalence Partitioning (phân vùng tương đương) cho trường input, Boundary Value Analysis (phân tích giá trị biên) cho số tiền/ngày tháng, Decision Table (bảng quyết định) cho logic phức tạp, State Transition (chuyển đổi trạng thái) cho các trạng thái giao dịch. Nêu ví dụ cụ thể từ dự án.

## Giới thiệu qua 1 luồng ở dự án

Mô tả chi tiết: Luồng thanh toán hóa đơn — Maker nhập thông tin → Validate → Lưu nháp → Submit → Checker duyệt → Gọi API bên thứ 3 → Cập nhật trạng thái → Trừ tiền tài khoản → Ghi log. Nêu rõ role, điều kiện, validation từng bước.

## Khi thấy bug em làm gì?

1. Retest lại để confirm
2. Check log/screenshot
3. Viết bug report chi tiết (Title, Steps, Expected, Actual, Screenshot, Environment)
4. Assign cho dev
5. Follow up
6. Retest khi dev fix xong
7. Close hoặc reopen

# Trang 1 — Automation: Framework và Technical

## Em đã làm automation test được bao lâu?

Trả lời thực tế số năm kinh nghiệm. Ví dụ: "Em có 2 năm kinh nghiệm automation testing, chủ yếu làm với Selenium, Appium và API testing với Rest Assured."

## Framework automation em dùng là gì? Mô tả cấu trúc framework?

**Framework:** Serenity BDD + Cucumber + Page Object Model

**Cấu trúc:**

- src/test/java: features (Gherkin), step definitions, page objects, runners
- src/test/resources: config files, test data
- pom.xml: dependencies
- serenity.properties: config

**Pattern:** Page Object, Singleton cho WebDriver, Factory cho test data

## Khi viết script automation, em tổ chức code như thế nào?

**Cấu trúc:**

- Page Objects: chứa locator và action
- Step Definitions: implement Gherkin steps
- Utils/Helpers: common functions
- Test Data: centralize data
- Config: environment settings

**Best practice:** DRY principle, Single Responsibility, reusable methods

## Em có biết design pattern không? Áp dụng pattern nào?

Patterns sử dụng:

- Page Object Model: tách UI logic
- Singleton: WebDriver instance
- Factory: tạo test data objects
- Builder: construct complex objects
- Strategy: switch giữa browser types

## POM là gì? Lợi ích của POM?

**POM:** Page Object Model — pattern tổ chức code theo từng page/screen.

**Lợi ích:**

- Dễ maintain khi UI thay đổi
- Reusable
- Tách biệt test logic và UI logic
- Dễ đọc, dễ hiểu
- Giảm code duplicate

# Trang 2 — Automation: Framework và Technical

## Selenium WebDriver là gì?

Là tool automation web application, cung cấp API để tương tác với browser (Chrome, Firefox, Safari). Hỗ trợ nhiều ngôn ngữ (Java, Python, C#). Chạy trực tiếp trên browser, không cần plugin.

## Sự khác nhau giữa findElement và findElements?

**findElement:**

- Trả về 1 WebElement
- Throw NoSuchElementException nếu không tìm thấy

**findElements:**

- Trả về List<WebElement>
- Trả về empty list nếu không tìm thấy

## Xử lý dynamic element như thế nào?

- Dùng explicit wait (WebDriverWait)
- FluentWait với polling
- Dùng dynamic xpath với parameter
- Wait until element visible/clickable
- Retry mechanism
- Custom wait conditions

## Các loại wait trong Selenium?

- **Implicit Wait:** global wait cho tất cả elements
- **Explicit Wait:** wait cho specific element với condition
- **Fluent Wait:** polling interval + ignore exceptions

**Best practice:** Dùng Explicit Wait

## Handle iframe như thế nào?

- `driver.switchTo().frame(index/name/WebElement)`
- Thao tác trong iframe
- `driver.switchTo().defaultContent()` để về main page
- `driver.switchTo().parentFrame()` về frame cha

## Handle alert/popup?

```java
Alert alert = driver.switchTo().alert();
alert.accept();        // OK
alert.dismiss();       // Cancel
alert.getText();       // Get text
alert.sendKeys("text"); // Input
```

## Handle multiple windows/tabs?

- Lấy handles: `Set<String> handles = driver.getWindowHandles()`
- Switch: `driver.switchTo().window(handle)`
- Close window: `driver.close()`
- Switch về window chính

## TestNG là gì? Annotation trong TestNG?

**TestNG:** Testing framework cho Java

**Annotations:** @Test, @BeforeMethod, @AfterMethod, @BeforeClass, @AfterClass, @BeforeSuite, @AfterSuite, @DataProvider, @Parameters

**Features:** grouping, dependency, parallel, report

## Data-driven testing là gì? Implement như thế nào?

**Concept:** Chạy same test với different data

**Implementation:**

- TestNG @DataProvider
- Read từ Excel/CSV/JSON
- Parameterize test
- Loop qua data set

**Benefit:** Tăng coverage, giảm code duplicate

## Cucumber/BDD là gì?

**BDD:** Behavior Driven Development — viết test case dạng plain English (Gherkin)

**Cucumber:** Tool implement BDD

**Syntax:** Given-When-Then

**Lợi ích:** Non-technical có thể đọc hiểu, collaboration tốt hơn

## Gherkin syntax?

Keywords:

- Feature: mô tả feature
- Scenario: test case
- Given: precondition
- When: action
- Then: expected result
- And, But: thêm step
- Background: common steps
- Scenario Outline: data-driven với Examples

## Step definition là gì?

Là Java method implement Gherkin steps. Map Gherkin step với code thực thi. Sử dụng annotation @Given, @When, @Then với regex/cucumber expression để match step text.

# Trang 2 — Automation: API Testing

## Rest Assured là gì?

Java library để test RESTful API. Hỗ trợ HTTP methods (GET, POST, PUT, DELETE), verify response (status code, body, header), authentication, serialization/deserialization.

## Cách verify response API?

- Status code: `.statusCode(200)`
- Response body: `.body("key", equalTo("value"))`
- Header: `.header("Content-Type", "application/json")`
- Response time: `.time(lessThan(2000L))`
- JSON path: `.body("data[0].id", equalTo(1))`

## Authentication trong API testing?

Types:

- Basic Auth: `.auth().basic(username, password)`
- Bearer Token: `.header("Authorization", "Bearer " + token)`
- OAuth 2.0: get token trước, sau đó dùng
- API Key: `.header("API-Key", key)`

## Serialize và Deserialize là gì?

- **Serialize:** Convert Java object → JSON (gửi request)
- **Deserialize:** Convert JSON → Java object (parse response)

**Tool:** Jackson, Gson

```java
.body(objectPOJO)              // serialize
Response.as(ClassName.class)   // deserialize
```

# Trang 3 — Automation: Mobile Testing (Appium)

## Appium là gì?

Open-source tool automation mobile app (Android, iOS). Hỗ trợ native, hybrid, mobile web. Dùng WebDriver protocol. Cross-platform testing.

## Desired Capabilities là gì?

Key-value pairs config cho Appium session. Ví dụ: platformName, deviceName, app path, appPackage, appActivity, automationName, udid.

## Cách tìm element trên mobile?

**Android:**

- ID: `MobileBy.id("com.app:id/button")`
- XPath, Accessibility ID
- UiAutomator: `new UiSelector()`

**iOS:**

- Accessibility ID
- XPath, Class name
- iOS Predicate, Class Chain

## Gesture trong Appium?

- Swipe: `TouchAction.swipe()`
- Scroll: `driver.findElementByAndroidUIAutomator("new UiScrollable...")`
- Tap: `TouchAction.tap()`
- Long press: `TouchAction.longPress()`
- Drag and drop

## Handle notification/permission popup?

**Android:**

- autoGrantPermissions capability
- Hoặc handle runtime bằng UiAutomator

**iOS:**

- autoAcceptAlerts capability
- Hoặc handle bằng XCUITest

## Chạy parallel test trên nhiều device?

- Setup Appium server trên các port khác nhau
- Config desired capabilities với device ID
- TestNG parallel execution
- Dùng Grid hoặc Cloud service (BrowserStack, Sauce Labs)

# Trang 3 — Automation: CI/CD và DevOps

## CI/CD là gì?

- **CI:** Continuous Integration — merge code thường xuyên, auto build & test
- **CD:** Continuous Delivery/Deployment — auto deploy

**Benefit:** Phát hiện bug sớm, release nhanh, quality tốt hơn

## Integrate automation test với Jenkins/GitLab CI?

**Jenkins:**

1. Tạo job
2. Config SCM (Git)
3. Build trigger (webhook/schedule)
4. Build step (mvn clean verify)
5. Post action (publish report, send email)

**GitLab CI:**

1. Tạo .gitlab-ci.yml
2. Define stages
3. Run mvn command
4. Archive report artifacts

## Quy trình automation test khi bắt đầu trong dự án?

1. Review requirement, test case
2. Setup framework, environment
3. Define automation strategy (scope, priority)
4. Write script theo priority
5. Code review
6. Run và debug
7. Integrate CI/CD
8. Maintain và update script khi có change

# Trang 4 — Automation: CI/CD và DevOps

## Quy trình test từ khi nhận bộ test case đến khi viết script auto

1. Review test case với BA/team
2. Đánh giá case nào auto được (stable, repeat nhiều)
3. Prioritize case (critical, high frequency)
4. Design framework structure
5. Write script
6. Run và verify result
7. Code review
8. Check-in code
9. Setup CI/CD

## Khi nhận bộ test case làm sao để đánh giá các case có thể auto và không auto?

**Auto được:**

- Stable requirement
- Data dễ setup
- Repeat nhiều lần
- Regression
- Critical flow

**Không auto:**

- UI thay đổi liên tục
- Cần manual judgment (UX)
- One-time test
- Case phức tạp (cost auto > benefit)
- Cần human validation

## Chạy auto song song mấy thread? Khi chạy song song có bất cập gì, giải pháp là gì?

**Số thread:** 3-5 threads (tuỳ resource)

**Bất cập:**

- Data conflict (cùng account)
- Race condition
- Resource limitation

**Giải pháp:**

- Mỗi thread dùng data riêng
- Implement thread-safe
- Setup data isolation
- Retry mechanism
- Proper cleanup @AfterMethod

# Trang 4 — Automation: Nghiệp vụ và Verification

## Mô tả chi tiết 1 luồng giao dịch theo lô mà bạn làm auto

1. Login Maker → Upload file excel giao dịch lô
2. Validate file format, data
3. Hiển thị danh sách GD preview
4. Maker submit
5. Logout Maker, Login Checker
6. Checker tìm lô → View detail
7. Approve
8. System call API batch processing
9. Update status từng GD
10. Verify: Status, số dư, log, notification

## Làm thế nào để biết số tiền đã bị trừ khi duyệt thành công 1 giao dịch?

**Cách 1:** Query DB

- Get balance before
- Thực hiện giao dịch
- Query balance after
- Verify: balance_after = balance_before - amount - fee

**Cách 2:** Call API get transaction detail, lấy amount từ response

**Cách 3:** Parse từ UI transaction history

## Kỹ thuật test như thế nào. Define 1 test case full luồng

**Gherkin format:**

- Given (precondition)
- When (action)
- Then (expected result)

**Ví dụ:**

- Given user logged in as Maker
- When user create transaction with amount 1000000
- And submit transaction
- And login as Checker
- And approve transaction
- Then transaction status is SUCCESS
- And balance decreased by 1000000

## Khi expected result trong file test case và actual result khác nhau thì làm gì?

1. Recheck lại actual result có đúng không
2. Review lại requirement
3. Discuss với BA xem expected result có cần update
4. Nếu là bug thì log bug
5. Nếu requirement thay đổi thì update test case
6. Update script automation theo

# Trang 5 — Automation: Test Strategy

## Nhận bộ test case thì test strategy là gì?

1. Phân tích bộ TC (functional, regression, integration)
2. Prioritize (critical, high, medium, low)
3. Xác định scope auto vs manual
4. Chia phase test (smoke, sanity, full regression)
5. Estimate effort
6. Assign task
7. Setup environment
8. Define entry/exit criteria

## Smoke bộ 30k TC thì cứ thế thực hiện hay như thế nào?

Không chạy hết.

**Strategy:**

1. Chọn critical path (happy flow) — khoảng 5-10%
2. Cover tất cả modules chính
3. Prioritize theo business impact
4. Tạo smoke test suite riêng
5. Automate smoke test
6. Run smoke sau mỗi deployment

## Trong bộ test case do bên ngân hàng cung cấp, khi em review bộ tc đó làm sao đánh giá được bộ tc đó đã bao phủ hết các case?

Kiểm tra:

- Cover hết requirement chưa (traceability matrix)
- Có đủ positive/negative case
- Boundary value
- Integration test
- Các role/permission
- Test data đa dạng
- Edge case
- Performance/security test
- Gap analysis, report thiếu sót

# Trang 5 — Automation: Dự án và Kinh nghiệm

## Mô tả về dự án đang làm, vị trí module (về dự án ngân hàng)

- **Dự án:** Internet Banking cho một ngân hàng
- **Module:** Payment & Transfer (Thanh toán hóa đơn, chuyển tiền)
- **Vị trí:** Core module, integrate với nhiều service (Core banking, Bill payment gateway, SMS gateway)
- **Tech:** Java, Serenity BDD, Appium, Rest Assured

## Mô tả quy trình từ đầu dự án (từ bước review test case đến viết script,...)

1. Kickoff meeting
2. Nhận requirement, test case
3. Review với BA
4. Setup framework, environment
5. Define test data strategy
6. Write automation script theo sprint
7. Daily sync up
8. Code review
9. Run test, fix bug
10. Report progress
11. Deploy script to CI/CD
12. Maintenance

## Mô tả 1 luồng của module mình làm

Thanh toán hóa đơn:

1. Login
2. Chọn menu Payment
3. Nhập mã khách hàng
4. Hệ thống call API get bill info
5. Hiển thị số tiền
6. Maker confirm
7. Submit
8. Checker login
9. Search transaction
10. Approve
11. System call API thanh toán
12. Trừ tiền TK
13. Update status
14. Send notification

## Ngoài việc viết script thì em còn làm gì không?

- Review test case
- Tham gia daily meeting, grooming session
- Support member khác fix bug script
- Refactor code
- Update test report
- Sync với BA về requirement change
- Setup CI/CD pipeline
- Knowledge sharing
- Improve framework

## Cách xác định locator cho web, mobile nên bắt như thế nào để khi hệ thống có thay đổi về UI thì locator không bị chết?

Best practice:

1. Yêu cầu dev set unique ID (data-test-id)
2. Ưu tiên: ID > name > css > xpath
3. Tránh xpath tuyệt đối
4. Dùng xpath/css relative với parent-child
5. Avoid index
6. Centralize locator trong Page Object
7. Use dynamic locator với parameter

# Trang 7 — Automation (phần 3): Framework và Công nghệ

## Framework automation em đang sử dụng là gì? Mô tả cấu trúc

**Framework:** Serenity BDD + Cucumber + TestNG

**Cấu trúc:**

- src/test/java: Step definitions, runners
- src/main/java: Page objects, utils, models
- src/test/resources: Features, test data, config
- Design pattern: Page Object Model + Screenplay
- Report: Serenity HTML report

## Tại sao chọn framework đó?

Lý do:

- BDD approach, dễ hiểu cho non-tech
- Living documentation
- Rich report với screenshots
- Support parallel execution
- Integration tốt với CI/CD
- Community support mạnh
- Maintain dễ dàng

## Giải thích về Page Object Model?

**POM:** Design pattern tách biệt page structure và test logic

**Lợi ích:**

- Code reusability
- Easy maintenance
- Readable code

**Structure:**

- Page class chứa locators và methods
- Test class chỉ gọi methods
- Khi UI thay đổi chỉ sửa Page class

## So sánh xpath và css selector?

**CSS:**

- ✅ Nhanh hơn
- ✅ Syntax ngắn gọn
- ❌ Không traverse ngược lên parent

**XPath:**

- ✅ Powerful, traverse mọi hướng
- ✅ Support text(), contains()
- ❌ Chậm hơn CSS
- ❌ Syntax phức tạp hơn

**Best practice:** Ưu tiên CSS, dùng XPath khi cần traverse phức tạp

# Trang 8 — Automation (phần 3): CI/CD và Jenkins

## Em có kinh nghiệm setup Jenkins không? Mô tả quy trình

Có. Quy trình:

1. Install Jenkins và plugins (Git, Maven, Allure)
2. Tạo Jenkins job
3. Configure SCM (Git repository)
4. Build triggers (schedule, webhook)
5. Build steps (Maven clean test)
6. Post-build actions (publish report)
7. Email notification
8. Archive artifacts

## Làm thế nào để chạy test parallel trên Jenkins?

- **Cách 1:** TestNG parallel trong xml suite
- **Cách 2:** Jenkins Pipeline với parallel stages
- **Cách 3:** Maven Surefire plugin config

Example:

```xml
<parallel>methods</parallel>
<thread-count>5</thread-count>
```

## Khi test fail trên Jenkins em xử lý như thế nào?

1. Check console log
2. Download Serenity report
3. Xem screenshot/video
4. Reproduce locally
5. Debug
6. Fix bug (script hoặc report bug app)
7. Re-run
8. Update test case nếu cần
9. Commit fix

# Trang 8 — Automation (phần 3): Test Data Management

## Em quản lý test data như thế nào?

Approach:

- **Excel/CSV:** Cho data-driven testing
- **JSON:** API test data
- **Properties file:** Config, credentials
- **Database:** Query trực tiếp khi cần
- **Faker library:** Generate random data
- Data isolation cho parallel execution

## Làm thế nào để test với nhiều bộ data khác nhau?

Data-driven testing:

- Cucumber: Scenario Outline với Examples
- TestNG: @DataProvider
- Excel reader utility
- Loop qua các dataset

Example:

```java
@DataProvider
public Object[][] loginData() {
  return new Object[][] {{"user1","pass1"},{"user2","pass2"}};
}
```

# Trang 8 — Automation (phần 3): Xử lý tình huống khó

## Xử lý wait như thế nào cho hiệu quả?

**Tránh:** Thread.sleep() — hard coded

**Nên dùng:**

- **Implicit Wait:** Global timeout
- **Explicit Wait:** Chờ điều kiện cụ thể
- **Fluent Wait:** Custom polling interval

**Best practice:**

```java
WebDriverWait wait = new WebDriverWait(driver, 10);
wait.until(ExpectedConditions.elementToBeClickable(element));
```

## Xử lý dynamic element (loading, popup) như thế nào?

Solutions:

- Wait cho loading disappear
- Handle alert/popup trong @Before
- Synchronization với explicit wait
- Custom wait method
- Try-catch cho optional elements

Example: `wait.until(ExpectedConditions.invisibilityOfElementLocated(loading…` (bản gốc bị cắt)

## Làm gì khi element không clickable (bị che bởi element khác)?

Solutions:

1. Wait cho overlay biến mất
2. Scroll element vào view: JavascriptExecutor
3. Click bằng JS: `executeScript("arguments[0].click()", element)`
4. Actions class: moveToElement
5. Đợi animation complete

# Trang 9 — Automation (phần 3): Xử lý tình huống khó

## Xử lý StaleElementReferenceException?

**Nguyên nhân:** Element đã bị thay đổi/reload sau khi locate

**Giải pháp:**

- Re-locate element trước khi thao tác
- Dùng By locator thay vì WebElement
- Implement retry mechanism
- Refresh page object
- Wait cho page stable

# Trang 9 — Automation (phần 3): Mobile Testing (Appium)

## Em có kinh nghiệm mobile testing không? Framework gì?

Có. Appium + Java + TestNG

**Thiết lập:**

- Appium Server
- Desired Capabilities (platformName, deviceName, app path)
- Android SDK / Xcode
- Page Object cho mobile
- Support cả Android và iOS

## Khác biệt giữa mobile và web automation?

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

## Làm thế nào để test trên nhiều devices?

Solutions:

- Cloud platforms: BrowserStack, Sauce Labs
- Emulator/Simulator farm
- Real device farm
- Parallel execution với different capabilities
- Device configuration trong properties file

# Trang 9 — Automation (phần 3): API Testing

## Em test API bằng tool/framework gì?

**Tools:**

- **Rest Assured:** Java library cho API automation
- **Postman:** Manual testing, collection runner
- **Serenity Rest:** Integration với Serenity framework

**Test gì:**

- Status code
- Response body validation
- Response time
- Header validation
- JSON schema validation

## Viết 1 API test case mẫu với Rest Assured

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

## Làm thế nào để validate JSON response?

Methods:

- JsonPath để extract value
- Hamcrest matchers
- JSON Schema validation
- POJO mapping

Example:

```java
String status = response.jsonPath().getString("data.status");
Assert.assertEquals(status, "APPROVED");
```

# Trang 10 — Automation (phần 3): Reporting và Logging

## Em sử dụng report gì? Customize như thế nào?

**Report:**

- **Serenity:** Default rich HTML report
- **Extent Report:** Customize với charts
- **Allure:** Beautiful report, CI/CD friendly

**Customize:**

- Add screenshots on failure
- Custom test metadata
- Embed logs
- Execution summary
- Trend analysis

## Làm thế nào để capture screenshot khi fail?

Approach:

- @AfterMethod trong TestNG
- Serenity auto capture
- EventFiringWebDriver listener

Example:

```java
if (result.getStatus() == ITestResult.FAILURE) {
  File screenshot = ((TakesScreenshot) driver).getScreenshotAs(OutputType.FILE);
  FileUtils.copyFile(screenshot, new File(path));
}
```

## Logging strategy trong automation?

**Framework:** Log4j / SLF4J

**Log levels:** INFO, DEBUG, ERROR, WARN

**Best practice:**

- Log before/after mỗi action
- Log test data
- Log API request/response
- Separate log file per test
- Include timestamp, thread ID
- Archive old logs

# Trang 10 — Soft Skills: Làm việc nhóm và Giao tiếp

## Khi phát hiện bug critical gần deadline em xử lý như thế nào?

Quy trình:

1. Report bug ngay lập tức với priority cao
2. Thông báo cho PM/Team Lead
3. Provide evidence (screenshot, video, logs)
4. Đề xuất workaround nếu có
5. Discuss impact và risk
6. Follow up việc fix
7. Retest thoroughly sau khi fix

## Em conflict với dev về bug như thế nào?

Approach:

- Giữ thái độ professional, tập trung vào issue
- Cung cấp evidence rõ ràng (steps, screenshots, logs)
- Reproduce lại trước mặt dev nếu cần
- Listen to dev's perspective
- Escalate cho lead nếu không resolve được
- Document tất cả discussion
- Focus on quality, not personal

## Làm thế nào để estimate thời gian testing?

**Factors:**

- Complexity của feature
- Số lượng test cases
- Test data preparation time
- Environment setup
- Regression scope
- Risk level
- Team capacity

**Buffer:** Thêm 20-30% cho unexpected issues

# Trang 11 — Soft Skills: Quản lý thời gian và Ưu tiên công việc

## Khi có nhiều task cùng lúc, em ưu tiên như thế nào?

**Criteria:**

- Priority: Critical bugs trước
- Deadline: Task gấp trước
- Impact: Ảnh hưởng nhiều user trước
- Dependencies: Task blocking khác trước
- Effort: Quick wins nếu priority bằng nhau

**Communication:** Inform lead về workload, ask for support nếu cần

## Em xử lý thế nào khi không đủ thời gian test hết?

Risk-based testing:

- Focus vào critical features
- Priority high/medium test cases trước
- Smoke test cho low priority features
- Communicate risk cho stakeholders
- Document untested areas
- Propose timeline extension nếu cần
- Leverage automation cho regression

## Em có bao giờ miss deadline không? Xử lý như thế nào?

**Prevention:**

- Estimate realistically với buffer
- Track progress daily
- Raise flag sớm khi thấy risk
- Ask for help khi cần

**If happened:**

- Inform stakeholders sớm nhất
- Explain root cause
- Propose solution/revised timeline
- Learn lesson, improve estimation

# Trang 11 — Bổ sung: Manual Testing chuyên sâu

## Khi thấy bug em có log bug luôn không?

**Process:** Reproduce lại 2-3 lần để confirm, capture evidence (screenshot, video, logs), check xem có phải do môi trường/data test không, log bug với đầy đủ thông tin: Steps, Expected, Actual, Evidence, Severity, assign cho dev phù hợp, follow up cho đến khi resolved.

## Khi có deadline gấp thì em sẽ chọn những case nào để auto?

**Priority automation:** Critical happy path flow, regression test cases thường xuyên chạy, cases stable ít thay đổi, cases high effort khi test manual, data-driven test cases.

**Không auto:** New features chưa stable, UI frequent changes, cases phức tạp low ROI.

## Khi sửa 1 feature thì em chọn những case nào để test regression?

**Regression scope:** Full test của feature bị sửa, related features có dependency, integration points với modules khác, critical business flows liên quan, previous bug areas, risk-based — focus high priority flows.

**Optimize:** Leverage automation cho regression suite.

## Test API không, làm sao để biết thông tin hiển thị với 1 giao dịch là chính xác?

**Verification layers:**

1. API Response — validate JSON structure, data type, business logic
2. Database — query DB check data lưu đúng
3. UI — verify data hiển thị match với DB/API
4. Log — check application log
5. Compare API response vs DB vs UI display

**Tools:** Postman, SQL query, browser DevTools

## Đẩy duyệt theo lô thành công thì em verify những gì?

**Verification points:** Status của từng giao dịch trong lô SUCCESS/FAILED, số lượng giao dịch Sent vs Processed vs Success, số dư account trước/sau cho từng transaction, transaction log/history đầy đủ, notification/email gửi đúng, report summary chính xác, database records cho từng GD, audit trail.

## Trong bộ test case thì em thực hiện những case unexpected và case normalize kiểu gì?

**Normalize cases (Positive):** Happy path với valid data, standard business flows, expected user behavior.

**Unexpected cases (Negative):** Invalid input (wrong format, out of range), boundary values, special characters / SQL injection, missing required fields, unauthorized access, network issues / timeout, concurrent actions.

**Coverage:** Apply các kỹ thuật test design.

## Khi bắt một locator ví dụ chúng có dùng chung một thẻ thì em sẽ xử lý thế nào để không bị duplicate locator?

**Solutions:**

1. Use unique attributes: ID, name, data-testid
2. Combine multiple attributes: xpath with multiple conditions
3. Use parent-child relationship: locate parent then find child
4. Index as last resort: `(//button)[2]`
5. Text content: contains text for differentiation
6. CSS nth-child
7. Custom attributes: request dev add test-id

**Best practice:** Ask dev to add unique identifiers

# Trang 12 — Bổ sung: Manual Testing chuyên sâu

## Module thanh toán hóa đơn và nạp tiền thì em sẽ kiểm soát dữ liệu dịch vụ của từng mã khách hàng kiểu gì?

**Data management:** Maintain test data matrix Mã KH – Dịch vụ available, prepare master data cho từng scenario, setup reference data trong DB test, document mapping rules, use data-driven approach, verify service validation logic.

**Example:** Customer 01 → Services [Electric, Water]. Test valid services vs invalid services.

## Module cần sự can thiệp của bên dịch vụ thứ 3 thì em sẽ check giao dịch thành công kiểu gì?

**Verification approach:**

1. API Response — check status từ third-party
2. Callback/Webhook — verify notification nhận được
3. Database — check transaction status updated
4. Account balance — verify số tiền đã trừ
5. Transaction log — check log entries
6. UI status — verify display correct status
7. Reconciliation — match với third-party report

**Tools:** API testing, DB query, log monitoring

## Em lấy mã hóa đơn vừa thanh toán kiểu gì khi mà account có nhiều người cùng truy cập?

**Solutions:**

1. Unique identifier — generate unique reference per test
2. Timestamp — filter by creation time
3. User/Session ID — query by current user session
4. Test data isolation — mỗi user/thread dùng data riêng
5. Order by — query latest transaction DESC LIMIT 1
6. Custom marker — add unique note/description field

**Best practice:** Parallel test data management

## Em check số dư trước khi thanh toán và sau khi thanh toán thành công kiểu gì?

**Process:**

1. Get balance before — API call hoặc query DB
2. Store value — save vào variable
3. Execute transaction — perform payment
4. Get balance after — API/DB query lại
5. Calculate — Expected = Before - Amount - Fee
6. Verify — Assert Actual = Expected

```java
balanceBefore = getBalance(accountId);
executePayment(amount);
balanceAfter = getBalance(accountId);
assertEquals(balanceAfter, balanceBefore - amount - fee);
```

## Test Data Migration — test những case gì?

**Test cases:** Data completeness (all records migrated), data accuracy (values match source), data format (correct format in target), data mapping (logic map đúng), referential integrity (FK relationships), data transformation (complex logic), performance (migration time acceptable), rollback (ability to revert), incremental migration, error handling và logging.

## Làm sao để biết dữ liệu migrate đúng và đủ?

**Verification methods:**

1. Record count — compare source vs target
2. Data sampling — check random records
3. Checksum — hash comparison
4. SQL queries — compare aggregations (SUM, COUNT, AVG)
5. Business rules — validate logic
6. Key fields — match critical data
7. Reconciliation report — auto compare tool
8. NULL values — check mandatory fields

**Tools:** ETL testing tools, SQL scripts

## Ngoài test map data 1:1 thì nói về logic map phức tạp hơn?

**Complex mapping scenarios:** Many-to-One (multiple source → 1 target record), One-to-Many (1 source → multiple target records), conditional mapping (based on business rules), data transformation (format/type conversion), lookup tables (reference data mapping), derived fields (calculate from multiple sources), default values (when source is NULL).

**Test:** Verify logic, edge cases, data integrity.

## Setup job migrate như thế nào?

**Setup process:** Prepare source và target environment, configure connection strings, create mapping configuration file, setup job scheduler (Cron / ETL tool), configure logging và monitoring, setup error handling mechanism, prepare rollback plan, test trên non-prod environment, performance tuning, execute migration, post-migration validation.

## Có mấy phương thức API. Liệt kê. So sánh POST và PATCH

**HTTP Methods:** GET (retrieve data), POST (create new resource), PUT (update entire resource), PATCH (partial update), DELETE (delete resource), HEAD (like GET but no body), OPTIONS (allowed methods).

**POST vs PATCH:**

| | POST | PATCH |
|---|---|---|
| Purpose | Create new | Partial update |
| Body | Full object | Only changed fields |
| Status | 201 Created | 200 OK |
| URL | /api/users | /api/users/123 |

POST không idempotent, PATCH thường không idempotent.

## Khi test API cần test những gì?

**API Testing checklist:**

1. Functionality — correct response for valid request, error handling, business logic
2. Status Codes — 200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 404 Not Found, 500 Server Error
3. Response — JSON/XML structure, data types, required fields, schema validation
4. Headers — Content-Type, Authorization, custom headers
5. Performance — response time threshold, timeout handling
6. Security — authentication, authorization, input sanitization
7. Data Integrity — database validation, data consistency
8. Edge Cases — boundary values, null/empty values, special characters

## Làm sao biết 1 API trả ra có đúng không? Làm sao biết DB có lưu đúng không?

**API Response validation:** Status code (assert 200/201), response body (JsonPath extraction), field validation (data type check), schema (JSON schema validation), business logic (calculate expected value), compare with input (request vs response).

**Database validation:** Query DB (executeQuery), compare API response vs DB record (all fields match, data types correct, timestamps reasonable), assertions (assertEquals for each field).

**Best practice:** Test at multiple layers (API, DB, UI), automate DB validation, use transaction isolation.

# Trang 13 — Bổ sung: Automation Testing chuyên sâu

## Xử lý điền 1 list textbox như thế nào?

*(Bản gốc bị cắt mép phải — chỉ chép phần đọc được.)*

- **Approach 1 — Loop through list:** `List<WebElement> textboxes = driver.findElements(By.xpath("//input[@typ…` … `textboxes.get(i).sendKeys(testData.get(i));`
- **Approach 2 — Data-driven:** Read from Excel/JSON array …
- … wait before input.

**Best practice:** Reusable method với List<String> parameter

## Verify 1 màn đẩy duyệt thành công gồm gì?

*(Bản gốc bị cắt mép phải.)*

**Verification points:** Success message displayed, status badge/icon Approved, transaction list updated, … name displayed, history/audit trail logged, enable/disable buttons correctly, balance updated if applicab… … correct value.

## 1 dòng ví dụ: "Giao dịch thành công với mã ABC", lấy mỗi mã kiểu gì?

*(Bản gốc bị cắt mép phải.)*

- **Solution 1 — Regex:** `String text = element.getText(); Pattern pattern = Pattern.compile("mã\\s+(\\w+)");` … `code = matcher.group(1);`
- **Solution 2 — Split:** `String code = text.split("mã ")[1].trim();`
- **Solution 3:** Substring …

## Cấu trúc source code như thế nào?

**Framework structure:**

- src/main/java với pages (Page Objects), models (Data models), utils (Helpers, Utils…)
- … tests (Test classes), steps (Step definitions BDD), runners (Test runners)
- src/test/resources với features …
- … level pom.xml và serenity.properties

**Pattern:** Page Object Model + BDD

## Em có viết hàm mới không?

*(Bản gốc bị cắt mép phải.)*

**Examples của custom methods:** 1. Wait utility — custom wait với retry logic, 2. Data generator — generate ran…, … helper — reusable API calls, 5. Screenshot — capture on failure, 6. File handler — read/write Excel, JSON, 7. Da… logic validation.

**Reusability:** Create base class với common methods

## Trong bộ test case do ngân hàng cung cấp, khi review bộ TC đó làm sao đánh giá được bộ TC đó đã bao phủ hết các case?

*(Bản gốc bị cắt mép phải.)*

**Review criteria:** 1. Requirement coverage — map TC vs requirements, 2. Test techniques — apply EP, BVA, Dec…, … all rules tested, 5. Integration points — E2E flows, 6. Edge cases — boundary, special scenarios, 7. Security — Au… … sets.

**Tools:** Traceability matrix, gap analysis.

**Feedback:** Highlight missing scenarios

## Quy trình từ đầu dự án - từ review test case đến viết script auto?

*(Bản gốc bị cắt mép phải.)*

**Automation process:** 1. Requirement analysis — understand business logic, 2. Test case review — assess aut…, … structure, 4. Environment setup — tools, drivers, dependencies, 5. Test data preparation — create test data se…, … test scripts, 8. Local execution — debug và fix issues, 9. Code review — peer review, 10. Integration CI/CD pip…, … 13. Maintenance — update scripts.

## Cách tìm xPath (cả web và mobile)?

*(Bản gốc bị cắt mép phải.)*

- **Web:** Browser DevTools (F12) → Elements → Right-click → Copy XPath, ChroPath extension, manual `//tagname[@…`
- **Android:** Appium Inspector, UIAutomatorViewer
- **iOS:** Appium Inspector, Xcode Inspector, AccessibilityId (p…
- … UIAutomator `new UiSelector().text("Login")`

**Tips:** Avoid absolute path, use relative stable attributes

## Khi code cho iOS ngoài bắt xPath ra thì còn có thể bắt theo cách nào?

*(Bản gốc bị cắt mép phải.)*

**iOS locator strategies:**

1. AccessibilityId — most stable: `driver.findElement(MobileBy.AccessibilityId("loginB…`
2. … `MobileBy.iOSClassChain("**/XCUIElementTypeButton[`label == 'Login'`]")`
3. iOSNsPredicate — `MobileBy…`
4. … `driver.findElement(By.name("loginButton"))`
5. XPath — last resort

**Priority:** AccessibilityId → iOSClassCh…

## Switch web sang mobile cần khai báo như thế nào?

*(Bản gốc bị cắt mép phải.)*

**Configuration changes:**

1. Desired Capabilities: `DesiredCapabilities caps = new DesiredCapabilities();` … `caps.setCapability("deviceName", "emulator-5554"); caps.setCapability("app", "/path/to/app.apk");` … `AndroidDriver driver = new AndroidDriver(new URL("http://localhost:4723/wd/hub"), caps);`
2. Driver typ…
3. … mobile-specific locators
4. Actions — TouchAction cho gestures
5. Context Switch — NATIVE_APP / WEBVIEW

## Làm thế nào để biết số tiền đã bị trừ khi duyệt thành công 1 giao dịch?

*(Bản gốc bị cắt mép phải.)*

**Verification approach:** 1. Get balance before approval: `double balanceBefore = getAccountBalance(acco…` … `double amount = getTransactionAmount(transactionId);` 4. Get balance after approval: `double balanceAft…` … `assertEquals(balanceAfter, balanceBefore - amount);`

**Methods:** Query từ database, call API get balance, P…

## Chạy auto song song mấy thread?

*(Bản gốc bị cắt mép phải.)*

**Configuration:** Depends on machine resource, test data availability.

**Typical:** 3-5 threads cho local, 10-20 c… … `count="5">` … **Maven:** `mvn clean verify -Dparallel.tests=5`

**Consider:** Test data isolation, shared resources, … gradually.

# Trang 14 — Bổ sung: Automation Testing chuyên sâu

## Khi chạy song song có bất cập gì, giải pháp là gì?

*(Bản gốc bị cắt mép phải.)*

**Issues:**

1. Test data conflict — multiple threads dùng chung data — Solution: data isolation, unique data per th…
2. … Synchronize, ThreadLocal
3. Race condition — Solution: proper wait strategies
4. Report collision — Solutio…
5. … Solution: optimize thread count

**Implementation:** ThreadLocal for WebDriver, unique test data generator, …

## Khi nhận bộ test case làm sao để đánh giá các case có thể auto và không auto?

*(Bản gốc bị cắt mép phải.)*

**CÓ THỂ AUTO:** Repetitive tests, regression test suite, data-driven tests, stable functionality, clear expec… … tests.

**KHÔNG NÊN AUTO:** Unstable features (frequent changes), complex UI validation (visual), explorato… … effort, ad-hoc testing.

**Assessment:** ROI = (Benefit / Cost) × Reusability

## Nhận bộ test case thì test strategy là gì?

*(Bản gốc bị cắt mép phải.)*

**Strategy:** 1. Analysis — review requirements và test cases, 2. Categorization — group by priority, module, 3. S… … for regression, 5. Automation — select automatable cases, 6. Risk-based — prioritize high-risk areas, 7. Execu… … tasks, 9. Timeline — estimate effort, 10. Tools — select testing tools.

**Deliverable:** Test strategy document

## Smoke bộ 30k TC thì cứ thế thực hiện hay như thế nào?

*(Bản gốc bị cắt mép phải.)*

**KHÔNG** execute hết 30k TC cho smoke test!

**Smoke test strategy:** 1. Identify critical paths — 5-10% của tota… … Build stability check, 4. Estimate ~300-500 TCs for smoke, 5. Execution time 1-2 hours max, 6. Block crit… … regression phase, prioritize based on risk, parallel execution to save time.

**Goal:** Fast feedback, not compre…

## Framework đang làm là gì, công ty chọn hay khách hàng chọn. Bạn có đóng góp gì cho framework của khách hàng?

*(Bản gốc bị cắt mép phải.)*

**Answer:** Framework hiện tại Serenity BDD + Selenium + Appium + RestAssured.

**Ai chọn:** Company/Client …

**Đóng góp:** … Enhance reporting — custom report templates, 2. Utility classes — Date, String, File handlers, 3. Test data man…, … explicit waits, 5. Error handling — try-catch wrappers, 6. Logging mechanism — Log4j integration, 7. CI/CD int…, … enforcement, 9. Documentation — framework guide, 10. Training — onboard new members.

**Impact:** Improve s…

## Khi expected result trong file test case và actual result khác nhau thì làm gì? (phân tích chi tiết)

*(Bản gốc bị cắt mép phải.)*

**Analysis process:** 1. Verify test case — is expected result correct? 2. Check test data — using correct data? 3… … issue? 5. Bug or not — if bug log defect, if TC outdated update TC, if requirement change clarify with BA … update TC or log bug, 8. Re-test after resolution.

**Key:** Don't assume → Investigate → Clarify → Act

## Cấu trúc của API, gồm những thuộc tính gì, define các case API cho 1 feature?

*(Bản gốc bị cắt mép phải.)*

**API structure:** 1. Endpoint — URL path, 2. Method — GET, POST, PUT, DELETE, PATCH, 3. Headers — Authorization … Parameters `?param=value`, 6. Response — status code, body, headers.

**Test cases cho 1 feature:** 1. Positive V… … Authentication — missing/invalid token 401, 4. Authorization — no permission 403, 5. Not found — invalid ID 404 … values, 8. Performance — response time threshold, 9. Data integrity — DB verification, 10. Schema validation.

## Các hàm API trong Serenity lấy từ thư viện nào?

*(Bản gốc bị cắt mép phải.)*

**Libraries:**

1. Serenity Rest — built on Rest Assured: `import net.serenitybdd.rest.SerenityRest;`
2. Rest Assur… `import io.restassured.response.Response;`
3. Hamcrest — matchers for assertions: `import static org.hamcrest.Matchers.*;`

**Usage:** `SerenityRest.given().contentType(ContentType.JSON).body(request).w…` … `equalTo("SUCCESS"));`

**Advantage:** Serenity auto-generates API test reports

## API là gì?

*(Bản gốc bị cắt mép phải.)*

**Definition:** API (Application Programming Interface) là tập hợp các quy tắc cho phép các ứng dụng giao t… … implementation details, reusability.

**Types:** REST API (phổ biến nhất), SOAP API, GraphQL.

**Components:** R… … Endpoint URL path.

**Testing focus:** Functionality, Performance, Security, Reliability

## Run test ở Serenity dùng câu lệnh gì, sao phải dùng Maven để run?

*(Bản gốc bị cắt mép phải.)*

**Commands:** 1. Maven: `mvn clean verify`, `mvn test -Dcucumber.options="--tags @smoke"`. 2. Direct TestN…

**Maven:** 1. Dependency management — auto download libs, 2. Build lifecycle — clean, compile, test, verify, repor… … Configuration — serenity.properties, pom.xml, 5. CI/CD integration — standard build tool, 6. Plugins — Serenity M… … environments.

**Alternative:** Gradle (`gradle clean test aggregate`)

## Setup và run test qua CI/CD như nào?

*(Bản gốc bị cắt mép phải.)*

**CI/CD setup (Jenkins example):** 1. Source control — push code to Git, 2. Jenkins job — Poll SCM / Webhook t… … target/site/serenity, publish HTML report, 3. Schedule — Cron expression (nightly build), 4. Parallel executio… … 6. Environment — Selenium Grid / Docker.

**Pipeline script:** pipeline stages Checkout, Test (`sh mvn clean verif…`

## Config mobile cần những thông tin gì, những tool, platform nào cần có?

*(Bản gốc bị cắt mép phải.)*

**Configuration info:** platformName (Android/iOS), platformVersion (11.0, 12.0), deviceName (Emulator/Device n…), … com.example.app, appActivity (Android) MainActivity, bundleId (iOS) com.example.app, automationNam…, noReset true/false.

**Tools needed:** Appium Server — core automation server, Appium Desktop/Inspector — elem…, … Simulator (Mac only), Java JDK — runtime, Node.js — for Appium.

**Platform requirements:** Android SDK, Platfo…

# Trang 15 — Bổ sung: Automation Testing chuyên sâu

## Define test case cho 1 case số dư tối thiểu?

*(Bản gốc bị cắt mép phải.)*

**Feature:** Maintain minimum balance requirement.

**Test cases:** 1. Valid — above minimum: Balance = Min + 100 … Transaction SUCCESS, 3. Invalid — below minimum: Balance = Min - 1, Transaction FAIL, Error: Insufficient ba… … SUCCESS, Transaction amount = Balance - Min + 1 → FAIL, 5. Multiple transactions — T1 OK, T2 causes below … rule changes, 7. Different account types — Savings, Current có minimum khác nhau.

**Technique:** Boundary Value …

## Kỹ thuật test như thế nào. Define 1 test case full luồng (Bill Payment)?

*(Bản gốc bị cắt mép phải.)*

**Kỹ thuật áp dụng:** Equivalence Partitioning cho input groups, Boundary Value Analysis cho min/max valu… … workflow.

**Full flow test case — Bill Payment:**

- **Precondition:** Maker logged in, sufficient balance.
- **Steps:** 1. Nav… … customer code valid, 4. Input amount within limit, 5. Validate info displayed, 6. Submit for approval, 7. Log… … details, 10. Approve transaction, 11. Check status updated SUCCESS.
- **Expected:** Balance deducted correc… … sent. Verify UI, DB, API balance.

# Trang 15 — Bổ sung: Java & OOP Fundamentals

## OOP là gì, có các tính chất nào, cho ví dụ từng tính chất?

**OOP:** Object-Oriented Programming — lập trình hướng đối tượng.

**4 tính chất:**

1. **Encapsulation (Đóng gói):** Che giấu data, chỉ expose qua methods. Example: `private String password; public getPassword()`
2. **Inheritance (Kế thừa):** Class con kế thừa class cha. Example: `class AndroidDriver extends AppiumDriver`
3. **Polymorphism (Đa hình):** Một method nhiều implementations. Example: `@Override click()` method in each page
4. **Abstraction (Trừu tượng):** Ẩn implementation, chỉ show essentials. Example: `interface WebDriver`, `abstract class BasePage`

## Nếu class cha có hàm private, class con vẫn muốn gọi ra thì làm thế nào?

**Answer:** KHÔNG THỂ truy cập trực tiếp private method của parent class.

**Solutions:**

1. Change to protected — cho phép child class access
2. Public getter — parent cung cấp public method
3. Reflection (not recommended):

```java
Method method = ParentClass.class.getDeclaredMethod("methodName");
method.setAccessible(true);
method.invoke(objectInstance);
```

**Best practice:** Use protected hoặc public method.

**Reason:** Private = internal implementation, không nên expose.

## TestNG và JUnit thì giống và khác nhau thế nào?

**Giống nhau:** Both are testing frameworks, annotations @Test @Before @After, assertions, test execution.

**Khác nhau:**

- TestNG có dependency test (dependsOnMethods), JUnit không
- TestNG có parallel execution built-in, JUnit limited
- TestNG có grouping @Test(groups), JUnit có @Category
- TestNG có parametrization @DataProvider, JUnit có @ParameterizedTest
- TestNG có rich HTML report, JUnit basic
- TestNG dùng @BeforeMethod, JUnit dùng @BeforeEach

**Preference:** TestNG cho automation testing vì features phong phú hơn.

## String và StringBuilder khác gì nhau như nào?

**String:** Immutable (không thay đổi được), mỗi thay đổi tạo object mới, thread-safe, chậm khi concat nhiều lần. Example: `String s = "Hello"; s = s + " World";` → new object created.

**StringBuilder:** Mutable (thay đổi được), modify trên cùng 1 object, NOT thread-safe, nhanh cho multiple concatenations. Example: `StringBuilder sb = new StringBuilder("Hello"); sb.append(" World");` → same object modified.

**When to use:** String cho immutable data, few changes; StringBuilder cho multiple string operations, loops.

## Map, HashMap, Collection Interface, phân biệt

**Collection Interface:** Root interface của Java Collection Framework, subinterfaces List, Set, Queue.

**Map Interface:** KHÔNG extends Collection, key-value pairs, implementations HashMap, TreeMap, LinkedHashMap.

**HashMap:** Implementation của Map, no order guarantee, allow null key (one) and null values, fast O(1) for get/put, NOT thread-safe.

**Comparison:**

| | Order | Null key | Performance |
|---|---|---|---|
| HashMap | No order | Yes | O(1) |
| TreeMap | Sorted by key | No | O(log n) |
| LinkedHashMap | Insertion order | Yes | O(1) |

**Usage:** `Map<String, String> testData = new HashMap<>(); testData.put("username", "testuser");`

## Các phạm vi truy cập trong Java: Private, Protected, Public, Default. Phân biệt chúng

**Access Modifiers:**

| | Same Class | Same Package | Subclass | Other Package |
|---|---|---|---|---|
| private | Yes | No | No | No |
| default | Yes | Yes | No | No |
| protected | Yes | Yes | Yes | No |
| public | Yes | Yes | Yes | Yes |

**Examples:** private: `private String password;` (chỉ trong class), default: `String username;` (trong package), protected: `protected void setUp();` (cho subclass), public: `public void login();` (mọi nơi).

**Best practice:** Variables private; methods public (API), protected (inheritance), private (internal); classes public hoặc default.

# Trang 16 — Bổ sung: Platform & Tools

## Cách xác định locator cho web, mobile nên bắt như thế nào để khi hệ thống có thay đổi về UI thì locator không bị chết? (chi tiết)

**Best practices:**

1. Priority order: ID (best, most stable), Name, CSS Selector, XPath (last resort)
2. Avoid: Absolute XPath `/html/body/div[1]/div[2]`, index-based `(//button)[3]`, text-based (có thể thay đổi)
3. Prefer: Unique attributes data-testid, aria-label; relative XPath `//button[@id='submit']`; CSS với stable class `.login-button`
4. Mobile specific: AccessibilityId (iOS/Android), resource-id (Android), contains for partial match
5. Framework approach: Centralize locators in Page Objects, use By objects not String, add comments explaining locator logic

**Example:** `By loginButton = By.cssSelector("button[data-testid='login-btn']");`

## Dự án dùng platform gì, em có biết gì về nó không?

**Example answer:** Dự án sử dụng Serenity BDD framework.

**Về Serenity BDD:** Open-source BDD framework, built on Selenium, RestAssured, Appium, Screenplay pattern support, rich HTML reporting với screenshots, integration với Cucumber (BDD), parallel execution support, CI/CD friendly.

**Key features sử dụng:** Page Object Model, Cucumber feature files (Gherkin), step definitions, automatic reporting, screenshot capture on failure, test data management, multiple platform support (Web, Mobile, API).

**Advantages:** Living documentation, detailed execution reports, easy maintenance, good community support.

## Test Front-end rồi, thế test Back-end như thế nào?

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

## Các framework bạn biết? Tại sao lại dùng: Serenity, Selenium, Appium, RestAssured?

**Frameworks known:**

- Test Automation: Selenium WebDriver (Web), Appium (Mobile), Serenity BDD (Wrapper), Cypress, Playwright
- API: RestAssured (Java), Postman, Karate
- BDD: Cucumber, Serenity BDD
- Unit Test: JUnit, TestNG

**Why chose current stack:**

- Serenity BDD — rich reporting, BDD support, integrates all tools
- Selenium — industry standard for web, stable, large community
- Appium — cross-platform mobile (iOS + Android), WebDriver protocol
- RestAssured — easy API testing in Java, readable syntax, good assertion

**Alternative considered:** Cypress (web only), Karate (unified framework).

**Decision factors:** Client requirement, team skill, project needs.

## Quy trình automation test khi bắt đầu trong dự án (chi tiết)

**Process:**

1. Kick-off — understanding requirements, scope, timeline
2. Framework selection — choose based on project needs
3. Environment setup — install tools, configure environments
4. Framework structure — design POM, utilities, config
5. Test case review — identify automatable cases
6. Test data preparation — create master test data
7. Development — write page objects, step definitions, tests
8. Unit testing — test individual components
9. Integration — execute end-to-end flows
10. CI/CD setup — Jenkins pipeline configuration
11. Execution — smoke, regression runs
12. Reporting — generate, share reports
13. Maintenance — update scripts, fix failures
14. Handover — documentation, knowledge transfer

## Làm sao biết 1 API trả ra có đúng không? Làm sao biết DB có lưu đúng không? (kèm code)

**API Response validation:**

1. Status code — assert 200/201
2. Response body — JsonPath extraction, field validation, data type check
3. Schema — JSON schema validation
4. Business logic — calculate expected value
5. Compare with input — request vs response

**Database validation:**

1. Query DB:

```java
String query = "SELECT * FROM transactions WHERE id = '" + transId + "'";
ResultSet rs = executeQuery(query);
```

2. Compare API response vs DB record — all fields match, data types correct, timestamps reasonable
3. Assertions:

```java
assertEquals(apiResponse.getString("status"), rs.getString("status"));
assertEquals(apiResponse.getDouble("amount"), rs.getDouble("amount"));
```

**Best practice:** Test at multiple layers (API, DB, UI), automate DB validation in test scripts, use transaction isolation for test data.

# Trang 16 — Bổ sung: Dự án & Nghiệp vụ

## Miêu tả dự án gần nhất của bạn, làm về cái gì, làm auto hay cả manual, làm những platform nào?

*(Bản gốc bị cắt mép phải.)*

**Example structure:** Dự án Internet Banking cho một ngân hàng.

- **Domain:** Banking, Core Banking System
- **Vai trò:** Tester
- **Scope:** Manual Testing (design test cases, execute, log bugs), Automation Testing (script developme…)
- **Platform:** Web (Chrome, Firefox), Mobile (Android, iOS), API
- **Module phụ trách:** Payment, Fund Transfer, Bill Payment
- **Responsibilities:** Review requirements và test cases từ ngân hàng, design additional test scenarios, D… scripts (Serenity BDD), execute test rounds (Smoke, Sanity, Regression), API testing với RestAssured, Mobi…, bug tracking, reporting, test data management
- **Achievements:** Automated X% of test cases, reduced reg… days to Z hours, detected N critical bugs before production

# Trang 17 — Bổ sung: Dự án & Nghiệp vụ

## Miêu tả 1 luồng chính trong module của bạn

*(Bản gốc bị cắt mép phải.)*

**Example Bill Payment Flow — Actors:** Maker, Checker.

**Flow:** 1. Maker login — authenticate vào system, 2. Sele… type (Electric/Water/Internet), 3. Input info — customer code, bill number, amount, 4. Validate — check custom… bill status (unpaid), check account balance sufficient, 5. Save draft — option to save for later, 6. Submit — sen… … Checker login — view pending transactions, 8. Review details — verify all information, 9. Approve/Reject — if ap… API, if reject return to maker, 10. Process payment — deduct from account, update transaction status, gener… … Notification — send to maker, 12. Audit log — record all actions.

**Test focus:** Validation, API integration, balance, … transitions.

## Ví dụ verify tại tk maker xong qua verify tk checker là xong, có cần phải verify ở đâu nữa không?

*(Bản gốc bị cắt mép phải.)*

Không chỉ verify ở Maker/Checker UI!

**Additional verification points:** 1. Database — transaction record cre… correctly, timestamp recorded, 2. Account Balance — query balance table, verify deduction correct, 3. Core… check transaction in core system, balance synchronized, 4. Audit Trail — all actions logged, user info record… … payment confirmation from provider, reconciliation report, 6. Notification — Email/SMS sent, content correc… … appears in reports, summary statistics updated.

**Why important:** UI có thể hiển thị sai, phải verify ở source system.

## Các framework là bạn tự học ah, nếu phải học framework mới thì bạn có oke không?

*(Bản gốc bị cắt mép phải.)*

**Answer:** Có, em tự học các framework.

**Learning approach:** 1. Official documentation — đọc docs, 2. Online c… Pluralsight, 3. Practice projects — hands-on coding, 4. Community — forums, Stack Overflow, 5. Code review … and error — experiment and learn.

**Nếu học framework mới:** Hoàn toàn OK! Em sẵn sàng học framework mớ… core concepts, compare with known frameworks, hands-on practice, build sample project, apply to rea… when needed.

**Examples:** Đã tự học Serenity, Appium, RestAssured.

**Attitude:** Technology changes fast, con… essential.

## Dự án chỉ auto trên UI ah, bạn có kinh nghiệm test auto API không?

*(Bản gốc bị cắt mép phải.)*

**Answer:** Không chỉ UI, có cả API automation.

**API Automation experience:** Framework RestAssured với Se…, functional, performance, security; coverage CRUD operations, authentication, error handling; validation S… body, schema validation, performance thresholds; integration DB validation, UI–API correlation; reporting S… reports.

**Example:** `given().header("Authorization", token).contentType(ContentType.JSON).body(requestBody).when().post("/api/payment").then().statusC…` … `equalTo("SUCCESS")).time(lessThan(2000L));`

**Benefits:** Faster than UI tests, more stable, better coverage …

## Dự án auto Mobile đang làm cần sử dụng những tool, framework nào?

*(Bản gốc bị cắt mép phải.)*

**Tools & Framework:**

- **Core:** Appium — cross-platform automation, Serenity BDD — test framework và reporting, … language, TestNG — test runner
- **Mobile specific:** Android Studio, Android SDK, Emulator, Xcode, iOS Simulat… … Desktop Inspector for locators, UIAutomatorViewer (Android), Node.js — Appium dependency
- **Additional:** M… version control, Jenkins CI/CD, BrowserStack/Sauce Labs — cloud devices
- **Configuration:** Desired Capabil… … Object Model for structure, test data Excel/JSON files
- **Execution:** Local devices, real devices/emulators, … device coverage

## Dự án đang làm build theo mô hình nào, miêu tả về cách tổ chức source code?

*(Bản gốc bị cắt mép phải.)*

**Build model:** Maven project với Page Object Model + BDD pattern.

**Source code organization:**

- src/main/jav… Objects cho UI elements and actions), models (Data models, POJOs), utils (Helper classes DB, API, File ha…), … (Configuration readers), constants (Static values)
- src/test/java chứa tests (Test classes), steps (BDD ste…), … (TestNG/Cucumber runners)
- src/test/resources chứa features (Gherkin feature files), testdata (Excel, JSO…), … (properties)
- Root: pom.xml (dependencies, plugins), serenity.properties (Serenity config)

**Advantages:** Cl… concerns, reusability, easy maintenance, scalability

## Kinh nghiệm sử dụng core banking không?

*(Bản gốc bị cắt mép phải.)*

**Answer:** Có, có kinh nghiệm test core banking system.

**Understanding:** Core banking — centralized system, … core, real-time processing, account management, transaction processing, integration with channels (In… ATM).

**Testing focus:** Account operations (create, update, close), transaction processing (debit, credit, trans…), … management, real-time updates, integration testing (channel to core), data consistency across systems, … volume, concurrent users, security (access control, encryption).

**Challenges:** Complex business rules, multi… … sensitivity, high availability requirement.

**Domain knowledge:** Banking operations, regulatory compliance …

## Sao không làm cả 3 platform mà chỉ làm 2 web và android?

*(Bản gốc bị cắt mép phải.)*

**Reasons:**

1. Project scope — client requirement chỉ cần Web và Android, iOS không trong scope hiện tại
2. … required cho iOS testing, team không có Mac
3. Priority — Web và Android cover majority users, iOS lower p…
4. … focus on critical platforms first, iOS planned for next phase
5. Complexity — iOS automation phức tạp hơn …
6. Business decision — cost-benefit analysis

**Capability:** Em có kiến thức về iOS automation (Appium, XCUIT…) … nếu project cần, framework đã support iOS chỉ cần config.

**Future:** Plan to add iOS automation in upcomin…

## Về việc lead team

*(Bản gốc bị cắt mép phải.)*

**Team Lead responsibilities:**

- **Planning:** Sprint planning, task allocation, estimate effort, timeline, risk assessment
- **Technical:** Framework setup và maintenance, code review, resolve technical issues, mentor … best practices enforcement
- **Coordination:** Daily standup, communication với Dev, BA, PM, test strategy d… … reporting
- **Quality:** Review test cases, monitor automation coverage, defect analysis, process improveme… … execution status, metrics (pass rate, coverage), risk và issues, recommendations

**Challenges faced:** Time … prioritization, skill gap (training, pair programming), tool issues (research workarounds).

**Leadership style:** C… supportive, hands-on

# Trang 18 — Bổ sung: Dự án & Nghiệp vụ

## Về các round test, phase test, kỹ thuật test, môi trường test

*(Bản gốc bị cắt mép phải.)*

**Test Rounds:** 1. Smoke Test — critical paths, build stability, 2. Sanity Test — specific fix verification, 3. Functio… testing, 4. Integration Test — module interactions, 5. Regression Test — ensure no side effects, 6. UAT — user ac…

**Phases:** Phase 1 Unit testing (Dev), Phase 2 System testing (QA), Phase 3 Integration testing, Phase 4 UA… … Production verification.

**Test Techniques:** Equivalence Partitioning, Boundary Value Analysis, Decision Tab… … Use Case Testing.

**Test Environments:** DEV — development testing, SIT — System Integration Test, UAT — User A…, STAGING — pre-production, PRODUCTION — live (limited test).

**Environment config:** DB, API endpoints, test ac… … mỗi environment.

## Mô tả chi tiết 1 luồng giao dịch theo lô mà bạn làm auto (chi tiết)

*(Bản gốc bị cắt mép phải.)*

**Batch Payment Flow Automation:**

- **Precondition:** Maker logged in, Excel file với multiple transactions prep… … balance.
- **Steps automated:** 1. Login as Maker, 2. Navigate to Batch Payment, 3. Upload Excel file (using fil…), 4. System validates all transactions, 5. Display summary — total transactions, amount, 6. Review và confirm … approval, 8. Logout Maker, 9. Login as Checker, 10. Navigate to Pending Batches, 11. Select batch, 12. Re… … Approve batch, 14. System processes each transaction, 15. Verify results.
- **Verification:** Each transaction s… … total amount deducted from account, transaction logs for all, batch summary report, notifications sent, … records.
- **Challenges:** File upload handling, wait for batch processing, verify multiple transactions, handle … failures.
- **Framework:** Data-driven from Excel, dynamic verification based on count.

## Trong dự án ngoài việc viết script thì em còn làm gì không? (chi tiết)

*(Bản gốc bị cắt mép phải.)*

**Additional responsibilities:**

1. Test planning — review requirements, define strategy
2. Test case review — an… feedback
3. Test data management — create, maintain test data, master data setup
4. Framework maintena… dependencies, fix broken utilities
5. Code review — review peer code, ensure best practices
6. Reporting — D… summary, metrics tracking
7. Meetings — standup, planning, retro
8. Bug triage — analyze defects, severity, p…
9. … Documentation — framework guide, test results
10. Mentoring — help junior members, knowledge sharing
11. … coordination — DB refresh, access requests
12. Process improvement — identify bottlenecks, suggest solution…

… coding but end-to-end test ownership.
