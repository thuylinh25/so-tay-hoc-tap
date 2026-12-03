// Bộ mock interview Senior Tester dựng theo CV của chủ trang — ĐÃ ẨN DANH:
// không nêu tên công ty/dự án thật, chỉ mô tả loại hệ thống (core banking, ERP,
// cổng chính phủ, marketplace…) để dùng được trên trang công khai.
import type { QaCategory, QaItem } from './english-qa';

export const MOCK_CATEGORIES: QaCategory[] = [
  { id: 'intro', label: 'Giới thiệu & định hướng' },
  { id: 'projects', label: 'Hỏi sâu về dự án' },
  { id: 'technical', label: 'Kỹ thuật' },
  { id: 'situations', label: 'Quy trình & tình huống' },
  { id: 'closing', label: 'Kết buổi' },
];

export const MOCK_ITEMS: QaItem[] = [
  // ——— Giới thiệu & định hướng ———
  {
    id: 'mi-01',
    category: 'intro',
    question: 'Tell me about yourself.',
    answer:
      "I'm a software tester with almost five years of experience, currently testing a two-sided family-activity marketplace that connects parents with local activity providers. My background covers banking, automotive finance and insurance, healthcare, government, and e-commerce, so I'm comfortable joining very different domains quickly. I'm ISTQB Advanced certified — Test Analyst, Technical Test Analyst, and Test Manager — and I also hold a CCBA in business analysis, which helps me work closely with stakeholders. In the last two years I've focused more on API and database testing, and recently on applying AI tools like Claude and automation with Playwright and Maestro across the testing lifecycle. Now I'm looking for a Senior Tester role where I can own quality for a product area, not just execute test cases.",
  },
  {
    id: 'mi-02',
    category: 'intro',
    question: 'Why are you looking for a new opportunity?',
    answer:
      "In my recent roles I've already been doing senior-level work — in my previous role I owned all testing phases for a government portal, from planning to execution, and also acted as a business analyst. What I'm looking for now is a role where that ownership is official: influencing the test strategy and being the quality voice in planning. I also want to keep growing in automation and AI-assisted testing, which are the directions I enjoy most.",
  },
  {
    id: 'mi-03',
    category: 'intro',
    question: 'What are your strengths as a tester?',
    answer:
      'Three things. First, requirement analysis — my business analysis background means I find ambiguities and missing cases before development starts. Second, API and database testing: I verify behavior at the service and data layers with Postman, SoapUI, and SQL, so I catch defects that UI testing alone would miss. Third, I adopt new tools quickly — I moved from purely manual testing into automation courses, then Playwright and Maestro, and now AI-assisted testing with Claude in my daily work.',
  },
  {
    id: 'mi-04',
    category: 'intro',
    question: 'What do your ISTQB Advanced certifications change in how you work?',
    answer:
      'I hold the Advanced Test Analyst, Technical Test Analyst, and Test Manager certificates. The Test Analyst side sharpened my test design techniques — equivalence partitioning, boundary values, decision tables — so my coverage is systematic rather than random. The Technical side strengthened my API, database, and non-functional testing. And Test Manager training changed how I plan: risk-based prioritization, entry and exit criteria, and honest status reporting. Certifications alone don\'t make a senior, but they gave me a structured approach that matches how I already work.',
  },
  // ——— Hỏi sâu về dự án ———
  {
    id: 'mi-05',
    category: 'projects',
    question: 'Tell me about the banking project — how did you test card issuance and transactions?',
    answer:
      'I worked on a core card banking system, developing new features for card processing operations. Most of my testing was at the API and database layers: I sent requests through Postman and SoapUI to verify card issuance flows and transaction processing, then checked the results directly in the database with SQL — balances, transaction records, and statuses. For card systems, the UI can look fine while the data is wrong, so verifying the transaction records was the critical part. I worked closely with the product owner and developers to clarify the processing rules before testing each feature.',
  },
  {
    id: 'mi-06',
    category: 'projects',
    question: 'You mentioned performance testing — what exactly did you do?',
    answer:
      'On an automotive finance and insurance project, new dealers and products were integrated continuously, and each integration was a risk point. I performed API testing for the integrations and performance testing to check the system behaved well when new dealers and products were onboarded. I focused on the response behavior and stability of the key integration endpoints and reported bottlenecks to the development team. It taught me to think about quality beyond functional correctness — a feature that works for one dealer but degrades with fifty is not really working.',
  },
  {
    id: 'mi-07',
    category: 'projects',
    question: 'How did you validate data integrity for the wallet module?',
    answer:
      'For an ERP project, the wallet module handled money movement inside the company, replacing manual Excel processes — so wrong data had direct financial impact. I designed SQL queries to reconcile wallet balances and transaction history against the business rules: every debit must have a matching credit, balances must equal the sum of transactions, and no orphan records should exist. When I found mismatches, I worked with the developers to investigate whether the cause was the application logic or the data itself, and we prioritized fixes by financial impact.',
  },
  {
    id: 'mi-08',
    category: 'projects',
    question: 'What was challenging about the healthcare project?',
    answer:
      "One healthcare project was an upgrade of a 20-year-old hematology and urine analyzer system to a cloud platform. The challenge with legacy upgrades is that the old system's behavior is the specification — documentation is incomplete, so regression testing becomes critical. I performed functional testing of the new features and systematic regression testing to make sure existing analyzer workflows behaved exactly as before, and I tracked all defects in Jira through to closure. Working in healthcare also taught me to be extra careful with test evidence, because correctness there affects patient results.",
  },
  {
    id: 'mi-09',
    category: 'projects',
    question: 'Explain isolation versus integration testing, using your microservices project.',
    answer:
      'I tested an e-commerce middleware connecting the web app with warehouse and shipping systems, built as microservices. In isolation testing, I tested each service\'s API on its own — often with dependencies stubbed — to verify its logic quickly. In integration testing, I verified the real conversations between services: an order created in the web app must produce the right warehouse reservation and shipping request. Most serious defects appeared at the integration level — mismatched field formats and timeout handling — which is why I always push for clear contracts between services.',
  },
  {
    id: 'mi-10',
    category: 'projects',
    question: 'You owned all testing phases on the government project — what did that involve?',
    answer:
      'The government portal was for registering individuals subject to temporary travel bans or entry restrictions, and I was both tester and business analyst. I owned everything: test planning, design, execution, and reporting. Because I also wore the BA hat, I analyzed issues directly with end users and proposed product improvements to the development team. I also ran product demo sessions for stakeholders and wrote the user manuals, then supported end users after release. Owning the full cycle taught me that testing starts at the requirement, not at the test case.',
  },
  {
    id: 'mi-11',
    category: 'projects',
    question: 'Tell me about your current project — and how you use AI in testing there.',
    answer:
      "In my current role I'm testing a two-sided marketplace that connects parents with local activity providers — there's a consumer mobile app, a vendor web dashboard, and an admin portal, so the same booking flow must stay consistent across three clients. I apply AI, mainly Claude, across the whole lifecycle: analyzing requirements for gaps, generating and refining test cases, and drafting defect reports. But I always review AI outputs for accuracy before using them — AI can produce plausible but wrong test cases, so my rule is: AI drafts, I decide. Testing a marketplace also means thinking in two directions at once: the parent booking a class and the provider managing it must both see correct, consistent data.",
  },
  {
    id: 'mi-12',
    category: 'projects',
    question: 'Tell me about your personal project.',
    answer:
      "In my free time I build a multilingual science encyclopedia web platform, built with Next.js and Supabase and deployed on Vercel. I built it with AI-assisted development, which gave me a developer's-eye view of how software is actually constructed — it genuinely made me a better tester, because I understand the code paths and failure modes behind the UI. It also keeps my technical skills current outside work projects. Maintaining a live site taught me about responsive design testing and real user feedback.",
  },
  // ——— Kỹ thuật ———
  {
    id: 'mi-13',
    category: 'technical',
    question: 'What is your approach to API testing?',
    answer:
      'I start from the API documentation in Swagger and the requirements, then design tests in layers: happy-path requests for each endpoint, negative cases — missing fields, wrong types, invalid values — and boundary values. I check status codes, response structure, and the business data, then verify the effect in the database with SQL. I use Postman for exploration and collections, and SoapUI when the project uses SOAP services, as in banking. For regression, the important API scenarios are organized into repeatable collections so they can run on every release.',
  },
  {
    id: 'mi-14',
    category: 'technical',
    question: 'How do you test a database?',
    answer:
      "Database testing for me means three things: verifying that operations from the UI or API wrote the correct data, checking data integrity rules — constraints, relationships, and reconciliation between related tables — and validating reports or calculations against raw data. I write SQL queries with joins and aggregations in tools like SQL Server, Oracle SQL Developer, or DBeaver. On the ERP project, for example, I reconciled wallet balances against transaction sums to prove the module's integrity. I also check edge cases: a duplicate submission must never create duplicate records.",
  },
  {
    id: 'mi-15',
    category: 'technical',
    question: 'How do you decide what to automate?',
    answer:
      "I automate stable, repetitive, high-value checks first: smoke tests, core regression flows, and API scenarios that run on every release. I don't automate features that are still changing daily, or one-off checks. Recently I've been working with Playwright for web automation and Maestro for mobile flows — on my current project, the mobile app is a natural fit for Maestro. My principle is that automation must reduce the regression burden measurably; otherwise it's just extra code to maintain.",
  },
  {
    id: 'mi-16',
    category: 'technical',
    question: 'How do you test a mobile app?',
    answer:
      "On my current project the consumer app is mobile, so I test the core booking flows on real devices, not only emulators. I check behavior under slow networks and interruptions — an incoming call or the app going to background mid-booking — because that's where mobile defects hide. Most importantly, I verify consistency across clients: a booking made in the app must appear correctly in the vendor dashboard and the admin portal. For regression of the main flows I use Maestro, which keeps mobile test scripts readable and easy to maintain.",
  },
  {
    id: 'mi-17',
    category: 'technical',
    question: 'How do you use AI in your testing — and what are the risks?',
    answer:
      "I use Claude throughout the lifecycle: brainstorming test ideas from requirements, drafting test cases, generating test data variations, and summarizing defect patterns. The speed gain is real — I can explore a requirement's edge cases much faster. The risks are accuracy and complacency: AI output can sound confident and still be wrong, and it doesn't know our business rules. So I review every AI-generated artifact before it enters the test suite, and I never let AI mark anything as passed — execution evidence is still mine. Used this way, AI makes a senior tester faster without making quality weaker.",
  },
  {
    id: 'mi-18',
    category: 'technical',
    question: 'What types of testing have you performed?',
    answer:
      "Across my projects I've performed functional and regression testing on every project; API and integration testing on the banking, insurance, and microservices projects; database testing with SQL on the banking and ERP projects; performance testing during integrations on the insurance platform; and user acceptance support — demos, manuals, and end-user support — on the government portal. I choose the mix by risk: money and data flows get deep API and database checks, while user-facing changes get broader functional and regression coverage.",
  },
  // ——— Quy trình & tình huống ———
  {
    id: 'mi-19',
    category: 'situations',
    question: 'How do you manage defects end to end?',
    answer:
      'I log defects with clear reproduction steps, environment, evidence, and an initial severity assessment, then track them in Jira or Redmine through the full lifecycle: triage, fix, retest, and regression around the fix. In triage I partner with developers to prioritize by user and business impact — a data integrity issue in a wallet outranks a cosmetic issue, even if the cosmetic one is more visible. After a fix, I don\'t just retest the defect; I check the neighboring functionality. And I watch defect trends per module, because a cluster of defects usually signals a design problem, not individual mistakes.',
  },
  {
    id: 'mi-20',
    category: 'situations',
    question: 'How do you handle a developer who disagrees with your bug?',
    answer:
      'I treat it as an evidence discussion. I reproduce the issue live, show the requirement or business rule it violates, and show the data — for example, the actual database record versus what it should be. On the ERP project I partnered with developers daily to investigate and prioritize defects, and most disagreements turned out to be unclear requirements, which we then clarified with the product side and documented. If we still disagree, I escalate with the risk stated in business terms and let the product owner decide — but the defect stays visible, never quietly deleted.',
  },
  {
    id: 'mi-21',
    category: 'situations',
    question: 'Tell me about a difficult defect you found.',
    answer:
      'On the ERP project, my reconciliation queries showed that some wallet balances did not match the sum of their transactions. The UI looked completely normal — users saw a plausible balance — so nobody had reported it. I traced the mismatch to a specific transaction type and proved it with before-and-after SQL data, which made the defect impossible to argue with. Because it was money data, we prioritized it as critical, and I added reconciliation checks to my regression routine. It taught me that the most dangerous defects are the silent, data-level ones.',
  },
  {
    id: 'mi-22',
    category: 'situations',
    question: 'How do you work when requirements are unclear?',
    answer:
      'I start by listing my questions and assumptions explicitly and reviewing them with the BA or product owner before writing test cases. My CCBA background helps here — I think about the business process behind the requirement, not just the screen. If answers are delayed, I test the parts that are clear and use exploratory testing on the ambiguous areas, raising clarification tickets as I go. What I never do is silently guess the expected result, because a wrong guess becomes a false pass.',
  },
  {
    id: 'mi-23',
    category: 'situations',
    question: 'How do you plan testing for a release cycle?',
    answer:
      'At the start of the cycle I review the requirements and raise questions before estimation, so testing effort is visible in the plan rather than discovered later. I design test cases while development is in progress, prepare data and environments early, and agree on entry criteria — for example, a build that passes smoke testing. During execution I report progress and risks continuously, and at the end I give a clear quality summary with a release recommendation. Owning all phases on the government project taught me to run this loop end to end.',
  },
  {
    id: 'mi-24',
    category: 'situations',
    question: 'How do you report testing progress to stakeholders?',
    answer:
      "My reports focus on decisions, not activity: what's tested and passed, what's blocked and why, the open defect picture by severity, and the remaining risks for the release date. In earlier roles I reported progress in project meetings, and on the government portal project I went further — running demo sessions for stakeholders and supporting end users — so I learned to explain quality in plain business language. If a release is at risk, I say it early and bring options, for example which scope can be reduced with the least risk.",
  },
  // ——— Kết buổi ———
  {
    id: 'mi-25',
    category: 'closing',
    question: 'Why should we hire you?',
    answer:
      "Because I bring a rare combination: deep manual testing craft across five domains, strong API and database testing, three ISTQB Advanced certifications plus business analysis, and current hands-on experience with automation tools and AI-assisted testing. I've already owned the full testing cycle for a government product and tested core banking transactions where data correctness is everything. For a Senior Tester role, I can own a product area's quality end to end — from requirement questions to release recommendation — from the first month.",
  },
  {
    id: 'mi-26',
    category: 'closing',
    question: 'What questions do you have for us?',
    answer:
      "I usually ask: How is the QA team structured, and what would this role own in the first three months? What does your current automation and CI setup look like, and where do you want it to go? And what is the biggest quality challenge the team faces right now? These answers tell me where I can contribute fastest — and they show the interviewer I'm already thinking like an owner, not just a candidate.",
  },
];
