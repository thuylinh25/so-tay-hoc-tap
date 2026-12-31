// Ngân hàng hỏi–đáp kỹ thuật QA cho phỏng vấn tiếng Anh (vị trí Senior QA):
// câu hỏi phỏng vấn thường gặp kèm câu trả lời mẫu hoàn chỉnh bằng tiếng Anh.
// Thêm mục mới = thêm vào QA_ITEMS; câu trả lời nên dài 3–5 câu, văn nói tự nhiên.
// Bản 30 giây và câu hỏi đào sâu: english-qa-short.ts (gắn vào item ở cuối file).
import { JMETER_ITEMS } from './english-qa-jmeter';
import { QA_FOLLOW_UPS, QA_SHORT } from './english-qa-short';

export interface QaCategory {
  id: string;
  label: string;
}

export const QA_CATEGORIES: QaCategory[] = [
  { id: 'fundamentals', label: 'Kiến thức nền tảng' },
  { id: 'design', label: 'Thiết kế & chiến lược test' },
  { id: 'automation', label: 'Automation testing' },
  { id: 'api', label: 'API testing' },
  { id: 'database', label: 'Database testing' },
  { id: 'mobile', label: 'Mobile testing' },
  { id: 'leadership', label: 'Quy trình & lãnh đạo' },
  { id: 'deep', label: 'Kỹ thuật chuyên sâu' },
  { id: 'ai', label: 'AI trong kiểm thử' },
  { id: 'techniques', label: 'Kỹ thuật kiểm thử' },
  { id: 'jmeter', label: 'JMeter' },
];

export interface QaItem {
  id: string;
  category: string;
  question: string;
  answer: string;
  // Câu hỏi đào sâu (follow-up) phỏng vấn viên thường hỏi tiếp + trả lời mẫu ngắn.
  followUps?: { question: string; answer: string }[];
  // Bản rút gọn ~30 giây để luyện nói nhanh.
  shortAnswer?: string;
}

