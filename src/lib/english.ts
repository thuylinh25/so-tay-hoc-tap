// Mục English: ngân hàng cụm câu giao tiếp tiếng Anh cho công việc QA — học cả
// cụm để dùng ngay khi nói/viết, không học từ riêng lẻ. Mỗi cụm có một câu ngữ
// cảnh chứa nguyên văn cụm đó (quiz dùng ngữ cảnh này để khuyết cụm cho chọn).
// Thêm cụm mới = thêm một mục vào PHRASES; giữ nguyên tắc ngữ cảnh chứa cụm.

export interface PhraseTopic {
  id: string;
  label: string;
}

export const PHRASE_TOPICS: PhraseTopic[] = [
  { id: 'standup', label: 'Họp stand-up' },
  { id: 'bug', label: 'Báo cáo bug' },
  { id: 'clarify', label: 'Hỏi & làm rõ yêu cầu' },
  { id: 'testing', label: 'Thảo luận kiểm thử' },
  { id: 'team', label: 'Trao đổi với team' },
  { id: 'message', label: 'Tin nhắn & email' },
  { id: 'interview', label: 'Phỏng vấn Senior QA' },
];

export interface Phrase {
  id: string;
  topic: string;
  /** Cụm câu tiếng Anh hoàn chỉnh, dùng ngay được. */
  phrase: string;
  /** Câu ngữ cảnh có chứa nguyên văn cụm (không phân biệt hoa thường, bỏ dấu chấm cuối cụm). */
  context: string;
}

