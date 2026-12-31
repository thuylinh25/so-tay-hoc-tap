# What Are You Learning

## What actually is automation testing, and what role does Playwright play in it?

Automation testing is rewriting manual test steps (open the browser, enter data, click buttons, verify results) as a script in code so the computer performs them itself on a real browser, exactly as a human would. Playwright is Microsoft's tool that plays the role of the "hands" controlling that browser: you give the command "click the Login button," and Playwright finds the button on the page and clicks it.

## Why is the test case you write already 90% of an automated test?

Because the translation from test case to code is almost one-to-one: Pre-Condition becomes the page-opening step or `beforeEach`, the Steps become action commands, and the Expected Result becomes an `expect` assertion. Every automated test has 3 parts: Prepare → Act → Verify. Without the verification part, it is not a test at all, just a robot clicking randomly.

## What kinds of work should be automated, and what kinds should not?

Automate: regression flows that run repeatedly every sprint, smoke tests after deployment, critical business flows (login, payment, permissions), a screen that needs testing with many data sets, and tedious work that humans tend to do sloppily. Do not automate: screens still being designed and changing constantly, cases that run exactly once, subjective judgments ("does it look nice?"), exploratory testing, and cases where writing the code takes 3 days while manual testing takes 2 minutes.

## Why choose Playwright over Selenium?

- Auto-wait: Selenium makes you write wait commands everywhere, while Playwright automatically waits for the element to appear, stop being covered, and become clickable before clicking — this is the biggest reason Playwright tests are rarely "green one run, red the next."
- Good debugging tools, with a Trace Viewer to replay each step like rewinding a video.
- One install command and it runs, with Chrome, Firefox, and Safari included.
- It has Codegen: you interact with the browser and it writes the code for you — very suitable for beginners.

# Preparing Your Computer

## What do you need to prepare before writing your first Playwright test?

First, install the LTS version of Node.js from nodejs.org, open PowerShell, and check that `node -v` and `npm -v` show version numbers. Then install VS Code and the Playwright Test for VSCode extension. Finally, create the project with `npm init playwright@latest` and answer: choose TypeScript (mistype a function name and VS Code flags it in red immediately), keep the test folder as the default tests, choose false for the GitHub Actions workflow, and choose true for Install Playwright browsers, since these are the browsers used to run the tests.

## What is the difference between npm, npx, and node_modules?

- `npm` is the "shopper": it downloads libraries, for example `npm install`.
- `npx` is the "errand runner": it runs a tool that has been downloaded, for example `npx playwright test`.
- `node_modules` is the "warehouse" containing the downloaded libraries, several hundred MB in size, generated automatically — never edit it by hand; if it is lost, run `npm install` and it comes back.

# Enough Code to Get Started

## In JavaScript/TypeScript, when do you use `const`, and when do you use `let`?

`const` is a variable whose value never changes again, and it is the default choice in about 95% of cases. `let` is used when the value will be reassigned later. The practical rule: just use `const`, and only switch to `let` when VS Code reports an error because you reassign the variable's value.

## In a Playwright test, how does async/await work, and why is forgetting `await` the number one beginner mistake?

Every operation on the browser takes time (opening a page, waiting for the page to reload), but by default the computer issues a command and immediately runs the next line without waiting. `await` means "wait for this to finish before moving on," and any function containing `await` must be marked `async`. Forgetting `await` makes the test fill in data before the page has finished opening, leading to tests that pass one run and fail the next for no clear reason. An effective rule: any line that acts on the page (`page.goto`, `.click()`, `.fill()`) or uses `expect` on a locator needs `await`; a line that only declares a locator, such as `const btn = page.getByRole(...)`, does not.

# Dissecting a Test

## How do test.describe, test.beforeEach, and test.step differ?

- `test.describe` groups tests for the same feature together.
- `test.beforeEach` is the Pre-Condition part: it runs before each test in the group, for example opening the login screen in advance.
- `test.step` is one step in the test case, shown as its own item in the report; when the test fails, the report states exactly which step FAILED, so PMs and devs who don't know code can still read and understand it.

## What does the golden rule "each test is independent" mean?

Test number 2 must not depend on test number 1 having run, because Playwright runs many tests in parallel and the order is not guaranteed. If the "Edit product" test needs a product to exist, it must create that product itself in its setup part, rather than counting on the "Create product" test running first.

# Locators — the Heart of Automation

## Why is a locator in Playwright a "promise" rather than a result?

When you write `page.getByRole('button', { name: 'Lưu' })`, Playwright has not gone looking for any element yet — it only records "when needed, find the button named Lưu." Only when you call `.click()` does it actually search, and if it doesn't find it yet, it keeps searching repeatedly until it finds it or times out. Thanks to this, a locator doesn't "die" when the page re-renders, and you can declare locators right in the constructor, even before the page is opened.

## What is the priority order when choosing a locator in Playwright?

Prefer the way users recognize the element, and avoid ways that depend on technical details developers can change at any time:

- Priority 1: `getByRole` — for buttons, links, input fields, headings, checkboxes, almost anything clickable; very durable.
- Priority 2: `getByLabel` — for input fields in a form with labels.
- Priority 3: `getByPlaceholder` — for input fields without a label, only placeholder text inside.
- Priority 4: `getByText` — for text passages, notifications, static content; medium durability.
- Priority 5: `getByTestId` — when developers have attached `data-testid`; the most durable if available.
- Priority 6: CSS via `locator('input[name="email"]')` — when the 5 ways above can't be used.
- Priority 7: XPath — very low durability; there is almost always a better way.