export const QA_ITEMS: QaItem[] = [
  // ——— Kiến thức nền tảng ———
  {
    id: 'qa-f01',
    category: 'fundamentals',
    question: 'What is the difference between severity and priority?',
    answer:
      "Severity is about the technical impact of a defect on the system — how badly it breaks functionality. Priority is about the business urgency of fixing it — how soon it should be fixed. For example, a crash on the payment page is high severity and high priority, while a typo on the homepage might be low severity but high priority if it's very visible to customers. As a QA (Quality Assurance), I assess severity, and the final priority is usually decided together with the product owner.",
  },
  {
    id: 'qa-f02',
    category: 'fundamentals',
    question: 'What is the difference between verification and validation?',
    answer:
      'Verification checks that we are building the product right — it reviews documents, designs, and code against the specification, without executing the software. Validation checks that we are building the right product — it involves actually running the software to see whether it meets user needs. A simple way I remember it: verification asks "Are we building it correctly?", validation asks "Are we building the correct thing?"',
  },
  {
    id: 'qa-f03',
    category: 'fundamentals',
    question: 'Explain the software testing life cycle (STLC).',
    answer:
      'The STLC has six main phases: requirement analysis, test planning, test case design, environment setup, test execution, and test closure. In requirement analysis, we study what needs to be tested and identify unclear points early. Then we plan the strategy, design test cases, prepare the environment and data, execute the tests while logging defects, and finally close the cycle with a summary report and lessons learned. In Agile, these phases repeat in a smaller form every sprint.',
  },
  {
    id: 'qa-f04',
    category: 'fundamentals',
    question: 'What is the difference between smoke testing and sanity testing?',
    answer:
      'Smoke testing is a broad, shallow check that the main functionalities of a new build work at all — if it fails, we reject the build. Sanity testing is narrow and deeper: after a small change or fix, we verify that the specific area works and nothing directly related broke. So smoke testing answers "Is the build stable enough to test?", while sanity testing answers "Does this particular fix make sense?". In practice, my team runs automated smoke tests on every build and sanity checks after hotfixes.',
  },
  {
    id: 'qa-f05',
    category: 'fundamentals',
    question: 'What is the difference between regression testing and retesting?',
    answer:
      'Retesting means running the specific failed test cases again after a defect is fixed, to confirm the fix works. Regression testing is broader: we rerun previously passed tests on areas that might be affected by the change, to make sure nothing else broke. Retesting targets the defect itself; regression targets the impact around it. In my projects, retesting is manual and focused, while regression is largely automated.',
  },
  {
    id: 'qa-f06',
    category: 'fundamentals',
    question: 'Describe the defect life cycle.',
    answer:
      'A defect starts as New when a tester logs it. Then it becomes Assigned to a developer, who marks it Open while working on it. After fixing, it moves to Fixed, and the tester retests it: if it passes, it becomes Verified and then Closed; if not, it is Reopened. A defect can also be Deferred for a later release, Rejected if it is not a valid issue, or marked Duplicate of another ticket. Clear status transitions keep the whole team aligned on what is actually done.',
  },
  {
    id: 'qa-f07',
    category: 'fundamentals',
    question: 'What are entry and exit criteria in testing?',
    answer:
      "Entry criteria are the conditions that must hold before testing starts: requirements or user stories reviewed and agreed, the test environment stable, test data ready, and the build passing a smoke test — they stop testers wasting time on a build that is not ready. Exit criteria define when testing is complete: all critical and high-priority test cases executed, the pass rate at the agreed level such as 95 percent or above, no blocker or critical defects still open, and the test summary report finished. Both belong in the test plan, agreed with stakeholders upfront, so starting and stopping are decisions based on evidence, not gut feeling or deadline pressure.",
  },
  {
    id: 'qa-f08',
    category: 'fundamentals',
    question: 'What is the difference between black-box, white-box, and grey-box testing — based on how much the tester knows about the internals?',
    answer:
      'In black-box testing, we test the functionality without knowing the internal code, focusing on inputs and outputs. In white-box testing, we know the code structure and design tests around paths, branches, and statements — this is usually done by developers with unit tests. Grey-box is in between: the tester has partial knowledge, like access to the database or API (Application Programming Interface) contracts, which is exactly how I often work when I verify data directly with SQL (Structured Query Language) while testing the UI (User Interface) as a user.',
  },
  {
    id: 'qa-f09',
    category: 'fundamentals',
    question: 'What is exploratory testing, and when do you use it?',
    answer:
      'Exploratory testing is simultaneous learning, test design, and execution — the tester explores the system freely instead of following pre-written steps. I use it when requirements are unclear, time is short, or an area is new and high-risk. To keep it structured, I work in time-boxed sessions with a charter, for example "Explore the checkout with invalid payment data for 90 minutes". It often finds the defects that scripted tests miss, and I convert the important findings into regression test cases afterwards.',
  },
  {
    id: 'qa-f10',
    category: 'fundamentals',
    question: 'What should a good test plan contain?',
    answer:
      "A test plan can have ten sections, but four decide success or failure. First, scope — what is in and explicitly out of scope — so there is no misunderstanding with the project manager or customer. Second, entry and exit criteria: when testing may start, so we never accept a broken build, and when it may finish, so release is a decision, not a hope. Third, test environment and test data, which is where integration and API (Application Programming Interface) testing usually succeeds or fails. Fourth, risks and mitigation, agreed before incidents happen. Around those sit the approach, schedule, responsibilities, and deliverables like the test summary report. I keep the plan short, living, and actually read.",
  },
  // ——— Thiết kế & chiến lược test ———
  {
    id: 'qa-d01',
    category: 'design',
    question: 'How would you test a login page?',
    answer:
      'I start with the happy path: valid username and password log the user in and land on the right page. Then I cover negative cases — wrong password, empty fields, unregistered email — and check the error messages are clear and do not reveal which part was wrong. Next I test boundaries and security: password masking, SQL (Structured Query Language) injection attempts, brute-force lockout after several failed attempts, and session timeout. Finally I check usability and compatibility: tab order, the Enter key, remember-me behavior, and the layout on mobile browsers.',
  },
  {
    id: 'qa-d02',
    category: 'design',
    question: 'How do you decide what to test when there is no time to test everything?',
    answer:
      'I use risk-based testing. First, I identify the areas with the highest business impact and the highest likelihood of failure — usually money flows like payment, core user journeys, and recently changed code. Those get tested first and deepest. Then I communicate clearly to stakeholders what will not be tested and the risk of that, so the decision is shared and documented. In one release, this approach let us cut the test scope by 40 percent while still catching every critical issue before production.',
  },
  {
    id: 'qa-d03',
    category: 'design',
    question: 'What techniques do you use to design test cases?',
    answer:
      'I mainly use equivalence partitioning to group inputs that should behave the same, and boundary value analysis because defects cluster at the edges — for example, a field accepting 1 to 100 characters gets tested at 0, 1, 100, and 101. For complex business rules I use decision tables, and for workflows I use state transition testing. Combining these techniques gives strong coverage with far fewer test cases than random testing.',
  },
  {
    id: 'qa-d04',
    category: 'design',
    question: 'How do you test a feature when the requirements are unclear or missing?',
    answer:
      'First, I ask questions early and write down my assumptions so the team can correct them. I look for any available sources: design mockups, similar features in the product, competitor behavior, and the API (Application Programming Interface) documentation. Then I test with exploratory sessions focused on the riskiest assumptions, and I raise defects or clarification tickets for anything ambiguous. I never silently guess the expected result — an undocumented assumption that turns out wrong is much more expensive later.',
  },
  {
    id: 'qa-d05',
    category: 'design',
    question: 'What is a test strategy, and how is it different from a test plan?',
    answer:
      "They differ in three ways. Scope: a test strategy sits at organization or programme level and defines the overall approach to quality — types of testing, standard tools, environments, quality measures — while a test plan is specific to one project or release. Stability: the strategy is relatively static and shared across projects; the plan is dynamic and updated as the project moves. Purpose: the strategy answers how we test; the plan answers what will be tested, by whom, and by when — scope, schedule, resources, entry and exit criteria. In lean Agile teams the strategy is often folded into the test plan as its opening section. As a senior QA (Quality Assurance), I have owned the strategy for my product and written plans per release.",
  },
  {
    id: 'qa-d06',
    category: 'design',
    question: 'How do you estimate testing effort?',
    answer:
      "I combine structure with experience. First, a work breakdown: requirement analysis, test design, environment and data preparation including SQL (Structured Query Language) work, first execution, retest and regression, and reporting — each estimated separately, because one big guess hides where time really goes. For uncertain pieces I use three-point estimation: optimistic, most likely, and pessimistic, combined as (O + 4M + P) / 6. Then I add a buffer of 15 to 20 percent for defect fixing cycles and requirement clarification, the two most common surprises. Finally I track estimate against actuals and adjust; that feedback loop is what makes estimates trustworthy.",
  },
  {
    id: 'qa-d07',
    category: 'design',
    question: 'How would you test a payment feature end to end?',
    answer:
      'I start with the happy path: a successful payment with each supported method, verifying the confirmation, the order status, and the data in the database. Then the negative paths: declined cards, insufficient funds, expired cards, and network timeouts mid-payment — making sure no double charge can happen. I test idempotency by submitting the same payment twice, check refunds and partial refunds, and verify the amounts with SQL (Structured Query Language) against the transactions table. Finally I coordinate with the payment gateway sandbox and test webhook callbacks, because asynchronous notifications are where payment bugs usually hide.',
  },
  {
    id: 'qa-d08',
    category: 'design',
    question: 'What is risk-based testing? Give an example.',
    answer:
      'Risk-based testing means prioritizing test effort by the product of impact and probability: what would hurt the business most if it failed, and how likely is it to fail. For an e-commerce release, payment failure has huge impact, and a redesigned checkout has high probability of defects, so it gets the deepest testing. A rarely used admin report has lower impact, so it gets a lighter check. The key is that the prioritization is explicit and agreed with stakeholders, not just the tester’s gut feeling.',
  },
  {
    id: 'qa-d09',
    category: 'design',
    question: 'How do you handle testing when a deadline is very tight?',
    answer:
      'I first protect the critical paths: the flows the business cannot afford to break. I run a risk assessment with the product owner and agree on a reduced scope in writing, so everyone knows what is not covered. I parallelize where possible — for example, testing on staging while automation runs the regression suite. And I keep a short, honest status report twice a day so there are no surprises at the deadline. What I never do is silently skip testing and just hope.',
  },
  {
    id: 'qa-d10',
    category: 'design',
    question: 'What makes a good bug report?',
    answer:
      'A good bug report lets a developer reproduce the problem without asking the tester anything. It has a clear title with the area and symptom, the environment and build number, exact steps to reproduce, the expected result versus the actual result, and evidence like screenshots, videos, or logs. I also add how often it happens and a first severity assessment. When my reports follow this format, developers fix issues faster and almost never send tickets back for more information.',
  },
  {
    id: 'qa-d11',
    category: 'design',
    question: 'How do you handle the test plan when requirements change or development delivers late, close to release?',
    answer:
      "I treat it as risk-based testing. First, impact analysis: which modules, data tables, and journeys does the change touch? Then I renegotiate scope or timeline with the project manager — if the release date cannot move, I propose cutting low-risk scope or deferring it to the next release, and I update the out-of-scope section of the test plan explicitly. Execution focuses on the happy path and core flows like money transactions and balance calculations, plus sanity and regression on the affected areas instead of spreading thin everywhere. Finally, the updated plan goes back for approval, so the remaining risk is a shared, documented decision — not a surprise discovered after release.",
  },
  {
    id: 'qa-d12',
    category: 'design',
    question: 'What do you personally contribute to a test plan?',
    answer:
      "In my roles I have owned test planning for my product areas, so my contribution is end to end: defining scope with stakeholders, estimating the testing effort, specifying environment and test data needs, and listing the technical and business risks I find while reading the requirements. During execution I keep the plan alive — updating scope when requirements change, tracking entry and exit criteria, and reporting residual risk for the release decision. Even when a test lead owns the overall document, a senior tester contributes the estimates, data needs, risk list, and scenario coverage for their area; a plan written without the people who execute it is fiction.",
  },
  {
    id: 'qa-d13',
    category: 'design',
    question: 'When do you suspend testing — what are suspension criteria?',
    answer:
      "Suspension criteria are the conditions under which testing stops and the build goes back to development, instead of testers wasting time on a broken build. Typical triggers: a blocker defect in the main flow, such as users cannot log in; the test environment is down or unstable; a core API (Application Programming Interface) returns 500 errors repeatedly; or database data is so inconsistent that later steps cannot be tested meaningfully. I define these criteria in the test plan upfront, together with resumption criteria — what must be fixed and smoke-tested before testing restarts. Suspending early protects the schedule far better than pretending to test.",
  },
  {
    id: 'qa-d14',
    category: 'design',
    question: 'In Agile or Scrum with one-to-two-week sprints, do you still need a test plan?',
    answer:
      "Yes, but not a fifty-page Waterfall document. In Agile the test plan becomes a lean sprint test plan, usually one or two pages on the team wiki or attached to the sprint board: the sprint goal, the user stories to test, environment and data to prepare, the Definition of Done, entry and exit criteria scaled to the sprint, and the regression plan for the end of the sprint. The stable parts — overall approach, tools, quality gates — live in the test strategy, so each sprint plan only covers what changes. Short and current beats long and ignored.",
  },
  // ——— Automation testing ———
  {
    id: 'qa-a01',
    category: 'automation',
    question: 'How do you design an automation framework?',
    answer:
      'I build it in layers: a core layer with the driver setup, configuration, and reporting; a page or component layer that hides the UI (User Interface) structure; a test data layer; and the tests themselves, written in business language. I use the Page Object Model so that when the UI changes, I fix one place instead of fifty tests. The framework reads configuration from environment files, supports parallel execution, and produces readable reports with screenshots on failure. Most importantly, it is treated as a product: code-reviewed, versioned, and refactored regularly.',
  },
  {
    id: 'qa-a02',
    category: 'automation',
    question: 'What should you automate, and what should you not automate?',
    answer:
      'Good candidates are stable, repetitive, high-value flows: smoke tests, regression of core journeys, and data-heavy checks that are tedious manually. I avoid automating features that are still changing every sprint, one-time checks, and tests that need human judgment like visual design or usability. A simple rule I use: if a test will run at least five times and the area is stable, automation usually pays off. Otherwise, exploratory manual testing gives more value.',
  },
  {
    id: 'qa-a03',
    category: 'automation',
    question: 'How do you deal with flaky tests?',
    answer:
      'First, I treat flakiness as a defect in the test suite, not something to ignore — a suite people do not trust is useless. I track flaky tests on a dashboard so the worst offenders are visible. Common causes are poor waits, shared test data, and test interdependence, so I fix them with proper explicit waits, isolated data per test, and independent test design. If a test cannot be stabilized quickly, I quarantine it with a ticket so it stops blocking the pipeline while we fix it properly.',
  },
  {
    id: 'qa-a04',
    category: 'automation',
    question: 'Why do you prefer Playwright over Selenium — or the other way around?',
    answer:
      'I have used both. Playwright is my default for new projects: it has auto-waiting built in, fast parallel execution, a great debugger and trace viewer, and it handles modern web apps and multiple browser contexts well. Selenium has a larger ecosystem, supports more languages and browsers, and many companies already have big Selenium suites that are not worth rewriting. So my answer depends on context: greenfield web testing, I choose Playwright; an existing mature Selenium grid, I improve it instead of migrating for fashion.',
  },
  {
    id: 'qa-a05',
    category: 'automation',
    question: 'What is the Page Object Model?',
    answer:
      'The Page Object Model is a design pattern where each page or component of the application is represented by a class that exposes its elements and actions. Tests call meaningful methods like loginPage.loginAs(user) instead of dealing with locators directly. The benefit is maintainability: if a button’s locator changes, I update one class and every test using it keeps working. In larger suites I evolve it into smaller component objects, because huge page classes become hard to maintain.',
  },
  {
    id: 'qa-a06',
    category: 'automation',
    question: 'How do you integrate automated tests into CI/CD (Continuous Integration/Continuous Delivery)?',
    answer:
      'On every pull request, we run unit tests and a fast smoke suite — if those fail, the merge is blocked. The full regression suite runs nightly and on release branches, in parallel, so it finishes in about twenty minutes. Results are published as reports and sent to the team channel, and failures create investigation tasks the same morning. The principle is fast feedback: developers hear about a break within minutes for critical checks, not days later from a QA (Quality Assurance) report.',
  },
  {
    id: 'qa-a07',
    category: 'automation',
    question: 'How do you handle test data in automation?',
    answer:
      'Tests should create their own data and not depend on shared, pre-existing records — that is the rule that prevents most flakiness. I use API (Application Programming Interface) calls or database seeding to set up data quickly instead of clicking through the UI (User Interface), and each test gets unique data, often with a random suffix, so parallel runs never collide. For cleanup, tests delete what they created, and the environment is refreshed regularly. Sensitive data is never real customer data; we generate synthetic data that behaves the same.',
  },
  {
    id: 'qa-a08',
    category: 'automation',
    question: 'How do you handle dynamic elements and waits?',
    answer:
      'I avoid fixed sleeps completely — they make tests slow and still flaky. Modern frameworks like Playwright auto-wait for elements to be actionable, and for the rest I use explicit waits on a meaningful condition: an element becomes visible, a network request completes, or a URL (Uniform Resource Locator) changes. I also prefer stable locators — roles, labels, and test IDs agreed with developers — over fragile XPath based on layout. If an element is genuinely hard to reach, I raise it as a testability issue, because hard-to-automate usually means hard-to-use as well.',
  },
  {
    id: 'qa-a09',
    category: 'automation',
    question: 'How do you measure the ROI (Return on Investment) of test automation?',
    answer:
      'I compare the cost of building and maintaining the suite against the manual effort it replaces and the cost of the defects it catches early. A simple view: if a regression cycle takes two days manually and three hours automated, and we release every two weeks, the saved time is easy to calculate. I also count escaped defects in automated areas versus manual ones. I report these numbers to management every quarter, because automation that cannot show its value tends to lose its maintenance budget.',
  },
  {
    id: 'qa-a10',
    category: 'automation',
    question: 'How do you keep an automation suite maintainable as it grows?',
    answer:
      'Three things matter most: readable tests written in business language, small reusable components instead of copy-pasted steps, and regular refactoring treated as planned work, not a luxury. We review automation code like production code, remove tests that no longer protect anything valuable, and keep a naming convention so anyone can find a test from a requirement. I also track suite health metrics — duration, flakiness rate, and failure causes — in a dashboard the whole team can see.',
  },
  {
    id: 'qa-a11',
    category: 'automation',
    question: 'What is data-driven testing?',
    answer:
      'Data-driven testing means the same test logic runs with many different sets of input data, usually read from a file, a table, or generated fixtures. It is perfect for validation rules — for example, testing a coupon field with twenty valid and invalid codes through one test instead of twenty separate tests. The key discipline is keeping the data readable and the expected result next to each row, so a failure immediately shows which data set broke.',
  },
  {
    id: 'qa-a12',
    category: 'automation',
    question: 'How do you run automated tests in parallel?',
    answer:
      'First, the tests must be independent: no shared accounts, no shared data, no ordering assumptions. Then the framework can split tests across workers or machines — Playwright does this natively, and in CI (Continuous Integration) I shard the suite across several jobs. I also keep individual tests short, because one ten-minute test becomes the bottleneck no matter how many workers I add. With this setup, our full regression dropped from three hours to about twenty minutes.',
  },

  // ——— API testing ———
  {
    id: 'qa-p01',
    category: 'api',
    question: 'How is API (Application Programming Interface) testing different from UI (User Interface) testing?',
    answer:
      'API testing validates the business logic directly at the service layer, without the user interface. It is faster, more stable, and can run much earlier — even before the UI exists. UI testing verifies the full user experience but is slower and more fragile. In a healthy test pyramid, most logic checks live at the API level, and the UI layer keeps a smaller set of end-to-end journeys. I use API tests heavily for data validation with different input combinations that would be painful through the UI.',
  },
  {
    id: 'qa-p02',
    category: 'api',
    question: 'Which HTTP (HyperText Transfer Protocol) status codes do you check most often in API (Application Programming Interface) testing?',
    answer:
      "The three I distinguish most carefully in banking APIs (Application Programming Interfaces) are 400, 401, and 403. 400 Bad Request means the payload itself is invalid — negative amount, missing required field, wrong date format. 401 Unauthorized means identity is not established — missing, wrong, or expired token. 403 Forbidden means we know who you are, but you may not do this — for example, using your own token while changing the account ID in the request to another customer's account, which is the IDOR (Insecure Direct Object Reference) security defect. Around those: 200 and 201 for success, 404 for a missing resource, 409 for conflicts like duplicate creation, and 500 should never appear in normal testing.",
  },
  {
    id: 'qa-p03',
    category: 'api',
    question: 'How do you test API (Application Programming Interface) authentication and authorization?',
    answer:
      'For authentication, I test valid and invalid tokens, expired tokens, and no token at all — each should give the right status code. For authorization, I use accounts with different roles and verify a normal user cannot access admin endpoints or another user’s data by changing an ID in the URL (Uniform Resource Locator). That last check, insecure direct object reference, is one of the most common real security bugs I find. I also verify that tokens are rejected after logout or password change.',
  },
  {
    id: 'qa-p04',
    category: 'api',
    question: 'What negative tests do you run on an API (Application Programming Interface)?',
    answer:
      'I send missing required fields, wrong data types, values beyond the boundaries, and malformed JSON (JavaScript Object Notation) — the API should return clean 400 responses, never a 500. I test with empty bodies, very long strings, and special characters to probe validation and injection safety. I also check behavior under wrong HTTP (HyperText Transfer Protocol) methods and unsupported content types. A well-built API fails gracefully and consistently, and negative testing is how we prove it.',
  },
  {
    id: 'qa-p05',
    category: 'api',
    question: 'What is contract testing, and why does it matter?',
    answer:
      'Contract testing verifies that a consumer and a provider of an API (Application Programming Interface) agree on the shape of their communication — the endpoints, fields, and types — without needing a full integration environment. It matters in microservices, where one team changing a field can silently break five other teams. With tools like Pact, the consumer records its expectations and the provider verifies them in CI (Continuous Integration), so breaking changes are caught in minutes instead of during a painful integration phase.',
  },
  {
    id: 'qa-p06',
    category: 'api',
    question: 'Beyond the status code, what do you check when testing an API with Postman?',
    answer:
      "Status code is only the beginning. In Postman I check four more things. First, the response body and schema: correct field names and types — an amount as a number, not a string — clear error messages, and no sensitive data leaked, such as full card numbers, passwords, or stack traces. Second, response time against the agreed SLA (Service-Level Agreement), for example under one to two seconds for a payment. Third, response headers: content type, security headers, and token refresh behavior. Fourth, I reconcile with the database using SQL (Structured Query Language): what the API returned must match what was actually stored. For automated regression I move these checks into code — Playwright API tests or REST (Representational State Transfer) Assured — so they run in CI (Continuous Integration) on every build.",
  },
  {
    id: 'qa-p07',
    category: 'api',
    question: 'What is idempotency, and how do you test it?',
    answer:
      "Idempotency guarantees that repeating the same request has the same effect as sending it once. Payment APIs (Application Programming Interfaces) achieve it with an idempotency key: the client sends a unique key per intended transaction, and the server executes only the first request with that key. To test it, I simulate the real failure modes — a user double-tapping the transfer button on a weak network, and sending several identical requests concurrently with the same idempotency key via Postman or a load tool. The account must be debited exactly once; duplicate requests return the first transaction's result or a clear duplicate error, never a second charge. GET, PUT, and DELETE are idempotent by design; POST payments need the key.",
  },
  {
    id: 'qa-p08',
    category: 'api',
    question: 'How do you test an API (Application Programming Interface) that has pagination and filtering?',
    answer:
      'I verify the basics first: page size is respected, pages do not overlap, and no records are skipped between pages. Then I test edge values — page zero, a page beyond the last one, and a page size larger than the total records. For filtering, I combine filters, use values that match nothing, and check the total count in the response matches the filtered data. Finally I verify the sort order is stable across pages, because unstable sorting makes records appear twice or disappear.',
  },
  {
    id: 'qa-p09',
    category: 'api',
    question: 'When a partner API, such as a payment gateway, is slow or times out, what do you test?',
    answer:
      "I simulate a delayed partner response beyond our timeout threshold, using mocks, and check the transaction state. The critical rule: on timeout the transaction must go to PENDING — awaiting reconciliation — not straight to FAILED, because the partner may already have debited the money. Then I verify the recovery paths: automatic retry behavior that does not create a duplicate payment, status inquiry or callback handling when the partner eventually responds, and the reconciliation job that settles pending transactions to their true final state. I also check what the user sees during the wait and that support staff can trace the transaction by its reference ID.",
  },
  // ——— Quy trình & lãnh đạo ———
  {
    id: 'qa-l01',
    category: 'leadership',
    question: 'What do you do when a developer rejects your bug?',
    answer:
      'First, I stay calm and treat it as a discussion about evidence, not a personal conflict. I reproduce the issue live, show the steps, the logs, and the impact on users, and I re-check the requirements to make sure I am right. If the requirement itself is ambiguous, I involve the product owner to decide, and I document the decision on the ticket. Most rejections in my experience are misunderstandings about expected behavior — and clear evidence settles them quickly.',
  },
  {
    id: 'qa-l02',
    category: 'leadership',
    question: 'Tell me about a time you pushed back on a release.',
    answer:
      'Two days before a major release, our regression found a payment bug that failed about twenty percent of transactions under load. The business wanted to ship anyway. I presented the data clearly: the failure rate, the estimated revenue impact, and the fact that the fix needed only one day plus retesting. The release was delayed by two days, the fix went in, and we shipped with confidence. I learned that stakeholders accept pushback when QA (Quality Assurance) brings numbers and options, not just a "no".',
  },
  {
    id: 'qa-l03',
    category: 'leadership',
    question: 'How do you mentor junior QA (Quality Assurance) engineers?',
    answer:
      'I start by pairing: we test together, and I explain my thinking out loud — how I choose scenarios and spot risks. Then I review their test cases and bug reports with specific, kind feedback, and gradually give them their own areas to own. I also set small goals, like automating their first test or leading a test cycle for a minor release. Two juniors I mentored now run their own product areas independently, which I consider one of my best results as a senior.',
  },
  {
    id: 'qa-l04',
    category: 'leadership',
    question: 'Which quality metrics do you track?',
    answer:
      'I track defect leakage — how many defects reach production compared to those found before release — because it measures real effectiveness. I also follow automation coverage of the regression suite, the flaky test rate, and the average time from bug report to verified fix. For the business, I translate these into release confidence: for example, "escaped defects dropped 40 percent this quarter". Metrics are only useful if they change decisions, so I review them with the team every sprint and pick one improvement at a time.',
  },
  {
    id: 'qa-l05',
    category: 'leadership',
    question: 'What does "shift left" mean in practice?',
    answer:
      'Shift left means moving quality activities earlier in development, where defects are cheapest to fix. In practice, my QA (Quality Assurance) team joins requirement reviews and design discussions, asks testability questions before any code exists, and agrees on acceptance criteria with examples. Developers write unit tests, and API (Application Programming Interface) tests are ready when the endpoints are. The result is not just fewer bugs — it is fewer wrong features built, because misunderstandings are caught when they are still just sentences in a document.',
  },
  {
    id: 'qa-l06',
    category: 'leadership',
    question: 'How do you decide whether a release is ready — the sign-off decision?',
    answer:
      'I base sign-off on the exit criteria agreed in the test plan: planned tests executed, pass rate, and the state of open defects. Then I write a clear quality report: what was tested, what was not tested and why, the remaining risks, and my recommendation. If critical defects remain open, I recommend against release but present the risk in business terms so management can make an informed decision if they choose to override. The final decision may be theirs, but it is never a surprise.',
  },
  {
    id: 'qa-l07',
    category: 'leadership',
    question: 'How do you improve a testing process that is not working?',
    answer:
      'I start by finding the biggest pain with data: where do defects escape, where does the team wait, what repeats every release. Then I change one thing at a time with a clear goal — for example, adding a smoke suite to CI (Continuous Integration) when builds kept arriving broken. I pilot the change on one team or one release, measure it, and only then roll it out. Big-bang process changes fail; small, proven improvements stick. In my last role this approach cut our regression time from two days to three hours over two quarters.',
  },
  {
    id: 'qa-l08',
    category: 'leadership',
    question: 'How do you work with product owners and developers as a QA (Quality Assurance) lead?',
    answer:
      'With product owners, I focus on clarity: I join refinement early, ask for acceptance criteria in concrete examples, and flag risky or untestable requirements before development starts. With developers, I focus on partnership: sharing test ideas, agreeing on test IDs and API (Application Programming Interface) contracts, and reviewing each other’s work. I also run a short weekly quality sync where we look at defect trends together. Quality improves fastest when QA is a collaborator from day one, not an inspector at the end.',
  },
  {
    id: 'qa-l09',
    category: 'leadership',
    question: 'Tell me about a critical production incident you were involved in.',
    answer:
      'A release once broke the checkout for users with saved addresses — about ten percent of our orders. I reproduced it within thirty minutes using the production logs and a test account, confirmed the cause was a data migration, and we rolled back before the peak hour. Afterward, I led the follow-up: we added the missing scenario to the regression suite, added a migration checklist, and introduced a canary release for checkout changes. Incidents are painful, but each one should leave the process stronger.',
  },
  {
    id: 'qa-l10',
    category: 'leadership',
    question: 'How do you prioritize when everything is urgent?',
    answer:
      'I go back to risk and business impact, and I make the trade-offs visible. I list the competing tasks, estimate the risk of delaying each one, and agree the order with my manager or product owner — in writing. Then I protect focus: one major thing at a time per person, because constant switching destroys more time than any single task. If the workload is still impossible, I say so early with options, for example reducing scope or adding a reviewer, instead of quietly failing at the deadline.',
  },
  {
    id: 'qa-l11',
    category: 'leadership',
    question: 'How do you give feedback to a team member whose work is weak?',
    answer:
      'I give feedback privately, promptly, and about the work — never the person. I use concrete examples: "In these three bug reports the steps were missing, so the developer had to come back to you; let’s add a template." Then we agree on a specific improvement and I check in later to recognize progress. Most quality problems in a team are process or clarity problems, so I also ask myself whether my instructions or our templates failed them first.',
  },
  {
    id: 'qa-l12',
    category: 'leadership',
    question: 'Why should we hire you for this Senior QA role?',
    answer:
      'Because I combine deep hands-on testing with the habits of a lead. I can design a test strategy, build the automation framework, and still jump into exploratory testing when a release is at risk. My results are measurable: regression time cut from two days to three hours, escaped defects down 40 percent, and two junior testers mentored into independent owners. And I communicate quality in business language, which is what turns QA (Quality Assurance) from a cost center into a partner the team trusts.',
  },
  // ——— Kỹ thuật chuyên sâu ———
  {
    id: 'qa-t01',
    category: 'database',
    question: 'How do you use SQL (Structured Query Language) in your testing work?',
    answer:
      'I use SQL in three ways: to prepare and verify test data, to validate that the application wrote the correct values — for example, checking order totals and statuses after a payment — and to investigate bugs by comparing what the database holds against what the UI (User Interface) shows. I write joins, aggregations, and subqueries comfortably; for instance, finding the second-highest salary per department is a classic query I can write on the spot. Direct data verification makes my bug reports much stronger because I can point to the exact wrong record.',
  },
  {
    id: 'qa-t02',
    category: 'deep',
    question: 'How do you debug a failure — what is your approach?',
    answer:
      'I start by reproducing it reliably and narrowing the scope: does it happen on one environment, one browser, one account, one data set? Then I check the layers in order — the browser console and network tab, the API (Application Programming Interface) responses, the server logs, and finally the database. I change one variable at a time and write down what I learn, so I do not chase my own tail. A failure I can reproduce in three exact steps is already half fixed.',
  },
  {
    id: 'qa-t03',
    category: 'deep',
    question: 'What is the difference between load, stress, and performance testing?',
    answer:
      'Performance testing is the umbrella: how fast and stable the system is under load. Load testing checks the system at its expected peak — for example, 1,000 concurrent users — to confirm response times stay within the agreed limits. Stress testing pushes beyond the peak to find the breaking point and see whether the system recovers gracefully. I am currently learning JMeter, which supports both. Whatever the tool, the test needs production-like data volumes, because a fast system on an empty database proves nothing.',
  },
  {
    id: 'qa-t04',
    category: 'deep',
    question: 'What security testing do you do as a QA (Quality Assurance)?',
    answer:
      'I am not a penetration tester, but every QA should cover the basics: authentication and session handling, authorization checks like accessing another user’s data by changing an ID, input validation against injection and cross-site scripting, and sensitive data exposure in responses and logs. I also verify that error messages do not leak system details. For deeper checks I work with security specialists, but these basics catch a surprising number of real vulnerabilities before release.',
  },
  {
    id: 'qa-t05',
    category: 'deep',
    question: 'How do you test a microservices system?',
    answer:
      'The challenge is that failures hide in the interactions, not the individual services. I test each service’s API (Application Programming Interface) on its own, then use contract testing so a provider change cannot silently break consumers. For end-to-end flows, I keep a small set of critical journeys and rely on observability — tracing IDs in logs — to debug across services. I also test failure behavior: what happens when one service is down or slow, because resilience is a feature users feel immediately.',
  },
  {
    id: 'qa-t06',
    category: 'deep',
    question: 'How do you approach cross-browser and cross-device testing?',
    answer:
      'I start from real user data: the analytics tell us which browsers and devices actually matter, and I build a matrix from that instead of testing everything. The top combinations get full testing; the long tail gets smoke coverage, often through a cloud device lab. I pay special attention to the in-app webviews and older Android versions, because that is where layout and behavior differences actually appear. Emulators cover most development needs, but final release testing always includes real devices.',
  },
  {
    id: 'qa-t07',
    category: 'database',
    question: 'How do you test data migration?',
    answer:
      'First, I agree on the mapping rules and the acceptance criteria with examples: which old records become which new records. Then I test with a copy of production-like data — volume matters, because migration bugs often appear only at scale or on rare legacy records. I verify counts, totals, and spot-check transformed records with SQL (Structured Query Language), and I test the rollback plan, not just the happy path. Finally, I check that the application works correctly on migrated data, especially old records with missing optional fields.',
  },
  {
    id: 'qa-t08',
    category: 'deep',
    question: 'What quality gates do you put in a CI/CD (Continuous Integration/Continuous Delivery) pipeline?',
    answer:
      'My standard pipeline has four gates: unit tests with a coverage threshold, static analysis with no new critical issues, an automated smoke suite on every pull request, and the full regression plus API (Application Programming Interface) suite before a release build is promoted. A failed gate stops the pipeline — no manual overrides without a documented decision. I also add a performance smoke check on key endpoints, because slow regressions are easy to miss. Gates only work if they are fast and trusted, so I review them every quarter and remove checks that no longer catch anything.',
  },
  {
    id: 'qa-t09',
    category: 'database',
    question: 'When testing a money transfer, what do you check in the database?',
    answer:
      "I never trust the success message on screen; I query the related tables — accounts, transactions, audit logs — and check four things. First, balance accuracy: the source account is debited exactly the transfer amount plus fee, and the destination is credited exactly the transfer amount. Second, transaction status: the record moves correctly, for example PENDING to SUCCESS or FAILED, with no stuck states. Third, integrity: if the transfer fails midway, the source must be refunded — money debited but never arriving is the worst defect in banking. Fourth, format and audit details: decimal rounding, timestamps and time zones, the reference ID, and the audit log trail. That grey-box habit is how I catch defects the UI (User Interface) hides.",
  },
  {
    id: 'qa-t10',
    category: 'database',
    question: 'Which SQL queries do you use to find duplicate and orphan records during reconciliation?',
    answer:
      "For duplicates, I group by the business key and filter groups with more than one row:\nSELECT txn_id, COUNT(*) FROM transactions GROUP BY txn_id HAVING COUNT(*) > 1;\nFor orphan records — transactions pointing at an account that does not exist — I use a left join and keep the rows with no match:\nSELECT t.txn_id FROM transactions t LEFT JOIN accounts a ON t.account_id = a.account_id WHERE a.account_id IS NULL;\nNOT EXISTS expresses the same check. In reconciliation I run these after imports, migrations, and batch jobs, because duplicates double-count money and orphans silently disappear from reports that use inner joins.",
  },
  {
    id: 'qa-t11',
    category: 'database',
    question: 'In SQL, how do DELETE, TRUNCATE, and DROP differ when you prepare or clean up test data?',
    answer:
      "DELETE removes rows matching a WHERE condition, row by row; it is logged, so it can be rolled back inside a transaction, and it does not reset the auto-increment counter. TRUNCATE empties the whole table very fast, keeps the table structure, resets auto-increment to the start, and in most databases cannot be rolled back — so I use it only on test environments I fully control. DROP removes everything: data, table structure, indexes, and constraints. For test data cleanup I prefer DELETE with a precise condition, or restoring a known snapshot; TRUNCATE is for resetting a disposable test database, and DROP almost never belongs in a test script.",
  },
  {
    id: 'qa-t12',
    category: 'database',
    question: 'How do you test an end-of-day batch job or ETL process in banking?',
    answer:
      "Three layers. First, record counts: the number of rows in the source and the target after the job must match the expected selection, with rejected rows accounted for, not silently dropped. Second, sum checks: SUM(amount) in the day's transaction system must equal the reconciliation report total to the last unit — in banking, a difference of one is a defect, not rounding noise. Third, boundaries and exceptions: transactions exactly at cut-off time such as 23:59:59, special characters, NULL values, duplicate inputs, and re-running the job to prove it does not double-count. I also verify the job's failure handling: a failed run must be visible, resumable, and never leave half-processed data presented as final.",
  },
  // ——— AI trong kiểm thử ———
  {
    id: 'qa-ai01',
    category: 'ai',
    question: 'How do you use AI in your testing work today?',
    answer:
      "I use AI across the whole test lifecycle, but always as an assistant, not a replacement for judgment. When I read a requirement, I ask AI to list ambiguities, missing rules, and edge cases I might have missed. For test design, it drafts test cases and test data from the specification, and I review, cut, and add the risky cases myself. During execution it helps me analyze logs and failed automation runs, and afterwards it drafts the test summary from my notes. My rule is simple: AI drafts, I decide — nothing goes into the test plan or the report without my review.",
  },
  {
    id: 'qa-ai02',
    category: 'ai',
    question: 'How do you make sure AI-generated test cases are trustworthy?',
    answer:
      "I treat AI output like work from a fast but inexperienced tester: useful, but never trusted blindly. First, I check coverage against the requirement myself — AI is good at happy paths and obvious negatives, but it often misses business rules that live outside the document. Second, I remove duplicates and vague cases that cannot actually be executed or verified. Third, for high-risk areas I design the cases myself and only use AI to challenge them. The final test set is mine; AI just helps me get to a first draft faster.",
  },
  {
    id: 'qa-ai03',
    category: 'ai',
    question: 'What are the risks of using AI in testing, and how do you mitigate them?',
    answer:
      "The biggest risk is confident wrongness — AI can invent a business rule, a field, or an expected result that sounds plausible but is false, which is dangerous in a test oracle. There is also the risk of shallow coverage: generated cases look complete while missing the one scenario that loses money. And there is data privacy, if testers paste real customer data into external tools. I mitigate by reviewing everything against the source documents, keeping a human-owned risk list, using anonymized or synthetic data, and never letting AI be the only source of an expected result.",
  },
  {
    id: 'qa-ai04',
    category: 'ai',
    question: 'How would you test a feature powered by AI or an LLM (Large Language Model)?',
    answer:
      "The hard part is that the output is not deterministic, so I cannot assert one exact expected result. Instead, I test properties: the answer must stay within the allowed topics, must not leak system instructions or other users' data, must refuse or escalate on out-of-scope requests, and must be factually consistent with the source data. I build a fixed evaluation set of representative and adversarial prompts, run it on every model or prompt change, and score the results with clear criteria — sometimes with a human review sample. I also test the surrounding system normally: latency, timeouts, fallback behavior when the model is down, and cost limits.",
  },
  {
    id: 'qa-ai05',
    category: 'ai',
    question: 'What is the difference between AI-assisted testing and test automation?',
    answer:
      "Test automation executes predefined checks repeatedly and deterministically — the same script gives the same verdict every run, which is exactly what regression testing needs. AI assistance is generative: it helps me think, draft, and analyze, but its output varies and needs human review. In practice they combine well: AI helps me write and maintain automation scripts, for example with Playwright, and helps triage failures, while the automated suite itself stays deterministic. I would never replace a regression suite with an AI that 'looks at' the app and gives an opinion.",
  },
  {
    id: 'qa-ai06',
    category: 'ai',
    question: 'How do you prompt AI effectively for QA (Quality Assurance) tasks?',
    answer:
      "Context and constraints matter more than clever wording. I give the AI the actual requirement, the user role, the business rules, and the format I want the output in — for example, a table with precondition, steps, and expected result. I ask it to list assumptions and open questions separately, so gaps become visible instead of being silently invented. Then I iterate: I challenge the draft with 'what could go wrong here?' and 'which cases are missing for refunds and partial payments?' A good prompt is really a clear test brief; if I cannot brief the AI, I probably do not understand the requirement well enough yet.",
  },
  {
    id: 'qa-ai07',
    category: 'ai',
    question: 'How do you handle data privacy and security when using AI tools?',
    answer:
      "I never paste production data, real customer information, credentials, or unreleased business-sensitive documents into external AI tools. For test design I use anonymized examples or synthetic data that keeps the structure but not the real values. Before adopting a tool for the team, I check the company's policy: where the data goes, whether it is used for training, and whether an enterprise version with data controls is required. In regulated domains like banking and healthcare, this is not bureaucracy — a single paste can be a compliance incident.",
  },
  {
    id: 'qa-ai08',
    category: 'ai',
    question: 'How do you measure whether AI is actually helping your testing?',
    answer:
      "I measure outcomes, not usage. Useful signals are: time from requirement to reviewed test cases, defect detection rate before release, escaped defects, and how much of the AI draft survives review unchanged. If drafting is faster but escaped defects rise, AI is not helping — it is just producing volume. I also track where AI suggestions actually found real issues, like a missing edge case that became a defect. After a few sprints the data usually shows AI helps most in drafting and analysis, and least in final judgment, which matches how I use it.",
  },
  {
    id: 'qa-ai09',
    category: 'ai',
    question: 'Can AI generate your test data? What are the limits?',
    answer:
      "Yes, and it is one of the safest uses: AI is good at producing varied, realistic-looking data — names, addresses, boundary values, invalid formats, and combinations I might not think of. The limits are consistency and realism at scale. Generated data often breaks referential integrity across tables, and it does not reproduce the dirty patterns of real legacy data. So for database-heavy testing I still build data with SQL (Structured Query Language) and scripts against the real schema, and use AI mainly for input variety and edge values. I also verify generated data before use — a wrong checksum or invalid ID format can waste hours.",
  },
  {
    id: 'qa-ai10',
    category: 'ai',
    question: 'How can AI help with defect analysis and root-cause investigation?',
    answer:
      "AI is strong at pattern work: clustering similar defects, summarizing long logs, and suggesting likely causes from an error message and a stack trace. When an automation suite fails overnight, it can group fifty failures into three probable causes, which saves real triage time. But I verify every suggested cause against evidence — logs, data, and reproduction — because a plausible explanation is not a root cause. Used that way, AI speeds up investigation without replacing the discipline of proving why something broke.",
  },
  {
    id: 'qa-ai11',
    category: 'ai',
    question: 'Will AI replace manual testers?',
    answer:
      "It will replace some manual work, not testers. Repetitive checking, drafting routine cases, and summarizing reports are exactly what AI does well, and I am happy to give those away. What remains is the core of senior testing: understanding risk, questioning requirements, noticing what nobody specified, and making release decisions with incomplete information. A tester who only executes steps is at risk; a tester who owns quality and uses AI as a force multiplier becomes more valuable. That is the direction I have been deliberately moving in.",
  },
  {
    id: 'qa-ai12',
    category: 'ai',
    question: 'How would you introduce AI tools to a QA (Quality Assurance) team?',
    answer:
      "I would start small, with one low-risk, high-volume task — for example, drafting test cases from requirements or summarizing regression results — and agree on review rules before anyone uses it. Then I would set guardrails: approved tools only, no production data, and a human owner for every output. I would measure the pilot honestly for a few sprints: time saved, defects found, defects escaped. If the numbers support it, I expand usage and share prompt templates and examples with the team. Adoption fails when it is mandated top-down without evidence; it works when testers see it remove work they dislike.",
  },
  // ——— Kỹ thuật kiểm thử ———
  {
    id: 'qa-tt01',
    category: 'techniques',
    question: 'What is equivalence partitioning, and how do you apply it?',
    answer:
      "Equivalence partitioning means grouping inputs that the system should treat the same way, then testing one representative from each group instead of every value. For example, if a discount applies to orders from 500,000 to 2,000,000 VND, I create partitions below, inside, and above that range, plus invalid partitions like negative amounts or text in a numeric field. The assumption is that if one value in a partition works, the others behave the same — which is why choosing the partitions from the business rules matters more than the number of test cases. I use it for input fields, user roles, account types, and any rule with categories.",
  },
  {
    id: 'qa-tt02',
    category: 'techniques',
    question: 'How do you use boundary value analysis in practice?',
    answer:
      "Defects cluster at the edges of ranges, so I test exactly on the boundary and one step on each side. For a field accepting 1 to 100 characters, that means 0, 1, 2, 99, 100, and 101. In banking and e-commerce I apply it to amounts, limits, dates, and quantities: minimum and maximum transfer amounts, the last day of a promotion, a cart with zero items, or a balance exactly equal to the payment. I combine it with equivalence partitioning — partitions tell me the groups, boundaries tell me where each group is most likely to break. Off-by-one errors and wrong comparison operators are exactly what this technique catches.",
  },
  {
    id: 'qa-tt03',
    category: 'techniques',
    question: 'When do you use decision table testing?',
    answer:
      "When the outcome depends on combinations of conditions, a decision table is the clearest way to make sure no combination is missed or contradictory. Each column is one rule: the conditions on top, the expected action below. I use it for eligibility and pricing rules — for example, whether a customer gets free shipping based on order value, membership level, and region — and for insurance or fee rules with several interacting conditions. Building the table often exposes gaps in the requirement itself, like a combination nobody defined. Once the table is agreed, each column becomes a test case, and impossible combinations can be removed deliberately instead of by accident.",
  },
  {
    id: 'qa-tt04',
    category: 'techniques',
    question: 'How do you test a workflow with state transition testing?',
    answer:
      "I first draw the states and the allowed transitions: for a booking, pending to confirmed to completed, or pending to cancelled. Then I test every valid transition, and just as importantly the invalid ones — a completed booking must not go back to pending, a cancelled order must not be payable. Invalid transitions are where real defects hide, because developers implement the happy path and forget to block the rest. I also test who can trigger each transition, since a customer and an admin usually have different rights, and what happens with double actions, like confirming twice or cancelling while payment is processing. Card lifecycles in banking — issued, active, blocked, expired — are a classic case where this technique pays off.",
  },
  {
    id: 'qa-tt05',
    category: 'techniques',
    question: 'What is use case testing, and where does it fit?',
    answer:
      "Use case testing follows the scenarios a real user performs to achieve a goal, including the alternative and exception flows, not just the main success path. For checkout, the main flow is pay and receive confirmation; the alternatives are payment declined, voucher expired, item out of stock at the last step, or the session timing out mid-payment. This technique is strong at finding integration and business-flow defects that field-level techniques miss, because it tests the system the way users actually experience it. I use it for end-to-end coverage of critical journeys, and combine it with boundary and negative cases inside each step.",
  },
  {
    id: 'qa-tt06',
    category: 'techniques',
    question: 'What is pairwise testing, and when is it worth using?',
    answer:
      "Pairwise testing covers every pair of parameter values with far fewer combinations than testing everything. If a form has five fields with four options each, full combination is over a thousand cases; pairwise usually needs only a few dozen, based on the observation that most defects are triggered by one or two interacting factors. I use it for configuration-heavy areas: payment methods crossed with currencies and customer types, or device, operating system, and browser combinations. It is not a substitute for risk analysis — the highest-risk combinations still get tested explicitly — but it gives systematic coverage where exhaustive testing is impossible.",
  },
  {
    id: 'qa-tt07',
    category: 'techniques',
    question: 'What is error guessing, and how do you make it systematic?',
    answer:
      "Error guessing is using experience to predict where developers and systems typically fail: empty inputs, duplicate submissions, very long text, special characters, expired sessions, negative numbers, or actions repeated quickly. On its own it can sound unstructured, so I make it systematic with a personal checklist built from defects I have actually seen, organized by area — input handling, money flows, dates and time zones, permissions, and concurrency. I apply the checklist to every feature and update it after each escaped defect. It complements formal techniques: they give coverage of what is specified, error guessing attacks what nobody specified.",
  },
  {
    id: 'qa-tt08',
    category: 'techniques',
    question: 'How do you run exploratory testing so it is not just random clicking?',
    answer:
      "I run it in time-boxed sessions with a charter: a clear mission, such as exploring refund behavior for partially paid orders, and I take notes on what I tried, what I found, and what questions remain. Before the session I prepare test data and think about risks; during it, I follow clues — a strange message or a slow response often leads to the real defect. Afterwards I debrief: defects logged, areas covered, and what deserves a scripted regression case. Exploratory testing is where I find the defects nobody wrote a test case for, especially in new features and complex workflows, but the charter and notes are what make it accountable rather than random.",
  },
  {
    id: 'qa-tt09',
    category: 'techniques',
    question: 'How do you combine test techniques for one feature? Walk me through an example.',
    answer:
      "Take a money transfer feature. I start with the business rules and use equivalence partitioning for account types and amount ranges, then boundary values at the minimum, maximum, and daily limit. Decision tables handle the combinations of sender status, receiver status, and currency that decide whether the transfer is allowed and what fee applies. State transition testing covers the transfer lifecycle — created, pending, completed, failed, reversed — including invalid moves. Use case scenarios run the full journey from login to confirmation, and error guessing adds duplicate submission, session expiry mid-transfer, and double-tapping the confirm button. Finally I verify the data directly: balances before and after, and the transaction records in the database. Each technique covers a different shape of risk, so together they give deep coverage without an explosion of test cases.",
  },
  {
    id: 'qa-tt10',
    category: 'techniques',
    question: 'What is the difference between black-box, white-box, and experience-based techniques?',
    answer:
      "Black-box techniques — equivalence partitioning, boundary values, decision tables, state transitions, use cases — design tests from the specification without looking at code, so they verify what the system should do. White-box techniques use the internal structure: statement and branch coverage, and path testing, mostly at unit and component level, to verify the code that exists is actually exercised. Experience-based techniques — error guessing and exploratory testing — rely on the tester's knowledge of the domain and of typical failures. In my work the balance is mostly black-box and experience-based at system level, with white-box coverage owned by developers in unit tests, which I review for the risky modules. A senior tester chooses the mix based on risk, not habit.",
  },
  {
    id: 'qa-tt11',
    category: 'techniques',
    question: 'What is cause-effect graphing, and how does it relate to decision tables?',
    answer:
      "Cause-effect graphing models how combinations of input conditions — the causes — produce outputs — the effects — using logical relationships like AND, OR, and NOT, plus constraints such as mutually exclusive or required conditions. The graph is then converted into a decision table, and each column becomes a test case. I reach for it when business rules are tangled and the requirement is written as scattered sentences: drawing the graph forces every relationship and constraint to be explicit, and contradictions surface immediately. For simpler rules I go straight to a decision table; the graph earns its keep when nobody can state the rules completely in one place.",
  },
  {
    id: 'qa-tt12',
    category: 'techniques',
    question: 'How does the classification tree method help design test cases?',
    answer:
      "The classification tree method breaks the input space into classifications — the aspects that matter, like payment method, customer type, and order value — and each classification into classes, such as card, wallet, or bank transfer. Test cases are then built by combining one class from each classification, systematically rather than by intuition. The tree makes coverage visible: you can see which classes have never been combined and which combinations are impossible. I find it especially useful in workshops with business analysts, because the tree is a picture everyone can challenge, and missing classes usually mean missing requirements.",
  },
  {
    id: 'qa-tt13',
    category: 'techniques',
    question: 'What is syntax testing, and how do you test invalid input formats?',
    answer:
      "Syntax testing targets the format of inputs: fields, files, and messages that must follow a defined structure, like an email address, a card number, a date, or an API (Application Programming Interface) payload. I test valid formats, then systematically break the syntax — missing separators, wrong lengths, illegal characters, swapped field order, extra whitespace, and values that look right but fail checksums. The expected behavior matters as much as rejection: a clear error message, no partial data saved, and no crash. For APIs I also fuzz the payload with wrong types and oversized values, because parsers are a classic source of security and stability defects.",
  },
  {
    id: 'qa-tt14',
    category: 'techniques',
    question: 'Explain white-box coverage criteria: statement, branch, condition, and MC/DC.',
    answer:
      "Statement coverage measures which lines of code were executed; branch coverage requires every decision to take both outcomes, true and false. Condition coverage goes further: each individual condition inside a decision must be true and false at least once. MC/DC — Modified Condition/Decision Coverage — requires proof that each condition independently affects the outcome, which is why it is mandated in safety-critical domains like aviation. Higher criteria find more defects but cost more effort, so I match the criterion to risk: branch coverage as a baseline for business logic, condition or MC/DC thinking for complex rules with money or safety impact. Coverage is a floor, not a goal — 100 percent coverage with weak assertions still misses defects.",
  },
  {
    id: 'qa-tt15',
    category: 'techniques',
    question: 'What is domain testing, and how is it different from boundary value analysis?',
    answer:
      "Boundary value analysis looks at one variable at a time; domain testing looks at boundaries in multiple dimensions at once, where a domain is the set of input combinations that should be treated the same way. A loan rule might depend on income and loan amount together, so the boundary is a line in two dimensions, not a single number. I test points on the boundary, just inside, and just outside, especially at corners where two boundaries meet, because comparison errors hide there. It is the natural extension of equivalence partitioning and boundary values when rules combine several numeric inputs, which happens constantly in banking and insurance calculations.",
  },
  {
    id: 'qa-tt16',
    category: 'techniques',
    question: 'What is metamorphic testing, and when do you need it?',
    answer:
      "Metamorphic testing is for situations where you cannot know the exact expected output — the oracle problem — but you know relationships that must hold between inputs and outputs. For a search function, adding a filter must never increase the number of results; for a currency converter, converting there and back should return approximately the original amount; for a recommendation or AI (Artificial Intelligence) feature, rephrasing the same question should not change the factual answer. I define these relations, run pairs of tests, and check the relationship instead of a fixed value. It is one of the few systematic techniques for search, optimization, and AI-driven features.",
  },
  {
    id: 'qa-tt17',
    category: 'techniques',
    question: 'What is mutation testing, and what does it tell you?',
    answer:
      "Mutation testing measures the quality of the test suite itself. Tools deliberately inject small faults into the code — flipping a comparison, changing an operator, removing a statement — creating mutants, then run the tests. If the suite still passes, that mutant survived, which means the tests cannot detect that kind of defect. The mutation score is the percentage of mutants killed. It is computationally expensive, so I apply it selectively to critical modules rather than the whole codebase. Its real value is exposing weak assertions: tests that execute code and check nothing meaningful look great in coverage reports and fail mutation testing immediately.",
  },
  {
    id: 'qa-tt18',
    category: 'techniques',
    question: 'What is model-based testing, and where does it pay off?',
    answer:
      "Model-based testing means building an abstract model of the system — often a state machine or workflow model — and generating test cases from the model instead of writing each one by hand. When requirements change, you update the model and regenerate, so coverage stays consistent. It pays off where behavior is state-heavy and long-lived: order lifecycles, card management, approval workflows, or protocol handling. The cost is building and maintaining the model, and the model itself can be wrong, so I validate it against the requirements with the business team. For simple CRUD (Create, Read, Update, Delete) features it is overkill; for complex state logic it finds paths humans forget.",
  },
  {
    id: 'qa-tt19',
    category: 'techniques',
    question: 'What is robust boundary testing, and why test invalid boundaries?',
    answer:
      "Standard boundary testing checks the edges of valid ranges; robust boundary testing also goes beyond them, into invalid values, to verify the system rejects them safely. For an age field accepting 18 to 99, robust testing adds 17 and 100, plus extremes like negative numbers, zero, and very large values. This matters because invalid input handling is where crashes, silent data corruption, and security holes live — a negative quantity that creates a refund, or an amount overflow that wraps to a small number. I always pair the check with the expected behavior: clear error, no state change, and no partial transaction left behind.",
  },
  {
    id: 'qa-tt20',
    category: 'techniques',
    question: 'How do you choose the strength of combinatorial testing — pairwise or higher?',
    answer:
      "Pairwise covers all two-way interactions; three-way covers all triples, at a much higher test count. I choose based on failure history and risk: most field defects come from one or two factors, so pairwise is my default for configuration testing. I go to three-way, or force specific combinations, where three factors genuinely interact — for example payment method, currency, and customer segment deciding fees and limits together. Tools generate the combinations either way; the senior decision is where to spend the budget. I also seed the generated set with the combinations the business fears most, so systematic coverage never crowds out known risks.",
  },

  // ——— API testing (bổ sung) ———
  {
    id: 'qa-p10',
    category: 'api',
    question: 'Which REST (Representational State Transfer) principles do you verify when testing an API (Application Programming Interface)?',
    answer:
      'I check three things in practice. First, resources: URLs (Uniform Resource Locators) should name nouns, not verbs — /accounts/123/transactions, not /getTransactions — and the HTTP (HyperText Transfer Protocol) method carries the action. Second, statelessness: each request must carry everything the server needs, such as the auth token, so I verify the API still works when requests land on different server instances and after a restart. Third, a uniform interface: consistent naming, status codes, and error shapes across endpoints. When these principles hold, the API is predictable for clients and much easier to test systematically.',
  },
  {
    id: 'qa-p11',
    category: 'api',
    question: 'How do GET, POST, PUT, PATCH, and DELETE differ, and what do safe and idempotent mean?',
    answer:
      'GET reads, POST creates or triggers an action, PUT replaces a resource completely, PATCH updates only the fields sent, and DELETE removes. Safe methods do not change state — GET is safe, so calling it must never create or modify data, which I test explicitly. Idempotent methods can be repeated with the same end result: GET, PUT, and DELETE are idempotent by design, while POST is not, which is why payment POSTs need an idempotency key. The classic bug I look for is PATCH behaving like PUT — wiping fields the client did not send — or PUT silently accepting a partial body.',
  },
  {
    id: 'qa-p12',
    category: 'api',
    question: 'How do you test API (Application Programming Interface) versioning and backward compatibility?',
    answer:
      'First I confirm how versions are exposed — in the URL (Uniform Resource Locator), like /v1/ and /v2/, or in a header — and that the old version keeps working unchanged while clients migrate. Then I run the existing contract and regression suites against the new version to catch breaking changes: removed or renamed fields, changed types, stricter validation, or different error codes. Adding a new optional field is usually safe; removing one or making an optional field required is not. I also check the deprecation path: old-version clients get a clear signal and a migration window, not a sudden 404.',
  },
  {
    id: 'qa-p13',
    category: 'api',
    question: 'How do you test rate limiting and throttling on an API (Application Programming Interface)?',
    answer:
      'I send requests above the agreed limit and verify the API (Application Programming Interface) returns 429 Too Many Requests, ideally with a Retry-After header telling the client when to try again. I check the limit is enforced per client or per token, so one abusive client cannot starve everyone else, and that the counter resets after the window passes. I also verify legitimate traffic just under the limit is unaffected, and that the limit applies to sensitive endpoints like login even more strictly, because that is where brute-force attacks land. Finally, the response must not leak internal details about the limiting infrastructure.',
  },
  {
    id: 'qa-p14',
    category: 'api',
    question: 'How do you test when a dependent third-party API (Application Programming Interface) is unavailable?',
    answer:
      'I replace the dependency with a mock or stub that I control, so I can simulate success, business errors, timeouts, and malformed responses on demand — cases the real sandbox rarely lets me trigger. Tools like WireMock or Postman mock servers work well, and contract tests keep the mock honest against the real provider. This lets the team keep testing our own logic, especially error handling and retry behavior, without being blocked by the partner. The risk is mock drift, so I re-verify against the real sandbox regularly and whenever the provider announces changes.',
  },
  {
    id: 'qa-p15',
    category: 'api',
    question: 'How do you manage test data for API (Application Programming Interface) tests?',
    answer:
      'Each test creates its own data through the API (Application Programming Interface) or a setup endpoint, uses unique values such as a generated email or reference ID, and cleans up after itself — that keeps tests independent and safe to run in parallel. I avoid depending on shared records that other testers or tests can mutate, because that is the number-one cause of flaky API suites. For data that is expensive to create, like a verified account, I use a small pool of dedicated test accounts with known states. Teardown matters as much as setup: leftover data eventually breaks pagination, search, and uniqueness checks.',
  },
  {
    id: 'qa-p16',
    category: 'api',
    question: 'How do you test a chained end-to-end API (Application Programming Interface) scenario?',
    answer:
      'I chain the calls the way a real client would: authenticate and extract the token, create a resource and capture its ID from the response, use that ID to update or query it, then delete it as cleanup. In Postman this is variables and test scripts; in code it is just passing values between requests. At each step I assert not only the status code but the state transition — after creation the resource is readable, after payment its status is PAID, after deletion it returns 404. Chained scenarios catch integration defects that single-endpoint tests miss, such as an ID format that one endpoint returns but another rejects.',
  },
  {
    id: 'qa-p17',
    category: 'api',
    question: 'What do you check about error responses in API (Application Programming Interface) testing?',
    answer:
      'Consistency first: every error should follow the same shape — a stable error code, a human-readable message, and ideally the field that failed validation — so clients can handle errors programmatically. Then safety: error responses must never leak stack traces, SQL (Structured Query Language) statements, internal file paths, or sensitive data, because attackers read error messages carefully. I trigger errors across many endpoints and compare their formats, and I check messages help the user without revealing system internals. Inconsistent or leaky errors are defects I raise even when the status code itself is correct.',
  },
  {
    id: 'qa-p18',
    category: 'api',
    question: 'How do you test file upload and download APIs (Application Programming Interfaces)?',
    answer:
      'For upload, I test the happy path with valid files, then the limits: maximum size, allowed file types, empty files, and a file whose extension lies about its content — a renamed executable should be rejected by content inspection, not trusted by name. I check the multipart request handling, the returned file ID or URL (Uniform Resource Locator), and that the stored file can be retrieved intact. For download, I verify the content type header, the file name, authorization — another user must not download my file by guessing the ID — and behavior for large files and interrupted downloads.',
  },
  {
    id: 'qa-p19',
    category: 'api',
    question: 'How do you test webhooks and callbacks?',
    answer:
      'Webhooks are asynchronous, so I test both directions: that our system sends them correctly, and that we handle incoming ones safely. For incoming callbacks I verify signature validation — a request with a wrong or missing signature must be rejected — plus duplicate delivery, because providers retry and the same event can arrive twice, so handling must be idempotent. I also test out-of-order events, such as a refund arriving before the payment confirmation, and slow or failing endpoints on our side to see the provider retry behavior. A local tunnel or a mock receiver lets me capture and replay real payloads.',
  },
  {
    id: 'qa-p20',
    category: 'api',
    question: 'How does testing a GraphQL API (Application Programming Interface) differ from REST (Representational State Transfer)?',
    answer:
      'With GraphQL there is usually one endpoint, and the client asks for exactly the fields it needs through queries and mutations, so over-fetching and under-fetching largely disappear. Testing shifts accordingly: I verify each query returns only the requested fields, that nested selections resolve correctly, and that authorization is enforced per field, not just per endpoint — a user might be allowed the order but not the customer email inside it. Errors are different too: GraphQL often returns 200 with an errors array, so status-code-only checks pass broken responses. I also watch query depth and complexity limits, because an expensive nested query can become a performance or denial-of-service problem.',
  },
  // ——— Database testing ———
  {
    id: 'qa-db01',
    category: 'database',
    question: 'What is database testing, and what are its main types?',
    answer:
      'Database testing verifies that data is stored, processed, and retrieved correctly and safely. I split it into three types. Structural testing checks the schema itself: tables, columns, data types, keys, constraints, indexes, and stored procedures. Functional testing checks behavior: transactions, triggers, and that business rules hold in the data layer, for example a balance never going negative. Non-functional testing covers performance under load, security of access, and backup and recovery. In my projects, functional checks through SQL (Structured Query Language) reconciliation are the daily work, with structural checks whenever the schema changes.',
  },
  {
    id: 'qa-db02',
    category: 'database',
    question: 'What are the ACID properties, and how do you test each one?',
    answer:
      'ACID stands for Atomicity, Consistency, Isolation, and Durability. Atomicity: a transaction succeeds completely or not at all — I kill a transfer midway and verify neither account changed. Consistency: the database moves only between valid states, so constraints like a non-negative balance hold after every transaction. Isolation: concurrent transactions do not see each other\'s half-finished work — I run parallel updates on the same record and check the final result. Durability: once committed, data survives a crash — I verify committed records are still there after a restart. Banking systems live or die by these four properties, so I test them explicitly, not by assumption.',
  },
  {
    id: 'qa-db03',
    category: 'database',
    question: 'How do you test database constraints?',
    answer:
      'I try to break each constraint type and verify the database rejects the bad data with a clean error. Primary key: inserting a duplicate ID must fail. Foreign key: creating an order for a non-existent customer must fail. Unique: registering the same email twice must fail. Not null: omitting a required field must fail. Check constraints: a negative amount or an end date before the start date must fail. I test at both layers — through the API (Application Programming Interface), which should validate first and return a friendly 400, and directly in SQL (Structured Query Language), because the database is the last line of defense when some other path writes data.',
  },
  {
    id: 'qa-db04',
    category: 'database',
    question: 'How do you test referential integrity and cascade behavior?',
    answer:
      'Referential integrity means child records always point to a real parent — no orphan orders without a customer. I test what happens when the parent is deleted or its key changes: does the schema cascade the delete to children, set their reference to null, or block the deletion entirely, and is that the intended business rule? Cascading deletes are dangerous, so I verify exactly which tables are affected and how many rows disappear. I also run orphan-detection queries after imports and migrations, because bulk loads are where integrity quietly breaks.',
  },
  {
    id: 'qa-db05',
    category: 'database',
    question: 'How do you test stored procedures, triggers, and views?',
    answer:
      'For stored procedures, I treat them like APIs (Application Programming Interfaces): call them with valid, boundary, and invalid parameters, and verify outputs, result sets, and side effects on tables. For triggers, I perform the firing action — insert, update, delete — and check the triggered effect happens exactly once and only when it should; a trigger that double-counts an audit row is a classic defect. For views, I verify the returned rows and columns match the underlying data and business definition, especially after the base tables change. I also check permissions: application accounts should not be able to bypass procedures and write tables directly where that is forbidden.',
  },
  {
    id: 'qa-db06',
    category: 'database',
    question: 'How do you test indexes and query performance?',
    answer:
      'I use EXPLAIN, or the execution plan, to see whether a query uses an index or falls back to a full table scan, then measure the query time with realistic data volume — an index that looks fine on a hundred rows can fail on ten million. After adding an index I re-run the same query to confirm the improvement and check that results are unchanged. I also remember the cost side: every index slows down inserts and updates, so over-indexing a write-heavy table hurts. The test is not "an index exists" but "the important queries are fast and writes are still acceptable".',
  },
  {
    id: 'qa-db07',
    category: 'database',
    question: 'How do you test transaction isolation and concurrency issues?',
    answer:
      'I run concurrent sessions against the same records and look for the classic anomalies. Dirty read: one transaction sees another\'s uncommitted change that later rolls back. Lost update: two users edit the same record and the second save silently overwrites the first. Deadlock: two transactions lock rows in opposite order and block each other — the system should detect it, roll one back cleanly, and let the user retry. A practical test is two simultaneous withdrawals from one account: the balance must end correct and never negative. These bugs never appear in single-user testing, so concurrency cases are part of my plan for any money or inventory feature.',
  },
  {
    id: 'qa-db08',
    category: 'database',
    question: 'How do you validate data mapping between the front end and the database?',
    answer:
      'I enter known values through the UI (User Interface) or API (Application Programming Interface), then query the database to confirm each field landed in the right column with the right type and value — and the reverse, seeding data in the database and checking how it displays. I pay special attention to transformations: dates and timezones, decimal rounding for money, boolean flags, and long text that might be silently truncated by a column limit. Field-length mismatches between front end and database are a recurring defect: the UI accepts 100 characters, the column holds 50, and data is lost without an error.',
  },
  {
    id: 'qa-db09',
    category: 'database',
    question: 'Which boundary data cases do you test in the database?',
    answer:
      'Null versus empty string versus zero — they are different values and reports treat them differently, so I verify which one the system stores and how queries count it. Maximum length strings, including multi-byte Vietnamese diacritics, because a column sized in bytes can truncate accented text. Special characters and quotes, which also probe SQL (Structured Query Language) injection safety. Dates at boundaries: leap day, year end, and timestamps near midnight in different timezones. And numeric extremes: the largest amount the column type holds, and values with more decimal places than the scale allows, to see whether they round or reject.',
  },
  {
    id: 'qa-db10',
    category: 'database',
    question: 'How do you test backup and restore?',
    answer:
      'A backup that has never been restored is just a hope, so I test the restore, not the backup job\'s green tick. In a test environment I restore from the backup and verify row counts, key balances, and referential integrity, plus that the application works against the restored database. I check point-in-time recovery: restore to just before a known bad change and confirm data after that point is excluded and data before it is intact. I also verify backup timing and retention match the recovery objectives the business agreed, and that failures alert someone instead of failing silently.',
  },
  {
    id: 'qa-db11',
    category: 'database',
    question: 'Explain SQL (Structured Query Language) joins with a practical testing example.',
    answer:
      'An inner join returns only matching rows from both tables; a left join returns all rows from the left table plus matches from the right, with nulls where there is no match; right join mirrors that, and full join keeps everything from both sides. My everyday testing use: find customers who have never placed an order with a left join from customers to orders where the order ID is null — that is also how I hunt orphan or missing data during reconciliation. Choosing the wrong join is a common reporting bug: an inner join quietly drops customers with no orders, so totals look plausible but are wrong.',
  },
  {
    id: 'qa-db12',
    category: 'database',
    question: 'What is the difference between WHERE and HAVING, and how do you use aggregates in testing?',
    answer:
      'WHERE filters rows before grouping; HAVING filters groups after aggregation. So "transactions over one million" is a WHERE condition, while "accounts with more than five transactions today" needs GROUP BY with HAVING COUNT(*) > 5. In testing I use aggregates for reconciliation: SUM of amounts per account, per day, or per status must match the report or the API (Application Programming Interface) totals exactly. Grouping by status and comparing counts is also how I spot records stuck in an unexpected state after a batch run.',
  },
  {
    id: 'qa-db13',
    category: 'database',
    question: 'When do you create test data with SQL (Structured Query Language) instead of the UI (User Interface) or API (Application Programming Interface)?',
    answer:
      'I use SQL (Structured Query Language) when I need states that are slow or impossible to reach through the UI (User Interface) — an account with five years of history, a loan exactly at its due date, or thousands of rows for a performance check. It is fast and precise, but it bypasses application validation, so I can create data the real system never would; I keep inserts consistent with business rules and constraints. In a shared test database I tag my data with a recognizable marker, use unique values, and clean up afterward so I do not break other testers. For end-to-end scenarios I still create data through the API (Application Programming Interface), because that path itself is under test.',
  },
  {
    id: 'qa-db14',
    category: 'database',
    question: 'How do you test audit fields and soft delete?',
    answer:
      'For audit fields, I create and update records as different users and verify created_at, created_by, updated_at, and updated_by are set correctly, that created fields never change on later updates, and that timestamps use a consistent timezone. For soft delete, I delete a record and verify it disappears from normal queries and the UI (User Interface) but remains in the table with a deleted flag or timestamp, related records stay consistent, and reports exclude it. I also test the tricky edges: re-creating a record with the same unique value after soft delete, and restoring a deleted record if the system supports it.',
  },

  // ——— Mobile testing ———
  {
    id: 'qa-m01',
    category: 'mobile',
    question: 'How does testing a native app, a hybrid app, and a mobile web app differ?',
    answer:
      'A native app is built for one operating system (OS), so I test OS-specific behavior: permissions, background limits, biometrics, and store rules on each platform separately. A hybrid app wraps web content inside a native shell, so I add checks on the bridge between the web view and native features like camera or storage, where many defects hide. A mobile web app runs in the browser, so there is no install or store review, but I must cover multiple browsers, viewport sizes, and touch behavior. The business logic tests overlap; what changes is where platform risk sits.',
    followUps: [
      { question: 'Which type is hardest to test well?', answer: 'Hybrid, in my experience, because failures can come from the web layer, the native shell, or the bridge between them, and error messages rarely say which. I isolate by testing the same flow in a plain browser and in the app to see where it breaks.' },
    ],
    shortAnswer:
      'Native apps need per-platform testing of permissions, background behavior, and store rules. Hybrid apps add risk at the web-view-to-native bridge. Mobile web needs browser and viewport coverage instead of install testing. I keep business tests shared and focus platform effort where the risk is.',
  },
  {
    id: 'qa-m02',
    category: 'mobile',
    question: 'How do you choose the device and OS (Operating System) matrix for mobile testing?',
    answer:
      'I start from real usage data: which devices and OS (Operating System) versions our users actually have, then pick a matrix that covers the top share plus the risky edges — the oldest supported OS, the newest OS, a low-end device with little memory, and the most common screen sizes. I use pairwise thinking so combinations stay manageable: every critical flow on the top devices, broader smoke coverage on the rest. The matrix is reviewed each release because user share shifts, and a device nobody uses should not eat test time.',
    followUps: [
      { question: 'What if the team has only a few physical devices?', answer: 'Then I prioritize ruthlessly: the most-used device for full regression, one low-end and one newest-OS device for smoke, and cloud devices or emulators for breadth. I also rotate which extra device gets attention each sprint.' },
    ],
    shortAnswer:
      'I build the matrix from real user data: top devices and OS versions, plus the oldest supported OS, the newest OS, and a low-memory device. Critical flows run on top devices, smoke tests cover the rest, and I review the matrix each release.',
  },
  {
    id: 'qa-m03',
    category: 'mobile',
    question: 'When are emulators and simulators enough, and when do you need real devices?',
    answer:
      'Emulators and simulators are fast, cheap, and great for early testing: layout, basic flows, many OS (Operating System) versions, and automated regression in continuous integration. But they do not reproduce real hardware behavior — camera quality, fingerprint sensors, GPS (Global Positioning System) accuracy, battery drain, heat, network switching, or manufacturer customizations. So my rule is: explore and automate on emulators, confirm critical flows and any hardware-touching feature on real devices, and always do a final pass on real devices before release.',
    followUps: [
      { question: 'What is a bug emulators commonly miss?', answer: 'Performance and memory problems on low-end phones. An app that feels smooth on a powerful emulator host can stutter or be killed by the OS on a two-gigabyte device, which is why I keep one weak real device in the matrix.' },
    ],
    shortAnswer:
      'Emulators are for speed and breadth: layout, basic flows, many OS versions, automated regression. Real devices are required for camera, biometrics, GPS, battery, network switching, and final pre-release checks, because hardware behavior cannot be simulated faithfully.',
  },
  {
    id: 'qa-m04',
    category: 'mobile',
    question: 'How do you test install, upgrade, and uninstall of a mobile app?',
    answer:
      'For a fresh install I check first-launch experience, default settings, and behavior with no account and no network. Upgrade testing is the risky part: I install the previous production version, create realistic data — logged-in session, drafts, downloaded files, settings — then upgrade and verify data survives, the session stays valid or re-login is graceful, and database migration does not corrupt anything. I also test upgrading across several versions, not just one step. For uninstall, I verify local data is removed and reinstalling does not resurrect stale state unexpectedly.',
    followUps: [
      { question: 'Why test upgrade from older versions, not just the last one?', answer: 'Because many users skip updates. A migration that works from the previous version can fail from three versions back, where the database schema differs more. I test from the oldest version still common in our user base.' },
    ],
    shortAnswer:
      'Fresh install: first launch, defaults, no account, no network. Upgrade: install the old production version, create real data and a session, upgrade, and verify data and login survive migration. Uninstall: local data gone, reinstall starts clean.',
  },
  {
    id: 'qa-m05',
    category: 'mobile',
    question: 'How do you test app permissions such as camera, location, and notifications?',
    answer:
      'I test the full permission lifecycle: first request with a clear explanation, grant, deny, deny permanently, and revoke later in system settings while the app is running or backgrounded. The app must degrade gracefully — a feature that needs the camera should explain why and offer a path to settings, never crash or loop the request. I also check timing: asking for location before the user sees value gets denied, so I verify we ask in context. Finally, after granting in settings and returning, the feature must work without restarting the app.',
    followUps: [
      { question: 'What permission bug do you see most often?', answer: 'The app checks permission once at startup and never again. If the user revokes it in settings and returns, the feature crashes or shows a blank screen. I always include revoke-and-return in my checklist.' },
    ],
    shortAnswer:
      'I test grant, deny, permanent deny, and revoking in settings mid-use. The app must explain, degrade gracefully, and never crash or loop requests. Permissions should be asked in context, and granting in settings must take effect without an app restart.',
  },
  {
    id: 'qa-m06',
    category: 'mobile',
    question: 'How do you test interruptions and background/foreground behavior?',
    answer:
      'I interrupt the app at sensitive moments: an incoming call during payment, a notification banner while typing, the alarm firing, low-battery warnings, and switching to another app mid-flow. Then I check state: form input preserved, payment not duplicated, timers and uploads resume or fail cleanly. For background behavior, I leave the app in the background for minutes and for hours, because the OS (Operating System) may kill it; on return it must restore the screen and session or explain re-login. I also test locking the screen during video, download, and navigation.',
    followUps: [
      { question: 'What is the classic interruption defect?', answer: 'Losing form data or duplicating a transaction. The user answers a call during checkout, returns, taps pay again, and gets charged twice. That is why payment flows need idempotency (sending the same request repeatedly still processes it once) plus state restoration.' },
    ],
    shortAnswer:
      'I interrupt at sensitive moments — calls during payment, notifications while typing, low battery, app switching — and verify state survives without duplication. I also background the app for minutes and hours; on return it must restore screen and session gracefully.',
  },
  {
    id: 'qa-m07',
    category: 'mobile',
    question: 'How do you test mobile network conditions, offline mode, and data synchronization?',
    answer:
      'I test on throttled connections — slow 3G, unstable Wi-Fi, high packet loss — not just full offline, because slow networks expose timeout, retry, and duplicate-submission bugs. Then airplane mode mid-action: submit a form, go offline, come back, and verify the app queues, retries once, and shows honest status. For synchronization, I create conflicts: edit the same record offline on the phone and online on the web, then reconnect and check the conflict rule — last write wins, merge, or ask the user — is applied and visible. I also switch between Wi-Fi and mobile data during uploads and downloads.',
    followUps: [
      { question: 'How do you simulate poor networks?', answer: 'With network throttling tools and the device developer options, plus a real weak-signal spot for sanity. I define profiles — slow 3G, lossy Wi-Fi, brief dropouts — so results are repeatable across builds.' },
    ],
    shortAnswer:
      'I test slow and lossy networks, not only offline, because they expose timeout and duplicate bugs. I go offline mid-action and verify queueing and single retry. For sync, I create offline-versus-online conflicts and check the resolution rule is applied and visible.',
  },
  {
    id: 'qa-m08',
    category: 'mobile',
    question: 'What do you check for gestures, orientation, and different screen sizes?',
    answer:
      'For gestures I test tap targets are large enough, swipe, pinch zoom, long press, and pull-to-refresh behave consistently, and that system gestures — back swipe, home indicator — do not conflict with in-app gestures. For orientation, I rotate on every key screen mid-task: video, forms with typed input, dialogs open; state must survive and layout must adapt, not stretch. For screen sizes, I check the smallest supported phone, a large phone, and a tablet if supported: text truncation, overlapping elements, keyboard covering input fields, and safe areas around notches. I also increase system font size, because accessibility settings break layouts quietly.',
    followUps: [
      { question: 'What layout bug appears only on small screens?', answer: 'The keyboard covering the submit button or the input being typed, with no way to scroll. It passes on large test phones and fails on compact ones, so the smallest supported screen is always in my matrix.' },
    ],
    shortAnswer:
      'Gestures: tap targets, swipe, pinch, long press, and no conflict with system gestures. Orientation: rotate mid-task with input and dialogs open; state survives. Screen sizes: smallest phone to tablet, truncation, keyboard overlap, notch safe areas, and large system fonts.',
  },
  {
    id: 'qa-m09',
    category: 'mobile',
    question: 'How do you test push notifications?',
    answer:
      'I test the whole chain: opt-in prompt timing, token registration, delivery when the app is in foreground, background, and killed, and what tapping does — it must deep link to the exact content, not just open the home screen. I check content correctness: title, body, image, badge count, and that sensitive data does not show on the lock screen. Then the negative paths: permission denied, notifications disabled in settings, expired token after reinstall, duplicate pushes, and a burst of many pushes at once. I also verify quiet hours and that marketing pushes respect opt-out immediately.',
    followUps: [
      { question: 'Why do pushes arrive on one platform but not the other?', answer: 'Usually configuration: certificates or keys for Apple Push Notification service (APNs) versus Firebase Cloud Messaging (FCM), or the app not registering the token after login. I compare token registration logs per platform before blaming the device.' },
    ],
    shortAnswer:
      'I test opt-in, token registration, delivery in foreground, background, and killed states, and that tapping deep links to exact content. I check badge counts, lock-screen privacy, denied permission, reinstall tokens, duplicates, and bursts.',
  },
  {
    id: 'qa-m10',
    category: 'mobile',
    question: 'How do you test deep links and universal links?',
    answer:
      'I test links from every entry point: push notification, email, SMS (Short Message Service), QR (Quick Response) code, and another app. Each link must open the exact screen with correct data, both when the app is already running and when it cold-starts. Then the hard cases: link opened while logged out — after login it should continue to the target, not dump the user home; expired or malformed links; links to deleted content; and the app not installed, which should fall back to the store or web page gracefully. I also check that back navigation from a deep-linked screen behaves sensibly.',
    followUps: [
      { question: 'What deep-link defect annoys users most?', answer: 'Tapping a notification about a specific order and landing on the home screen, forced to search manually. It usually means the link parameters are dropped during cold start or after login, so I test those two paths explicitly.' },
    ],
    shortAnswer:
      'I open links from push, email, SMS, QR codes, and other apps, in warm and cold start, and verify the exact screen and data. I test logged-out links continuing after login, expired or malformed links, deleted content, and app-not-installed fallback.',
  },
  {
    id: 'qa-m11',
    category: 'mobile',
    question: 'How do you test biometric login and PIN (Personal Identification Number) fallback?',
    answer:
      'I test enrollment, successful unlock, failed attempts, and the fallback path: after several biometric failures the app must offer PIN (Personal Identification Number) or password, with sensible lockout. I check edge cases: adding a new fingerprint in system settings should invalidate or re-verify biometric login for sensitive apps; removing all fingerprints; face recognition with glasses or in the dark; and biometric prompt appearing over sensitive screens after backgrounding. I also verify biometrics only unlock a locally stored key — the server should still enforce session expiry — and that canceling the prompt does not leave the app half-authenticated.',
    followUps: [
      { question: 'Why should adding a new fingerprint matter?', answer: 'Because whoever adds a fingerprint to an unlocked phone could then open the banking app. Sensitive apps detect biometric enrollment changes and force password re-entry; I test exactly that scenario.' },
    ],
    shortAnswer:
      'I test enrollment, success, repeated failure with PIN fallback and lockout, and adding or removing fingerprints in settings. Biometrics should unlock a local key while the server still enforces session expiry, and canceling must not half-authenticate the user.',
  },
  {
    id: 'qa-m12',
    category: 'mobile',
    question: 'How do you test in-app payment and purchase flows on mobile?',
    answer:
      'I test with sandbox accounts and test cards: successful purchase, declined card, insufficient balance, and canceling at the store payment sheet. The critical checks are around interruption and duplication: kill the app after paying but before confirmation, lose network during verification, tap buy twice — the user must receive the item exactly once and be charged exactly once. I verify receipt validation on the server, restore purchases after reinstall, refunds revoking entitlement, and subscription renewal, grace period, and expiry states. Prices must match the store, including currency and tax display per region.',
    followUps: [
      { question: 'What is the worst in-app purchase defect?', answer: 'Charging the user without delivering the item, usually when the app dies between store payment and server verification. The fix is server-side receipt validation with a pending-transaction queue, and I test that recovery path explicitly.' },
    ],
    shortAnswer:
      'I use sandbox accounts for success, decline, insufficient balance, and cancel. I kill the app after paying and drop the network during verification to prove no double charge and no lost item. I also test restore purchases, refunds, and subscription states.',
  },
  {
    id: 'qa-m13',
    category: 'mobile',
    question: 'How do you test mobile app performance: launch time, battery, memory, and size?',
    answer:
      'I measure cold start, warm start, and time to first meaningful content on a low-end device, not just flagships, and compare against the previous release to catch regressions. For battery, I run realistic sessions — video, location tracking, background sync — and watch for wake locks and excessive network polling. For memory, I navigate deeply, open many images, background and return, checking for leaks and OS (Operating System) kills. App size matters for users on limited storage and data, so I track download and installed size per release. Numbers go into the release report with device and conditions stated.',
    followUps: [
      { question: 'What performance issue do users report that labs miss?', answer: 'Battery drain from background behavior: frequent location checks or sync retries on poor networks. It rarely shows in short tests, so I include an overnight idle test and a weak-network session before major releases.' },
    ],
    shortAnswer:
      'I measure cold and warm start on low-end devices and compare with the previous release. I run realistic sessions for battery, deep navigation for memory leaks and OS kills, and track app size per release, always stating device and conditions.',
  },
  {
    id: 'qa-m14',
    category: 'mobile',
    question: 'How do you handle crash and ANR (Application Not Responding) testing and bug reporting on mobile?',
    answer:
      'For crashes, I try to reproduce with exact steps, then capture the stack trace, app version, device model, OS (Operating System) version, and whether it happens on other devices. ANR (Application Not Responding) means the main thread is blocked too long, so I note what the app was doing — heavy work on the UI (User Interface) thread, slow storage, or a deadlock. A good mobile bug report includes: steps, expected versus actual, device and OS, app build, network condition, video or screenshots, and logs with timestamps. I also monitor crash-free rate after release and treat a spike as a release blocker for rollout.',
    followUps: [
      { question: 'What makes a mobile crash report useless?', answer: 'Saying only \'the app crashed on my phone\' with no version, device, or steps. Without those, developers cannot reproduce it. I attach logs and check whether it is device-specific before filing.' },
    ],
    shortAnswer:
      'I reproduce crashes with exact steps and capture stack trace, app build, device, OS version, and network. For ANR I identify what blocked the main thread. Reports include steps, expected versus actual, video, and timestamped logs; crash-free rate gates rollout.',
  },
  {
    id: 'qa-m15',
    category: 'mobile',
    question: 'How do you approach mobile automation with Appium and cloud device farms?',
    answer:
      'With Appium I automate stable, high-value flows — login, core transactions, regression smoke — using accessibility identifiers rather than fragile text or coordinates, and I design for flakiness: explicit waits, no fixed sleeps, and retry only where the cause is understood. Emulators in continuous integration give fast feedback; a cloud device farm gives breadth across real devices and OS (Operating System) versions for nightly or pre-release runs. I keep the automated set small and reliable, because a flaky mobile suite that everyone ignores is worse than a smaller one people trust. Manual exploratory testing still covers gestures, interruptions, and hardware features.',
    followUps: [
      { question: 'Why do mobile automation suites become flaky?', answer: 'Timing and environment: animations, network variance, permission dialogs, and device differences. I fight it with explicit waits on state, not sleeps, resetting app state between tests, and quarantining tests whose flakiness I have not yet understood.' },
    ],
    shortAnswer:
      'I automate stable high-value flows with Appium using accessibility identifiers and explicit waits, run emulators in continuous integration for speed, and use cloud device farms for real-device breadth nightly. The suite stays small and trusted; manual testing covers hardware and interruptions.',
  },
  {
    id: 'qa-m16',
    category: 'mobile',
    question: 'How do you test app store releases: beta tracks, staged rollout, and forced update?',
    answer:
      'I test through the real distribution path: internal track or TestFlight builds installed the same way users get them, because store signing and packaging differ from debug builds. Before rollout I verify store listing, screenshots, permissions declared, and privacy labels match actual behavior. During staged rollout I watch crash-free rate, ratings, and key funnel metrics per version, with a halt plan if they degrade. For forced update, I test the minimum-version gate: old versions see a clear upgrade prompt, cannot bypass it into broken flows, and the gate does not trap users whose store region has not received the update yet.',
    followUps: [
      { question: 'Why test the store build if the debug build passed?', answer: 'Because signing, shrinking, and packaging can break things debug builds hide — obfuscation breaking reflection, missing resources, wrong entitlements. The store build is what users run, so it is what I sign off.' },
    ],
    shortAnswer:
      'I test store-signed builds via internal tracks or TestFlight, verify listing and privacy labels match behavior, and monitor crash-free rate and funnels during staged rollout with a halt plan. Forced update must block old versions clearly without trapping users.',
  },
  {
    id: 'qa-m17',
    category: 'mobile',
    question: 'What mobile security basics do you test as a manual tester?',
    answer:
      'I test what is observable: sensitive data not stored in plain text on the device, session tokens expiring and being revoked on logout, screenshots or recent-apps preview not leaking account numbers, and copy-paste or clipboard exposure of sensitive fields. I check the app warns or blocks on rooted or jailbroken devices if policy requires, that traffic uses HTTPS (HyperText Transfer Protocol Secure) everywhere with no sensitive data in URLs (Uniform Resource Locators), and that deep links cannot trigger actions like transfers without authentication. Certificate pinning and code-level checks belong to security specialists, but I verify the behavior they produce, such as rejecting a man-in-the-middle proxy setup.',
    followUps: [
      { question: 'Where does manual security testing stop?', answer: 'At behavior I can observe. I do not reverse-engineer binaries or attack cryptography; I verify storage, session, transport, and access-control behavior, and escalate code-level concerns to security specialists with concrete reproduction steps.' },
    ],
    shortAnswer:
      'I test observable security: no plain-text sensitive storage, token expiry and logout revocation, no leaks in screenshots or recent-apps preview, root or jailbreak handling per policy, HTTPS everywhere, and deep links requiring authentication for sensitive actions.',
  },
  {
    id: 'qa-m18',
    category: 'mobile',
    question: 'How do you test accessibility and localization on mobile?',
    answer:
      'For accessibility I enable the screen reader — VoiceOver or TalkBack — and complete key flows by listening: every control needs a meaningful label, focus order must follow the visual order, and images need descriptions or be marked decorative. I also test large system fonts, bold text, dark mode, and reduced motion, checking nothing truncates or overlaps. For localization, I switch to the longest language we support, check date, number, and currency formats, right-to-left layout if applicable, and that translated strings fit buttons without clipping. Pseudo-localization early in development catches hard-coded strings before real translation arrives.',
    followUps: [
      { question: 'What accessibility defect is most common in mobile apps?', answer: 'Icon-only buttons with no label, so the screen reader announces just \'button\'. It is cheap to fix and easy to catch by tabbing through the screen with the screen reader on, which is part of my checklist.' },
    ],
    shortAnswer:
      'I complete key flows with VoiceOver or TalkBack, checking labels and focus order, plus large fonts, dark mode, and reduced motion. For localization I test the longest language, date and currency formats, right-to-left layout, and string fitting.',
  },
  {
    id: 'qa-m19',
    category: 'mobile',
    question: 'How do you handle OS (Operating System) fragmentation and version-specific behavior?',
    answer:
      'Fragmentation means behavior differs by OS (Operating System) version and manufacturer: background limits, permission models, notification rules, and battery optimization all changed across versions, and some manufacturers kill background apps aggressively. I keep a checklist of version-sensitive behaviors and test them on the oldest supported version, the version where a rule changed, and the latest. When a new OS beta appears, I run smoke tests early so we find breakage before users upgrade. I also read release notes for behavior changes — scoped storage, exact alarms, photo picker — and turn each into a targeted test instead of hoping regression catches it.',
    followUps: [
      { question: 'Can you give an example of a version-specific break?', answer: 'Background location and exact alarms were restricted in newer Android versions, so reminder features silently stopped firing after an OS upgrade. The app code did not change; the platform rules did. That is why OS release notes are test input for me.' },
    ],
    shortAnswer:
      'I track version-sensitive behavior — background limits, permissions, notifications, battery rules — and test on the oldest supported version, the version where rules changed, and the latest. New OS betas get early smoke tests, and release notes become targeted tests.',
  },
  {
    id: 'qa-m20',
    category: 'mobile',
    question: 'What is your regression strategy for mobile releases?',
    answer:
      'I layer it. Automated smoke and core-flow tests run on every build on emulators. Before release, a focused manual regression covers what automation cannot: permissions, interruptions, gestures, hardware features, and upgrade from the previous production version, on the device matrix\'s top devices. Risk decides depth: areas changed in this release and historically fragile areas get full attention; stable areas get smoke coverage. After release, staged rollout metrics — crash-free rate, store ratings, support tickets — act as the final regression signal, with a halt and hotfix plan ready. Every escaped defect becomes a new test case or checklist item.',
    followUps: [
      { question: 'How do you keep mobile regression from growing forever?', answer: 'I prune by value: tests that never fail and cover low-risk areas move to less frequent runs, duplicates are merged, and automation absorbs stable checks. The goal is a regression set that fits the release cadence without cutting critical coverage.' },
    ],
    shortAnswer:
      'Automated smoke on every build, focused manual regression before release for permissions, interruptions, hardware, and upgrade paths on top devices. Risk decides depth, staged rollout metrics are the final signal, and escaped defects become new tests.',
  },
  // ——— Bổ sung: mobile, accessibility, hiệu năng, Playwright, Agile ———
  {
    id: 'qa-f11',
    category: 'fundamentals',
    question: "What is the difference between functional and non-functional testing?",
    answer:
      "Functional testing checks what the system does: each feature behaves according to the requirements, for example a transfer moves the right amount to the right account. Non-functional testing checks how well it does it: performance, security, usability, accessibility, reliability, and compatibility. A feature can pass every functional test and still fail users because it takes ten seconds to respond or cannot be used with a keyboard. So when I plan testing, I list the non-functional requirements explicitly, with measurable targets agreed with the team, because they are the ones most often left unstated.",
  },
  {
    id: 'qa-f12',
    category: 'fundamentals',
    question: "What is static testing, and what can a QA (Quality Assurance) find in reviews?",
    answer:
      "Static testing examines work products without running the software: reviewing requirements, user stories, designs, test cases, and code, plus static analysis tools such as linters. In requirement reviews I look for ambiguity, missing rules, contradictions, and acceptance criteria that cannot be tested, such as \"the page should load fast\" with no number. Finding a gap at this stage costs a conversation; finding it after release costs a fix, a retest, and sometimes an incident. That is why I treat reviews as real testing work, with their own findings recorded, not as a formality.",
  },
  {
    id: 'qa-t16',
    category: 'deep',
    question: "What is accessibility testing, and how do you approach it?",
    answer:
      "Accessibility testing checks that people with disabilities can use the product — people who use screen readers, keyboards only, magnification, or who have low vision or color blindness. The usual reference is WCAG (Web Content Accessibility Guidelines), built on four principles: content must be perceivable, operable, understandable, and robust. My approach combines three layers: automated scans to catch obvious issues like missing labels or low contrast, manual keyboard and screen reader checks of the key user journeys, and accessibility acceptance criteria in user stories so it is designed in rather than patched at the end. Automated tools only find a part of the problems, so the manual layer is not optional.",
  },
  {
    id: 'qa-t17',
    category: 'deep',
    question: "How do you test keyboard navigation and screen reader support?",
    answer:
      "For keyboard, I put the mouse away and complete the main journeys using only Tab, Shift+Tab, Enter, Space, the arrow keys, and Escape. I check that every interactive element can be reached, the focus order follows the visual order, the focus indicator is always visible, dialogs trap focus and return it when closed, and nothing creates a keyboard trap. For screen readers, I use a real one such as NVDA (NonVisual Desktop Access) on Windows or VoiceOver on Apple devices, and listen for meaningful names on buttons and links, correct headings and landmarks, form labels and error messages being announced, and dynamic updates such as a success message being read out.",
  },
  {
    id: 'qa-t18',
    category: 'deep',
    question: "Which accessibility checks can you automate, and what are the limits?",
    answer:
      "I can automate rule-based checks with a library such as axe-core, run inside Playwright or the CI (Continuous Integration) pipeline on the main pages: missing alt text, missing form labels, insufficient color contrast, invalid ARIA (Accessible Rich Internet Applications) attributes, duplicate IDs, and missing page language. I fail the build on new serious violations, so regressions are caught early. The limits are important: a tool can see that an image has alt text but not whether the text is meaningful, and it cannot judge focus order, whether a flow makes sense with a screen reader, or whether error messages are understandable. Those still need manual checks on the key journeys.",
  },
  {
    id: 'qa-t19',
    category: 'deep',
    question: "How do you plan a performance test?",
    answer:
      "I have not run a full load test on a project yet; I am learning this with JMeter, so here is how I would plan one. I would start with the question the test must answer, such as \"can checkout handle the expected peak with p95 response time under two seconds?\", and agree those targets with the team rather than inventing them. Then I would build a workload model from production analytics or business forecasts: which journeys, in what mix, how many concurrent users, and the arrival rate. The environment should be as close to production as possible, with realistic data volumes, and a baseline recorded before any change so results can be compared. Finally I would choose the test types — load at expected peak, stress beyond it, soak over several hours — and which server metrics to monitor during the run.",
  },
  {
    id: 'qa-t20',
    category: 'deep',
    question: "Which metrics do you look at in a load test report?",
    answer:
      "From what I have learned, the numbers must be read together. On the client side they are throughput in requests or transactions per second, response time percentiles such as p90, p95, and p99, and the error rate, because high throughput with rising errors is not a success. I would not rely on the average response time, since it hides the slow tail that real users feel. On the server side I would look at CPU (Central Processing Unit), memory, garbage collection, thread and connection pool usage, database query time, and queue lengths, to see which resource saturates first. I would also look at the trend over time: response time that keeps climbing at a constant load often points to a leak or a growing queue.",
  },
  {
    id: 'qa-t21',
    category: 'deep',
    question: "What makes a load test script realistic?",
    answer:
      "As I understand it from learning JMeter, recording a journey once and replaying it with many users is not enough. The script needs correlation — capturing dynamic values such as session tokens or order IDs from one response and using them in the next request — and parameterization, so each virtual user logs in with a different account and searches different data instead of hitting the same cached record. It also needs think time between steps and a gradual ramp-up, because real users do not fire requests continuously or all arrive in the same second. I would add checks on response content too, because a fast error page is not a successful transaction.",
  },
  {
    id: 'qa-t22',
    category: 'deep',
    question: "Response times degrade under load. How do you find the bottleneck?",
    answer:
      "I have not done this on a full load test yet, but this is the approach I would take. First I would find the load level where the degradation starts and which requests are affected — all of them, which suggests a shared resource, or only some, which points to specific code or queries. Then I would work with developers and DevOps to compare that moment with server metrics: CPU or memory at the limit, connection pool or thread pool exhausted, slow database queries, lock waits, or a queue growing. APM (Application Performance Monitoring) traces help here, because they show where the time is spent inside one slow request, across services and database calls. The team should change one thing at a time and rerun the same test, so it is clear which fix actually helped.",
  },
  {
    id: 'qa-a13',
    category: 'automation',
    question: "How do Playwright's auto-waiting and web-first assertions work?",
    answer:
      "Before an action such as click or fill, Playwright automatically waits until the element is actionable: attached to the page, visible, stable rather than animating, enabled, and able to receive the event. Web-first assertions like expect(locator).toHaveText() or toBeVisible() keep retrying until the condition is true or the timeout expires, instead of checking once. Together they remove most of the need for explicit waits and almost all fixed sleeps, which are a main source of flaky tests. The common mistake is reading a value first, for example with textContent(), and then asserting on it with a plain expect, which loses the retry and brings the flakiness back.",
  },
  {
    id: 'qa-a14',
    category: 'automation',
    question: "How do you handle login and authentication in Playwright tests?",
    answer:
      "Logging in through the UI (User Interface) in every test is slow and makes every test depend on the login page. Instead, I log in once in a setup project — through the UI or, faster, through the API (Application Programming Interface) — and save the browser state with storageState, which stores cookies and local storage in a file. Other test projects declare a dependency on that setup and reuse the saved state, so they start already authenticated. For different roles I keep one state file per role, the state files stay out of version control, and the login flow itself still has its own dedicated tests.",
  },
  {
    id: 'qa-a15',
    category: 'automation',
    question: "How and when do you mock network requests in Playwright?",
    answer:
      "Playwright can intercept requests with page.route(): I can fulfill a request with a fake response, modify a real response, abort it, or simply wait for it and inspect what the app sent. I use mocking to reach states that are hard to create with real data — an empty list, a five-hundred server error, a timeout, a very long name, or a third-party service that has no test environment. It also makes UI (User Interface) tests faster and more stable when the backend is not what that test is checking. The risk is that mocks drift from the real API (Application Programming Interface), so I keep the mock data based on the real contract and still run end-to-end tests against the real backend for the critical journeys.",
  },
  {
    id: 'qa-a16',
    category: 'automation',
    question: "What are Playwright fixtures, and why use them?",
    answer:
      "A fixture is a reusable piece of test setup that Playwright creates on demand and cleans up automatically. The built-in ones, such as page, context, and request, are already fixtures; with test.extend I add my own, for example a logged-in page, a page object, or a test user created through the API (Application Programming Interface) and deleted after the test. A test only declares which fixtures it needs, so setup is not copied between files, and the teardown code after use() runs even when the test fails. Fixtures can be test-scoped, created for every test, or worker-scoped, created once per worker, which is useful for expensive resources.",
  },
  {
    id: 'qa-a17',
    category: 'automation',
    question: "A Playwright test fails only in CI (Continuous Integration). How do you debug it?",
    answer:
      "I configure the pipeline to keep evidence: trace on the first retry, screenshots and video on failure, all published as artifacts. The trace viewer is the most useful tool, because it shows every action with a DOM (Document Object Model) snapshot before and after, plus network calls and console logs, so I can see what the page really looked like at the moment of failure. Then I compare CI with my machine: headless mode, screen size, slower CPU, parallel workers sharing data, time zone, and test data that exists locally but not in CI. I reproduce locally with the same settings, and if the cause is a race or shared data, I fix the test or the app rather than just adding retries.",
  },
  {
    id: 'qa-l13',
    category: 'leadership',
    question: "What is the Definition of Done, and what does QA (Quality Assurance) contribute to it?",
    answer:
      "The Definition of Done is the team's shared checklist that every backlog item must meet before it counts as finished — for example code reviewed, acceptance criteria tested, automated tests added and passing, no open critical defects, and documentation updated. It is different from acceptance criteria, which are specific to one story; the Definition of Done applies to all of them. As QA, I help make the testing parts concrete and checkable, such as which test levels are required and what happens to known minor defects. I also raise it in retrospectives when items keep being called done while important checks are skipped.",
  },
  {
    id: 'qa-l14',
    category: 'leadership',
    question: "What does a QA (Quality Assurance) engineer do in each Scrum event?",
    answer:
      "In backlog refinement I ask questions that expose missing rules and edge cases, and help write testable acceptance criteria — often in a short three amigos session with the product owner and a developer. In sprint planning I make sure testing effort, test data, and environment needs are part of the estimate, not an afterthought. In the daily scrum I raise blockers early, such as a broken environment or a story that is not yet testable. In the sprint review I can demonstrate tested behavior and note known limitations, and in the retrospective I bring quality facts — escaped defects, flaky tests, late handovers — so improvements are based on evidence.",
  },
  {
    id: 'qa-l15',
    category: 'leadership',
    question: "How do you avoid all the testing being squeezed into the last days of a sprint?",
    answer:
      "That pattern is a mini-waterfall inside the sprint, and the fix is mostly about flow, not about testers working faster. I encourage splitting stories into smaller slices that can be finished and tested within a few days, and limiting how many stories are in progress at once, so items reach testing continuously. I start test design during development, test early builds or feature branches, and pair with developers on automation so tests are written together with the code. If the board still shows everything arriving on the last day, I bring that data to the retrospective, because it is a team problem rather than a QA problem.",
  },
  // ——— JMeter ———
  ...JMETER_ITEMS,
];

for (const item of QA_ITEMS) {
  const short = QA_SHORT[item.id];
  if (short) item.shortAnswer = short;
  const followUps = QA_FOLLOW_UPS[item.id];
  if (followUps) item.followUps = followUps;
}
