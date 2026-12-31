# Scenario-based thinking

## How does a test scenario differ from a test case?

A scenario describes a user's goal, while a test case is one specific condition that verifies that goal. For example, the scenario "transfer money to a saved recipient" can produce these test cases: an amount exactly at the limit, insufficient balance, an expired OTP. One scenario usually has many test cases, each with its own data and expected result.

## When you receive a new feature, how do you find test scenarios?

I start from the user and the main flow, then ask how each step could break. Specifically, I ask four questions: who uses it, what is the main flow, which steps can go wrong (data, boundaries, expired session, lost connection), and which systems does each step call. Where the requirement is unclear, I write a question for the BA/PO instead of guessing.

## How does negative testing differ from edge case testing?

Negative testing feeds in invalid data and expects the system to reject it; edge case testing tries rare or near-limit conditions, which may still be valid. For example, transferring a negative amount is a negative test; opening the same cart in two tabs and then paying is an edge case.

## Is exploratory testing just random clicking?

No. Exploratory testing has a goal and a time limit; only the steps are not written in advance. I set a charter (for example, 60 minutes looking for calculation errors on the checkout screen), use what I have just seen to decide what to try next, and record the areas covered, bugs, questions and areas still open.

# Payments & e-commerce

## The payment succeeded but the order is still Pending. What do you do?

I trace the transaction's status to find which system it stopped at before concluding where the fault lies.

1. Get the transaction ID and order ID, and confirm whether the payment gateway has captured the money or only authorised it.
2. Check the webhook: was it sent, and did our side receive and process it successfully?
3. Compare the payment record with the order record in the database to see whether the reference IDs match.
4. If the database is already correct, check the cache and the UI.
5. Find out how many orders are affected, then log a bug with the transaction IDs and logs.

After the fix, I also test the cases where the webhook arrives late, arrives twice, or never arrives.

## How do you check that a customer is not charged twice?

I deliberately resend the same payment request and check that exactly one transaction is recorded. Ways to create the situation: clicking the Pay button repeatedly, reloading the page while it is processing, losing the connection and retrying, repeating the API request with the same idempotency key, and resending the same webhook. I cross-check the payment gateway, the database and the customer's transaction history.

## The order total is wrong after applying a discount code. How do you investigate and report it?

I recalculate by hand using the code's rules, then compare with the number the API returns to tell whether the fault is in the calculation or in the display. Points to clarify: does the code apply to the goods only or also to shipping, is there a maximum discount, how is rounding done, and is tax calculated before or after the discount. In the bug report I include both the expected and the actual calculation so the developer can see the discrepancy immediately.

# Banking, booking & OTP

## Two people book the last seat at the same time. How do you test that?

I send two requests almost simultaneously and expect only one person to be confirmed. The other must get a clear message and either not be charged or be refunded. It is hard to hit the same moment by hand, so I use a tool that sends requests in parallel, then check that the database holds only one booking for that seat. I also try the case where a seat hold expires, to make sure the seat is released.

## When testing money transfer, what do you reconcile after a successful transaction?

I check that the money matches on both sides: the sender's balance drops by exactly the amount plus the fee, and the recipient's rises by exactly the amount. Next come the status, reference ID and time in both parties' history, the notifications sent and the remaining daily limit. For a failed transaction, I confirm that the balance is unchanged or has been fully refunded.

## Which scenarios do you use to test an OTP function?

I focus on the code being usable only once, by the right person, for the right transaction and within its validity period. Scenarios: correct code, wrong code more times than allowed, expired code, reusing a used code, requesting a new code and then entering the old one, using one transaction's code to confirm another transaction, and tapping resend repeatedly to see whether there is a limit.

# Everyday objects

## How would you test an ATM?

I prioritise cash withdrawal, because the biggest risk is that the cash dispensed does not match the balance deducted. Scenarios: exceeding the balance, exceeding the daily limit, an amount that cannot be made up from the denominations in the machine, the machine running out of cash, a lost connection between debiting the account and dispensing the cash, and the customer not taking the cash. Only then do I move on to the card and PIN (several wrong attempts, expired card), the receipt, timeouts and accessibility.

## How would you test an elevator?

I first ask about the number of floors, the load limit and the safety regulations, then put safety before functionality. Safety: the doors must reopen when they meet an obstacle, the elevator must not move and must give a warning when overloaded, power failure, the emergency button. Functionality: stopping at the right floor, the order of service when several people call it, pressing the button for the current floor. Last come continuous running at peak hours, braille buttons and audible floor announcements.

# Handling work situations

## What do you do when a requirement is unclear?

I raise specific questions with the BA/PO early, with examples and the possible interpretations, so they can decide easily. While waiting, I test the parts that are clear and record the assumptions I am using and which parts would be affected if they turn out to be wrong. Once I have an answer, I ask for it to be added to the documentation so the whole team can use it.

## You hit a bug but cannot reproduce it. How do you handle it?

I collect evidence straight away, then change one factor at a time to find the condition that triggers it. The evidence includes the time, account, data, version, device, logs and screenshots. Factors that often cause intermittent bugs: fast actions, a weak network, an expired session, cache, and account-specific data. If I still cannot reproduce it, I log the bug anyway, stating clearly how often it occurred and what I have tried.

## The release is close and there is not enough time to test everything. What do you test first?

I choose by risk: the parts where a failure would do the most damage and the parts that have just changed are tested first. The order is usually smoke tests, the main flows involving money and data, the newly changed functions along with the areas they affect, and only then the rarely used parts. I state clearly what has not been tested and the risks involved so the PM can decide on the release.
