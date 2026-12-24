// Bản rút gọn ~30 giây (QA_SHORT) và câu hỏi đào sâu (QA_FOLLOW_UPS) cho ngân hàng hỏi–đáp kỹ thuật QA.
// Ghép theo id với QA_ITEMS trong english-qa.ts (gắn vào item ở cuối file đó), cùng cách làm với MOCK_SHORT.
// Bản rút gọn chỉ tóm lại ý của câu trả lời mẫu — không thêm số liệu hay kinh nghiệm cá nhân mới.

export const QA_SHORT: Record<string, string> = {
  // ——— Kiến thức nền tảng ———
  'qa-f01':
    'Severity is technical impact — how badly the defect breaks the system. Priority is business urgency — how soon it must be fixed. A payment crash is high on both; a visible homepage typo is low severity but can be high priority. QA assesses severity; priority is agreed with the product owner.',
  'qa-f02':
    'Verification asks "are we building it right?" — reviewing documents, designs, and code against the specification without running the software. Validation asks "are we building the right thing?" — running the software to see whether it meets user needs.',
  'qa-f03':
    'Six phases: requirement analysis, test planning, test design, environment setup, execution with defect logging, and closure with a summary report and lessons learned. In Agile the same cycle repeats in a smaller form every sprint.',
  'qa-f04':
    'Smoke testing is broad and shallow: is the new build stable enough to test at all? If it fails, the build is rejected. Sanity testing is narrow and deeper: after a small fix, does that specific area work and nothing directly related break?',
  'qa-f05':
    'Retesting reruns the exact failed cases after a fix to confirm the defect is gone. Regression reruns previously passed tests around the change to confirm nothing else broke. Retesting targets the defect; regression targets its impact.',
  'qa-f06':
    'New, Assigned, Open while the developer works, Fixed, then the tester retests: Verified and Closed if it passes, Reopened if not. Side exits are Deferred, Rejected, and Duplicate. Clear transitions keep everyone aligned on what is really done.',
  'qa-f07':
    'Entry criteria say when testing may start — reviewed requirements, a stable environment, data ready, a build that passes smoke. Exit criteria say when it may stop — critical cases run, the agreed pass rate, no open blockers, the summary report done. Both go in the test plan upfront.',
  'qa-f08':
    'Black-box tests behavior from inputs and outputs without seeing code. White-box designs tests from the code structure — paths and branches — usually in developer unit tests. Grey-box uses partial knowledge, like checking the database or API contract while testing as a user.',
  'qa-f09':
    'Exploratory testing is learning, designing, and executing tests at the same time instead of following scripts. I use it when requirements are unclear, time is short, or an area is new and risky — in time-boxed sessions with a charter, turning key findings into regression cases.',
  'qa-f10':
    'Four sections decide success: scope with explicit out-of-scope, entry and exit criteria, environment and test data, and risks with mitigation. Approach, schedule, roles, and deliverables sit around them. Keep it short, living, and actually read.',

  // ——— Thiết kế & chiến lược test ———
  'qa-d01':
    'Happy path first, then negatives — wrong password, empty fields, unknown email — with error messages that do not reveal which part was wrong. Then security: masking, SQL injection, lockout after failed attempts, session timeout. Finally usability: tab order, Enter key, remember-me, mobile layout.',
  'qa-d02':
    'Risk-based testing: test first and deepest where business impact and failure likelihood are highest — money flows, core journeys, recently changed code. Then state clearly what will not be tested and the risk, so the decision is shared and documented.',
  'qa-d03':
    'Equivalence partitioning to group inputs that behave the same, boundary values because defects cluster at the edges, decision tables for combined business rules, and state transitions for workflows. Together they give strong coverage with far fewer cases.',
  'qa-d04':
    'Ask early and write my assumptions down so the team can correct them. Use every source — mockups, similar features, API docs — then explore the riskiest assumptions and raise clarification tickets. I never silently guess the expected result.',
  'qa-d05':
    'A strategy is organization-level, stable, and answers how we test — test types, tools, environments, quality measures. A plan is per project or release, changes as the project moves, and answers what, who, and when — scope, schedule, resources, entry and exit criteria.',
  'qa-d06':
    'Break the work down — analysis, design, data, execution, retest and regression, reporting — and estimate each part. Use three-point estimates for uncertain parts, add a buffer for fix cycles and clarifications, then compare estimates with actuals to improve next time.',
  'qa-d07':
    'Successful payment with each method, checking confirmation, order status, and database records. Then declines, expired cards, and timeouts with no double charge. Idempotency by submitting twice, refunds, amounts verified with SQL, and webhook callbacks in the gateway sandbox.',
  'qa-d08':
    'Prioritize test effort by impact times probability. A redesigned checkout is high impact and high probability, so it gets the deepest testing; a rarely used admin report gets a light check. The priorities are explicit and agreed with stakeholders.',
  'qa-d09':
    'Protect the critical paths, agree a reduced scope in writing with the product owner, run work in parallel where possible, and report status honestly and often. What I never do is silently skip testing and hope.',
  'qa-d10':
    'A developer can reproduce it without asking me anything: a clear title, environment and build, exact steps, expected versus actual result, evidence like screenshots or logs, how often it happens, and a first severity assessment.',
  'qa-d11':
    'Impact analysis first: which modules, tables, and journeys the change touches. Then renegotiate scope or timeline, focus execution on core flows plus sanity and regression on affected areas, and send the updated plan back for approval so the remaining risk is a shared decision.',
  'qa-d12':
    'Scope with stakeholders, effort estimates, environment and test data needs, and the risks I find while reading requirements. During execution I keep the plan alive — scope changes, entry and exit criteria, and residual risk for the release decision.',
  'qa-d13':
    'Testing stops when continuing wastes effort: a blocker in the main flow, an unstable environment, a core API returning repeated 500 errors, or data too inconsistent to test. Suspension and resumption criteria are agreed in the test plan upfront.',
  'qa-d14':
    'Yes, but a lean one or two pages per sprint: sprint goal, stories to test, environment and data, Definition of Done, entry and exit criteria, and the end-of-sprint regression. The stable parts live in the test strategy.',

  // ——— Automation testing ———
  'qa-a01':
    'Layers: a core with driver setup, configuration, and reporting; page or component objects that hide the UI; a test data layer; and tests written in business language. Config per environment, parallel runs, screenshots on failure — and the framework is treated as a product.',
  'qa-a02':
    'Automate stable, repetitive, high-value checks: smoke, core-journey regression, data-heavy validation. Do not automate features still changing every sprint, one-off checks, or anything needing human judgment like visual design. If it will run many times on a stable area, automation pays off.',
  'qa-a03':
    'A flaky test is a defect in the suite, because people stop trusting it. I make flakiness visible, fix the usual causes — bad waits, shared data, test dependencies — and quarantine a test with a ticket if it cannot be stabilized quickly.',
  'qa-a04':
    'Context decides. Playwright for new web projects: auto-waiting, fast parallel runs, trace viewer, multiple contexts. Selenium has a bigger ecosystem and language support, and a mature existing Selenium suite is usually worth improving, not rewriting.',
  'qa-a05':
    'A pattern where each page or component is a class exposing its elements and actions, so tests call loginPage.loginAs(user) instead of raw locators. When a locator changes, I fix one class. In big suites I split it into smaller component objects.',
  'qa-a06':
    'Unit tests and a fast smoke suite on every pull request, blocking the merge if they fail. Full regression nightly and on release branches, in parallel. Results go to the team channel and failures are investigated the same morning — fast feedback is the point.',
  'qa-a07':
    'Each test creates its own unique data through the API or database seeding, never depending on shared records, so parallel runs do not collide. Tests clean up after themselves, and data is always synthetic, never real customer data.',
  'qa-a08':
    'No fixed sleeps. Rely on auto-waiting, and otherwise wait for a meaningful condition — visible element, finished request, changed URL. Use stable locators like roles, labels, and test IDs instead of layout-based XPath, and raise hard-to-reach elements as testability issues.',
  'qa-a09':
    'Compare the cost of building and maintaining the suite with the manual effort it replaces and the cost of defects it catches early, and track escaped defects in automated areas. I report the numbers regularly, because automation that cannot show value loses its budget.',
  'qa-a10':
    'Readable tests in business language, small reusable components instead of copy-paste, and refactoring planned as real work. Review test code like production code, delete tests that protect nothing, and track suite health: duration, flakiness, failure causes.',
  'qa-a11':
    'The same test logic runs with many data sets from a file, table, or fixtures — ideal for validation rules like twenty coupon codes in one test. Keep the data readable with the expected result on each row, so a failure shows which data set broke.',
  'qa-a12':
    'Tests must be independent first: no shared accounts, shared data, or ordering assumptions. Then split them across workers and shard them across CI jobs, and keep each test short, because one long test becomes the bottleneck.',

  // ——— API testing ———
  'qa-p01':
    'API testing checks business logic directly at the service layer — faster, more stable, and possible before the UI exists. UI testing covers the real user experience but is slower and more fragile. Most logic checks belong at the API level; the UI keeps a small set of end-to-end journeys.',
  'qa-p02':
    '400 means the payload is invalid, 401 means identity is not established, and 403 means you are known but not allowed — like changing an account ID to someone else\'s. Around them: 200 and 201 for success, 404 missing, 409 conflict, and a 500 should never appear in normal testing.',
  'qa-p03':
    'Authentication: valid, invalid, expired, and missing tokens each give the right status code. Authorization: different roles, and a normal user must not reach admin endpoints or another user\'s data by changing an ID. Tokens must also stop working after logout or a password change.',
  'qa-p04':
    'Missing fields, wrong types, out-of-range values, malformed JSON, empty bodies, very long strings, special characters, wrong HTTP methods, and unsupported content types. The API should answer with clean 400 errors, never a 500.',
  'qa-p05':
    'Contract testing checks that an API consumer and provider agree on endpoints, fields, and types without a full integration environment. With a tool like Pact, the consumer records expectations and the provider verifies them in CI, so breaking changes appear in minutes.',
  'qa-p06':
    'Beyond the status: the body and schema — right fields and types, no leaked sensitive data; response time against the SLA; headers like content type and security headers; and a database check that what the API returned is what was stored.',
  'qa-p07':
    'Repeating the same request has the same effect as sending it once. Payment APIs use an idempotency key. I test double taps and concurrent duplicate requests with the same key: the account is debited exactly once, and duplicates return the first result or a clear error.',
  'qa-p08':
    'Page size respected, no overlap and no skipped records between pages, edge pages like zero and beyond the last, combined filters and filters that match nothing, a total count that matches, and a stable sort order across pages.',
  'qa-p09':
    'On timeout the transaction must go to PENDING, not FAILED, because the partner may already have taken the money. Then I test the recovery: retries without duplicates, late callbacks or status inquiries, and the reconciliation job that settles the true final state.',

  // ——— Quy trình & lãnh đạo ———
  'qa-l01':
    'Treat it as a discussion about evidence, not a conflict. Reproduce it live with steps, logs, and user impact, and re-check the requirement. If the requirement is ambiguous, the product owner decides and the decision goes on the ticket.',
  'qa-l02':
    'When regression finds a serious defect close to release, I present data instead of just saying no: the failure rate, the business impact, and how long the fix and retest would take. Stakeholders accept pushback when QA brings numbers and options.',
  'qa-l03':
    'Pair testing while explaining my thinking out loud, specific and kind reviews of their test cases and bug reports, then gradually their own areas and small goals like a first automated test or leading a minor test cycle.',
  'qa-l04':
    'Defect leakage to production first, then regression automation coverage, flaky test rate, and time from bug report to verified fix. I translate them into release confidence for the business, and only keep metrics that change decisions.',
  'qa-l05':
    'Moving quality work earlier, where defects are cheapest: QA in requirement and design reviews, testability questions before code exists, acceptance criteria with examples, and API tests ready when the endpoints are. It prevents wrong features, not just bugs.',
  'qa-l06':
    'Sign-off follows the exit criteria from the test plan. I write a clear report — what was tested, what was not and why, remaining risks, my recommendation. If critical defects are open I recommend against release, in business terms, so any override is an informed decision.',
  'qa-l07':
    'Find the biggest pain with data, then change one thing at a time with a clear goal — for example a smoke suite in CI when builds keep arriving broken. Pilot it, measure it, then roll it out. Small proven improvements stick; big-bang changes fail.',
  'qa-l08':
    'With product owners: clarity — early refinement, acceptance criteria as examples, flagging untestable requirements. With developers: partnership — shared test ideas, agreed test IDs and contracts, mutual reviews. QA should be a collaborator from day one, not an inspector at the end.',
  'qa-l09':
    'Reproduce fast from logs and a test account, confirm the cause, and support the rollback or fix decision. Afterwards, lead the follow-up: the missing scenario goes into regression and the process gets a guard, like a checklist or a canary release.',
  'qa-l10':
    'Go back to risk and business impact and make the trade-offs visible: list the tasks, estimate the cost of delaying each, and agree the order in writing. Protect focus, and if it is still impossible, say so early with options.',
  'qa-l11':
    'Privately, promptly, and about the work, not the person, with concrete examples and one agreed improvement — then check in and recognize progress. I also ask whether my instructions or our templates failed them first.',
  'qa-l12':
    'I combine deep hands-on testing with the habits of a lead: I can design a strategy, build automation, and still explore when a release is at risk, and I explain quality in business language. That turns QA from a cost center into a trusted partner.',

  // ——— Database & kỹ thuật chuyên sâu ———
  'qa-t01':
    'Three uses: preparing and verifying test data, validating that the application stored the right values after an action, and investigating bugs by comparing the database with the UI. Joins, aggregates, and subqueries let me point to the exact wrong record in a bug report.',
  'qa-t02':
    'Reproduce reliably and narrow the scope — which environment, browser, account, data. Then check the layers in order: browser console and network, API responses, server logs, database. Change one variable at a time and write down what I learn.',
  'qa-t03':
    'Performance testing is the umbrella for speed and stability. Load testing checks the expected peak stays within agreed response times. Stress testing pushes past the peak to find the breaking point and whether the system recovers. Always test with production-like data volumes.',
  'qa-t04':
    'The basics every QA should cover: authentication and sessions, authorization such as reaching another user\'s data by changing an ID, input validation against injection and XSS, and sensitive data in responses, logs, and error messages. Deeper work goes to security specialists.',
  'qa-t05':
    'Failures hide in the interactions. Test each service\'s API, use contract tests so a provider change cannot silently break consumers, keep a few critical end-to-end journeys traced with correlation IDs, and test what happens when one service is down or slow.',
  'qa-t06':
    'Build the matrix from real analytics, not from everything. Top combinations get full testing, the long tail gets smoke coverage in a device cloud. Watch in-app webviews and older Android versions, and always include real devices in release testing.',
  'qa-t07':
    'Agree mapping rules with examples first. Test on production-like volume, because migration bugs show up at scale and on rare legacy records. Verify counts, totals, and sampled records with SQL, test the rollback plan, and check the application works on migrated data.',
  'qa-t08':
    'Unit tests with a coverage threshold, static analysis with no new critical issues, a smoke suite on every pull request, and full regression plus API tests before a release build is promoted. A failed gate stops the pipeline. Gates must stay fast and trusted.',
  'qa-t09':
    'I never trust the success message. In the database I check balances — debit equals amount plus fee, credit equals amount — the status moving correctly with no stuck states, a refund if it fails midway, and details like rounding, time zone, reference ID, and the audit trail.',
  'qa-t10':
    'Duplicates: GROUP BY the business key with HAVING COUNT(*) > 1. Orphans: LEFT JOIN to the parent table and keep rows where the parent key IS NULL, or use NOT EXISTS. I run both after imports, migrations, and batch jobs, because duplicates double-count money and orphans vanish from reports.',
  'qa-t11':
    'DELETE removes matching rows, is logged, and can roll back inside a transaction. TRUNCATE empties the whole table fast, resets auto-increment, and often cannot roll back. DROP removes the table itself. For cleanup I prefer DELETE with a precise condition or restoring a snapshot.',
  'qa-t12':
    'Three layers: record counts between source and target with rejects accounted for; sums that match the reconciliation report to the last unit; and edge cases — cut-off times, NULLs, duplicates, and rerunning the job without double-counting. A failed run must be visible and resumable.',

  // ——— AI trong kiểm thử ———
  'qa-ai01':
    'AI assists across the lifecycle: finding ambiguities in requirements, drafting test cases and data, analyzing logs and failed runs, and drafting summaries. My rule is simple — AI drafts, I decide; nothing reaches the plan or report without my review.',
  'qa-ai02':
    'I treat AI output like work from a fast but inexperienced tester. I check coverage against the requirement myself, remove duplicate and vague cases, and design high-risk cases myself, using AI only to challenge them. The final test set is mine.',
  'qa-ai03':
    'Confident wrongness — invented rules or expected results; shallow coverage that looks complete; and data privacy if real customer data is pasted in. I mitigate by reviewing against sources, keeping a human-owned risk list, using synthetic data, and never letting AI be the only oracle.',
  'qa-ai04':
    'Outputs are not deterministic, so I test properties: stay on allowed topics, leak no instructions or user data, refuse out-of-scope requests, stay consistent with source data. A fixed evaluation set runs on every model or prompt change, plus normal checks on latency, fallback, and cost.',
  'qa-ai05':
    'Automation runs predefined checks deterministically — same script, same verdict — which regression needs. AI is generative and variable and needs review. They combine well: AI helps write and triage automation, while the suite itself stays deterministic.',
  'qa-ai06':
    'Context and constraints beat clever wording: the real requirement, role, business rules, and the output format I want. Ask it to list assumptions and open questions separately, then iterate with "what could go wrong?" A good prompt is a clear test brief.',
  'qa-ai07':
    'No production data, real customer information, credentials, or sensitive documents in external AI tools — only anonymized or synthetic examples. Before team adoption I check where data goes, whether it trains models, and whether an enterprise version is required.',
  'qa-ai08':
    'Measure outcomes, not usage: time to reviewed test cases, defects found before release, escaped defects, and how much of the draft survives review. If drafting is faster but escapes rise, AI is only producing volume.',
  'qa-ai09':
    'Yes for input variety — realistic names, boundary values, invalid formats. The limits are consistency and realism at scale: it often breaks referential integrity and misses dirty legacy patterns. For database-heavy tests I still build data with SQL against the real schema.',
  'qa-ai10':
    'AI is strong at pattern work: clustering similar defects, summarizing long logs, and suggesting likely causes from errors and stack traces. But I verify every suggested cause with logs, data, and reproduction — a plausible explanation is not a root cause.',
  'qa-ai11':
    'It replaces some manual work, not testers. Repetitive checking and routine drafting go to AI; understanding risk, questioning requirements, noticing what nobody specified, and making release calls stay human. Testers who own quality and use AI become more valuable.',
  'qa-ai12':
    'Start small with one low-risk, high-volume task, agree review rules first, and set guardrails: approved tools, no production data, a human owner for every output. Measure the pilot honestly, then expand with shared prompt templates.',

  // ——— Kỹ thuật kiểm thử ———
  'qa-tt01':
    'Group inputs the system should treat the same way and test one representative per group, including invalid groups. For a discount on orders from 500,000 to 2,000,000 VND: below, inside, above, plus negative or text values. Partitions come from the business rules.',
  'qa-tt02':
    'Defects cluster at edges, so test on the boundary and one step on each side — for 1 to 100 characters: 0, 1, 2, 99, 100, 101. Apply it to amounts, limits, dates, and quantities, together with equivalence partitioning. It catches off-by-one and wrong comparison operators.',
  'qa-tt03':
    'When the outcome depends on combinations of conditions. Each column is a rule — conditions on top, action below — so no combination is missed. Building the table often exposes undefined combinations in the requirement, and each agreed column becomes a test case.',
  'qa-tt04':
    'Draw the states and allowed transitions, test every valid one, and especially the invalid ones — a completed booking must not go back to pending. Also test who may trigger each transition and double actions like confirming twice.',
  'qa-tt05':
    'Follow the real user\'s scenario to a goal, including alternative and exception flows — declined payment, expired voucher, out of stock at the last step, session timeout. It finds integration and business-flow defects that field-level techniques miss.',
  'qa-tt06':
    'Cover every pair of parameter values with far fewer combinations, because most defects come from one or two interacting factors. Useful for configuration-heavy areas like payment method, currency, and customer type. High-risk combinations are still tested explicitly.',
  'qa-tt07':
    'Using experience to predict typical failures: empty or very long input, duplicates, special characters, expired sessions, negative numbers, fast repeated actions. I make it systematic with a checklist built from real defects and update it after every escaped defect.',
  'qa-tt08':
    'Time-boxed sessions with a charter and notes: prepare data and risks first, follow clues during the session, debrief afterwards with defects, coverage, and new regression candidates. The charter and notes make it accountable, not random.',
  'qa-tt09':
    'For a money transfer: partitions for account types and amounts, boundaries at minimum, maximum, and daily limit, a decision table for status and currency rules, state transitions for the transfer lifecycle, the full use case, error guessing for double taps — and balances verified in the database.',
  'qa-tt10':
    'Black-box designs from the specification, white-box from the code structure, experience-based from the tester\'s domain knowledge and typical failures. At system level I mostly use black-box and experience-based techniques, while developers own white-box coverage in unit tests.',
  'qa-tt11':
    'It models how input conditions — causes — combine with AND, OR, and NOT to produce outputs — effects — then converts the graph into a decision table. I use it when rules are scattered across the requirement, because drawing it exposes contradictions.',
  'qa-tt12':
    'Split the input space into classifications such as payment method or customer type, split each into classes, then build cases by combining one class from each. The tree makes coverage visible, and a missing class often means a missing requirement.',
  'qa-tt13':
    'Testing input formats — emails, card numbers, dates, payloads. Start with valid formats, then break the syntax systematically: missing separators, wrong length, illegal characters, failed checksums. Expect a clear error, no partial save, and no crash.',
  'qa-tt14':
    'Statement coverage: every line runs. Branch: every decision is both true and false. Condition: every single condition is both true and false. MC/DC: each condition is shown to change the outcome independently. Match the level to risk — and coverage is a floor, not a goal.',
  'qa-tt15':
    'Boundary value analysis looks at one variable at a time; domain testing looks at boundaries across several inputs together, like income and loan amount. Test on, just inside, and just outside the boundary — especially at the corners where two boundaries meet.',
  'qa-tt16':
    'When the exact expected output is unknown, test relationships that must hold instead. Adding a filter must never increase search results; converting money there and back should return roughly the original. Useful for search, optimization, and AI features.',
  'qa-tt17':
    'It tests the test suite: a tool injects small faults into the code, and if the tests still pass, that mutant survived — the suite cannot detect that defect. It is expensive, so I use it on critical modules. It exposes tests with weak assertions.',
  'qa-tt18':
    'Build a model of the system, often a state machine, and generate tests from it, so coverage stays consistent when requirements change. It pays off for state-heavy flows like orders, cards, and approvals — but the model itself must be validated with the business.',
  'qa-tt19':
    'Also testing just beyond the valid range and at extremes — for an age of 18 to 99: 17, 100, negative, zero, very large. Invalid input is where crashes, corruption, and security holes live, so expect a clear error, no state change, and no partial transaction.',
  'qa-tt20':
    'Pairwise is the default, because most defects come from one or two factors. Go to three-way or forced combinations where three factors really interact, such as payment method, currency, and segment deciding fees. Seed the set with the combinations the business fears most.',

  // ——— API testing (tiếp) ———
  'qa-p10':
    'Resources named as nouns with the HTTP method carrying the action; statelessness — each request carries its token and works on any server instance; and a uniform interface — consistent naming, status codes, and error shapes across endpoints.',
  'qa-p11':
    'GET reads, POST creates, PUT replaces, PATCH updates sent fields, DELETE removes. Safe means no state change, like GET. Idempotent means repeatable with the same result: GET, PUT, DELETE — not POST, hence idempotency keys. Classic bug: PATCH wiping fields like a PUT.',
  'qa-p12':
    'Confirm how versions are exposed and that the old version keeps working while clients migrate. Run the existing contract and regression suites to catch removed fields, changed types, or stricter validation, and check deprecation gives a clear signal and a migration window.',
  'qa-p13':
    'Go above the limit and expect 429 Too Many Requests, ideally with Retry-After. Check the limit is per client or token, resets after the window, does not affect legitimate traffic just under it, and is stricter on sensitive endpoints like login.',
  'qa-p14':
    'Replace the partner with a mock I control to simulate success, business errors, timeouts, and malformed responses, so we keep testing our own error handling and retries. Contract tests and regular checks against the real sandbox stop the mock drifting.',
  'qa-p15':
    'Each test creates its own uniquely identified data and cleans up afterwards, so tests stay independent and parallel-safe. Shared mutable records are the top cause of flaky API suites; expensive data like verified accounts comes from a small dedicated pool.',
  'qa-p16':
    'Chain calls like a real client: log in and capture the token, create and capture the ID, update and query it, then delete. At every step assert the state transition, not just the status code — after deletion it must return 404.',
  'qa-p17':
    'Consistency — the same shape everywhere with a stable error code, a readable message, and the failing field. Safety — no stack traces, SQL, file paths, or sensitive data. A leaky or inconsistent error is a defect even when the status code is right.',
  'qa-p18':
    'Upload: valid files, then maximum size, allowed types, empty files, and a renamed executable that must be rejected by content, not by name. Download: correct content type and file name, authorization so nobody gets my file by guessing the ID, and large or interrupted downloads.',
  'qa-p19':
    'For incoming webhooks: reject wrong or missing signatures, handle duplicate deliveries idempotently, and cope with out-of-order events like a refund before the payment confirmation. Also test our endpoint being slow or failing, to see the provider\'s retries.',
  'qa-p20':
    'One endpoint where the client picks its fields, so I check only requested fields return, nested selections resolve, and authorization applies per field. Errors often come back as 200 with an errors array, so status checks are not enough. Limit query depth and complexity too.',

  // ——— Database testing ———
  'qa-db01':
    'Verifying data is stored, processed, and retrieved correctly and safely. Structural: schema, types, keys, constraints, indexes. Functional: transactions, triggers, and business rules in the data. Non-functional: performance, access security, backup and recovery.',
  'qa-db02':
    'Atomicity: all or nothing — kill a transfer midway and neither account changes. Consistency: constraints hold after every transaction. Isolation: parallel updates do not see half-finished work. Durability: committed data survives a restart. Test each one explicitly.',
  'qa-db03':
    'Try to break each one: duplicate primary key, a foreign key to a missing parent, a duplicate unique email, a missing required field, a check constraint like a negative amount. Test through the API for a friendly 400 and directly in SQL, because the database is the last line of defense.',
  'qa-db04':
    'Child records must always point to a real parent. Delete or change the parent and confirm whether the design cascades, sets null, or blocks — and that it matches the business rule. Count what a cascade removes, and run orphan checks after imports.',
  'qa-db05':
    'Procedures like APIs: valid, boundary, and invalid parameters, checking outputs and side effects. Triggers: the effect happens exactly once and only when it should. Views: results match the underlying data and definition. Also check permissions cannot bypass them.',
  'qa-db06':
    'Read the execution plan to see index use versus a full scan, and time queries on realistic volume. After adding an index, rerun to confirm the speed-up and unchanged results — and remember indexes slow writes, so the important queries must be fast and writes still acceptable.',
  'qa-db07':
    'Run concurrent sessions on the same records and look for dirty reads, lost updates, and deadlocks that are not cleanly rolled back. A practical case: two simultaneous withdrawals from one account must leave a correct, never negative, balance.',
  'qa-db08':
    'Enter known values and confirm each lands in the right column with the right type and value, and the reverse — seed data and check how it displays. Watch dates and time zones, money rounding, flags, and silent truncation when the UI allows more characters than the column holds.',
  'qa-db09':
    'NULL versus empty string versus zero; maximum-length strings with Vietnamese diacritics; quotes and special characters; leap days, year end, and timestamps near midnight across time zones; and the largest amounts and extra decimal places the column can hold.',
  'qa-db10':
    'A backup never restored is just a hope, so I test the restore: row counts, key balances, referential integrity, and the application working on it. Then point-in-time recovery, retention against the agreed recovery objectives, and alerts when a backup fails.',
  'qa-db11':
    'INNER keeps only matches, LEFT keeps every left row with NULLs where nothing matches, RIGHT mirrors it, FULL keeps both sides. LEFT JOIN with IS NULL finds customers without orders or orphan data — and using INNER by mistake quietly drops rows from reports.',
  'qa-db12':
    'WHERE filters rows before grouping; HAVING filters groups after aggregation — like accounts with more than five transactions today. Aggregates drive reconciliation: sums per account, day, or status must match reports and API totals exactly.',
  'qa-db13':
    'When a state is slow or impossible to reach through the UI — long history, a loan due today, or volume for performance. It bypasses application validation, so keep inserts consistent with the rules, tag and clean up shared data, and still use the API for end-to-end tests.',
  'qa-db14':
    'Audit fields: create and update as different users and check created and updated values, that created fields never change, and a consistent time zone. Soft delete: hidden from queries, UI, and reports but still stored with a flag — plus re-creating the same unique value and restoring.',
  // ——— Bổ sung: mobile, accessibility, hiệu năng, Playwright, Agile ———
  'qa-f11':
    "Functional testing checks what the system does — each feature matches the requirements. Non-functional testing checks how well it does it — performance, security, usability, accessibility, reliability, compatibility. A feature can be functionally correct and still fail users, so I make non-functional targets explicit and measurable.",
  'qa-f12':
    "Static testing examines work products without running the software — requirements, stories, designs, test cases, code, plus static analysis tools. In reviews I look for ambiguity, missing rules, contradictions, and untestable criteria. A gap found here costs a conversation instead of a fix, retest, and incident.",
  'qa-t13':
    "Mobile adds interruptions (calls, notifications, app switching, locking), network changes (Wi-Fi to mobile data, weak signal, offline mid-request), OS permissions granted or revoked, many screen sizes and OS versions, gestures, battery and memory pressure, and install and update paths. Old app versions must also keep working against the current backend.",
  'qa-t14':
    "Install the previous version, build real state — session, settings, offline data — upgrade, and check nothing is lost and local migrations run. Test skipping several versions. Run old app versions against the new API, and check forced or soft update prompts. A fresh install alone misses the upgrade bugs.",
  'qa-t15':
    "Test the chain: trigger event, backend send, delivery, and tap action. Check delivery with the app in the foreground, background, and closed. A tap must deep-link correctly, even when logged out or the item is gone. Plus permission denied, per-type settings, duplicates, content and language, and no sensitive data on the lock screen.",
  'qa-t16':
    "Accessibility testing checks that people with disabilities can use the product — screen readers, keyboard only, magnification, low vision. The reference is WCAG, with four principles: perceivable, operable, understandable, robust. I combine automated scans, manual keyboard and screen reader checks of key journeys, and accessibility acceptance criteria in stories.",
  'qa-t17':
    "Keyboard: complete key journeys with only Tab, Shift+Tab, Enter, Space, arrows, and Escape — everything reachable, logical focus order, visible focus, dialogs trap and return focus, no keyboard traps. Screen reader: use NVDA or VoiceOver and check button and link names, headings, form labels and errors, and dynamic messages are announced.",
  'qa-t18':
    "Automate rule-based checks with axe-core in Playwright or CI: missing alt text and labels, low contrast, invalid ARIA attributes, duplicate IDs, missing page language — and fail the build on new serious violations. Tools cannot judge whether alt text is meaningful, focus order, or whether a flow makes sense with a screen reader.",
  'qa-t19':
    "Start from the question and agreed targets, such as a p95 response time at expected peak. Build a workload model from analytics — journey mix, concurrency, arrival rate. Use a production-like environment and data volume, record a baseline, then choose load, stress, or soak tests and the server metrics to watch.",
  'qa-t20':
    "Client side: throughput, response time percentiles like p95 and p99, and error rate — read together, never just the average, which hides the slow tail. Server side: CPU, memory, garbage collection, thread and connection pools, database time, and queues, to see what saturates first. Response time rising at constant load suggests a leak.",
  'qa-t21':
    "Correlation — capture dynamic values like tokens and IDs from one response for the next request. Parameterization — different accounts and data per virtual user, not one cached record. Think time and gradual ramp-up like real users. Check response content too, because a fast error page is not a success.",
  'qa-t22':
    "Find the load level where it starts and which requests suffer — all of them suggests a shared resource, some suggests specific code or queries. Correlate with server metrics: CPU, memory, exhausted pools, slow queries, locks, growing queues. APM traces show where time goes inside a slow request. Change one thing at a time and rerun.",
  'qa-a13':
    "Before actions, Playwright waits until the element is attached, visible, stable, enabled, and can receive events. Web-first assertions like toHaveText or toBeVisible retry until true or timeout. This removes most explicit waits and fixed sleeps. The common mistake is reading a value first and asserting with a plain expect, which loses the retry.",
  'qa-a14':
    "Do not log in through the UI in every test. Log in once in a setup project — via UI or faster via API — and save cookies and local storage with storageState. Other projects depend on the setup and start authenticated. One state file per role, kept out of version control; login itself keeps its own tests.",
  'qa-a15':
    "page.route() lets me fulfill a request with a fake response, modify or abort it, or inspect what the app sent. I mock to reach hard states — empty lists, server errors, timeouts, long values, third parties without a test environment — and to stabilize UI tests. Mocks can drift from the real API, so critical journeys still run end to end.",
  'qa-a16':
    "A fixture is reusable setup that Playwright creates on demand and cleans up automatically; page and request are built-in ones. With test.extend I add a logged-in page, page objects, or a test user created and deleted via API. Teardown runs even when the test fails. Scope can be per test or per worker for expensive resources.",
  'qa-a17':
    "Keep evidence in CI: trace on first retry, screenshots and video on failure, published as artifacts. The trace viewer shows each action with DOM snapshots, network calls, and console logs. Then compare environments — headless, screen size, slower CPU, parallel workers, time zone, missing data — reproduce with the same settings, and fix the cause instead of adding retries.",
  'qa-l13':
    "The Definition of Done is the team's shared checklist every item must meet before it counts as finished — reviewed code, tested acceptance criteria, passing automated tests, no open critical defects. Acceptance criteria are per story; the Definition of Done applies to all. QA makes its testing parts concrete and raises gaps in retrospectives.",
  'qa-l14':
    "Refinement: expose missing rules and edge cases, help write testable criteria, often in a three amigos session. Planning: include testing effort, data, and environments in the estimate. Daily scrum: raise blockers early. Review: show tested behavior and known limits. Retrospective: bring quality facts like escaped defects and flaky tests.",
  'qa-l15':
    "That is a mini-waterfall inside the sprint; the fix is flow. Split stories into small slices, limit work in progress so items reach testing continuously, design tests during development, test early builds, and pair with developers on automation. If everything still arrives on the last day, bring the data to the retrospective as a team problem.",
};