## What is the "strict mode violation" error, and what is the correct way to fix it?

This error means your locator matched multiple elements (for example, 20 "Xoá" buttons in a table) and Playwright refuses to guess — this is a protective feature, not a bug. The correct fix is to describe exactly the element you need: narrow down to the right row with `filter({ hasText: ... })`, then find the button inside that row, so it stays correct even if the data order changes. Using `.first()` is only a band-aid: the day the first row of the table changes, you will act on the wrong data; only use `.first()`, `.last()`, and `.nth()` when the order itself is what you are testing.

## When a table has 20 identical "Xoá" buttons, how do you click the button of a specific row?

Find the right row first, then find the button inside that row — this technique is called chaining (linking locators), read as "search inside A." For example: filter the rows containing the name "Dự án Ecopark" with `filter({ hasText: 'Dự án Ecopark' })`, then call `getByRole('button', { name: 'Xoá' })` on that row. Besides `hasText`, `filter` can also filter by child element (`has`) and exclude with `hasNotText`. This way is always better than writing one long, convoluted CSS selector.

## What distinguishes a durable locator from a fragile one?

A durable locator is anchored to the meaning and function of the element, for example `getByRole('button', { name: 'Lưu' })`, `getByLabel('Số điện thoại')`, `getByTestId('project-row')`, or `locator('input[name="email"]')` — developers change colors, frames, or positions and the test still runs. A fragile locator is anchored to presentation details such as auto-generated classes like `.css-1x2h9k`, chains like `div > div > div:nth-child(3)`, long absolute XPaths, or utility classes like `.flex.items-center.px-4` — developers only need to wrap one more div around it and a whole batch of tests breaks.

# Actions and Assertions

## What is auto-waiting, and why shouldn't you use `waitForTimeout(3000)`?

Before each action, Playwright automatically checks whether the element is ready: present in the DOM, visible, not covered by another element, no longer moving, and not disabled; if not, it waits and retries, by default until the test times out (30 seconds), or up to a separate limit if you set `actionTimeout`. In contrast, `waitForTimeout(3000)` is blind waiting for a fixed duration: on a fast machine it wastes 3 seconds every time, and on a slow machine 3 seconds is still not enough and the test still fails — both slower and no less flaky. The correct way is to wait on a condition, for example waiting for the "Lưu thành công" notification to appear using an assertion with retry.

## What is the biggest trap when writing web-first assertions?

The trap is extracting the value first and only then asserting: calling `isVisible()` to capture a moment as a boolean variable, then `expect(that variable).toBe(true)` — this has no retry, so it is very flaky. The correct way is to leave the locator inside `expect`, for example `await expect(page.getByText('Thành công')).toBeVisible()`: Playwright will retry repeatedly until it holds or times out. The mantra: put the locator inside expect, don't extract the value first.

# Debugging When a Test Fails

## When a Playwright test fails, what debugging tools do you have, and in what order should you use them?

- UI Mode (`npx playwright test --ui`): the default tool, showing the test list, replaying each step, and offering Pick locator; beginners should spend 90% of their time here.
- Watching with your own eyes: `--headed` opens a real browser so you can look, `--debug` runs one step at a time.
- Trace Viewer (`npx playwright show-trace`): a complete recording of each step, DOM snapshots, network, and console — use it when a test fails on CI but passes on your machine; the project enables `trace: 'retain-on-failure'` by default, so a failing test saves its trace automatically.
- HTML report (`npx playwright show-report`): includes screenshots at the moment of failure and video, which serve as evidence to attach to a bug report for the dev.

Most importantly: whenever a test fails, you must be able to answer the question "is this a product bug or a bug in the test code?" before fixing the test to make it green, because fixing a test to dodge a real bug turns the automation suite into decoration.

# Building a Framework

## What problem does the Page Object Model solve, and why doesn't the `login()` function in a Page Object verify the result itself?

If 30 tests all repeat the login locator, a developer changing one attribute means editing 30 files, and the test suite gradually dies. The Page Object Model gathers all the locators and actions of one screen into a single class: when a developer changes a locator, you edit exactly one place, and the spec file reads like a test case. The `login()` function deliberately does not verify whether login succeeded or not, because that same action is used both for the case "correct login goes to the home page" and the case "wrong login shows an error" — the Page Object describes what the screen can do, while the spec decides the expected result.

## What is a fixture in Playwright, and how does it change the way you write tests?

Without fixtures, every test has to write `const loginPage = new LoginPage(page)` itself. A fixture is declared once in a file such as `test-fixtures.ts`, and then a test only needs to "call its name" in the parameters to receive a ready-made page object, for example `async ({ loginPage }) => { ... }`. An easy mistake: the spec file must import `test` from the project's fixture file, not from `@playwright/test`, otherwise it won't receive the declared fixtures.

## Why must you never hardcode URLs, emails, passwords, and real data into test code?

Because the same test suite must run on multiple environments (TEST, STAGING) and must not leak information. The correct approach is to keep URLs and accounts in a `.env.test` file, read them in code via `process.env.*`, and add `.env.*` to `.gitignore` so they are not committed to git. In addition, test data must always be fake data — never copy real customer data into tests, not even names, phone numbers, or national ID numbers.