export const PHRASES: Phrase[] = [
  // ——— Họp stand-up ———
  {
    id: 'su-1',
    topic: 'standup',
    phrase: "Yesterday, I finished testing the checkout flow, and today I'll focus on the refund scenarios.",
    context: "Let me share my update. Yesterday, I finished testing the checkout flow, and today I'll focus on the refund scenarios.",
  },
  {
    id: 'su-2',
    topic: 'standup',
    phrase: "I'm still waiting for the fix for the payment bug, so that part is blocked for now.",
    context: "One thing to flag: I'm still waiting for the fix for the payment bug, so that part is blocked for now. I've moved on to the report module in the meantime.",
  },
  {
    id: 'su-3',
    topic: 'standup',
    phrase: "I've finished testing the login feature, and I'm now moving on to the payment flow.",
    context: "Quick update: I've finished testing the login feature, and I'm now moving on to the payment flow. No blockers so far.",
  },
  {
    id: 'su-4',
    topic: 'standup',
    phrase: 'I need one more day to complete the regression run because the test environment was down yesterday.',
    context: 'A quick heads-up: I need one more day to complete the regression run because the test environment was down yesterday.',
  },
  {
    id: 'su-5',
    topic: 'standup',
    phrase: "All the high-priority test cases passed, so we're on track for Friday's release.",
    context: "Good news: all the high-priority test cases passed, so we're on track for Friday's release.",
  },
  {
    id: 'su-6',
    topic: 'standup',
    phrase: "I'm picking up the API testing tasks that Anna handed over to me.",
    context: "Today I'm picking up the API testing tasks that Anna handed over to me, starting with the new endpoints.",
  },
  {
    id: 'su-7',
    topic: 'standup',
    phrase: "I don't have any blockers today; I'll join the design review at 2 p.m.",
    context: "I don't have any blockers today; I'll join the design review at 2 p.m. and then continue with exploratory testing.",
  },
  // ——— Báo cáo bug ———
  {
    id: 'bug-1',
    topic: 'bug',
    phrase: 'I found a bug where the app crashes when I tap the Pay button twice.',
    context: "I found a bug where the app crashes when I tap the Pay button twice. I've logged it as BUG-231 with a screen recording.",
  },
  {
    id: 'bug-2',
    topic: 'bug',
    phrase: "The issue only happens on Android; I can't reproduce it on iOS.",
    context: "Note that the issue only happens on Android; I can't reproduce it on iOS, so it may be platform-specific.",
  },
  {
    id: 'bug-3',
    topic: 'bug',
    phrase: 'Here are the steps to reproduce the issue.',
    context: 'Here are the steps to reproduce the issue: log in, add an item to the cart, then apply an expired coupon.',
  },
  {
    id: 'bug-4',
    topic: 'bug',
    phrase: 'The expected result is a confirmation message, but the actual result is a blank screen.',
    context: 'The expected result is a confirmation message, but the actual result is a blank screen after I submit the form.',
  },
  {
    id: 'bug-5',
    topic: 'bug',
    phrase: 'This bug is a blocker because users cannot complete their purchase.',
    context: "I'd set the severity to critical. This bug is a blocker because users cannot complete their purchase.",
  },
  {
    id: 'bug-6',
    topic: 'bug',
    phrase: 'I can reproduce this issue consistently on the staging environment.',
    context: 'I can reproduce this issue consistently on the staging environment, but it never happens in production.',
  },
  {
    id: 'bug-7',
    topic: 'bug',
    phrase: 'After the fix, I retested the issue and it no longer occurs.',
    context: 'After the fix, I retested the issue and it no longer occurs. I also ran a quick regression around the checkout area.',
  },
  // ——— Hỏi & làm rõ yêu cầu ———
  {
    id: 'cl-1',
    topic: 'clarify',
    phrase: 'Could you clarify what the expected result is for this case?',
    context: 'Before I write the test cases, could you clarify what the expected result is for this case?',
  },
  {
    id: 'cl-2',
    topic: 'clarify',
    phrase: 'Do you mean the user should see an error message, or should the button be disabled?',
    context: 'Do you mean the user should see an error message, or should the button be disabled? I want to make sure I test the right behavior.',
  },
  {
    id: 'cl-3',
    topic: 'clarify',
    phrase: 'What should happen if the user enters an invalid coupon code?',
    context: "One question: what should happen if the user enters an invalid coupon code? The spec doesn't mention it.",
  },
  {
    id: 'cl-4',
    topic: 'clarify',
    phrase: 'Is this behavior covered in the requirements, or is it a new change?',
    context: 'Is this behavior covered in the requirements, or is it a new change? It affects how I design the tests.',
  },
  {
    id: 'cl-5',
    topic: 'clarify',
    phrase: 'Could you share an example of the input data for this scenario?',
    context: 'Could you share an example of the input data for this scenario? It would help me prepare the test data.',
  },
  {
    id: 'cl-6',
    topic: 'clarify',
    phrase: 'Just to confirm, the deadline for this feature is next Monday, right?',
    context: "Just to confirm, the deadline for this feature is next Monday, right? Then I'll plan the test cycle accordingly.",
  },
  {
    id: 'cl-7',
    topic: 'clarify',
    phrase: "I'm not sure I understand this part. Could you walk me through it once more?",
    context: "I'm not sure I understand this part. Could you walk me through it once more, especially the refund rules?",
  },
  // ——— Thảo luận kiểm thử ———
  {
    id: 'te-1',
    topic: 'testing',
    phrase: 'All test cases passed, except for two that are blocked by the environment issue.',
    context: 'Status update: all test cases passed, except for two that are blocked by the environment issue.',
  },
  {
    id: 'te-2',
    topic: 'testing',
    phrase: 'I suggest we run a full regression before the release, not just the smoke tests.',
    context: 'I suggest we run a full regression before the release, not just the smoke tests, because payment had major changes.',
  },
  {
    id: 'te-3',
    topic: 'testing',
    phrase: 'The failed tests are due to a test data problem, not a product bug.',
    context: "Don't worry about the red build. The failed tests are due to a test data problem, not a product bug.",
  },
  {
    id: 'te-4',
    topic: 'testing',
    phrase: 'We need more time for exploratory testing because this area is high-risk.',
    context: 'We need more time for exploratory testing because this area is high-risk and the requirements changed twice.',
  },
  {
    id: 'te-5',
    topic: 'testing',
    phrase: 'From a QA perspective, this feature is not ready to release yet.',
    context: 'From a QA perspective, this feature is not ready to release yet. Three critical bugs are still open.',
  },
  {
    id: 'te-6',
    topic: 'testing',
    phrase: "Let's prioritize the payment and login scenarios, since they carry the highest risk.",
    context: "Given the tight deadline, let's prioritize the payment and login scenarios, since they carry the highest risk.",
  },
  {
    id: 'te-7',
    topic: 'testing',
    phrase: 'The automation suite now covers 80 percent of the regression cases.',
    context: 'Good progress this sprint: the automation suite now covers 80 percent of the regression cases, up from 50 last quarter.',
  },
  // ——— Trao đổi với team ———
  {
    id: 'tm-1',
    topic: 'team',
    phrase: 'Could you review my test cases when you have a moment?',
    context: "Could you review my test cases when you have a moment? I'd like a second pair of eyes before execution starts.",
  },
  {
    id: 'tm-2',
    topic: 'team',
    phrase: 'Let me know if you need any help with the test data setup.',
    context: 'Let me know if you need any help with the test data setup. I have a script that generates it in seconds.',
  },
  {
    id: 'tm-3',
    topic: 'team',
    phrase: "I agree with your approach, but I'd add one more edge case.",
    context: "I agree with your approach, but I'd add one more edge case: what happens when the session expires mid-checkout?",
  },
  {
    id: 'tm-4',
    topic: 'team',
    phrase: 'Can we move this discussion to the team channel so everyone can see it?',
    context: 'Can we move this discussion to the team channel so everyone can see it? It may help the other testers too.',
  },
  {
    id: 'tm-5',
    topic: 'team',
    phrase: "Thanks for the quick fix — I'll retest it right away.",
    context: "Thanks for the quick fix — I'll retest it right away and update the ticket.",
  },
  {
    id: 'tm-6',
    topic: 'team',
    phrase: 'I think we should raise this risk in the next planning meeting.',
    context: 'I think we should raise this risk in the next planning meeting, before we commit to the release date.',
  },
  {
    id: 'tm-7',
    topic: 'team',
    phrase: 'Could we pair up on this task? It would be faster with two people.',
    context: 'Could we pair up on this task? It would be faster with two people, and the area is quite complex.',
  },
  // ——— Tin nhắn & email ———
  {
    id: 'ms-1',
    topic: 'message',
    phrase: "I'm writing to update you on the testing progress for this sprint.",
    context: "Hi team, I'm writing to update you on the testing progress for this sprint. We are about 70 percent done.",
  },
  {
    id: 'ms-2',
    topic: 'message',
    phrase: 'Please find the test report attached for your review.',
    context: 'Please find the test report attached for your review. The summary is on the first page.',
  },
  {
    id: 'ms-3',
    topic: 'message',
    phrase: "I'll get back to you by the end of the day with the results.",
    context: "I'll get back to you by the end of the day with the results. I need to rerun the suite first.",
  },
  {
    id: 'ms-4',
    topic: 'message',
    phrase: 'Just a friendly reminder that the test cycle ends tomorrow.',
    context: 'Just a friendly reminder that the test cycle ends tomorrow. Please merge your fixes by noon.',
  },
  {
    id: 'ms-5',
    topic: 'message',
    phrase: 'Sorry for the late reply — I was in a testing session all morning.',
    context: "Sorry for the late reply — I was in a testing session all morning. I'll look at your request now.",
  },
  {
    id: 'ms-6',
    topic: 'message',
    phrase: 'Could you please confirm once the build is deployed to staging?',
    context: "Could you please confirm once the build is deployed to staging? Then I'll start the smoke test immediately.",
  },
  {
    id: 'ms-7',
    topic: 'message',
    phrase: 'Thank you for your support. Please let me know if you need anything else.',
    context: 'Thank you for your support. Please let me know if you need anything else from the QA side.',
  },
  // ——— Phỏng vấn Senior QA ———
  {
    id: 'iv-1',
    topic: 'interview',
    phrase: 'I have over six years of experience in software testing, including three years leading QA for a fintech product.',
    context: 'Let me introduce myself. I have over six years of experience in software testing, including three years leading QA for a fintech product.',
  },
  {
    id: 'iv-2',
    topic: 'interview',
    phrase: 'In my current role, I own the test strategy and lead a team of four QA engineers.',
    context: 'In my current role, I own the test strategy and lead a team of four QA engineers across two product squads.',
  },
  {
    id: 'iv-3',
    topic: 'interview',
    phrase: 'When I join a new project, I start by understanding the business risks, then build a risk-based test plan.',
    context: 'When I join a new project, I start by understanding the business risks, then build a risk-based test plan. That way we test what matters most first.',
  },
  {
    id: 'iv-4',
    topic: 'interview',
    phrase: 'I automated the regression suite with Playwright, which cut regression time from two days to three hours.',
    context: "One achievement I'm proud of: I automated the regression suite with Playwright, which cut regression time from two days to three hours.",
  },
  {
    id: 'iv-5',
    topic: 'interview',
    phrase: 'I work closely with developers from the design phase, so we catch issues before any code is written.',
    context: 'I believe in shifting left. I work closely with developers from the design phase, so we catch issues before any code is written.',
  },
  {
    id: 'iv-6',
    topic: 'interview',
    phrase: "When there is a disagreement about a bug's priority, I bring data: user impact, frequency, and business risk.",
    context: "When there is a disagreement about a bug's priority, I bring data: user impact, frequency, and business risk. That keeps the discussion objective.",
  },
  {
    id: 'iv-7',
    topic: 'interview',
    phrase: 'I mentor junior testers by reviewing their test cases and pairing with them on complex scenarios.',
    context: 'I mentor junior testers by reviewing their test cases and pairing with them on complex scenarios. Two of them now run their own areas independently.',
  },
  {
    id: 'iv-8',
    topic: 'interview',
    phrase: 'I track quality metrics such as defect leakage and automation coverage, and report them to stakeholders every sprint.',
    context: 'I track quality metrics such as defect leakage and automation coverage, and report them to stakeholders every sprint.',
  },
  {
    id: 'iv-9',
    topic: 'interview',
    phrase: 'My approach to a tight deadline is to prioritize by risk and communicate clearly what will not be tested.',
    context: 'My approach to a tight deadline is to prioritize by risk and communicate clearly what will not be tested, so the team can make an informed decision.',
  },
  {
    id: 'iv-10',
    topic: 'interview',
    phrase: "I'm looking for a role where QA is involved early and quality is a shared responsibility.",
    context: "I'm looking for a role where QA is involved early and quality is a shared responsibility, not just a final checkpoint.",
  },
  {
    id: 'iv-11',
    topic: 'interview',
    phrase: 'Could you tell me how the QA team collaborates with developers in this company?',
    context: 'Could you tell me how the QA team collaborates with developers in this company? For example, do QAs join the design reviews?',
  },
  {
    id: 'iv-12',
    topic: 'interview',
    phrase: 'What does the automation strategy look like here, and what tools does the team use?',
    context: "What does the automation strategy look like here, and what tools does the team use? I'm experienced with Playwright and Cypress.",
  },
  // ——— Họp stand-up (bổ sung) ———
  {
    id: 'su-8',
    topic: 'standup',
    phrase: "I've completed about half of the test cases for the new checkout flow.",
    context: "Progress update: I've completed about half of the test cases for the new checkout flow. The rest should be done by tomorrow.",
  },
  {
    id: 'su-9',
    topic: 'standup',
    phrase: "Today I'll rerun the failed tests to confirm they were environment issues.",
    context: "Today I'll rerun the failed tests to confirm they were environment issues, and I'll update the results by noon.",
  },
  {
    id: 'su-10',
    topic: 'standup',
    phrase: "The new build is not deployed to staging yet, so I can't start testing the fix.",
    context: "One blocker: the new build is not deployed to staging yet, so I can't start testing the fix. Could the dev team help?",
  },
  {
    id: 'su-11',
    topic: 'standup',
    phrase: 'I raised three bugs yesterday, one of them critical.',
    context: 'I raised three bugs yesterday, one of them critical. The critical one is already being fixed.',
  },
  {
    id: 'su-12',
    topic: 'standup',
    phrase: "I'll be on leave tomorrow, so Anna will cover my testing tasks.",
    context: "Just a reminder: I'll be on leave tomorrow, so Anna will cover my testing tasks for the release.",
  },
  {
    id: 'su-13',
    topic: 'standup',
    phrase: 'The smoke test passed on the latest build, so we can proceed with full testing.',
    context: 'Good news: the smoke test passed on the latest build, so we can proceed with full testing today.',
  },
  {
    id: 'su-14',
    topic: 'standup',
    phrase: 'I need the test data refreshed before I can run the performance tests.',
    context: "I need the test data refreshed before I can run the performance tests. I've already asked the backend team.",
  },
  // ——— Báo cáo bug (bổ sung) ———
  {
    id: 'bug-8',
    topic: 'bug',
    phrase: 'The bug happens only when the network is slow.',
    context: 'The bug happens only when the network is slow. On a fast connection, everything works fine.',
  },
  {
    id: 'bug-9',
    topic: 'bug',
    phrase: "I've attached a video and the logs to help you investigate.",
    context: "I've attached a video and the logs to help you investigate. The error appears at 02:15 in the recording.",
  },
  {
    id: 'bug-10',
    topic: 'bug',
    phrase: 'This is a regression — it worked fine in the previous version.',
    context: 'This is a regression — it worked fine in the previous version, so something in the latest change broke it.',
  },
  {
    id: 'bug-11',
    topic: 'bug',
    phrase: 'The severity is high, but the priority is low because few users hit this path.',
    context: 'The severity is high, but the priority is low because few users hit this path in practice.',
  },
  {
    id: 'bug-12',
    topic: 'bug',
    phrase: 'Could you check whether this is a duplicate of BUG-118?',
    context: 'Could you check whether this is a duplicate of BUG-118? The symptoms look very similar.',
  },
  {
    id: 'bug-13',
    topic: 'bug',
    phrase: 'The fix works, but it introduced a new issue on the settings page.',
    context: "The fix works, but it introduced a new issue on the settings page, so I've reopened the ticket.",
  },
  {
    id: 'bug-14',
    topic: 'bug',
    phrase: 'I verified the bug on both the staging and production environments.',
    context: "I verified the bug on both the staging and production environments, so it's not an environment-specific problem.",
  },
  // ——— Hỏi & làm rõ yêu cầu (bổ sung) ———
  {
    id: 'cl-8',
    topic: 'clarify',
    phrase: 'Should this field accept special characters, or only letters and numbers?',
    context: 'Should this field accept special characters, or only letters and numbers? I need to know before writing the validation tests.',
  },
  {
    id: 'cl-9',
    topic: 'clarify',
    phrase: 'What is the maximum number of items a user can add to the cart?',
    context: 'What is the maximum number of items a user can add to the cart? I want to test the boundary value.',
  },
  {
    id: 'cl-10',
    topic: 'clarify',
    phrase: 'Does this requirement apply to all users or only to admins?',
    context: 'Does this requirement apply to all users or only to admins? The test scope depends on the answer.',
  },
  {
    id: 'cl-11',
    topic: 'clarify',
    phrase: 'Could you confirm the priority of this feature compared to the payment work?',
    context: 'Could you confirm the priority of this feature compared to the payment work? I need to plan the test effort.',
  },
  {
    id: 'cl-12',
    topic: 'clarify',
    phrase: 'Is there a design file or a mockup I can refer to?',
    context: 'Is there a design file or a mockup I can refer to? It would help me verify the layout precisely.',
  },
  {
    id: 'cl-13',
    topic: 'clarify',
    phrase: 'What happens to the existing data after the migration?',
    context: 'What happens to the existing data after the migration? I need to prepare the migration test cases.',
  },
  {
    id: 'cl-14',
    topic: 'clarify',
    phrase: "Let me repeat what I understood to make sure we're on the same page.",
    context: "Let me repeat what I understood to make sure we're on the same page: the refund goes back to the original card, right?",
  },
  // ——— Thảo luận kiểm thử (bổ sung) ———
  {
    id: 'te-8',
    topic: 'testing',
    phrase: "We've covered the happy paths; now I'll focus on the edge cases and error handling.",
    context: "We've covered the happy paths; now I'll focus on the edge cases and error handling for this feature.",
  },
  {
    id: 'te-9',
    topic: 'testing',
    phrase: 'The test coverage for this module is still too low.',
    context: 'The test coverage for this module is still too low. I suggest we add unit tests before the release.',
  },
  {
    id: 'te-10',
    topic: 'testing',
    phrase: "I'll do a quick sanity check after the hotfix is deployed.",
    context: "I'll do a quick sanity check after the hotfix is deployed, then a focused regression on the affected area.",
  },
  {
    id: 'te-11',
    topic: 'testing',
    phrase: "This scenario is hard to test manually, so I'll automate it.",
    context: "This scenario is hard to test manually, so I'll automate it and add it to the nightly suite.",
  },
  {
    id: 'te-12',
    topic: 'testing',
    phrase: 'We should test this on real devices, not just emulators.',
    context: 'We should test this on real devices, not just emulators, because the camera behavior differs.',
  },
  {
    id: 'te-13',
    topic: 'testing',
    phrase: 'The load test shows the system handles 1,000 concurrent users without issues.',
    context: 'The load test shows the system handles 1,000 concurrent users without issues, but the response time degrades after that.',
  },
  {
    id: 'te-14',
    topic: 'testing',
    phrase: "Let's do a bug bash this Friday with the whole team.",
    context: "Let's do a bug bash this Friday with the whole team. Fresh eyes usually find issues we've been missing.",
  },
  // ——— Trao đổi với team (bổ sung) ———
  {
    id: 'tm-8',
    topic: 'team',
    phrase: "I'll take care of the release testing; you can focus on the new feature.",
    context: "I'll take care of the release testing; you can focus on the new feature. Let's sync again tomorrow.",
  },
  {
    id: 'tm-9',
    topic: 'team',
    phrase: 'Could you share the test environment credentials with me?',
    context: 'Could you share the test environment credentials with me? I need them to set up the automation run.',
  },
  {
    id: 'tm-10',
    topic: 'team',
    phrase: "I think there's a misunderstanding about the scope of this task.",
    context: "I think there's a misunderstanding about the scope of this task. Let me clarify what QA will and won't cover.",
  },
  {
    id: 'tm-11',
    topic: 'team',
    phrase: 'Great catch — that bug would have been embarrassing in production.',
    context: 'Great catch — that bug would have been embarrassing in production. Thanks for testing that edge case.',
  },
  {
    id: 'tm-12',
    topic: 'team',
    phrase: "I'll document this process on the wiki so the whole team can follow it.",
    context: "I'll document this process on the wiki so the whole team can follow it next time.",
  },
  {
    id: 'tm-13',
    topic: 'team',
    phrase: 'Can we schedule a short call to go through the failing tests together?',
    context: "Can we schedule a short call to go through the failing tests together? It'll be faster than chatting.",
  },
  {
    id: 'tm-14',
    topic: 'team',
    phrase: "I'll hand over my ongoing tasks before my leave next week.",
    context: "I'll hand over my ongoing tasks before my leave next week, with notes on each ticket's status.",
  },
  // ——— Tin nhắn & email (bổ sung) ———
  {
    id: 'ms-8',
    topic: 'message',
    phrase: "I'm pleased to inform you that the release has passed QA sign-off.",
    context: "Hi everyone, I'm pleased to inform you that the release has passed QA sign-off. The build is ready for production.",
  },
  {
    id: 'ms-9',
    topic: 'message',
    phrase: 'Please review the attached test plan and share your feedback by Thursday.',
    context: 'Please review the attached test plan and share your feedback by Thursday so we can finalize it.',
  },
  {
    id: 'ms-10',
    topic: 'message',
    phrase: "I'm following up on the critical bug reported last week.",
    context: "I'm following up on the critical bug reported last week. Could you update me on the fix status?",
  },
  {
    id: 'ms-11',
    topic: 'message',
    phrase: 'Apologies for the confusion — the correct build number is 2.4.1.',
    context: 'Apologies for the confusion — the correct build number is 2.4.1, not 2.4.0 as I wrote earlier.',
  },
  {
    id: 'ms-12',
    topic: 'message',
    phrase: "I'll be working from home today, but I'm reachable on Slack.",
    context: "I'll be working from home today, but I'm reachable on Slack if anything urgent comes up.",
  },
  {
    id: 'ms-13',
    topic: 'message',
    phrase: 'Could you add me to the release mailing list?',
    context: 'Could you add me to the release mailing list? I need to receive the deployment notifications.',
  },
  {
    id: 'ms-14',
    topic: 'message',
    phrase: 'This is to confirm that testing is complete and there are no open critical issues.',
    context: 'This is to confirm that testing is complete and there are no open critical issues for this release.',
  },
  // ——— Phỏng vấn Senior QA (bổ sung) ———
  {
    id: 'iv-13',
    topic: 'interview',
    phrase: 'My greatest strength is my attention to detail — I often catch issues that others overlook.',
    context: 'My greatest strength is my attention to detail — I often catch issues that others overlook, especially in edge cases.',
  },
  {
    id: 'iv-14',
    topic: 'interview',
    phrase: "One of my weaknesses used to be estimating test effort, but I've improved by tracking my estimates against actual time.",
    context: "One of my weaknesses used to be estimating test effort, but I've improved by tracking my estimates against actual time for the last two years.",
  },
  {
    id: 'iv-15',
    topic: 'interview',
    phrase: 'In my previous project, we released every two weeks, and I owned the release sign-off process.',
    context: 'In my previous project, we released every two weeks, and I owned the release sign-off process with the product team.',
  },
  {
    id: 'iv-16',
    topic: 'interview',
    phrase: 'I design test cases using techniques like equivalence partitioning and boundary value analysis.',
    context: 'I design test cases using techniques like equivalence partitioning and boundary value analysis, so we get good coverage with fewer tests.',
  },
  {
    id: 'iv-17',
    topic: 'interview',
    phrase: 'For API testing, I usually work with Postman and REST Assured to validate status codes, schemas, and business logic.',
    context: 'For API testing, I usually work with Postman and REST Assured to validate status codes, schemas, and business logic.',
  },
  {
    id: 'iv-18',
    topic: 'interview',
    phrase: 'I have hands-on experience with CI/CD — our automated tests run in Jenkins on every pull request.',
    context: 'I have hands-on experience with CI/CD — our automated tests run in Jenkins on every pull request and block the merge if they fail.',
  },
  {
    id: 'iv-19',
    topic: 'interview',
    phrase: 'When production has a critical bug, my first step is to reproduce it and assess the impact before anything else.',
    context: 'When production has a critical bug, my first step is to reproduce it and assess the impact before anything else. Then I coordinate the hotfix testing.',
  },
  {
    id: 'iv-20',
    topic: 'interview',
    phrase: 'I once convinced the team to delay a release by showing data on a payment bug that affected 20 percent of transactions.',
    context: 'I once convinced the team to delay a release by showing data on a payment bug that affected 20 percent of transactions. The delay saved us from a major incident.',
  },
  {
    id: 'iv-21',
    topic: 'interview',
    phrase: "I'm comfortable working in Agile teams — I've been the QA lead in a Scrum team for the past three years.",
    context: "I'm comfortable working in Agile teams — I've been the QA lead in a Scrum team for the past three years, joining all the ceremonies.",
  },
  {
    id: 'iv-22',
    topic: 'interview',
    phrase: "To stay up to date, I follow testing communities and I'm currently learning performance testing with JMeter.",
    context: "To stay up to date, I follow testing communities and I'm currently learning performance testing with JMeter.",
  },
  {
    id: 'iv-23',
    topic: 'interview',
    phrase: 'I believe a senior QA should not only find bugs but also improve the process so bugs are prevented.',
    context: 'I believe a senior QA should not only find bugs but also improve the process so bugs are prevented in the first place.',
  },
  {
    id: 'iv-24',
    topic: 'interview',
    phrase: 'Could you describe the biggest quality challenge the team is facing right now?',
    context: "Could you describe the biggest quality challenge the team is facing right now? I'd like to understand where I could contribute most.",
  },
  {
    id: 'iv-25',
    topic: 'interview',
    phrase: 'How is the QA team structured here, and who would I report to?',
    context: 'How is the QA team structured here, and who would I report to? Is QA embedded in squads or centralized?',
  },
  {
    id: 'iv-26',
    topic: 'interview',
    phrase: 'What are the expectations for this role in the first three months?',
    context: 'What are the expectations for this role in the first three months? I want to make sure I focus on the right things.',
  },
  {
    id: 'iv-27',
    topic: 'interview',
    phrase: "Thank you for your time today. I'm very excited about this opportunity.",
    context: "Thank you for your time today. I'm very excited about this opportunity and I believe my experience fits the role well.",
  },
  {
    id: 'iv-28',
    topic: 'interview',
    phrase: 'If the test schedule is at risk, I escalate early with options, not just problems.',
    context: 'If the test schedule is at risk, I escalate early with options, not just problems. For example, I propose which areas can be reduced with the least risk.',
  },
  {
    id: 'iv-29',
    topic: 'interview',
    phrase: 'I set up a flaky test dashboard, and we reduced flaky failures by half in one quarter.',
    context: "I set up a flaky test dashboard, and we reduced flaky failures by half in one quarter. That restored the team's trust in automation.",
  },
  {
    id: 'iv-30',
    topic: 'interview',
    phrase: 'My experience with SQL helps me verify data issues directly instead of waiting for a developer.',
    context: 'My experience with SQL helps me verify data issues directly instead of waiting for a developer, which speeds up bug investigation a lot.',
  },
  // ——— Bổ sung đợt 2: stand-up ———
  { id: 'su-15', topic: 'standup', phrase: "I'm waiting for the test data from the backend team before I can continue.", context: "I'm waiting for the test data from the backend team before I can continue with the migration tests." },
  { id: 'su-16', topic: 'standup', phrase: "Yesterday's regression found two new issues; I've logged them already.", context: "Yesterday's regression found two new issues; I've logged them already and informed the dev team." },
  { id: 'su-17', topic: 'standup', phrase: "I'll focus on the mobile app today since the release is tomorrow.", context: "I'll focus on the mobile app today since the release is tomorrow. The web part is already signed off." },
  { id: 'su-18', topic: 'standup', phrase: 'The build failed the smoke test, so testing is on hold until the next build.', context: 'The build failed the smoke test, so testing is on hold until the next build arrives.' },
  { id: 'su-19', topic: 'standup', phrase: "I've finished reviewing the requirements for the next sprint.", context: "I've finished reviewing the requirements for the next sprint and added my questions to the doc." },
  { id: 'su-20', topic: 'standup', phrase: 'Today I plan to pair with the developer on the payment bug.', context: 'Today I plan to pair with the developer on the payment bug to reproduce it faster.' },
  // ——— Bổ sung đợt 2: báo cáo bug ———
  { id: 'bug-15', topic: 'bug', phrase: 'The error appears after the session times out.', context: 'The error appears after the session times out and the user tries to submit the form.' },
  { id: 'bug-16', topic: 'bug', phrase: 'I found this issue during exploratory testing, not from a test case.', context: "I found this issue during exploratory testing, not from a test case. I'll add a test case for it." },
  { id: 'bug-17', topic: 'bug', phrase: 'The screenshot shows the error message users are seeing.', context: 'The screenshot shows the error message users are seeing when the payment fails.' },
  { id: 'bug-18', topic: 'bug', phrase: 'This bug was reported by a customer in production.', context: 'This bug was reported by a customer in production, so we should treat it as high priority.' },
  { id: 'bug-19', topic: 'bug', phrase: 'The issue is intermittent — it happens about one in five times.', context: 'The issue is intermittent — it happens about one in five times, which makes it hard to debug.' },
  { id: 'bug-20', topic: 'bug', phrase: "I've linked this bug to the related ticket for tracking.", context: "I've linked this bug to the related ticket for tracking, so the team can follow both together." },
  // ——— Bổ sung đợt 2: làm rõ yêu cầu ———
  { id: 'cl-15', topic: 'clarify', phrase: 'Should the system send an email notification in this case?', context: 'Should the system send an email notification in this case, or is an in-app message enough?' },
  { id: 'cl-16', topic: 'clarify', phrase: 'How long should the session last before the user is logged out?', context: 'How long should the session last before the user is logged out? I need it for the timeout tests.' },
  { id: 'cl-17', topic: 'clarify', phrase: 'Is this field mandatory or optional?', context: 'Is this field mandatory or optional? The form validation tests depend on it.' },
  { id: 'cl-18', topic: 'clarify', phrase: 'Could you add this decision to the ticket so we have a record?', context: 'Could you add this decision to the ticket so we have a record? It will avoid confusion later.' },
  { id: 'cl-19', topic: 'clarify', phrase: 'What is the expected behavior on the old Android versions?', context: 'What is the expected behavior on the old Android versions? Do we still support Android 10?' },
  { id: 'cl-20', topic: 'clarify', phrase: 'If I understand correctly, the discount applies only to the first order.', context: "If I understand correctly, the discount applies only to the first order. Please correct me if I'm wrong." },
  // ——— Bổ sung đợt 2: thảo luận kiểm thử ———
  { id: 'te-15', topic: 'testing', phrase: 'The pass rate for this cycle is 95 percent, with five failures under investigation.', context: "The pass rate for this cycle is 95 percent, with five failures under investigation. I'll share the report today." },
  { id: 'te-16', topic: 'testing', phrase: 'We should add this scenario to the regression suite.', context: 'We should add this scenario to the regression suite because the bug escaped to production once.' },
  { id: 'te-17', topic: 'testing', phrase: "I'll test the integration with the payment gateway using a sandbox account.", context: "I'll test the integration with the payment gateway using a sandbox account this afternoon." },
  { id: 'te-18', topic: 'testing', phrase: 'The feature works as designed, but the user experience is confusing.', context: 'The feature works as designed, but the user experience is confusing. I raised a usability suggestion.' },
  { id: 'te-19', topic: 'testing', phrase: "We need to verify the fix in the next build before closing the ticket.", context: "We need to verify the fix in the next build before closing the ticket. Please don't close it yet." },
  { id: 'te-20', topic: 'testing', phrase: "I'll prepare a test summary report once the cycle is complete.", context: "I'll prepare a test summary report once the cycle is complete, including the remaining risks." },
  // ——— Bổ sung đợt 2: trao đổi với team ———
  { id: 'tm-15', topic: 'team', phrase: "I'll cover for you while you're on leave.", context: "I'll cover for you while you're on leave. Just hand me the list of open tickets." },
  { id: 'tm-16', topic: 'team', phrase: 'Could you double-check this result? It looks unusual.', context: 'Could you double-check this result? It looks unusual compared to the previous runs.' },
  { id: 'tm-17', topic: 'team', phrase: "Let's ask the product owner to join the next refinement.", context: "Let's ask the product owner to join the next refinement so we can clarify the stories together." },
  { id: 'tm-18', topic: 'team', phrase: "I shared the document in the channel for everyone's reference.", context: "I shared the document in the channel for everyone's reference. Feel free to comment on it." },
  { id: 'tm-19', topic: 'team', phrase: "That approach worked well last time, so let's follow it again.", context: "That approach worked well last time, so let's follow it again for this release." },
  { id: 'tm-20', topic: 'team', phrase: "I'll set up a short knowledge-sharing session about the new framework.", context: "I'll set up a short knowledge-sharing session about the new framework next week for the QA team." },
  // ——— Bổ sung đợt 2: tin nhắn & email ———
  { id: 'ms-15', topic: 'message', phrase: "I'm writing to request access to the test environment.", context: "Hi admin team, I'm writing to request access to the test environment for the new project." },
  { id: 'ms-16', topic: 'message', phrase: 'Please note that the staging environment will be down for maintenance tonight.', context: 'Please note that the staging environment will be down for maintenance tonight from 10 p.m. to midnight.' },
  { id: 'ms-17', topic: 'message', phrase: "I've updated the ticket with the latest test results.", context: "I've updated the ticket with the latest test results and attached the execution report." },
  { id: 'ms-18', topic: 'message', phrase: 'Could we reschedule the meeting to tomorrow morning?', context: 'Could we reschedule the meeting to tomorrow morning? I have a conflict with the release call.' },
  { id: 'ms-19', topic: 'message', phrase: 'Thank you all for the hard work on this release.', context: 'Thank you all for the hard work on this release. We shipped on time with no critical issues.' },
  { id: 'ms-20', topic: 'message', phrase: "I'll share the meeting notes in the group chat shortly.", context: "I'll share the meeting notes in the group chat shortly, including the action items we agreed on." },
  // ——— Bổ sung đợt 2: phỏng vấn Senior QA ———
  { id: 'iv-31', topic: 'interview', phrase: "I'm ISTQB certified, and I keep my skills current through courses and conferences.", context: "I'm ISTQB certified, and I keep my skills current through courses and conferences every year." },
  { id: 'iv-32', topic: 'interview', phrase: 'The most challenging bug I found was a race condition that only appeared under load.', context: 'The most challenging bug I found was a race condition that only appeared under load. It took two weeks to reproduce reliably.' },
  { id: 'iv-33', topic: 'interview', phrase: 'I always start a release cycle with a risk assessment workshop with the team.', context: 'I always start a release cycle with a risk assessment workshop with the team, so testing focuses on what can hurt the business most.' },
  { id: 'iv-34', topic: 'interview', phrase: 'My automation framework uses the Page Object Model with fixtures for test data.', context: 'My automation framework uses the Page Object Model with fixtures for test data, which keeps the tests readable and easy to maintain.' },
  { id: 'iv-35', topic: 'interview', phrase: 'I measure test effectiveness by escaped defects, not just by the number of test cases.', context: 'I measure test effectiveness by escaped defects, not just by the number of test cases executed.' },
  { id: 'iv-36', topic: 'interview', phrase: 'When I disagree with a developer, I reproduce the issue live and walk through the evidence together.', context: 'When I disagree with a developer, I reproduce the issue live and walk through the evidence together. It usually resolves the argument quickly.' },
  { id: 'iv-37', topic: 'interview', phrase: 'I have experience testing microservices, including contract testing with Pact.', context: 'I have experience testing microservices, including contract testing with Pact to catch integration issues early.' },
  { id: 'iv-38', topic: 'interview', phrase: 'In the long term, I want to grow into a QA architect role.', context: 'In the long term, I want to grow into a QA architect role, designing quality strategy across teams.' },
  { id: 'iv-39', topic: 'interview', phrase: 'Could you tell me about the career path for QA in this company?', context: "Could you tell me about the career path for QA in this company? I'm keen to keep growing toward a lead role." },
  { id: 'iv-40', topic: 'interview', phrase: 'I can start in two weeks, after handing over my current projects.', context: 'I can start in two weeks, after handing over my current projects properly to my team.' },
];

export function topicLabel(id: string): string {
  return PHRASE_TOPICS.find((t) => t.id === id)?.label ?? id;
}