export const QA_FOLLOW_UPS: Record<string, { question: string; answer: string }[]> = {
  'qa-f01': [
    {
      question: 'Who changes the severity of a defect if the developer disagrees?',
      answer:
        'Severity is a technical judgment, so the tester proposes it with evidence and the developer can challenge it with facts, for example a workaround that reduces impact. If we still disagree, the test lead or the triage meeting decides, and the reason is written on the ticket so the decision is traceable.',
    },
  ],
  'qa-f05': [
    {
      question: 'How do you choose the regression scope after a fix?',
      answer:
        'From impact analysis: the modules and data the change touches, the features that share the same component or tables, and the core journeys that must always work. High-risk areas get full regression; distant areas get a smoke check. The automated regression suite covers the stable core every time.',
    },
  ],
  'qa-f07': [
    {
      question: 'What do you do if the exit criteria are not met on release day?',
      answer:
        'I report the gap in business terms — which criteria failed, which risks remain, which defects are open — and offer options: delay, release with a documented workaround, or release a reduced scope. Stakeholders decide with that information, and the decision is recorded.',
    },
  ],
  'qa-f09': [
    {
      question: 'How do you report the results of an exploratory session?',
      answer:
        'With the charter, the time spent, the areas covered, the defects and questions found, and what remains untested. That short debrief makes exploratory work measurable and tells the team where to look next.',
    },
  ],
  'qa-d01': [
    {
      question: 'What would change if the login used single sign-on or two-factor authentication?',
      answer:
        'I add the identity provider flows: redirects, expired or reused codes, wrong codes with lockout, switching devices, and what happens when the provider is unavailable. I also check the session is created only after every factor succeeds, and that logout ends the session on our side as well.',
    },
  ],
  'qa-d02': [
    {
      question: 'How do you make the risk assessment objective, not just your opinion?',
      answer:
        'I score impact and likelihood with inputs from others: the product owner for business impact, developers for change complexity, and defect and incident history for likelihood. Writing the scores down and agreeing them together turns a personal guess into a shared decision.',
    },
  ],
  'qa-d07': [
    {
      question: 'How do you test a refund for an order paid partly by voucher and partly by card?',
      answer:
        'I calculate the expected split first: how much returns to the card, whether the voucher is restored or expired, and how fees and rounding are handled. Then I test full and partial refunds, repeated refund attempts, and refunds after the voucher has expired, and verify the amounts in the database and in the gateway.',
    },
  ],
  'qa-d10': [
    {
      question: 'What do you do when you cannot reproduce a defect reliably?',
      answer:
        'I still log it, clearly marked as intermittent, with how often it happened, the exact environment, timestamps, and logs or a recording. Then I look for the pattern — data, timing, concurrency, a specific device — and update the ticket as I narrow it down.',
    },
  ],
  'qa-d13': [
    {
      question: 'Who decides that testing is suspended?',
      answer:
        'The test lead or the senior tester raises it against the agreed suspension criteria, and the project manager is informed immediately with the reason and the resumption criteria. Because the criteria were agreed in the plan, it is a process step, not a personal argument.',
    },
  ],
  'qa-a03': [
    {
      question: 'Is retrying failed tests automatically a good fix for flakiness?',
      answer:
        'Only as a temporary safety net, and the retries must be visible in the report. Silent retries hide real defects, including genuine race conditions in the product. The real fix is the root cause: waits, data isolation, or test dependencies.',
    },
  ],
  'qa-a05': [
    {
      question: 'Should assertions live inside page objects?',
      answer:
        'Usually not. Page objects describe what a page can do; the test decides what is expected. Keeping assertions in tests makes them readable and keeps page objects reusable across different scenarios. A small exception is a check that the page has loaded.',
    },
  ],
  'qa-a07': [
    {
      question: 'How do you test with data that is expensive to create, like a fully verified customer?',
      answer:
        'I keep a small pool of dedicated accounts with known, documented states, and tests only read from them or reset them after use. Where possible I create the state through an API or a database seed instead of the full user journey.',
    },
  ],
  'qa-a08': [
    {
      question: 'Which locator would you pick first in Playwright, and why?',
      answer:
        'A role with its accessible name, like getByRole with the button name, because it matches how users and assistive technology see the page and survives layout changes. Then labels, then an agreed test ID. CSS or XPath tied to layout is the last resort.',
    },
  ],
  'qa-p02': [
    {
      question: 'Should a missing resource return 404 or 403 when the user is not allowed to see it?',
      answer:
        'Many secure APIs return 404 for both, so an attacker cannot discover which IDs exist. What matters is that the behavior is consistent and agreed: I test that another user\'s resource is never returned, and that the response leaks no hint about whether it exists.',
    },
  ],
  'qa-p03': [
    {
      question: 'How do you test token expiry without waiting an hour?',
      answer:
        'I ask for a test configuration with a short token lifetime, or use a token that has already expired, and then test the refresh flow: a valid refresh gives a new token, an expired or revoked refresh is rejected, and the old access token stops working.',
    },
  ],
  'qa-p05': [
    {
      question: 'Does contract testing replace integration testing?',
      answer:
        'No. Contract tests prove the request and response shapes still match, quickly and early. They do not prove the business flow works across services, so I keep a small set of end-to-end integration tests for the critical journeys on top.',
    },
  ],
  'qa-p07': [
    {
      question: 'What should happen if the same idempotency key is sent with a different amount?',
      answer:
        'The server should reject it with a clear error, because the same key must mean the same request. Silently returning the first result would hide a client bug, and executing it would defeat the purpose of the key. I test this case explicitly.',
    },
  ],
  'qa-p09': [
    {
      question: 'How do you prove the reconciliation job settles pending transactions correctly?',
      answer:
        'I create pending transactions with known true outcomes at the partner — success, failure, and not found — run the job, and verify each reaches the right final state, money moves exactly once, and anything the job cannot match is reported as an exception instead of being guessed.',
    },
  ],
  'qa-l01': [
    {
      question: 'What if the product owner decides the behavior is acceptable?',
      answer:
        'Then I accept the decision, record it on the ticket, and make sure the requirement or acceptance criteria are updated so the same question does not come back. If I still see a real user risk, I state it once, clearly, and let the decision stand.',
    },
  ],
  'qa-l06': [
    {
      question: 'What do you do if management releases against your recommendation?',
      answer:
        'I make sure the risk is documented and acknowledged, then help reduce it: monitoring on the risky area, a rollback plan, and support ready for the known issue. Disagreeing professionally and then helping the release succeed is part of the role.',
    },
  ],
  'qa-t02': [
    {
      question: 'How do you decide whether a failure is a test problem or a product defect?',
      answer:
        'I reproduce it manually outside the automation. If the product misbehaves, it is a defect. If it only fails in the script, I check timing, data, and environment. Logs and the network trace usually show which side failed.',
    },
  ],
  'qa-t03': [
    {
      question: 'Which numbers do you report from a load test?',
      answer:
        'Response time percentiles like p95 and p99, not just the average; throughput; error rate; and resource use on the servers. I compare them against the agreed targets and the previous baseline, because a trend is more useful than a single run.',
    },
  ],
  'qa-t09': [
    {
      question: 'How do you test a transfer that fails after the debit but before the credit?',
      answer:
        'I force the failure in a test environment — stopping the receiving service or injecting an error — then check the source account is refunded or the transaction is safely pending, never lost. I also check the audit trail and that reconciliation reports the case.',
    },
  ],
  'qa-t10': [
    {
      question: 'Why can NOT IN give a wrong result when looking for orphans?',
      answer:
        'If the subquery returns any NULL, NOT IN returns no rows at all, because a comparison with NULL is unknown. NOT EXISTS or a LEFT JOIN with IS NULL does not have this problem, so I use those for orphan checks.',
    },
  ],
  'qa-ai03': [
    {
      question: 'How do you catch an AI-invented business rule in a test case?',
      answer:
        'Every expected result must trace back to a source: a requirement, a design, or a decision on a ticket. During review I ask "where does this come from?" for each rule; anything without a source becomes an open question, not a test case.',
    },
  ],
  'qa-ai04': [
    {
      question: 'How do you score answers in an LLM evaluation set?',
      answer:
        'With explicit criteria per case — factually correct against the source, on topic, safe, and in the required format — scored by simple checks where possible, a second model where useful, and a human review sample to keep the scoring honest.',
    },
  ],
  'qa-tt02': [
    {
      question: 'What is the difference between two-value and three-value boundary analysis?',
      answer:
        'Two-value tests the boundary and the nearest value on the other side, like 100 and 101. Three-value adds the nearest value inside, like 99, 100, and 101. Three-value catches more operator mistakes and I use it for money and limits.',
    },
  ],
  'qa-tt04': [
    {
      question: 'What is 0-switch coverage in state transition testing?',
      answer:
        'It means every valid single transition is exercised at least once. 1-switch coverage goes further and tests every pair of consecutive transitions, which finds defects that depend on the previous state. I aim for 0-switch plus the invalid transitions, and 1-switch for critical lifecycles.',
    },
  ],
  'qa-db02': [
    {
      question: 'How do you test atomicity without access to the server?',
      answer:
        'I use the test environment hooks or mocks to make a later step fail — for example the downstream service returns an error — and then verify in the database that every earlier change in the same transaction was rolled back.',
    },
  ],
  'qa-db07': [
    {
      question: 'How do you create two truly simultaneous requests?',
      answer:
        'With a script or load tool that fires both requests at the same moment, often many times in a loop, because a race may only appear in some runs. Two people clicking at once is too slow and not repeatable.',
    },
  ],
  'qa-db11': [
    {
      question: 'Where do you put the condition in a LEFT JOIN — in ON or in WHERE?',
      answer:
        'A condition on the right table belongs in ON if I want to keep the unmatched left rows. Putting it in WHERE filters out the NULL rows and silently turns the LEFT JOIN into an INNER JOIN — a classic reporting bug.',
    },
  ],
  'qa-t13': [
    {
      question: "Do you test on emulators or real devices?",
      answer: "Both. Emulators and simulators are fast and cheap for daily development and automation. Real devices are needed for what emulators do not reproduce well — performance, camera, sensors, real network conditions, and vendor-specific behavior — so release testing always includes a set of real devices chosen from our user analytics.",
    },
  ],
  'qa-t16': [
    {
      question: "Which accessibility level do teams usually target?",
      answer: "Most teams and many regulations target WCAG level AA, which covers the most impactful issues such as contrast, keyboard access, labels, and error identification. Level AAA is stricter and usually applied only to specific content. The exact target should be agreed with the product owner and any legal requirements, not assumed by QA.",
    },
  ],
  'qa-t20': [
    {
      question: "Why is p95 more useful than the average?",
      answer: "The average mixes many fast requests with a few very slow ones, so it can look healthy while a meaningful share of users waits a long time. p95 tells you the response time that 95 percent of requests stay under, which describes the experience of almost everyone, including the slower part that people complain about.",
    },
  ],
  'qa-a14': [
    {
      question: "What do you do when tests modify shared account data?",
      answer: "Saved state shares one account across many tests, so tests that change account data can interfere when they run in parallel. For those I use one account per parallel worker, created or reserved in a worker-scoped fixture, so each worker has isolated data while read-only tests still share the faster common state.",
    },
  ],
  'qa-l13': [
    {
      question: "What is the Definition of Ready?",
      answer: "It is the team's agreement on what a story needs before it enters a sprint — for example clear acceptance criteria, designs available, dependencies known, and test data identified. Many teams use it as a working guideline rather than a strict gate. For QA it is useful because an unclear story discovered mid-sprint is where testing usually gets squeezed.",
    },
  ],
};
