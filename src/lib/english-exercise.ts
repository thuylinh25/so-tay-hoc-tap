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
];
