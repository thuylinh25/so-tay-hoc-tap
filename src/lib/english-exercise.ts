// Bài tập live exercise luyện phỏng vấn Senior Manual Tester: đề bài kiểu
// "bạn có 20 phút, hãy test tính năng này và nói rõ cách tiếp cận".
// Mỗi bài gồm: câu hỏi làm rõ trước, rủi ro cao nhất, thứ tự test ưu tiên,
// cách báo cáo — và bản 30 giây là đoạn mở đầu nói khi bắt đầu bài tập.
import type { QaCategory, QaItem } from './english-qa';

export const EXERCISE_CATEGORIES: QaCategory[] = [
  { id: 'feature', label: 'Test tính năng' },
  { id: 'api-data', label: 'API & dữ liệu' },
  { id: 'scenario', label: 'Tình huống release & sự cố' },
];

export const EXERCISE_ITEMS: QaItem[] = [
  {
    id: 'ex-01',
    category: 'feature',
    question: 'Live exercise: You have 20 minutes. Test a class-booking feature where parents book activities for their children. Talk through your approach.',
    answer:
      'First, I clarify: Who are the users and roles? What are the booking rules — capacity, cancellation window, payment timing? What happens when a class is full or cancelled by the provider?\n' +
      'Highest risks: double-booking the last seat, payment taken without a confirmed booking, and inconsistent state between parent app, provider dashboard, and admin.\n' +
      'I test first: the happy path end to end, then the last-seat race — two parents booking simultaneously — and payment success, failure, and timeout with booking state verified in all three clients.\n' +
      'Then: cancellation and refund rules at boundaries, rescheduling, provider cancelling a class with existing bookings, notifications to both sides, and timezone handling for class times.\n' +
      'I report: coverage by risk, defects with evidence, and what I deliberately did not test in 20 minutes and why.',
    shortAnswer:
      "Before testing, I'd clarify the booking rules: capacity, cancellation, payment timing. The biggest risks are double-booking the last seat and payment without confirmation. I'd start with the happy path, then the last-seat race and payment failure states, verifying consistency across parent, provider, and admin views.",
  },
  {
    id: 'ex-02',
    category: 'feature',
    question: 'Live exercise: Test a shopping cart checkout with online payment. You have 20 minutes.',
    answer:
      'First, I clarify: payment methods, discount and voucher rules, stock behavior during checkout, and what the order states are.\n' +
      'Highest risks: charged but no order, duplicate orders from double submission, wrong totals with discounts and shipping, and stock overselling.\n' +
      'I test first: happy-path purchase with total verification at every step, double-click and retry on the pay button, payment failure and timeout recovery, and price changes between cart and checkout.\n' +
      'Then: voucher boundaries and stacking rules, quantity limits, address validation, session expiry mid-checkout, and order confirmation content. I verify the order and payment records in the database, not only the success screen.\n' +
      'I report: money-path results first, then functional findings and residual risks.',
    shortAnswer:
      "I'd clarify payment methods, voucher rules, and stock behavior first. Biggest risks: charged without an order, duplicate orders, wrong totals. I'd test the happy path with total verification, double submission, and payment failure recovery, checking order and payment records in the database, not just the success screen.",
  },
  {
    id: 'ex-03',
    category: 'feature',
    question: 'Live exercise: Test an ATM (Automated Teller Machine) cash withdrawal feature.',
    answer:
      'First, I clarify: daily and per-transaction limits, denominations available, fees, and what happens on insufficient balance or machine cash shortage.\n' +
      'Highest risks: cash dispensed without debit, debit without cash, and balance inconsistency — money discrepancies are silent and serious.\n' +
      'I test first: successful withdrawal with balance and record verification, insufficient funds, amount above limit and above available denominations, and card retained scenarios.\n' +
      'Then: wrong PIN (Personal Identification Number) lockout, session timeout mid-transaction, receipt and notification accuracy, and reconciliation between ATM records and account ledger. Every path must leave money and records consistent, including failure paths.\n' +
      'I report: money-integrity results first, then usability and edge cases.',
    shortAnswer:
      "I'd clarify limits, denominations, and fees first. The critical risks are cash without debit and debit without cash. I'd test successful withdrawal with balance verification, insufficient funds, limit boundaries, and failure paths — every path must leave money and records consistent, including timeouts and retained cards.",
  },
  {
    id: 'ex-04',
    category: 'feature',
    question: 'Live exercise: Test a password reset flow. Security matters here.',
    answer:
      'First, I clarify: reset channels, token lifetime, password policy, and whether existing sessions are invalidated after reset.\n' +
      'Highest risks: account takeover — predictable or reusable tokens, reset links that never expire, and information leakage about which emails exist.\n' +
      'I test first: happy-path reset, token reuse after successful reset, expired token, and requesting reset for a non-existent email — the response must not reveal whether the account exists.\n' +
      'Then: rate limiting on reset requests, old password rejected after change, other sessions logged out, password policy enforcement, and reset link behavior across devices. I also check that support staff cannot see or set user passwords.\n' +
      'I report: security findings by exploitability, then usability issues.',
    shortAnswer:
      "I'd clarify token lifetime, password policy, and session invalidation first. The top risk is account takeover. I'd test token reuse, expired tokens, reset for non-existent emails without information leakage, rate limiting, and whether old sessions die after reset. Security findings first, usability second.",
  },
  {
    id: 'ex-05',
    category: 'api-data',
    question: 'Live exercise: Here is an API (Application Programming Interface) endpoint, POST /orders, that creates an order. How do you test it?',
    answer:
      'First, I clarify: the contract — required fields, types, validation rules, authentication, idempotency support, and error format.\n' +
      'Highest risks: duplicate orders on retry, invalid data accepted, authorization bypass, and inconsistent state when downstream services fail.\n' +
      'I test first: valid creation with response and database verification, missing and invalid fields, boundary quantities and amounts, and the same request sent twice — with and without an idempotency key.\n' +
      'Then: authentication and role checks, another user\'s data in the payload, malformed JSON (JavaScript Object Notation), oversized payloads, and behavior when inventory or payment services time out. Status codes, error bodies, and side effects all get verified, not just the 201.\n' +
      'I report: contract violations and data-integrity risks first.',
    shortAnswer:
      "I'd clarify the contract first: required fields, validation, auth, idempotency. Biggest risks are duplicate orders on retry and invalid data accepted. I'd test valid creation with database verification, negative and boundary cases, duplicate submission, and authorization — checking status codes, error bodies, and side effects, not just the 201.",
  },
  {
    id: 'ex-06',
    category: 'api-data',
    question: 'Live exercise: Test a money transfer between two accounts in a banking app.',
    answer:
      'First, I clarify: transfer limits, fees, cut-off times, same-bank versus interbank behavior, and reversal rules.\n' +
      'Highest risks: debit without credit, duplicate transfer on retry, wrong fee or amount, and balance inconsistency under concurrent transfers.\n' +
      'I test first: successful transfer with both balances and records reconciled, insufficient funds including fee, amount boundaries, and double submission with network interruption.\n' +
      'Then: transfer to closed or invalid accounts, limit breaches, scheduled transfers, notifications to both parties, and statement accuracy. Every scenario ends with reconciliation: total money before equals total money after, minus declared fees.\n' +
      'I report: integrity results first; any money discrepancy is critical by definition.',
    shortAnswer:
      "I'd clarify limits, fees, and reversal rules first. Critical risks: debit without credit and duplicate transfers. I'd test success with both balances reconciled, insufficient funds including fees, boundaries, and double submission — every scenario ends with reconciliation: money before equals money after, minus declared fees.",
  },
  {
    id: 'ex-07',
    category: 'scenario',
    question: 'Live exercise: Release is in 2 hours. The build contains three features and you are the only tester. What do you do?',
    answer:
      'First, I clarify: what exactly changed, which feature carries money, data, or legal risk, and what the rollback plan is.\n' +
      'Highest risks: an untested core flow breaking in production, and silent data damage that nobody notices until users complain.\n' +
      'I test first: smoke of core user journeys, then the highest-risk feature deepest, changed areas next, and a focused regression around them. Low-risk cosmetics wait, and I say so explicitly.\n' +
      'Then: I report with a decision table — tested, not tested, open defects by severity, and my recommendation with options: release, release reduced scope, or delay. If the business releases with named risks, that acceptance is documented and production verification is planned.\n' +
      'The senior move is not testing faster; it is making risk visible in time for a real decision.',
    shortAnswer:
      "I'd clarify what changed and where the money or data risk sits. Then smoke core journeys, test the highest-risk feature deepest, regression around changes, and report a decision table: tested, not tested, open defects, my recommendation. The senior move is making risk visible in time, not just testing faster.",
  },
  {
    id: 'ex-08',
    category: 'scenario',
    question: 'Live exercise: Users report that bookings sometimes disappear. You cannot reproduce it yet. Walk me through your investigation.',
    answer:
      'First, I clarify: exact reports — which users, when, app version, booking state before disappearing, any pattern by provider, time, or payment method.\n' +
      'Highest risks: real data loss versus display filtering, and whether money was taken for vanished bookings.\n' +
      'I investigate: check the database for the reported bookings — do records exist with unexpected status, or are they truly gone? Then logs around creation and cancellation, timezone and date-filter logic in the list view, and race conditions between booking, payment callback, and provider actions.\n' +
      'Then: reproduce with the discovered pattern, verify scope of affected data, and support the fix with regression around the root cause. I communicate status honestly throughout: what we know, what we ruled out, what is next.\n' +
      'I report: root cause with evidence, affected scope, and the check that prevents recurrence.',
    shortAnswer:
      "I'd start from the reports: which users, when, what state before disappearing. Then check the database — records missing or just hidden by status or date filtering — plus logs and race conditions between booking and payment callback. Reproduce the pattern, measure affected scope, and communicate what we know and ruled out.",
  },
  {
    id: 'ex-09',
    category: 'feature',
    question: "Live exercise: Test a product search with filters and sorting on an e-commerce site. You have 20 minutes.",
    answer:
      "First, I clarify: which fields are searched, whether matching is exact, partial, or fuzzy, how filters combine — AND within a group or OR — the default sort, and how results are paginated.\n" +
      "Highest risks: relevant items missing from results, filters returning items that do not match, wrong counts, and results that change or duplicate between pages.\n" +
      "I test first: a known search term with the expected items verified against the data, each filter alone and in combination, filter counts matching the results, and sorting by price and date including items with equal values across a page boundary.\n" +
      "Then: empty and no-result searches, special characters, accents and Vietnamese diacritics, very long input, leading and trailing spaces, case sensitivity, filters kept after back navigation or page refresh, the URL reflecting the state, and response time with broad searches. I also try input that could break the query, such as quotes and wildcard characters.\n" +
      "I report: correctness gaps first — missing or wrong results — then usability and performance observations.",
    shortAnswer:
      "I'd clarify which fields are searched, how matching works, and how filters combine. The biggest risks are missing or wrong results and inconsistent counts. I'd verify a known search against the data, each filter alone and combined, sorting with ties across pages, then special characters, accents, empty input, and state kept after refresh.",
  },
  {
    id: 'ex-10',
    category: 'feature',
    question: "Live exercise: Test a document upload feature where customers upload ID (identity) documents for verification.",
    answer:
      "First, I clarify: allowed file types and maximum size, how many files, whether images are compressed or checked for quality, where files are stored, who can view them, and how long they are kept.\n" +
      "Highest risks: sensitive documents exposed to the wrong user, malicious files accepted, and uploads that look successful but are lost or attached to the wrong customer.\n" +
      "I test first: a valid upload with the file verified in storage and linked to the right customer record, file type and size boundaries — just under, at, and just over the limit — a file renamed to a fake extension, and access control: another customer or an unauthenticated user trying to open the file link directly.\n" +
      "Then: interrupted uploads and retry, slow network, duplicate uploads, very small or blurry images, empty and corrupted files, file names with special characters, replacing a document, and what happens to files when the customer deletes the account. On mobile, I check camera and gallery permissions.\n" +
      "I report: data exposure and integrity issues first, then validation and usability findings.",
    shortAnswer:
      "I'd clarify allowed types, size limits, storage, and who can view the files. The biggest risks are documents exposed to the wrong user, malicious files accepted, and uploads lost or linked to the wrong customer. I'd verify storage and linkage, size and type boundaries, fake extensions, and direct access to file links without permission.",
  },
  {
    id: 'ex-11',
    category: 'feature',
    question: "Live exercise: A field-sales mobile app lets staff create orders offline and sync them later. How do you test it?",
    answer:
      "First, I clarify: what can be done offline, how long data can stay unsynced, whether sync is automatic or manual, and the conflict rule when the same record changes on the server and the device.\n" +
      "Highest risks: orders lost or duplicated during sync, conflicts silently overwriting newer data, and staff believing an order was sent when it was not.\n" +
      "I test first: create orders offline, reconnect, and verify each order arrives exactly once with the right data; lose connection in the middle of a sync; retry after a failed sync; and make the app show clearly which items are pending, synced, or failed.\n" +
      "Then: conflicts such as a price or stock change on the server while the device was offline, killing the app or restarting the phone with pending data, logging out with unsynced orders, low storage, switching accounts on a shared device, and very large offline queues. I check the server side too, not just the app screen.\n" +
      "I report: data loss and duplication first, then conflict handling and how clearly the app communicates sync status.",
    shortAnswer:
      "I'd clarify what works offline, how sync is triggered, and the conflict rule. The biggest risks are orders lost or duplicated and newer data silently overwritten. I'd test offline orders arriving exactly once, connection loss mid-sync, retries, clear pending and failed states, server-side conflicts, and killing the app with pending data.",
  },
  {
    id: 'ex-12',
    category: 'api-data',
    question: "Live exercise: Test a monthly transaction report that users can view on screen and export to Excel and CSV (Comma-Separated Values).",
    answer:
      "First, I clarify: the data source and filters, which time zone defines the month, how amounts are rounded, the maximum export size, and whether large exports run in the background.\n" +
      "Highest risks: totals that do not match the source data, transactions lost or counted twice at month boundaries, and exports that differ from what is shown on screen.\n" +
      "I test first: reconcile the report totals and counts with an independent SQL (Structured Query Language) query on the source data, transactions at the first and last second of the month in the right time zone, and the screen, the Excel file, and the CSV file showing the same rows and totals.\n" +
      "Then: empty months, very large months, refunds and reversals, currency and number formats, Vietnamese characters and leading zeros surviving in Excel, commas and quotes in CSV fields, column order and headers, permissions so users only export their own data, and the export of a report while new transactions are arriving.\n" +
      "I report: reconciliation results first with the exact differences found, then formatting and usability issues.",
    shortAnswer:
      "I'd clarify the data source, the month's time zone, rounding, and export limits. The biggest risks are totals not matching the source, transactions lost or doubled at month boundaries, and exports differing from the screen. I'd reconcile with an independent SQL query, test boundary timestamps, and compare screen, Excel, and CSV row by row.",
  },
  {
    id: 'ex-13',
    category: 'scenario',
    question: "Live exercise: A production bug blocks some customers from paying. The team has a hotfix and wants to release it today. How do you test it?",
    answer:
      "First, I clarify: exactly what was changed in the hotfix, which customers and payment methods were affected, whether there is a reliable way to reproduce the original bug, and what the rollback plan is.\n" +
      "Highest risks: the fix does not cover every affected case, it breaks the payment paths that were still working, and it leaves bad data from the incident uncorrected.\n" +
      "I test first: reproduce the bug on the current version, then confirm it is fixed in the hotfix build with the same steps and data, then run a focused regression on the payment paths around the change — other payment methods, failures, and refunds.\n" +
      "Then: check the affected records from the incident — failed or half-finished payments — and agree with the team how they will be corrected. After release, I watch the monitoring and logs and run a smoke test in production if the process allows it.\n" +
      "I report: what was verified, what was not tested because of time, the remaining risk, and the conditions that would trigger a rollback, so the release decision is made with full information.",
    shortAnswer:
      "I'd clarify exactly what changed, who was affected, how to reproduce the bug, and the rollback plan. I'd reproduce it on the current version, confirm the fix with the same steps, and run a focused regression on nearby payment paths. Then check the incident's bad data, watch monitoring after release, and report what was and was not tested.",
  },
];
