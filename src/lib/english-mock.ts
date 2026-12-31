// Bộ mock interview Senior Tester dựng theo CV của chủ trang — ĐÃ ẨN DANH:
// không nêu tên công ty/dự án thật, chỉ mô tả loại hệ thống (core banking, ERP,
// cổng chính phủ, marketplace…) để dùng được trên trang công khai.
import type { QaCategory, QaItem } from './english-qa';

export const MOCK_CATEGORIES: QaCategory[] = [
  { id: 'intro', label: 'Giới thiệu & định hướng' },
  { id: 'projects', label: 'Hỏi sâu về dự án' },
  { id: 'current', label: 'Dự án hiện tại' },
  { id: 'token', label: 'Tài chính' },
  { id: 'banking', label: 'Ngân hàng' },
  { id: 'payment', label: 'Thanh toán & Loyalty' },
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
      "I'm a software tester with almost five years of experience, currently testing a two-sided family-activity marketplace that connects parents with local activity providers. My background covers banking, automotive finance and insurance, healthcare, government, and e-commerce, so I'm comfortable joining very different domains quickly. I'm ISTQB (International Software Testing Qualifications Board) Advanced certified — Test Analyst, Technical Test Analyst, and Test Manager — and I also hold a CCBA (Certification of Capability in Business Analysis) in business analysis, which helps me work closely with stakeholders. In the last two years I've focused more on API (Application Programming Interface) and database testing, and recently on applying AI tools like Claude and automation with Playwright and Maestro across the testing lifecycle. Now I'm looking for a Senior Tester role where I can own quality for a product area, not just execute test cases.",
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
      'Three things. First, requirement analysis — my business analysis background means I find ambiguities and missing cases before development starts. Second, API (Application Programming Interface) and database testing: I verify behavior at the service and data layers with Postman, SoapUI, and SQL (Structured Query Language), so I catch defects that UI (User Interface) testing alone would miss. Third, I adopt new tools quickly — I moved from purely manual testing into automation courses, then Playwright and Maestro, and now AI-assisted testing with Claude in my daily work.',
  },
  {
    id: 'mi-04',
    category: 'intro',
    question: 'What do your ISTQB (International Software Testing Qualifications Board) Advanced certifications change in how you work?',
    answer:
      'I hold the Advanced Test Analyst, Technical Test Analyst, and Test Manager certificates. The Test Analyst side sharpened my test design techniques — equivalence partitioning, boundary values, decision tables — so my coverage is systematic rather than random. The Technical side strengthened my API (Application Programming Interface), database, and non-functional testing. And Test Manager training changed how I plan: risk-based prioritization, entry and exit criteria, and honest status reporting. Certifications alone don\'t make a senior, but they gave me a structured approach that matches how I already work.',
  },
  {
    id: 'mi-27',
    category: 'intro',
    question: "What makes a tester 'senior' in your view?",
    answer:
      "A mid-level tester executes testing well; a senior tester owns the quality outcome. For me that means three shifts. First, thinking in risk: I decide where testing effort goes based on what can hurt users and the business, not just what is in the plan. Second, influencing early: I question requirements in refinement and raise quality risks before code exists. Third, making the team better: reviewing test design, sharing domain knowledge, and giving stakeholders a clear release recommendation with the risks stated honestly. I have already worked this way — owning all testing phases for a government portal — and I want a role where that ownership is the expectation.",
  },
  {
    id: 'mi-28',
    category: 'intro',
    question: 'Automation is trending — why do you still value manual testing?',
    answer:
      "Automation is excellent at checking what we already expect, repeatedly and fast. Manual testing finds what nobody expected: the confusing flow, the business rule that contradicts another rule, the state nobody designed for. As a senior manual tester I design the testing strategy — what to explore by hand, what to automate, and what to verify at the API (Application Programming Interface) and data layers. I use Playwright and Maestro myself, so I am not against automation; I just know its limits. The strongest setup is deep manual craft plus targeted automation, not one replacing the other.",
  },
  {
    id: 'mi-55',
    category: 'intro',
    question: 'What is your greatest weakness?',
    answer:
      "Earlier in my career I was too deep in execution — I would test thoroughly but raise risks later than I should. I have worked on that deliberately: now I flag quality risks in refinement and in status reports as soon as I see them, even when the news is uncomfortable. A second area I keep improving is automation depth: I use Playwright and Maestro and I am growing there, but my deepest strength is still manual, API (Application Programming Interface), and database testing. I would rather be honest about that curve than oversell it — and my track record shows I close gaps fast when I commit to them.",
  },
  {
    id: 'mi-56',
    category: 'intro',
    question: 'How do you keep your testing skills up to date?',
    answer:
      "Three habits. First, structured learning: I earned three ISTQB (International Software Testing Qualifications Board) Advanced certifications and a CCBA (Certification of Capability in Business Analysis) in business analysis, and I took automation courses before moving into Playwright and Maestro at work. Second, building: my personal science encyclopedia platform keeps me close to how modern web software is actually built and deployed. Third, experimenting with AI in my daily testing — requirement analysis, test design, defect drafting — while reviewing everything it produces. Testing changes fast; a senior tester who stopped learning five years ago is a risk to the product, and I do not intend to be that risk.",
  },
  {
    id: 'mi-68',
    category: 'intro',
    question: 'What would you do in your first 30, 60, and 90 days?',
    answer:
      "In the first 30 days I learn: the product as a user, the domain rules, the team's process, and where defects and user complaints concentrate. I test real work from week one, but I do not redesign anything yet. By 60 days I own testing for my area end to end — test design, regression core, defect triage, and a quality report stakeholders trust — and I identify the top quality risks with evidence. By 90 days I bring improvements: the highest-value automation, process gaps closed, and a test approach the team has agreed on. Senior impact is not speed of opinions; it is earned context turned into ownership.",
  },
  {
    id: 'mi-78',
    category: 'intro',
    question: 'How do you measure your own effectiveness as a tester?',
    answer:
      "Not by how many bugs I log — that rewards noisy reporting. I look at outcomes: how few defects escape to production from areas I own, how early risks surface because of my questions, whether stakeholders trust my release assessments, and whether regression gets faster and more reliable over time. I also count influence: requirements improved before coding, developers who now test their own edge cases because we paired on them. A senior tester's effectiveness shows in the product's quality trend and the team's habits, not in a personal bug count.",
  },
  {
    id: 'mi-86',
    category: 'intro',
    question: 'Your degree is in Arabic language — how did you move into software testing?',
    answer:
      "My first degree is in Arabic language, and it gave me two things I still use daily: precise communication and comfort learning complex rule systems. I discovered testing, trained formally through a testing program and an automation academy, and then proved the commitment with five years of practice and three ISTQB (International Software Testing Qualifications Board) Advanced certifications plus a CCBA (Certification of Capability in Business Analysis). Testing turned out to fit how I think: language taught me that small differences change meaning — in software, small differences change behavior, and finding them is my job. This is not a detour; it is my career, built deliberately.",
  },
  {
    id: 'mi-87',
    category: 'intro',
    question: 'You have changed companies and domains several times. Why?',
    answer:
      "Each move added a domain and a layer of responsibility: e-commerce middleware, then core banking, insurance, ERP (Enterprise Resource Planning), and healthcare at a large software company for over two years, then owning testing and business analysis for a government portal, and now a consumer marketplace. I do not move for novelty; I move when the learning curve flattens and a role offers broader ownership. The pattern to notice is growth in scope each time — from executing tests, to API (Application Programming Interface) and database depth, to owning quality end to end. I am now looking for a senior role to stay and build in.",
  },
  // ——— Hỏi sâu về dự án ———
  {
    id: 'mi-05',
    category: 'projects',
    question: 'Tell me about the banking project — how did you test card issuance and transactions?',
    answer:
      'I worked on a core card banking system, developing new features for card processing operations. Most of my testing was at the API (Application Programming Interface) and database layers: I sent requests through Postman and SoapUI to verify card issuance flows and transaction processing, then checked the results directly in the database with SQL (Structured Query Language) — balances, transaction records, and statuses. For card systems, the UI (User Interface) can look fine while the data is wrong, so verifying the transaction records was the critical part. I worked closely with the product owner and developers to clarify the processing rules before testing each feature.',
  },
  {
    id: 'mi-06',
    category: 'projects',
    question: 'You mentioned performance testing — what exactly did you do?',
    answer:
      'On an automotive finance and insurance project, new dealers and products were integrated continuously, and each integration was a risk point. My main work was API (Application Programming Interface) testing for the integrations. As part of it, I did basic performance checks: I watched the response time and stability of the key endpoints as new dealers and products were onboarded, and reported the slow ones to the development team. To be clear about the scope, it was not a full load test with many virtual users. That is the gap I am closing now by learning JMeter, so I can measure throughput and p95 under a planned load. The project taught me to think about quality beyond functional correctness — a feature that works for one dealer but degrades with fifty is not really working.',
  },
  {
    id: 'mi-07',
    category: 'projects',
    question: 'How did you validate data integrity for the wallet module?',
    answer:
      'For an ERP (Enterprise Resource Planning) project, the wallet module handled money movement inside the company, replacing manual Excel processes — so wrong data had direct financial impact. I designed SQL (Structured Query Language) queries to reconcile wallet balances and transaction history against the business rules: every debit must have a matching credit, balances must equal the sum of transactions, and no orphan records should exist. When I found mismatches, I worked with the developers to investigate whether the cause was the application logic or the data itself, and we prioritized fixes by financial impact.',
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
      'I tested an e-commerce middleware connecting the web app with warehouse and shipping systems, built as microservices. In isolation testing, I tested each service\'s API (Application Programming Interface) on its own — often with dependencies stubbed — to verify its logic quickly. In integration testing, I verified the real conversations between services: an order created in the web app must produce the right warehouse reservation and shipping request. Most serious defects appeared at the integration level — mismatched field formats and timeout handling — which is why I always push for clear contracts between services.',
  },
  {
    id: 'mi-10',
    category: 'projects',
    question: 'You owned all testing phases on the government project — what did that involve?',
    answer:
      'The government portal was for registering individuals subject to temporary travel bans or entry restrictions, and I was both tester and business analyst. I owned everything: test planning, design, execution, and reporting. Because I also wore the BA (Business Analyst) hat, I analyzed issues directly with end users and proposed product improvements to the development team. I also ran product demo sessions for stakeholders and wrote the user manuals, then supported end users after release. Owning the full cycle taught me that testing starts at the requirement, not at the test case.',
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
      "In my free time I build a multilingual science encyclopedia web platform, built with Next.js and Supabase and deployed on Vercel. I built it with AI-assisted development, which gave me a developer's-eye view of how software is actually constructed — it genuinely made me a better tester, because I understand the code paths and failure modes behind the UI (User Interface). It also keeps my technical skills current outside work projects. Maintaining a live site taught me about responsive design testing and real user feedback.",
  },
  {
    id: 'mi-29',
    category: 'projects',
    question: 'What is your biggest achievement as a tester?',
    answer:
      "Being trusted to own quality end to end for a government portal that manages travel-ban and entry-restriction registrations — a system where a data error affects a real person's right to travel. I handled test planning, design, execution, and reporting, acted as business analyst with end users, ran stakeholder demos, and wrote the user manuals. The achievement was not one defect; it was that stakeholders relied on my quality assessment to decide releases. Earning three ISTQB (International Software Testing Qualifications Board) Advanced certifications along the way also reflects how seriously I take this craft.",
  },
  {
    id: 'mi-57',
    category: 'projects',
    question: 'Tell me about a time you improved a testing process.',
    answer:
      "On the ERP (Enterprise Resource Planning) project, wallet defects were being found late and one by one. After my reconciliation queries exposed silent balance mismatches, I turned those checks into a standing routine: every release, wallet balances are reconciled against transaction sums before sign-off, and data-integrity checks became part of regression rather than a one-off investigation. More generally, I improve process where pain repeats: smoke criteria before builds reach QA (Quality Assurance), clearer defect evidence standards, and pruning regression suites so they stay fast and trusted. Process improvement for me is not paperwork; it is removing a recurring failure mode.",
  },
  {
    id: 'mi-58',
    category: 'projects',
    question: 'How do you collaborate with business analysts and product owners?',
    answer:
      "Closely, and early. With my CCBA (Certification of Capability in Business Analysis) background I speak their language: I review requirements for ambiguity, missing business rules, and untestable statements before development starts, and I bring edge cases from the data side that screens do not show. During the sprint I keep them updated on quality risks in business terms, not test jargon. On the government portal I was both tester and BA (Business Analyst), working directly with end users — that experience taught me that most expensive defects are born as requirement misunderstandings. A senior tester is the product owner's early-warning system, not just a defect reporter.",
  },
  // ——— Kỹ thuật ———
  {
    id: 'mi-13',
    category: 'technical',
    question: 'What is your approach to API (Application Programming Interface) testing?',
    answer:
      'I start from the API documentation in Swagger and the requirements, then design tests in layers: happy-path requests for each endpoint, negative cases — missing fields, wrong types, invalid values — and boundary values. I check status codes, response structure, and the business data, then verify the effect in the database with SQL (Structured Query Language). I use Postman for exploration and collections, and SoapUI when the project uses SOAP (Simple Object Access Protocol) services, as in banking. For regression, the important API scenarios are organized into repeatable collections so they can run on every release.',
  },
  {
    id: 'mi-14',
    category: 'technical',
    question: 'How do you test a database?',
    answer:
      "Database testing for me means three things: verifying that operations from the UI (User Interface) or API (Application Programming Interface) wrote the correct data, checking data integrity rules — constraints, relationships, and reconciliation between related tables — and validating reports or calculations against raw data. I write SQL (Structured Query Language) queries with joins and aggregations in tools like SQL Server, Oracle SQL Developer, or DBeaver. On the ERP (Enterprise Resource Planning) project, for example, I reconciled wallet balances against transaction sums to prove the module's integrity. I also check edge cases: a duplicate submission must never create duplicate records.",
  },
  {
    id: 'mi-15',
    category: 'technical',
    question: 'How do you decide what to automate?',
    answer:
      "I automate stable, repetitive, high-value checks first: smoke tests, core regression flows, and API (Application Programming Interface) scenarios that run on every release. I don't automate features that are still changing daily, or one-off checks. Recently I've been working with Playwright for web automation and Maestro for mobile flows — on my current project, the mobile app is a natural fit for Maestro. My principle is that automation must reduce the regression burden measurably; otherwise it's just extra code to maintain.",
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
      "Across my projects I've performed functional and regression testing on every project; API (Application Programming Interface) and integration testing on the banking, insurance, and microservices projects; database testing with SQL (Structured Query Language) on the banking and ERP (Enterprise Resource Planning) projects; basic performance checks during integrations on the insurance platform; and user acceptance support — demos, manuals, and end-user support — on the government portal. I choose the mix by risk: money and data flows get deep API and database checks, while user-facing changes get broader functional and regression coverage.",
  },
  {
    id: 'mi-30',
    category: 'technical',
    question: 'Which test design techniques do you use, and when?',
    answer:
      "I choose the technique by the shape of the requirement. Equivalence partitioning and boundary value analysis for input fields and calculations — amounts, dates, limits in banking and finance. Decision tables when business rules combine several conditions, like eligibility or fee rules in insurance. State transition testing for lifecycles — a card from issued to active to blocked, or a booking from pending to confirmed to cancelled — because invalid transitions are where defects hide. Use-case scenarios for end-to-end flows, and error guessing from domain experience on top. My ISTQB (International Software Testing Qualifications Board) Test Analyst training made this selection systematic rather than habit.",
  },
  {
    id: 'mi-31',
    category: 'technical',
    question: 'How do you approach exploratory testing?',
    answer:
      "I run it as chartered, time-boxed sessions: a clear mission — for example, explore booking cancellation across the app, vendor dashboard, and admin portal — then I follow the risks I discover instead of a fixed script. I take notes as I go, and every finding becomes either a defect or a new scripted test case so the knowledge is not lost. Exploratory testing is where I find the defects nobody wrote requirements for: inconsistent states between clients, unclear error handling, flows that are technically correct but unusable. Scripted tests confirm the known; exploration discovers the unknown. A senior tester needs both.",
  },
  {
    id: 'mi-32',
    category: 'technical',
    question: 'How do you build and maintain a regression test suite?',
    answer:
      "I select regression tests by risk, not by habit: core business flows, money and data paths, areas that broke before, and modules that change often. The suite is layered — a fast smoke set first to accept the build, then the full regression. I prune regularly: obsolete cases, duplicates, and checks that never fail and protect nothing get removed or merged. Stable, repetitive parts move to automation — API (Application Programming Interface) collections, Playwright, Maestro — so manual effort goes to new and risky areas. On the legacy healthcare upgrade, regression was our safety net, and keeping it lean and trustworthy was the whole game.",
  },
  {
    id: 'mi-33',
    category: 'technical',
    question: 'How do you manage test data?',
    answer:
      "I prepare data for every role and state the tests need — on the marketplace, a parent, a provider, and an admin, with bookings in each status from pending to completed. I use SQL (Structured Query Language) to set up precise states and to verify results, including boundary data: zero balance, maximum amount, expired card, empty list. I never use real production data, especially in banking and healthcare, where privacy and correctness both matter. And I make data repeatable — tests should not fail because yesterday's run changed the state. Good test data is invisible; bad test data creates false defects and wasted days.",
  },
  {
    id: 'mi-34',
    category: 'technical',
    question: 'How do you ensure test coverage and traceability?',
    answer:
      "I map requirements to test cases so every requirement has visible coverage, and I review the gaps with the product owner — an uncovered requirement should be an explicit risk decision, not an accident. But I measure coverage by risk, not only by percentage: one hundred percent coverage of trivial screens is worth less than deep coverage of payment and data flows. I also track defect leakage — what escaped to production and why — because that tells me where my coverage model is wrong. Traceability is what lets me answer the release question with evidence instead of opinion.",
  },
  {
    id: 'mi-35',
    category: 'technical',
    question: 'What non-functional and security checks do you do as a manual tester?',
    answer:
      "Beyond functional correctness, I check usability — is the flow clear, are error messages helpful; compatibility across browsers and devices, including responsive layout; performance behavior on key endpoints, which I did during dealer integrations; and accessibility basics like labels, contrast, and keyboard use. For security, at manual level I verify authentication and session timeout, role-based access — a normal user must not reach admin functions by changing a URL (Uniform Resource Locator) or an ID — input validation against injection attempts, and that API (Application Programming Interface) responses do not expose sensitive data. Deep penetration testing belongs to specialists, but a senior tester must catch the obvious holes.",
  },
  {
    id: 'mi-59',
    category: 'technical',
    question: 'How do you test a payment or money transaction flow end to end?',
    answer:
      "Money flows get my deepest testing. I verify the happy path, then the dangerous paths: duplicate submission — double-click, retry, timeout and resend — must never create two transactions; partial failure must not leave money deducted without a record, or a record without deduction; amounts at boundaries, zero, negative, and maximum; and every status transition in the transaction lifecycle. Then I reconcile in the database: balances equal the sum of transactions, every debit has its matching credit, and reports match raw data. Banking and wallet projects taught me that the UI (User Interface) lying politely is normal — the data tells the truth.",
  },
  {
    id: 'mi-60',
    category: 'technical',
    question: 'How do you write a good bug report?',
    answer:
      "A good report lets a developer reproduce and judge impact without asking me anything: a clear title stating the failure, exact steps, expected versus actual result, environment and build, test data and account role, and evidence — screenshots, video, request and response, and database records when data is involved. I add my severity assessment and the business impact: who is affected and whether a workaround exists. I also isolate before reporting: is it one user, one data state, one browser? A precise report gets fixed faster and argued about less. Defect quality is part of senior testing craft.",
  },
  {
    id: 'mi-61',
    category: 'technical',
    question: 'How do you test third-party integrations when the partner system is unavailable?',
    answer:
      "I separate what I can prove now from what needs the real partner. With stubs or mocked responses I verify our side: request format, handling of success, error codes, timeouts, malformed responses, and retries. I test against the contract — field types, required data, status meanings — because integration defects are usually contract misunderstandings. When the partner environment is available, I run a focused end-to-end pass on the critical scenarios and reconciliation between the two systems. On insurance dealer integrations and microservices middleware, this layered approach kept testing moving instead of blocked. I always state clearly which parts were verified against the real system and which were not.",
  },
  {
    id: 'mi-62',
    category: 'technical',
    question: 'What quality metrics do you track?',
    answer:
      "I track metrics that drive decisions: defect leakage to production and its root causes, open defects by severity and age, requirement coverage weighted by risk, regression pass rate and duration, and blocked testing time. I am careful with vanity metrics — a raw test-case count or a pass percentage alone can look green while real risk grows. Metrics should answer three questions for stakeholders: how much risk remains, where it concentrates, and whether quality is trending better or worse. If a number does not change a decision, I do not report it.",
  },
  {
    id: 'mi-67',
    category: 'technical',
    question: 'How do you apply risk-based testing in practice? Give a real example.',
    answer:
      "Risk-based testing means I allocate testing depth by risk — how likely a failure is, multiplied by how much damage it does — instead of spreading effort evenly over everything. I identify risk areas from the requirements, change and defect history, and business impact, test the highest risks deepest and earliest, and keep updating the picture as evidence arrives. A real example: on an ERP (Enterprise Resource Planning) project, the wallet module moved company money and replaced manual Excel processes. I judged data integrity the top risk — a wrong balance is silent, financial, and hard to reverse — so beyond testing screens, I designed SQL (Structured Query Language) reconciliation checks: every balance must equal the sum of its transactions, and every debit needs its matching credit. Those checks found mismatches the UI (User Interface) never showed, and we prioritized fixes by financial impact. I applied the same thinking elsewhere: transaction records in core banking got deep API (Application Programming Interface) and database verification, and the healthcare system upgrade got heavy regression because errors there can affect patient results. Risk decides where my hours go.",
  },
  {
    id: 'mi-69',
    category: 'technical',
    question: 'What is the difference between a test strategy and a test plan?',
    answer:
      "A test strategy is the long-term approach for a product or organization: how we think about risk, which test levels and types we use, what we automate, entry and exit criteria, and how quality is reported. A test plan applies that strategy to a specific release or project: scope, schedule, resources, test data and environments, and the risks of this particular cycle. My ISTQB (International Software Testing Qualifications Board) Test Manager training formalized this distinction. In practice, teams suffer when they write plans without a strategy — every release starts from zero — or strategies nobody translates into a plan. A senior tester connects the two.",
  },
  {
    id: 'mi-70',
    category: 'technical',
    question: 'What entry and exit criteria do you set for testing?',
    answer:
      "Entry criteria protect testing time: requirements reviewed, test environment and data ready, and the build passes a smoke test on core flows — otherwise QA (Quality Assurance) becomes the first person to discover the build does not start. Exit criteria protect the release: planned tests executed, no open critical or high defects without documented risk acceptance, regression passed, and coverage of high-risk areas complete. The exact thresholds depend on the product's risk — a money system is stricter than a marketing page. Criteria are not bureaucracy; they are the agreement that stops quality from being negotiated under deadline pressure.",
  },
  {
    id: 'mi-71',
    category: 'technical',
    question: 'How do you review requirements and designs — static testing?',
    answer:
      "I read requirements looking for what is missing, not only what is wrong: ambiguous words like 'fast' or 'appropriate', unstated business rules, missing error handling, and acceptance criteria nobody could test. I check consistency between documents, screens, and API (Application Programming Interface) contracts, and I raise questions in refinement while answers are still cheap. My business analysis background helps me review the process behind the requirement, not just the text. Every ambiguity I catch in review is a defect that never gets coded — static testing is the highest-return testing I do, and it costs no environment at all.",
  },
  {
    id: 'mi-72',
    category: 'technical',
    question: 'How would you test a search feature?',
    answer:
      "I start with relevance and correctness: exact matches, partial matches, synonyms, Vietnamese diacritics with and without accents, typos, and empty results with a helpful message. Then filters and sorting combinations, pagination, and performance with large result sets. I check edge inputs — very long queries, special characters, injection attempts — and consistency: a newly created item must become searchable, a deleted one must disappear. On a marketplace, search is the front door, so I also test it as a user: can a parent find a suitable class near home in under a minute? Functional correctness plus real usability.",
  },
  {
    id: 'mi-73',
    category: 'technical',
    question: 'How do you test a data migration?',
    answer:
      "Migration testing is reconciliation at scale. I verify record counts between source and target, field-level mapping on samples — especially dates, statuses, amounts, and text encoding — and that relationships survive: no orphan records, no broken references. I check the edge data deliberately: nulls, duplicates, very old records, and values outside current rules, because legacy data always contains surprises. On the healthcare upgrade from a 20-year-old system to cloud, the old behavior was effectively the specification, so comparing old and new outputs on the same inputs was central. A migration is done when the data proves it, not when the script finishes.",
  },
  {
    id: 'mi-74',
    category: 'technical',
    question: 'How do you work with CI/CD (Continuous Integration/Continuous Delivery) pipelines as a tester?',
    answer:
      "I treat the pipeline as quality gates, not just deployment plumbing. Fast checks run on every commit — smoke and API (Application Programming Interface) contract tests — and the fuller regression runs before release, with results visible to the whole team. As a manual tester my role is deciding which checks belong in which gate, keeping the automated suites trustworthy, and investigating failures instead of letting people ignore red builds. A pipeline everyone ignores is worse than none. Combined with feature flags and production verification, CI/CD shortens the distance between a defect being introduced and being caught — which is the whole point.",
  },
  {
    id: 'mi-79',
    category: 'technical',
    question: 'What testing tools have you used?',
    answer:
      "For API (Application Programming Interface) testing: Postman for exploration and collections, SoapUI for SOAP (Simple Object Access Protocol) services in banking, and Swagger for API documentation. For databases: SQL Server, Oracle SQL Developer, and DBeaver — I write SQL (Structured Query Language) daily for verification and reconciliation. For defect and project tracking: Jira and Redmine, with Confluence for documentation. For automation: Playwright for web and Maestro for mobile flows. And recently Claude as an AI assistant across the lifecycle, always with my review. Tools change per project; what transfers is the testing thinking behind them, and I learn new tools quickly.",
  },
  {
    id: 'mi-80',
    category: 'technical',
    question: 'What is the difference between severity and priority? Give an example.',
    answer:
      "Severity is the technical impact of the defect; priority is the business urgency of fixing it. They often align, but not always. A crash in an admin report used once a month is high severity, lower priority. A wrong company logo on the homepage is low severity but high priority, because every customer sees it. In triage I assess severity from evidence and help the product owner set priority with user and business impact — on the wallet project, silent balance mismatches were both critical severity and top priority because money data was wrong. Confusing the two leads to fixing loud bugs instead of dangerous ones.",
  },
  {
    id: 'mi-81',
    category: 'technical',
    question: 'How would you test a login feature?',
    answer:
      "Beyond valid and invalid credentials, I test the security behavior: account lockout or throttling after repeated failures, session timeout, logout invalidating the session everywhere, and password reset flows — token expiry, single use, and no account information leaked in responses. I check role-based access after login, remember-me behavior, concurrent sessions, and error messages that help users without helping attackers. I also test the edges: empty fields, very long inputs, injection attempts, and login under slow networks. On systems handling money or legal records, authentication is a front door to sensitive data, so I test it like one.",
  },
  {
    id: 'mi-82',
    category: 'technical',
    question: 'How would you test a file upload feature?',
    answer:
      "I test the boundaries first: maximum size, zero-byte files, unsupported and disguised file types — an executable renamed as an image must be rejected — and very long or special-character filenames. Then the experience: progress indication, cancel and retry, behavior when the network drops mid-upload, and duplicate uploads. I verify the result, not just the success message: the stored file opens correctly, metadata is right, and access permissions are enforced so one user cannot fetch another's file by guessing a URL (Uniform Resource Locator). Upload features are a classic security and data-integrity risk, so I treat them with the same suspicion as money flows.",
  },
  {
    id: 'mi-83',
    category: 'technical',
    question: 'How would you test notifications — push, email, and in-app?',
    answer:
      "I verify the right event triggers the right notification to the right person, exactly once — duplicates and missing notifications are the classic failures. I check content correctness: names, amounts, times, and deep links landing on the correct screen. Then the settings: opt-out respected, quiet hours, per-channel preferences, and behavior when the app is killed or the device is offline — the notification should arrive or expire gracefully, not pile up. On a marketplace, a booking confirmation to the parent and the provider must match the booking's real state; a notification that contradicts the data destroys trust faster than no notification at all.",
  },
  {
    id: 'mi-84',
    category: 'technical',
    question: 'How do you test an AI or chatbot feature, where outputs are not deterministic?',
    answer:
      "You cannot assert exact answers, so you test properties and boundaries instead: responses stay on topic, refuse or escalate appropriately, never invent prices, policies, or personal data, and handle ambiguous or hostile inputs safely. I build a set of representative and adversarial prompts, run them repeatedly, and judge pass rates rather than single runs. I check the fallback paths — low confidence should hand over to a human or a safe default — and I verify the surrounding system deterministically: logging, permissions, and data access. Using AI daily in my own testing taught me both its power and how confidently it can be wrong; testing AI features means designing for that.",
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
      'I treat it as an evidence discussion. I reproduce the issue live, show the requirement or business rule it violates, and show the data — for example, the actual database record versus what it should be. On the ERP (Enterprise Resource Planning) project I partnered with developers daily to investigate and prioritize defects, and most disagreements turned out to be unclear requirements, which we then clarified with the product side and documented. If we still disagree, I escalate with the risk stated in business terms and let the product owner decide — but the defect stays visible, never quietly deleted.',
  },
  {
    id: 'mi-21',
    category: 'situations',
    question: 'Tell me about a difficult defect you found.',
    answer:
      'On the ERP (Enterprise Resource Planning) project, my reconciliation queries showed that some wallet balances did not match the sum of their transactions. The UI (User Interface) looked completely normal — users saw a plausible balance — so nobody had reported it. I traced the mismatch to a specific transaction type and proved it with before-and-after SQL (Structured Query Language) data, which made the defect impossible to argue with. Because it was money data, we prioritized it as critical, and I added reconciliation checks to my regression routine. It taught me that the most dangerous defects are the silent, data-level ones.',
  },
  {
    id: 'mi-22',
    category: 'situations',
    question: 'How do you work when requirements are unclear?',
    answer:
      'I start by listing my questions and assumptions explicitly and reviewing them with the BA (Business Analyst) or product owner before writing test cases. My CCBA (Certification of Capability in Business Analysis) background helps here — I think about the business process behind the requirement, not just the screen. If answers are delayed, I test the parts that are clear and use exploratory testing on the ambiguous areas, raising clarification tickets as I go. What I never do is silently guess the expected result, because a wrong guess becomes a false pass.',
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
  {
    id: 'mi-36',
    category: 'situations',
    question: 'The release is tomorrow and testing is not finished. What do you do?',
    answer:
      "I prioritize by risk immediately: core user flows, changed areas, and money or data paths get tested first; low-risk cosmetic areas wait. Then I communicate honestly and early — what is tested, what is not, and what could break — and I bring options: reduce the release scope, delay, or release with named risks accepted by the business. What I never do is silently skip testing and report green. A senior tester's job in that moment is to make the risk visible so the release decision is informed, not to absorb the pressure quietly.",
  },
  {
    id: 'mi-37',
    category: 'situations',
    question: 'You find a critical bug right before release. How do you handle it?',
    answer:
      "First, solid evidence: reproduction steps, affected users, data impact, and whether a workaround exists. Then I inform the product owner immediately with options — fix, retest, and regression with a time estimate; disable the feature; or release with a workaround and a hotfix plan — plus my clear recommendation. If the bug corrupts money or personal data, my recommendation is no-go, and I say so plainly. If the business still decides to release, the risk acceptance is documented. The worst outcome is not a delayed release; it is a surprise in production.",
  },
  {
    id: 'mi-38',
    category: 'situations',
    question: 'A bug you missed reached production. What happens next?',
    answer:
      "I own my part without blame games: help reproduce it, verify the hotfix, and run regression around the fix. Then root cause analysis — was it a requirement gap, a test design gap, an environment difference, or a path nobody considered? Each answer leads to a different improvement: a new regression case, an exploratory charter, better test data, or a checklist update. I track defect leakage over time, because a pattern of escapes means my coverage model needs changing. Teams that punish escaped bugs get hidden bugs; teams that learn from them get better testing.",
  },
  {
    id: 'mi-39',
    category: 'situations',
    question: "How do you work in an Agile team — what is the role of QA (Quality Assurance) in the sprint?",
    answer:
      "QA's role starts at refinement, not at the end of the sprint. I question acceptance criteria, surface edge cases, and estimate testing effort while stories are being shaped — my business analysis background is useful there. During the sprint I test stories as they complete, pair with developers on testability, and keep regression sustainable so quality does not collapse under delivery speed. Definition of Done must include tested, with evidence. Shift-left is not a slogan for me; it is simply cheaper to find a misunderstanding in a refinement meeting than in production.",
  },
  {
    id: 'mi-40',
    category: 'situations',
    question: 'Your test environment or build is unstable and blocks testing. What do you do?',
    answer:
      "I report it with evidence — logs, steps, frequency — and separate environment problems from product defects so the right people fix the right thing. While blocked, I do not sit idle: test design, data preparation, API (Application Programming Interface)-level checks, and unaffected areas continue. I escalate the schedule impact early, in hours of blocked testing, so it is visible in planning. Long term, I push for entry criteria — a smoke test gate before a build reaches QA (Quality Assurance) — because an unstable environment quietly destroys both coverage and morale.",
  },
  {
    id: 'mi-41',
    category: 'situations',
    question: 'How do you mentor junior testers and share knowledge?',
    answer:
      "I review test cases and defect reports with specific, constructive feedback — not just what to change, but why: the risk behind the test, the evidence a developer needs. I pair on exploratory sessions so juniors see how I follow a risk, and I share domain knowledge and checklists so quality does not depend on one person's memory. Writing user manuals and running stakeholder demos taught me to explain clearly, which is the same skill mentoring needs. A senior tester who hoards knowledge is a bottleneck; one who multiplies the team is an asset.",
  },
  {
    id: 'mi-43',
    category: 'situations',
    question: 'A developer says "it works on my machine" and cannot reproduce your bug. What do you do?',
    answer:
      "I treat it as a data problem, not an argument. First I check the obvious differences: build version, environment, test data, user role, and exact steps — most non-reproductions die there. I share my evidence: screenshots or video, request and response data, and the database state before and after. If it still does not reproduce, we pair on it live, on my environment and then on theirs. Intermittent bugs especially need this discipline — timing, caching, and data state are usually the hidden variables. A bug that only happens sometimes is still a bug; my job is to make it happen on demand.",
  },
  {
    id: 'mi-44',
    category: 'situations',
    question: 'You join a project with no test documentation at all. Where do you start?',
    answer:
      "I start by learning the product like a user: explore the core flows, talk to developers and support about where it breaks and what users complain about, and read whatever exists — tickets, release notes, old defect history. Then I build a risk map: the flows that move money, data, or legal records get documented test cases first; the rest gets exploratory charters. I do not try to document everything at once. Within the first releases I establish the basics: a smoke suite, a regression core, defect process, and a quality report people can trust. Documentation grows where risk lives.",
  },
  {
    id: 'mi-45',
    category: 'situations',
    question: 'Requirements change late in the sprint. How do you react?',
    answer:
      "First, impact analysis before emotion: what exactly changed, which existing behavior and test cases it touches, and what new risks it creates. I update the affected test cases, add cases for the change itself, and identify the regression scope around it. Then I state the testing cost plainly — this change needs this much retest, so either the date moves, the scope shrinks, or we accept named risk. Late changes are sometimes the right business call; my role is to price them honestly, not to block them or silently absorb them.",
  },
  {
    id: 'mi-46',
    category: 'situations',
    question: 'You are the only tester on the team. How do you handle coverage and workload?',
    answer:
      "I have lived this — on the government portal I was the sole tester and also the business analyst. The key is ruthless prioritization by risk and making coverage visible: stakeholders see what is tested, what is only explored, and what is not covered, so nothing is silently assumed. I lean on developers for unit-level checks, keep a lean regression core, and automate the most repetitive verification. I also protect quality gates — smoke criteria, clear defect process — because when you are alone, process is your second pair of eyes. And I say early when the workload exceeds one person; pretending otherwise helps nobody.",
  },
  {
    id: 'mi-47',
    category: 'situations',
    question: 'Every stakeholder says their feature is top priority. How do you prioritize testing?',
    answer:
      "I bring the conversation back to impact: how many users, how much money or data at risk, how reversible a failure is, and what the release actually depends on. I present the testing capacity honestly — this is what one cycle can cover well — and let stakeholders rank against each other with the trade-offs visible, instead of each ranking against me. Then I test in that agreed order and report against it. If everything is priority one, nothing is; a senior tester's job is to make that truth discussable with evidence, not complaints.",
  },
  {
    id: 'mi-48',
    category: 'situations',
    question: 'How do you estimate testing effort when requirements are still vague?',
    answer:
      "I estimate in ranges with stated assumptions, never a single confident number built on fog. I break the work down: requirement review, test design, data and environment preparation, execution, regression, and defect retest — people forget the last three and then wonder why testing is late. I base the range on similar past features and on risk: money flows and integrations cost more than screens. As requirements clarify, I narrow the estimate and say what changed. An honest range that shrinks beats a precise number that was fiction.",
  },
  {
    id: 'mi-49',
    category: 'situations',
    question: 'A stakeholder pressures you to sign off testing you are not confident in. How do you respond?',
    answer:
      "I separate the decision from the pressure. I present the facts: what was tested, what was not, the open defects by severity, and the specific risks of releasing now — in business language, not test jargon. I offer options with consequences, and I give my recommendation clearly. If the business still chooses to release, that is their right — but the risk acceptance is documented with their name on it, not buried in my sign-off. I will never mark testing as passed when it was not; my signature has to mean something, or it is worthless to everyone.",
  },
  {
    id: 'mi-50',
    category: 'situations',
    question: 'End users in UAT (User Acceptance Testing) find serious issues late. How do you handle it?',
    answer:
      "First, triage with the users: which findings are real defects, which are requirement misunderstandings, and which are training or data problems — each has a different fix and owner. Serious defects get the same treatment as any critical bug: evidence, impact, options. Then I ask the uncomfortable question: why did our testing not catch what users caught? Usually the answer is realistic data or real workflows we never simulated. I fold those scenarios into our test design so UAT stops being the first place reality appears. Supporting end users directly, as I did on the government portal, taught me how much that feedback is worth.",
  },
  {
    id: 'mi-51',
    category: 'situations',
    question: 'One module keeps producing defects while others are clean. What do you do?',
    answer:
      "Defect clustering is a signal, not bad luck. I look at the pattern: are the defects around one business rule, one integration, one developer's area, or unclear requirements? I increase testing depth there — more exploratory charters, boundary and negative cases, data-level checks — and I raise it in triage as a quality risk, not just individual tickets. Sometimes the right answer is refactoring or rewriting that module, and testing data is the evidence that convinces management. Fixing twenty symptoms in a sick module is more expensive than fixing the module.",
  },
  {
    id: 'mi-52',
    category: 'situations',
    question: 'How do you convince management to invest in automation or QA (Quality Assurance) improvement?',
    answer:
      "With numbers from our own work, not trends. I show where manual regression time goes each release, how long feedback takes, and what escaped defects cost — hotfixes, support load, user trust. Then I propose a small, measurable start: automate the smoke suite or the most painful regression flows, and report the time saved after two releases. On my current project, mobile regression with Maestro and API (Application Programming Interface) collections are exactly that kind of targeted investment. Management funds proven returns; my job is to make the return visible and the first step low-risk.",
  },
  {
    id: 'mi-53',
    category: 'situations',
    question: 'You disagree with your lead or manager on a quality decision. What do you do?',
    answer:
      "I disagree with data, in private first: here is the risk, here is the evidence, here is what I recommend and why. Managers often see constraints I do not — budget, contracts, deadlines — so I listen for those before insisting. If the decision still goes the other way, I execute it professionally and make sure the accepted risk is documented, so the team learns from the outcome either way. What I do not do is complain to the team or quietly sabotage the decision. Seniority means candor upward and loyalty after the call is made.",
  },
  {
    id: 'mi-54',
    category: 'situations',
    question: 'How do you verify a release in production, for example behind a feature flag?',
    answer:
      "Carefully and with a checklist: smoke the core flows with a test account, verify the flag behaves for enabled and disabled users, and check the data the release creates — records, statuses, and any money movement — directly where possible. I watch logs and error rates with the team during rollout, and I confirm the rollback path works before we need it. Production verification is not a substitute for pre-release testing; it is the last safety net. On a marketplace, for instance, a booking must stay consistent across the app, vendor dashboard, and admin portal in production too, not only in the test environment.",
  },
  {
    id: 'mi-63',
    category: 'situations',
    question: 'A critical production incident happens. What is the role of QA (Quality Assurance) during the incident?',
    answer:
      "During the incident, QA is a fast, calm verification partner: reproduce the issue to confirm scope, help identify which users and data are affected, and verify the hotfix or rollback before and after it ships, including regression around the fix. I keep evidence and a timeline, because the post-incident review will need facts, not memories. Afterward, the incident becomes test design: a regression case, an exploratory charter, or a monitoring check so the same failure is caught earlier next time. Panic helps nobody; precise verification under pressure is a senior skill.",
  },
  {
    id: 'mi-64',
    category: 'situations',
    question: 'A junior tester on your team keeps missing defects. How do you handle it?',
    answer:
      "Privately and specifically. I look at the missed defects together and find the pattern: weak test design, shallow domain knowledge, rushing, or unclear requirements nobody escalated? Then we fix the cause — pairing on exploratory sessions, reviewing test cases before execution, checklists for risky areas, and gradually increasing ownership as quality improves. I set clear expectations and follow up, because kindness without standards does not help the person or the product. Everyone misses defects; a senior's job is to build the habits and safety nets that make misses rare and visible early.",
  },
  {
    id: 'mi-75',
    category: 'situations',
    question: 'Your automated tests are flaky — sometimes pass, sometimes fail. What do you do?',
    answer:
      "Flaky tests destroy trust in the whole suite, so I treat them as defects in the test system. First I classify the cause: timing and synchronization, unstable test data, environment problems, or a real intermittent product bug — the last one is a finding, not a nuisance. I quarantine the flaky test so the pipeline stays meaningful, fix the root cause, and only then bring it back. I never just re-run until green and move on; that trains the team to ignore failures, including real ones. A smaller suite people trust beats a large suite everyone dismisses.",
  },
  {
    id: 'mi-76',
    category: 'situations',
    question: 'How do you handle criticism of your testing?',
    answer:
      "I separate the useful signal from the tone. If a developer or stakeholder says my testing missed something or my report was unclear, I look at the evidence first — often they are right about a gap I can close. I ask what they needed that they did not get, and I adjust: better evidence in reports, earlier risk warnings, deeper coverage in an area. Where I disagree, I explain my reasoning with data, calmly. Testing is a feedback profession; a senior tester who cannot receive feedback cannot credibly give it. I would rather improve visibly than defend perfectly.",
  },
  {
    id: 'mi-85',
    category: 'situations',
    question: 'How do you collaborate effectively in a remote or distributed team?',
    answer:
      "Remote work raises the price of ambiguity, so I write things down: defect reports that reproduce without a call, quality status that states risks plainly, and decisions recorded where everyone can find them. I overlap hours deliberately for triage and refinement, where live discussion prevents misunderstandings, and I use async updates for status so nobody waits on me. I also demo and share findings proactively instead of assuming people saw a ticket update. The habits are the same as good testing itself: clear evidence, early signals, no surprises.",
  },
  {
    id: 'mi-88',
    category: 'situations',
    question: 'Tell me about a time you failed.',
    answer:
      "Earlier in my career I trusted the UI (User Interface) too much: if screens looked correct, I moved on. The wallet reconciliation work exposed that failure in my approach — balances looked plausible while the underlying data was wrong, and only SQL (Structured Query Language) checks revealed it. I owned that lesson, changed how I test money and data flows permanently, and turned reconciliation into a standing routine. I still consider it a failure of my earlier method, and it is exactly why my testing now verifies data, not just appearance. Failures that change your system are tuition; failures you hide are debt.",
  },
  // ——— Kết buổi ———
  {
    id: 'mi-25',
    category: 'closing',
    question: 'Why should we hire you?',
    answer:
      "Because I bring a rare combination: deep manual testing craft across five domains, strong API (Application Programming Interface) and database testing, three ISTQB (International Software Testing Qualifications Board) Advanced certifications plus business analysis, and current hands-on experience with automation tools and AI-assisted testing. I've already owned the full testing cycle for a government product and tested core banking transactions where data correctness is everything. For a Senior Tester role, I can own a product area's quality end to end — from requirement questions to release recommendation — from the first month.",
  },
  {
    id: 'mi-26',
    category: 'closing',
    question: 'What questions do you have for us?',
    answer:
      "I usually ask: How is the QA (Quality Assurance) team structured, and what would this role own in the first three months? What does your current automation and CI (Continuous Integration) setup look like, and where do you want it to go? And what is the biggest quality challenge the team faces right now? These answers tell me where I can contribute fastest — and they show the interviewer I'm already thinking like an owner, not just a candidate.",
  },
  {
    id: 'mi-42',
    category: 'closing',
    question: 'Where do you see yourself in three years?',
    answer:
      "Owning quality strategy for a product area — setting the test approach, mentoring other testers, and being the person stakeholders trust for the release decision. Technically, I want to deepen automation with Playwright and Maestro and AI-assisted testing, while keeping the manual craft that finds what scripts cannot. My ISTQB (International Software Testing Qualifications Board) Test Manager certification points the same direction. I am not chasing a title for its own sake; I want the scope where senior-level ownership is the job, and I would like to grow into it with a team that values quality.",
  },
  {
    id: 'mi-65',
    category: 'closing',
    question: 'Why do you want to join our company?',
    answer:
      "I look for three things: a product where quality genuinely matters to users, a team that treats QA (Quality Assurance) as a partner in planning rather than a final checkpoint, and room to grow toward owning quality strategy. From what I have seen of your product and how this role is described, all three seem present. My background across banking, healthcare, government, and marketplace products means I ramp up in new domains quickly, and I would bring that breadth here. I am choosing my next role carefully, because I want to stay and build something, not hop.",
  },
  {
    id: 'mi-66',
    category: 'closing',
    question: 'What are your salary expectations?',
    answer:
      "I have researched the market range for a Senior Tester with my experience and certifications, and I am looking for a package in line with that range and with the scope of this role — owning quality for a product area rather than only executing tests. I consider the total package: base salary, benefits, and growth opportunities. I am flexible within reason for the right role, and I would rather agree on the role's value first and then settle numbers that are fair for both sides. If you share your budgeted range, I can tell you honestly whether we are aligned.",
  },
  {
    id: 'mi-77',
    category: 'closing',
    question: 'What would your previous manager say about you?',
    answer:
      "That I can be trusted with ownership. I was given full responsibility for testing — and business analysis — on a government product, including stakeholder demos and end-user support, because my quality assessments were honest and my reporting was clear. I think they would also mention that I keep growing: certifications, automation, AI-assisted testing, and a personal product I maintain outside work. And that I raise risks early rather than reporting surprises late. If you call them, I expect you will hear that giving me a product area means its quality is genuinely looked after.",
  },
  // ——— Dự án hiện tại (ẩn danh: hệ sinh thái nền tảng B2B nội bộ) ———
  {
    id: 'mi-89',
    category: 'current',
    question: 'Describe your current project.',
    answer:
      "I'm testing a large internal B2B (Business-to-Business) platform ecosystem built over a thirteen-sprint programme. It has several connected modules: an identity service handling login, accounts, and activation; an operations console for managing users, organizational units, roles, and permissions; a marketplace where units list products, request quotations, and place orders; a contract module covering templates, review, signing files, and liquidation; project management with configurable calculation formulas; and a wallet with an internal token used for advances, payments, and acceptance. My testing spans these modules, so I constantly verify that data stays consistent as it flows from marketplace order to contract to wallet transaction.",
  },
  {
    id: 'mi-90',
    category: 'current',
    question: 'What is your role and responsibility in this project?',
    answer:
      "I work sprint by sprint with the development team: analysing each sprint's scope early, designing test cases for new modules, executing functional and regression testing, and supporting UAT (User Acceptance Testing) when business users verify the system. Because the platform has many modules, a big part of my job is impact analysis — when the contract module changes, I check what it does to orders and wallet flows. I also report quality status per sprint: what is covered, what risks remain, and whether the release is safe. It is end-to-end ownership of quality for my areas, not just executing cases someone else wrote.",
  },
  {
    id: 'mi-91',
    category: 'current',
    question: 'How do you test the marketplace flow: product listing, quotation, and order?',
    answer:
      "I test it as one connected journey, not isolated screens. A unit lists a product, another unit sees it in the catalogue, requests a quotation, the seller responds, and the buyer creates an order from the accepted quotation — or orders directly. At each step I check visibility rules: who can see a product — only their unit, or the whole system — and approval flows for listing, editing, and rejecting products. I test the negative paths too: rejecting a quotation, cancelling an order, accepting an order twice. And I verify the data behind the screens, because an order created from a quotation must carry exactly the agreed price and terms.",
  },
  {
    id: 'mi-92',
    category: 'current',
    question: 'How do you test the contract lifecycle in your project?',
    answer:
      "The contract module covers the full lifecycle: contract templates, requests to create contracts from templates, a review and approval flow, uploading and downloading signed contract files and appendices, versioning when a contract changes, and finally liquidation when the contract ends. I test state transitions carefully — a contract under review must not be editable, a liquidated contract must not accept new payments — and permission checks at every step, because different units and roles act on the same contract. File handling gets special attention: upload limits, file types, downloading the correct version, and making sure an appendix never replaces the main contract by mistake.",
  },
  {
    id: 'mi-93',
    category: 'current',
    question: 'Your system has units, roles, and switch-role. How do you test permissions?',
    answer:
      "Permission testing is central because the platform is multi-unit: each organizational unit has its own users and data, roles define what a user can do, and some users can switch roles. I build a permission matrix — role against function and data scope — and test both directions: allowed actions succeed, and forbidden actions are blocked in the UI (User Interface) and at the API (Application Programming Interface) level, because hiding a button is not security. The risky cases are data leakage between units, a switched role keeping the previous role's access, and approval rights: the person who creates a request must not approve their own request. I test those explicitly every release.",
  },
  {
    id: 'mi-94',
    category: 'current',
    question: 'How do you test the wallet and internal token flows?',
    answer:
      "The wallet holds an internal token that units use for project advances, payments, and acceptance settlements; tokens can be issued, transferred between units, converted to money, and locked while a conversion request is pending. I treat it like real money: every operation must balance. I verify balances before and after each transaction, check that a locked amount cannot be spent twice, test boundary amounts and duplicate submissions, and reconcile transaction history against balance changes with SQL (Structured Query Language). The dangerous defects are partial failures — money deducted but no record, or a request cancelled while the lock stays — so I test interruption and cancellation paths as carefully as the happy path.",
  },
  {
    id: 'mi-95',
    category: 'current',
    question: 'Your project has configurable formulas for project calculations. How do you test them?',
    answer:
      "The project module lets users define calculation formulas that drive project figures, so testing is about correctness of rules, not just screens. I start from worked examples: calculate the expected result by hand or spreadsheet for known inputs, then compare with the system. I test boundary values, division by zero, empty or missing inputs, and formula changes after data already exists — recalculation must be consistent and auditable. I also check who can create or edit formulas and whether changes are tracked, because a silent formula change alters money figures across many projects. Decision tables help when formula conditions branch on project type or status.",
  },
  {
    id: 'mi-96',
    category: 'current',
    question: 'Your contract module includes an AI agent. How do you test it?',
    answer:
      "The AI (Artificial Intelligence) agent assists with contract work, so I test it differently from deterministic features. First, the surrounding behavior is fully testable: permissions, file handling, error states, and that the agent only sees contracts the user may access. For the AI output itself, I use a set of representative contracts with known key points — parties, values, dates, obligations — and check the agent extracts or answers them correctly, watching for hallucinated clauses that are not in the document. I repeat the same inputs to measure consistency, and I make sure the UI (User Interface) presents AI output as assistance for human review, never as an automatic approval.",
  },
  {
    id: 'mi-97',
    category: 'current',
    question: 'How do you handle UAT and regression across so many modules?',
    answer:
      "The programme includes dedicated UAT (User Acceptance Testing) and bug-fix sprints, and my job is to make them productive: preparing test data that mirrors real units and contracts, supporting business users during UAT, reproducing and classifying their findings, and verifying fixes. For regression, I maintain a risk-based suite per module — marketplace, contract, wallet, permissions — with the cross-module journeys always included, because that is where integration defects appear. When a fix touches shared logic like permissions or wallet balances, regression expands beyond the changed module. The goal is that UAT finds business-fit issues, not basic functional defects we should have caught earlier.",
  },
  {
    id: 'mi-98',
    category: 'current',
    question: 'What is the biggest testing challenge in your current project?',
    answer:
      "The interconnection. A single business flow crosses identity, permissions, marketplace, contract, project, and wallet, so a small change in one module can break a journey three modules away — and the defect often appears as wrong data, not an error message. My response is to test journeys end to end with realistic multi-unit data, verify data directly rather than trusting screens, and keep a permission and state-transition checklist for every module. The second challenge is pace: thirteen sprints of new scope means regression must be risk-based and partly automated, or quality work drowns in repetition. Both challenges are exactly what senior testing ownership is for.",
  },
  // ——— Cơ chế token dự án (ẩn danh: nền tảng vốn dự án bằng token nội bộ) ———
  {
    id: 'mi-99',
    category: 'token',
    question: 'Describe your current project in two minutes.',
    answer:
      "I test an internal blockchain-based project-capital token platform. Instead of funding a construction project only with cash transfers, the capital fund issues internal tokens into a project wallet, and each unit in the delivery chain — legal, design, procurement, construction, sales, operations — holds a compartment of that wallet according to a product tree agreed up front. Tokens move only when work is accepted: when a unit finishes all its products and both sides sign the acceptance minutes, ownership passes to the next unit automatically through a smart contract. One token type funds production and carries a daily capital fee, a second represents completed assets waiting to be sold, and a third locks each unit's profit until final settlement. My testing focuses on money correctness: balances, state transitions, permissions, and reconciliation across modules, because a defect here is wrong money, not just a wrong screen.",
  },
  {
    id: 'mi-100',
    category: 'token',
    question: 'Why blockchain and smart contracts instead of a normal database? How do you split on-chain and off-chain data?',
    answer:
      "Three properties matter. First, history cannot be edited: every token movement is recorded permanently with a unique transaction hash, like a receipt number, so nobody can quietly rewrite the past. Second, many parties hold a copy of the ledger, so no single side controls the record. Third, a smart contract executes the rules by itself when conditions are met — for example, acceptance minutes signed by both sides plus sufficient balance — without waiting for a human approver. But storing everything on-chain is expensive, so the design is hybrid. On-chain we keep what must be provable: token transfers, ownership changes, and the hash of signed acceptance minutes. Off-chain, in a normal database, we keep metadata, logs, screens, and the scanned document files themselves. As a tester I verify both sides and, most importantly, that the hash on-chain always matches the document stored off-chain.",
  },
  {
    id: 'mi-101',
    category: 'token',
    question: 'Explain the three token types in your project and their lifecycle.',
    answer:
      "There are three tokens, and mixing them up breaks every calculation. The production-capital token funds the work: one token equals one Vietnamese dong, and holding it costs a daily capital fee, like interest. The asset token represents completed product value and money still to be collected; it carries no fee, and its exchange rate against cash encodes the planned profit. The locked profit token is each unit's surplus, kept locked as a warranty until final settlement. Take a sample social-housing project funded with 1,000 billion production tokens. As work is accepted, production tokens convert into asset tokens of the same value. When sales collect 1,200 billion in cash, asset tokens are burned at the agreed rate until none remain, while the 200 billion profit sits in locked profit tokens. So the lifecycle is production capital, then asset, then cash — with profit separated and locked.",
  },
  {
    id: 'mi-102',
    category: 'token',
    question: 'What does the asset-token exchange rate mean, and who may approve changing it?',
    answer:
      "The rate encodes the project's profit commitment. If a project is funded with 1,000 billion production tokens and expects 1,200 billion in revenue, the asset-token rate is set at one to 1.2 from the feasibility study: every asset token burned must bring in 1.2 dong of cash. Collect 120 billion in cash and exactly 100 billion asset tokens are burned. That makes the rate a business promise, not a display setting. If the market changes and the project must sell cheaper or can sell higher, the rate may be adjusted, but only with approval from the investment board, and the change is recorded permanently on-chain because it changes the profit commitment. In testing I check that no other role can change the rate, that collections before and after a change use the correct rate, and that rounding never creates or destroys value.",
  },
  {
    id: 'mi-103',
    category: 'token',
    question: 'What is the product tree in your project, why is it locked after approval, and what are leaf nodes?',
    answer:
      "When a project starts, the units and the investment board draw a product tree: every node is one product with a code, a value, the unit that delivers it, its inputs, and its outputs. In a sample social-housing project the tree runs from land procedures and construction permits, through design, contractor procurement, foundations and finishing, to selling apartments and operating the community. The tree is the rulebook decided in advance: node values sum exactly to the project credit limit, each branch's weight is fixed, and every node has a clear owner. Once the investment board approves it, the tree is locked; changes need a formal capital-adjustment agreement, so nobody renegotiates value at handover time. Leaf nodes are where revenue enters — apartment sales, shophouse sales, operating fees — because that is where asset tokens finally convert into cash. A good tree maximises leaf value and revenue speed for the smallest funding.",
  },
  {
    id: 'mi-104',
    category: 'token',
    question: 'When does a product-tree handover happen, and what three atomic actions run at that moment?',
    answer:
      "A handover happens only when a unit has completed one hundred percent of its products in the tree and the acceptance minutes are signed by both the handing-over and the receiving unit. There is no partial handover, deliberately: the receiving unit would otherwise carry the capital fee for unfinished work it did not cause. When conditions are met, the smart contract runs three actions in one atomic transaction. First, ownership of the downstream compartment passes to the next unit. Second, the finishing unit's leftover production tokens are burned and re-issued as locked profit tokens — that is its earned surplus. Third, asset tokens are minted equal to the accepted product value, representing the asset now formed and the revenue still to collect. For example, a legal unit finishing products worth 50 billion, having spent 30 billion in cash, sees 20 billion become locked profit and 50 billion asset tokens minted. All three happen together or not at all.",
  },
  {
    id: 'mi-105',
    category: 'token',
    question: 'Why does the receiving unit bear the capital fee for the whole downstream branch, not just its own compartment?',
    answer:
      "This is subtree ownership, and it is an economic design choice. When the procurement unit accepts a branch, it does not only carry the fee for its own tendering compartment; it carries the fee for everything downstream — construction, finishing, and sales in that branch. The reason is dependency: construction cannot start until procurement hands over the contractor and the construction method, and sales cannot sell until construction finishes to standard. If procurement is one day late, the whole branch is one day late and the project still pays the fee on the full branch value. Making the branch owner carry that cost forces speed and quality, and stops any unit from pushing responsibility downstream. When procurement finishes its own part, it exits only its compartment and the remaining subtree passes to the construction unit. I test that fee responsibility moves exactly with ownership at each handover, never earlier or later.",
  },
  {
    id: 'mi-106',
    category: 'token',
    question: 'Explain the three wallets in your system and the advance flow.',
    answer:
      "There are three wallets people often confuse. The project token wallet is the main capital vault on-chain: it starts holding all issued production tokens, split into compartments, one per product-tree node, each with exactly one owner at a time; over time a compartment can hold both production and asset tokens. Each unit also has its own unit wallet for daily activity: when a unit needs tokens to spend, it takes an advance, moving tokens from its project-wallet compartment into its unit wallet under defined rules. The third is the project cash wallet, holding real money, owned by the investor side and operated centrally; there is one per project, not one per unit. Cash enters it from loans, from owner equity commitments, and from customer sales revenue. Its balance is kept near zero most of the time to save borrowing cost, with funds raised just in time before a conversion is due. I test advances, compartment ownership, and that cash never lands in a unit wallet by mistake.",
  },
  {
    id: 'mi-107',
    category: 'token',
    question: 'What are the green flow and red flow, and what does the token-to-cash conversion team check before approving?',
    answer:
      "The platform separates two parallel money flows. The green flow is the internal token world: issuing, advancing, transferring between units, and handing over along the product tree — fast, fee-free, fully audited. The red flow is real cash in the banking world: paying outside contractors, buying materials, receiving customer money. The bridge between them is the token-to-cash conversion team, and it is the most important control in the system, because it stops tokens being cashed out abusively. When a unit asks to convert, say, 30 billion tokens to pay an external legal consultant, the team checks three things: does the project scope actually include that legal cost, does the service contract match the stated purpose, and does the coverage ratio stay at or above one hundred percent after conversion. Only then do they approve, within an agreed turnaround; the system burns the tokens and pays cash from the project cash wallet to the unit's bank account. I test the approval checks, rejection paths, and that unapproved conversions can never reach the cash wallet.",
  },
  {
    id: 'mi-108',
    category: 'token',
    question: 'Your system has eight core invariants. How do you verify them as a tester?',
    answer:
      "The invariants are the contract I test against. Burned production tokens must equal cash converted plus locked profit — tokens only die through those two gates. Total asset tokens minted must equal the original production funding and the product-tree value. Total cash collected must equal asset tokens times the exchange rate. The fee base is active production plus active asset tokens, so a handover never reduces the fee; only collecting cash does. A unit cannot spend beyond its allocation. Handover requires one hundred percent completion. Rate changes need investment-board approval. I verify these with reconciliation checks rather than screens: SQL (Structured Query Language) queries and API (Application Programming Interface) checks that recompute balances from transaction history, compare wallet totals before and after every scenario, and assert the equations still hold after handovers, conversions, and collections. If any invariant breaks, that is a release-blocking defect, because it means money was created or destroyed.",
  },
  {
    id: 'mi-109',
    category: 'token',
    question: 'How do you test atomicity and rollback when one step of a handover or conversion fails midway?',
    answer:
      "Atomic means all steps happen or none do; there is no half-finished state. The classic risk is a conversion where tokens are burned but the cash payment fails — the unit loses tokens and receives nothing. I test this by forcing failures at each step: invalid receiving account, cash wallet short of funds, service timeout after the burn, duplicate submission of the same request, and killing the process between steps where the test environment allows it. After each failure I verify the whole state, not just the error message: token balances unchanged or fully converted, no orphan transaction record, locks released, and the request safely retryable without double-paying. I also check idempotency with the same request sent twice concurrently. The acceptance rule is simple to state and strict to pass: after any failure, the invariants still balance exactly, and a retry produces exactly one final outcome.",
  },
  {
    id: 'mi-110',
    category: 'token',
    question: 'How do you test the daily capital-fee calculation?',
    answer:
      "First I pin down the rule: the fee base is active production tokens plus active asset tokens, charged daily at the project's annual rate. A handover does not reduce the base, because production tokens falling is matched by asset tokens rising; only collecting cash and burning asset tokens reduces it. That single rule drives most of my cases. I calculate expected fees independently — for example, one billion tokens at two percent for ninety days is about 4.93 million — and compare with the system. Then I test boundaries: start and end dates inclusive or exclusive, month ends, leap year, a rate change mid-period, a handover mid-period that must not change the base, and a cash collection that must. I also test the daily job itself: rerunning it must not double-charge, and a missed day must be caught up exactly once. Fee errors compound quietly, so precision and rounding rules get explicit cases.",
  },
  {
    id: 'mi-111',
    category: 'token',
    question: 'A unit cannot spend beyond its allocated tokens. How do you test that hard cap and extra minting?',
    answer:
      "The hard cap says total cash conversion by a unit cannot exceed the production tokens allocated to it in the product tree. I test the boundary precisely: conversion exactly at the remaining allocation succeeds, one dong above it is rejected, and splitting one overspend into several smaller requests still cannot pass. If a unit genuinely needs more, the path is formal: request extra allocation, investment-board approval, then the capital fund mints additional production tokens. That raises the whole project's fee base, so every unit's fee burden grows — a deliberate peer-pressure mechanism, because other units now have a reason to watch each other. My tests cover who can request and approve, that minting without approval is impossible at the API (Application Programming Interface) level, that the new tokens land in the right compartment, and that fee calculations from that day use the increased base while earlier days stay unchanged.",
  },
  {
    id: 'mi-112',
    category: 'token',
    question: 'What boundary cases do you test at product-tree handover?',
    answer:
      "Handover is where rules, signatures, and money meet, so I attack the edges. Completion at ninety-nine percent must not trigger anything; one hundred percent with both signatures must. Missing either signature — handing-over side or receiving side — blocks the handover, and a signature from the wrong unit or a revoked signer must be rejected. I submit the same acceptance minutes twice to check duplicate protection, and I tamper with the document after signing to confirm the on-chain hash mismatch is caught. Concurrency matters too: two units handing over connected branches at the same time, or the same handover submitted twice in parallel, must produce exactly one ownership change and one set of token movements. I also test a split branch, where one product feeds several receiving units and ownership must pass to all of them in the same atomic transaction. After every case I reconcile balances against the invariants.",
  },
  {
    id: 'mi-113',
    category: 'token',
    question: 'How do four-source reconciliation and the coverage ratio help you detect discrepancies early?',
    answer:
      "Reconciliation means the same money truth is recorded in several places and they must agree: the on-chain token ledger, the off-chain database behind the screens, the project cash wallet and bank movements, and the accounting records. If any source disagrees, something is wrong even if every screen looks fine. I design checks that compare totals across sources after key scenarios — issuance, advance, conversion, handover, cash collection — using SQL (Structured Query Language) and API (Application Programming Interface) queries rather than trusting the interface. The coverage ratio is the other early-warning gauge: real cash and committed backing must cover outstanding token obligations at one hundred percent or more, and conversions are blocked if they would push it below. I test conversions exactly at the threshold, just below it, and after new backing is added. Catching a mismatch in reconciliation is far cheaper than explaining wrong money at final settlement.",
  },
  {
    id: 'mi-114',
    category: 'token',
    question: 'What is the locked profit token for, and what time and milestone cases do you test around unlocking?',
    answer:
      "When a unit finishes its products under budget, the leftover production tokens become locked profit tokens. They are the unit's earned surplus, but deliberately not spendable: they act as a warranty that the unit stands behind its work for the whole project life, so nobody can take profit early and walk away. Unlocking happens only at final project settlement, after the warranty period, and only if no penalties or clawbacks arise; the fund may also issue extra profit tokens at the end as a surplus reward. My test cases follow the timeline: profit stays locked during the project even if the unit asks, partial unlock attempts fail, settlement before warranty ends is blocked, a penalty reduces the unlockable amount correctly, and final unlock converts exactly once. I also check locked balances are visible for transparency but excluded from every spendable-balance calculation.",
  },
  {
    id: 'mi-115',
    category: 'token',
    question: 'What is your test strategy for smart-contract business rules?',
    answer:
      "I treat the smart contract as a state machine with money attached. First I map every state and allowed transition — issued, advanced, converted, handed over, burned, locked, unlocked — then test each transition's preconditions, especially the negative cases: wrong owner, insufficient balance, missing signature, wrong project state. Because records are immutable, mistakes cannot be edited away, so prevention matters more than correction; invalid operations must be rejected before anything is written. I test idempotency for retried requests, concurrency for simultaneous operations on one compartment, and the audit trail: every movement has a unique transaction hash, and the full history reconstructs current balances exactly. Where rules are numeric — fees, exchange rates, caps — I use worked examples calculated independently. Finally, regression is invariant-based: after any change, the eight system invariants are re-verified automatically, because they catch whole classes of defects that individual screen tests would miss.",
  },
  {
    id: 'mi-116',
    category: 'token',
    question: 'What is the biggest testing challenge in this token system, and how did you handle it?',
    answer:
      "The hardest part is that correctness is global, not local. A single handover touches ownership, two token types, locked profit, fee responsibility, and downstream units, and a defect usually appears as quietly wrong money rather than an error message. On top of that, the ledger is immutable, so a wrong transaction in production cannot simply be edited; it needs a compensating transaction and an explanation. My response is to test from the invariants outward: define the equations that must always hold, build reconciliation checks that recompute truth from transaction history, and run end-to-end journeys with realistic multi-unit data instead of isolated screens. I also invest in negative and failure testing — partial failures, duplicates, concurrency — because half-finished states are the real danger in money systems. That combination, invariants plus reconciliation plus failure paths, is what makes me confident at release time.",
  },
  // ——— Ngân hàng ———
  {
    id: 'mi-117',
    category: 'banking',
    question: "Tell me about your banking and card testing experience.",
    answer:
      "I tested card products on a card management platform: debit, credit, and prepaid cards, from product configuration and card issuance through transactions, statements, interest, and installment plans. My work covered the back-office operations screens, a card service portal used by support staff, and a transaction simulator that sends ISO 8583 (International Organization for Standardization 8583) messages the way an ATM (Automated Teller Machine) or POS (Point of Sale) terminal would. The core of the job was money correctness: available limit, outstanding balance, interest, and fees had to match hand-calculated examples to the last unit, and every transaction had to reconcile between the authorization, the clearing record, and the account balance. That domain taught me to test from the accounting result backwards, not from the screen forwards.",
  },
  {
    id: 'mi-118',
    category: 'banking',
    question: "What is the difference between debit, credit, and prepaid cards from a testing point of view?",
    answer:
      "The money source differs, so the failure modes differ. A debit card spends the customer's own account balance, so I test balance checks, holds, and what happens when the account is empty or frozen. A credit card spends the bank's money up to a credit limit, so the risk moves to limit management, statement cycles, interest, minimum payment, and overdue handling. A prepaid card spends money loaded in advance, so top-up, expiry of the loaded balance, and spending beyond the loaded amount are the key cases. The card number's first six digits, the BIN (Bank Identification Number), identify the product, so I also verify that each BIN range routes to the right product rules — limits, fees, and channels allowed. Same plastic, three different accounting engines underneath.",
  },
  {
    id: 'mi-119',
    category: 'banking',
    question: "Walk me through the card issuance lifecycle and what you test at each step.",
    answer:
      "It starts with the customer and contract: an application is approved, a contract is created under a card product, and a plastic card is produced with its number, expiry, and chip data. The card is delivered inactive — that is a deliberate security state — and only becomes usable after activation through a verified channel, with PIN (Personal Identification Number) setup. From there the lifecycle is status changes: active, temporarily blocked by the customer, blocked by the bank for risk or overdue, replaced when lost or damaged, renewed at expiry, and finally closed. I test each transition's preconditions and side effects: an inactive card must decline everywhere, activation with wrong identity data must fail, a blocked card must decline but still allow repayments, replacement must carry the balance and limit to the new number while the old number dies immediately, and supplementary cards must share the main card's limit. Status bugs are dangerous because they fail silently in both directions — a card that works when it should not, or a good customer who cannot pay.",
  },
  {
    id: 'mi-120',
    category: 'banking',
    question: "How are card products configured, and how do you test product parameters?",
    answer:
      "A card product is mostly configuration, not code: tariffs for fees and interest, service packages, usage limiters such as daily ATM (Automated Teller Machine) and POS (Point of Sale) caps, accounting schemes that decide which balances a transaction touches, contract subtypes for main and supplementary cards, and events and states that trigger actions like blocking or fee charging. Changing one parameter changes money behavior for every card on that product, so I test configuration with scripted scenarios on a test database: create a contract from the product, set the banking date, run an authorization, advance the date, run end-of-day processing, and compare balances and fees against the expected result — ideally against a saved standard run so regressions show as diffs. I also verify boundaries of each limiter, that a parameter change takes effect from its effective date and not retroactively, and that test tooling can never run against production data. The classic defect here is a correct screen with a wrong tariff behind it.",
  },
  {
    id: 'mi-121',
    category: 'banking',
    question: "How do credit limit and available limit work, and how do you test a limit increase?",
    answer:
      "The credit limit is the ceiling; the available limit is what the customer can still spend: limit minus outstanding balance minus authorized-but-not-yet-cleared holds. A purchase authorization reduces available limit immediately, even before settlement, and a reversal or expiry of the hold restores it. For a limit increase, the flow is a request with a new limit, approval, and an effective change on the contract — sometimes temporary for a campaign period, then it must fall back automatically. I test that spending exactly at the available limit succeeds and one unit above declines, that the increase does not change the outstanding balance or statement amounts, that supplementary cards see the new shared limit, that a temporary increase expires on schedule even mid-cycle, and that decreasing a limit below the current outstanding balance is handled by policy — usually blocked or flagged — rather than producing a negative available limit that breaks every later calculation.",
  },
  {
    id: 'mi-122',
    category: 'banking',
    question: "Explain statement cycle, due date, and grace period. What do you verify?",
    answer:
      "Each credit card has a statement date: transactions posted up to that date are collected into a statement with a total outstanding amount and a minimum payment. The due date is a fixed number of days after the statement date, and the grace period is the interest-free window for purchases — pay the full statement balance by the due date and purchases cost no interest, which can mean up to about forty-five days free depending on when in the cycle you bought. Cash advances are the exception: interest runs from the transaction date, no grace. I verify the cycle arithmetic at month boundaries and leap years, that transactions posted after the statement cut-off land in the next statement, that the minimum payment is the configured percentage of the closing balance with a floor amount, and that paying in full on the due date itself — not just before — keeps the grace. Date logic is where card systems quietly go wrong, so I always test with the banking date moved day by day.",
  },
  {
    id: 'mi-123',
    category: 'banking',
    question: "How is credit card interest calculated, and how do you test it?",
    answer:
      "Interest is calculated on the actual daily outstanding balance, not on the statement total. If the customer pays the full statement balance by the due date, purchases and their fees bear no interest; only cash advances accrue from the transaction date until repaid in full. If the customer pays at least the minimum but not the full amount, the grace is lost and interest accrues on the real balance from each transaction date until the debt is fully repaid — that surprises customers, so the calculation must be exactly right. Paying less than the minimum adds a late payment fee, typically a percentage of the unpaid minimum with a floor, and overdue debt can attract a higher overdue rate, for example one hundred forty-five percent of the normal rate. To test it, I build worked examples by hand: a purchase and a cash advance on known dates, statement and due dates fixed, then three payment behaviors — full, minimum, and below minimum — and I compare the system's accrued interest day by day. I also check the projected interest shown before the statement closes, because operations staff rely on it when customers call.",
  },
  {
    id: 'mi-124',
    category: 'banking',
    question: "How do minimum payment, late fees, and overdue handling work?",
    answer:
      "The minimum payment is a configured percentage of the closing balance — five percent is a common example — with a minimum floor amount, so small balances still require a meaningful payment. Paying less than that by the due date, or paying late, triggers a late payment fee, typically a percentage of the unpaid part of the minimum with its own floor, and the account starts counting overdue days from the due date. As overdue ages into buckets — over thirty, sixty, ninety days — consequences escalate: reminders, temporary card blocking, overdue interest rate, permanent blocking, provisioning, and eventually recovery or legal handling, with late fees often stopping after a defined bucket. I test the exact day each bucket flips, that a payment covering the overdue minimum stops the aging correctly, that blocking happens on schedule but repayments still post, and that fee floors apply when the percentage would be smaller. These rules are date-driven, so I move the banking date across each boundary rather than trusting a single run.",
  },
  {
    id: 'mi-125',
    category: 'banking',
    question: "What is payment allocation order, and why does it matter in testing?",
    answer:
      "When a customer pays part of the debt, the system must decide which balances the money clears first — typically fees and interest before principal, and older statement debt before newer transactions, following posting-date order within each type. Allocation order decides how much interest accrues tomorrow: paying down cash-advance principal early saves more than paying a recent purchase, because cash advances accrue from day one. So two systems with the same payment amount can produce different interest if allocation differs, and customers dispute exactly that. I test partial payments against a balance built from several components — fees, interest, cash advance, purchases from two cycles — and verify each component's remainder, then the next day's interest. I also test overpayment creating a credit balance, payment on the statement date versus the due date, and refunds landing while a balance is revolving, because a refund is not a payment and must not restore the grace period by accident.",
  },
  {
    id: 'mi-126',
    category: 'banking',
    question: "Explain credit card installment conversion and how you test it.",
    answer:
      "A customer converts an eligible purchase into an installment plan: the transaction amount is split into equal monthly installments over a chosen tenor — three, six, nine, twelve, up to twenty-four months are typical — either at a partner merchant at the point of sale or by registering an existing transaction afterwards. Each month the installment principal, plus any monthly management fee or interest depending on the program, is billed on the statement, and the available limit is reduced by the outstanding installment balance, recovering as installments are paid. I test eligibility rules — minimum transaction amount, eligible card and merchant, transaction not yet statemented or within the allowed window — the schedule arithmetic with rounding on the last installment, that the original purchase does not also bill in full, limit release per installment, and what happens when the customer misses a payment: the installment still bills, and late rules apply to the statement as usual. Partner and non-partner flows differ in who funds the discount, so fee ownership is a specific test point.",
  },
  {
    id: 'mi-127',
    category: 'banking',
    question: "How does early settlement of an installment plan work, and what do you verify?",
    answer:
      "The customer asks to close the plan early: the system calculates the remaining installment principal, any early settlement fee defined by the program, and requires the rest of the card debt to be in order — typically the full outstanding statement balance must be paid as part of the settlement. On confirmation, the remaining amount is billed or debited, the schedule is closed, and the available limit is fully restored. I verify the settlement figure against a hand calculation at several points in the tenor — right after conversion, mid-plan, and with one installment left — including whether future monthly fees are waived or charged, that settlement is rejected when the account is overdue, that a second settlement attempt on a closed plan is impossible, and that the next statement shows the settlement cleanly with no leftover installment lines. Money closure flows must be idempotent from the customer's point of view: one request, one charge.",
  },
  {
    id: 'mi-128',
    category: 'banking',
    question: "Explain authorization, clearing, and settlement in a card transaction.",
    answer:
      "Authorization is the real-time question: the terminal sends the transaction, the issuer checks card status, PIN (Personal Identification Number) or chip cryptogram, limits, and fraud rules, then approves or declines and places a hold on the available limit or balance. Clearing is the later formal claim: the acquirer presents the finalized transaction, sometimes with a different amount — a hotel or fuel adjustment — and the issuer posts it to the account, releasing the hold. Settlement is the actual money movement between banks through the card scheme, netted per day. The three amounts and timings can differ, and that is where testing lives: authorization approved but never cleared, so the hold must expire; clearing amount higher than authorized within tolerance, or above it and rejected; duplicate clearing; clearing without authorization. I verify the customer's available limit and balance at each stage, not just at the end, because customers see the hold immediately and complain about the intermediate state.",
  },
  {
    id: 'mi-129',
    category: 'banking',
    question: "What is ISO 8583 and how is a message structured?",
    answer:
      "ISO 8583 (International Organization for Standardization 8583) is the international standard for financial transaction messages between card systems — terminals, acquirers, switches, and issuers. A message has a header, often carrying the message length, then the MTI (Message Type Indicator), four digits encoding the version, message class, function, and who originated it: 0100 is an authorization request and 0110 its response, 0200 and 0210 are financial transaction request and response, 0400-series are reversals, and 0800 and 0810 are network management such as sign-on and echo tests. After the MTI comes a bitmap: each bit flags whether a numbered data element is present, up to one hundred twenty-eight elements. Then the data elements themselves follow in order — card number, processing code, amount, transmission date and time, trace number, terminal and merchant identifiers, currency, PIN (Personal Identification Number) block, EMV (Europay, Mastercard, and Visa) chip data, and so on. As a tester, reading the bitmap tells me exactly what a message claims to contain, and most integration defects are a field present when it should not be, missing when required, or formatted for the wrong variant of the standard.",
  },
  {
    id: 'mi-130',
    category: 'banking',
    question: "Which ISO 8583 data elements and response codes matter most in testing?",
    answer:
      "The elements I check on almost every transaction: DE2 (Data Element 2), the card number; DE3, the processing code, which says purchase, cash withdrawal, or balance inquiry and which accounts are involved; DE4, the transaction amount, with DE49 currency — amount formatting and currency exponent errors are classic; DE7 transmission date and time and DE11, the system trace audit number, which together identify the message for matching and duplicate detection; DE12 and DE13 local time and date; DE14 expiry; DE22 POS (Point of Sale) entry mode, telling chip, contactless, magnetic stripe, or manual entry; DE35 track data or DE55 EMV (Europay, Mastercard, and Visa) chip data; DE41 and DE42 terminal and merchant identifiers; and DE52, the encrypted PIN (Personal Identification Number) block. In the response, DE39 carries the response code: 00 approved, and distinct decline codes for insufficient funds, wrong PIN, expired card, and issuer unavailable — each must map to the right customer message and the right retry behavior, especially wrong-PIN counting toward card blocking. I also test that sensitive data — full card number, track data, PIN block — never appears in logs or screens beyond masked form.",
  },
  {
    id: 'mi-131',
    category: 'banking',
    question: "What are reversals and advice messages, and how do you test timeouts?",
    answer:
      "A reversal undoes an authorization or financial transaction when something goes wrong after approval — the ATM (Automated Teller Machine) fails to dispense cash, the terminal times out waiting for the response, or the customer cancels. The reversal references the original message, including its original data elements, so the issuer can release the hold and cancel the posting; an advice is a notification that something already happened, used when the sender could not wait for interactive approval, and it must be applied even if it arrives late or duplicated. Timeout handling is the hard part: if the requester does not receive a response, it cannot know whether the issuer approved, so it sends a reversal and retries carefully, and the issuer must treat a repeated reversal as already done, not as a second credit. I test by simulating dropped and delayed responses: approve then reverse, reverse twice, reverse an unknown transaction, advice arriving after the reversal, and I verify the customer ends with exactly one correct balance and no orphaned hold. In money messaging, exactly-once is an illusion; the design goal is safely repeatable.",
  },
  {
    id: 'mi-132',
    category: 'banking',
    question: "How do you use a transaction simulator to test card transactions?",
    answer:
      "The simulator plays the terminal and acquirer: I configure the connection to the test host, the terminal and merchant identifiers, the card data — number, expiry, track or chip data, PIN (Personal Identification Number) — and message templates per transaction type, then edit individual ISO 8583 (International Organization for Standardization 8583) fields when a scenario needs a specific value, such as an amount, a currency, an entry mode, or a deliberately wrong field. Parameter configuration matters as much as the message: which host and port, which keys encrypt the PIN block, which template version matches the host's variant of the standard. After sending, I read the response code and authorization code, then verify the result in the card platform — hold placed, balance moved, transaction visible with the right type — because a success response with no posting, or a posting with a decline response, are both defects. Saved templates and scripts make regression repeatable: the same purchase, withdrawal, refund, and reversal pack runs after every build. The simulator also lets me test what real terminals cannot be asked to do on demand: malformed messages, duplicates, and timeouts.",
  },
  {
    id: 'mi-133',
    category: 'banking',
    question: "How do you design card transaction test scenarios?",
    answer:
      "I start from transaction types and card states as two dimensions. Types: purchase at POS (Point of Sale), e-commerce purchase with 3-D Secure (Three-Domain Secure) authentication, ATM (Automated Teller Machine) cash withdrawal, balance inquiry, refund, reversal, and installment purchase. States: active, inactive, blocked, expired, over limit, wrong PIN (Personal Identification Number). The full cross product is too large, so I use pairwise and risk-based selection: every type on a healthy card, then each failure state on the highest-risk types, plus amount boundaries — exactly at available limit, one unit above, daily limiter exactly reached, foreign currency with conversion. For each scenario I assert three layers: the response code, the money movement — hold, balance, available limit — and the records: transaction history, statement inclusion, and fees. A scenario is only done when all three agree, because card defects love to pass one layer and fail another.",
  },
  {
    id: 'mi-134',
    category: 'banking',
    question: "Which decline cases do you test, and what makes a good decline?",
    answer:
      "Insufficient available limit or balance, wrong PIN (Personal Identification Number) including the counter that blocks the card after repeated failures, expired card, blocked or inactive card, amount above daily or per-transaction limiters, unsupported channel — for example e-commerce disabled on the card — suspected fraud rules such as velocity limits, and issuer or switch unavailable. A good decline has four properties: the correct response code, so the terminal shows the right message; no money movement and no leftover hold; no fee charged for a transaction that never happened, unless policy explicitly says otherwise, like a balance inquiry fee; and the attempt recorded for fraud monitoring and customer support. I also test recovery: after a decline for insufficient limit, a repayment restores spending power and the same purchase succeeds; after wrong-PIN blocking, the unblock flow resets the counter. Declines are half the product — customers remember how the bank behaves when the answer is no.",
  },
  {
    id: 'mi-135',
    category: 'banking',
    question: "How do you test a card service portal and support request workflows?",
    answer:
      "The portal is where branch and support staff issue cards, handle help requests, and answer customer questions, so I test it as a workflow system, not a form collection. Each request type — issuance, activation support, limit change, installment registration, card blocking, dispute intake — has states, required documents, approval steps, and SLAs (Service Level Agreements). I verify role permissions so a maker cannot approve their own request, audit trails showing who did what and when, search by card number, customer identity, or phone finding the right contract without exposing full card numbers, and status synchronization: what support sees must match the card platform, especially card status and available limit, because staff answer customers from that screen. Error handling matters too: a request that fails halfway must not leave a half-issued card, and duplicate submissions must not create duplicate cards or duplicate fees. Finally I test the unglamorous paths — session timeout mid-request, concurrent edits by two staff, and reports counting requests by status — because operations pain hides there.",
  },
  {
    id: 'mi-136',
    category: 'banking',
    question: "How do disputes and chargebacks work, and what is testable there?",
    answer:
      "A dispute starts when the cardholder claims a transaction is wrong — not theirs, duplicated, wrong amount, or goods never received. The issuer records the claim within the scheme's time limits, may give temporary credit depending on policy, and raises a chargeback to the acquirer with a reason code and evidence; the merchant can represent with proof, and the case ends with the money staying with the customer or returning to the merchant. The testable surface is mostly workflow and money states: claim intake with correct transaction linkage, deadline calculation from statement date, temporary credit appearing and reversing correctly, the disputed amount excluded or included in minimum payment according to policy, interest not accruing on a disputed amount where policy says so, and final resolution posting exactly once. Communication is part of the product: status updates to the customer at each stage. I am careful to test policy as configured rather than assume scheme rules, because reason codes and timelines differ by scheme and product.",
  },
  {
    id: 'mi-137',
    category: 'banking',
    question: "How do you test reconciliation between the card platform, switch, and core banking?",
    answer:
      "Reconciliation proves that three records of the same money agree: the switch or scheme clearing file, the card platform's postings, and the core banking account movements. I build a day of transactions — purchases, withdrawals, refunds, reversals, fees, a declined set that must not appear — run end-of-day and the reconciliation job, then verify totals and counts per transaction type and currency, and that every clearing record matches exactly one posting by trace number, amount, and card. Then I inject the classic breaks: a clearing record with no authorization, a duplicate file, an amount mismatch, a transaction in the wrong currency, a late file arriving after cut-off. Each break must land in an exception report with enough detail to investigate, not silently adjust. The key assertion is conservation: money in equals money out plus explicitly reported exceptions. If reconciliation can hide a difference, it is worse than no reconciliation, because everyone stops looking.",
  },
  {
    id: 'mi-138',
    category: 'banking',
    question: "How do you test money calculations — interest, fees, rounding — with confidence?",
    answer:
      "I never trust the system's own output as the expected result. For each calculation I build an independent worked example — spreadsheet or hand calculation from the policy text — with dates, balances, and rates chosen to expose rounding: amounts that produce fractions of a unit, percentage fees hitting their floor, installment schedules that do not divide evenly, foreign currency conversion with a rate that creates repeating decimals. Then I check where rounding happens: per transaction or per day, per component or on the total, half-up or truncation, because each choice moves real money across thousands of accounts. I also test the calendar edges that feed calculations — statement dates on weekends and holidays, February in leap years, due dates shifted by non-working days — and I re-run the same examples after any tariff or parameter change as a regression pack. Finally, I verify the customer-facing numbers: statement, projected interest, and support screens must show the same figures the ledger holds, rounded the same way. Confidence comes from independent calculation plus boundary hunting, not from more executions of the same path.",
  },
  {
    id: 'mi-139',
    category: 'banking',
    question: "A customer repays only part of the statement balance. Walk me through the interest with numbers.",
    answer:
      "Take an example policy: twenty-four percent a year on a 365-day basis, interest on the end-of-day balance. The customer buys for 10,000,000 on 5 June, the statement closes on 20 June, and the due date is 5 July. On 5 July they pay 6,000,000. Because the statement was not paid in full, the grace period is lost and interest goes back to the purchase date. From 5 June to 4 July the balance is 10,000,000 for 30 days; from 5 July to 19 July it is 4,000,000 for 15 days. Interest at the next statement is (10,000,000 × 30 + 4,000,000 × 15) × 24% ÷ 365, which is about 236,712. The classic defect is charging only the remaining 4,000,000 for the whole period, which gives about 118,356, half the right amount. I test payments of the full balance, one unit less than full, exactly the minimum, and several partial payments in one cycle, and I confirm three rules in the policy first: the day-count convention, whether the payment day itself counts, and the rounding point.",
  },
  {
    id: 'mi-140',
    category: 'banking',
    question: "How is interest on a credit card cash withdrawal different, and which cases do you test?",
    answer:
      "A cash withdrawal normally has no grace period, so interest starts on the transaction date even if the customer later pays the whole statement on time. It also carries a cash advance fee, usually a percentage with a floor. For example, 5,000,000 withdrawn on 10 June and fully repaid on 25 June at twenty-four percent a year is 15 days of interest, about 49,315, plus the fee. My cases are: withdrawal repaid before the statement closes, where interest must still appear; a purchase and a withdrawal in the same cycle with full payment, where only the withdrawal bears interest; a partial payment, to see which balance is cleared first; the fee just below and above its floor; and the cash limit, which is often smaller than the credit limit. I also test an ATM (Automated Teller Machine) withdrawal that is reversed because no cash came out: principal, fee, and interest must all disappear.",
  },
  {
    id: 'mi-141',
    category: 'banking',
    question: "A customer pays less than the minimum, or pays late. How do you test the late fee and overdue interest?",
    answer:
      "I separate three things that people often mix: normal interest, the late payment fee, and the overdue rate. Example: the statement is 10,000,000, the minimum is five percent, so 500,000, and the customer pays 200,000. The unpaid minimum is 300,000. If the late fee is four percent with a floor of 100,000, four percent gives only 12,000, so the floor applies and the fee is 100,000. Normal interest still accrues from the transaction dates, and the overdue rate applies only to the balance and from the day the policy defines. I test payment on the due date, just before and just after the cut-off time, a due date on a weekend or holiday, a payment that covers the minimum in two parts, and a late payment that cures the overdue status. I also check that the fee is charged once per cycle, that rerunning the end-of-day job does not charge it twice, and that a blocked overdue card can still receive repayments.",
  },
  {
    id: 'mi-142',
    category: 'banking',
    question: "The card is already blocked. Which transactions must be declined, and which must still go through?",
    answer:
      "New spending must be declined; money that is already owed or coming back must still be processed. So I declare the expected result per transaction type. Purchases, ATM (Automated Teller Machine) withdrawals, e-commerce, saved-card and recurring payments are declined with the correct response code, no hold, and no fee. A purchase approved before the block but cleared after it must normally still post, because the merchant holds a valid authorization. A reversal must release the hold, a refund must credit the customer, and a repayment must reduce the debt. Interest and fees on the existing debt continue according to policy. Then I test by block type: a temporary block that the customer can lift, a lost or stolen block that cannot simply be reopened, an overdue block, and cancellation. The edge cases are timing ones: blocking while an authorization is in flight, the delay before the block reaches every channel, and a replaced card, where the old number must fail while the account history stays intact.",
  },

  // ——— Thanh toán, đặt chỗ & loyalty ———
  {
    id: 'mi-143',
    category: 'payment',
    question: "How do you test an online booking with card payment through Stripe, end to end?",
    answer:
      "I treat it as three records that must agree: the booking in our system, the payment in Stripe, and what the customer sees. I start from a state model: booking pending, paid, confirmed, cancelled, refunded, and for each transition I note which event causes it. In Stripe test mode I run the happy path, then declines, extra authentication, abandonment, and refund, using Stripe's test cards. For every case I check the same points: booking status, payment status and amount in the Stripe dashboard, the database record with the payment id, availability of the slot, the email, and any loyalty points. Amounts need care because Stripe uses the smallest currency unit, so 12.50 pounds is sent as 1250. The most important rule is that the booking is confirmed by the server from Stripe's result, never only because the browser reached the success page.",
  },
  {
    id: 'mi-144',
    category: 'payment',
    question: "How do you test failed payments?",
    answer:
      "I group failures by who caused them, because the correct behavior differs. Card failures: generic decline, insufficient funds, expired card, wrong security code; Stripe has a test card for each, for example 4000 0000 0000 0002 for a generic decline and 4000 0000 0000 9995 for insufficient funds. Authentication failures: the 3-D Secure (Three-Domain Secure) step fails, is cancelled, or is never finished. Technical failures: our server times out after Stripe has already accepted the payment, which is the dangerous one because the money may have moved. For all of them I expect no confirmed booking, no points, a clear message that does not expose internal details, and the ability to retry with another card without filling in the booking again. The held slot must be released after the defined time. After a retry succeeds there must be exactly one successful payment and one booking. For the timeout case, the system must look up the real payment result before it offers another payment.",
  },
  {
    id: 'mi-145',
    category: 'payment',
    question: "How do you test refunds — full, partial, and failed?",
    answer:
      "First I get the refund policy as a decision table: who cancels, how long before the activity, and what percentage comes back. Then I test at the time boundaries, including time zones and daylight saving, because one minute can change the refund amount. For money, I check that a full refund equals the amount paid, not the list price, when a discount or points were used; that several partial refunds never exceed the original payment; and that rounding does not leave a penny behind. For status, a refund is not instant: it can be pending and it can fail later, for example when the card account is closed, so the system must not tell the customer that the money has arrived when it was only requested. I also test side effects: the slot returns if policy says so, the provider's commission is adjusted, points are reversed, and the email states the right amount. Finally I test double refund attempts, such as an admin and a customer cancelling at the same moment, and a refund made directly in the Stripe dashboard, which our system must also pick up.",
  },
  {
    id: 'mi-146',
    category: 'payment',
    question: "A payment webhook arrives late or out of order. What can go wrong and how do you test it?",
    answer:
      "Stripe does not guarantee the order of events, and when our endpoint fails it retries later, for up to about three days in live mode. So the system must work when the customer is already on the success page but the webhook has not arrived. I expect a clear 'payment processing' state, not an error and not a request to pay again. To test it, I make the endpoint unavailable, pay, check what the customer sees, then bring the endpoint back and resend the event with the Stripe CLI (Command Line Interface) or the dashboard. The booking must become confirmed exactly once. Next I test order: a refund event processed before the payment success event must not end with a confirmed, paid booking. The hardest case is a success event arriving after the slot hold has expired and someone else has booked the slot. There is money but no place, so the requirement must say whether we refund automatically or offer another slot. If it does not say, that is a finding I raise before testing.",
  },
  {
    id: 'mi-147',
    category: 'payment',
    question: "The same webhook is delivered twice. How do you prove nothing is processed twice?",
    answer:
      "Duplicate delivery is normal behavior for Stripe, not an error, so the handler must be idempotent: processing the same event again changes nothing. I pay once, record the state, then resend the same event several times. After that I count rows, not screens: one booking confirmation, one payment record, one set of loyalty points, one email, one commission entry. Then I send two copies at the same moment, because a check like 'have I seen this event id?' can pass in both requests before either one is saved; a unique constraint in the database is what really protects us. I also test a failure in the middle: the booking is updated but points fail, so Stripe retries. The retry must complete the missing part without repeating the finished part. Finally I check security: a request with a missing or wrong signature must be rejected and must change nothing.",
  },
  {
    id: 'mi-148',
    category: 'payment',
    question: "The customer clicks Pay twice. How do you test that they are charged only once?",
    answer:
      "Disabling the button is good for usability, but it is not the protection, so I test the server as well. On the UI (User Interface) I double-click, press Enter and click together, use a slow network, refresh during payment, and go back and pay again. Then I open the same booking in two tabs, or on phone and web, and pay in both. After that I skip the screen and send two identical requests at the same time to the API (Application Programming Interface). The expected result is one successful payment in Stripe and one booking. On the technical side, Stripe supports idempotency keys: the same key returns the original result instead of creating a second charge. So I check that the key belongs to the payment attempt and stays the same on a network retry; if the code creates a new key on every click, the protection does not exist. The opposite mistake matters too: a customer who really wants a second booking must not be blocked as a duplicate.",
  },
  {
    id: 'mi-149',
    category: 'payment',
    question: "How do you test loyalty point calculation and rounding?",
    answer:
      "I start with questions, because rounding defects usually come from an unclear rule. Do we round down, up, or to the nearest? Per item or on the total? Before or after discount, tax, and fees? Do we earn points on the part that was paid with points? Suppose the rule is one point per pound, rounded down, and the basket has three items at 9.99. Per item the result is 27 points; on the total of 29.97 it is 29. Both look reasonable, so only the requirement can decide. I pick amounts around the boundary, such as 9.99, 10.00, and 10.01, amounts too small to earn a point, a multiplier campaign such as one and a half times, and a large value. Then I check that every place shows the same number: the preview at checkout, the confirmation, the email, the history, and the balance. I also verify in the database that the balance equals the sum of the ledger entries, because a balance that is stored separately can drift.",
  },
  {
    id: 'mi-150',
    category: 'payment',
    question: "A booking is cancelled or refunded. What should happen to the loyalty points?",
    answer:
      "There are two directions, and people often forget the second one: points earned from the booking are taken back, and points spent on the booking are returned. For a full cancellation both should be reversed completely. For a partial refund I need the rule. For example, a 100-pound booking earned 100 points and 30 pounds is refunded: I expect 30 points to be removed. With several partial refunds, the rounded parts must not add up to more than the points originally earned. I check that the reversal is a new ledger entry linked to the booking, not an edit or deletion of the old one, so the history can be explained to the customer. I test cancelling before the points become available, returned points whose original expiry date has already passed, and points earned at a campaign multiplier, which must be reversed at the same multiplier. And because refunds come through webhooks, I resend the refund event and confirm that points are taken back only once.",
  },
  {
    id: 'mi-151',
    category: 'payment',
    question: "Two customers try to book the last available place at the same time. How do you test it?",
    answer:
      "The rule I protect is simple: confirmed bookings never exceed capacity, and nobody pays for a place they do not get. I set capacity to one, take two accounts to the payment step, and pay at the same moment, first by hand and then with parallel API (Application Programming Interface) requests, because timing by hand rarely hits the race. Exactly one booking must succeed; the other customer gets a clear message and is not charged, or is refunded automatically if the payment already went through. Then I test the hold: when it starts, how long it lasts, what the second customer sees during it, and what happens when it expires while the first customer is still on the payment page. I also test a booking for several people when fewer places remain, a cancellation that releases a place, and a waiting list if there is one. At the end I count confirmed places in the database against capacity, because the screen can look correct while the data is oversold.",
  },
  {
    id: 'mi-152',
    category: 'payment',
    question: "You have one day to test the payment, booking, and loyalty flow before release. What do you test first?",
    answer:
      "I order by damage: wrong money first, wrong booking second, wrong points third, display last. In the morning I cover the money path: one successful payment, one decline with a retry, one authentication, a double click, a repeated webhook, and a full and a partial refund. For each I compare booking, Stripe, and the database. Next is the booking: the last available place, cancellation at the policy boundary, and an expired hold. Then points: earn, spend, and reverse on refund, with one rounding boundary. If time remains, I check emails, messages, and other devices. By midday I share status with the open risks, not only at the end of the day. In the final report I state what I tested, what I did not test, and my recommendation. I also ask for a safety net: monitoring for payments without a booking and for bookings without a payment, so that anything we missed is found within minutes rather than by a customer.",
  },
];

// Câu hỏi đào sâu cho các câu chính quan trọng nhất — phỏng vấn viên thường hỏi tiếp
// để kiểm tra chiều sâu thật, nên trả lời ngắn, cụ thể, bám ví dụ đã nêu ở câu chính.
const MOCK_FOLLOW_UPS: Record<string, { question: string; answer: string }[]> = {
  'mi-01': [
    {
      question: 'Which part of your experience is most relevant to this role?',
      answer:
        "The combination of API (Application Programming Interface) and database testing depth with end-to-end ownership. I verify behavior where data actually lives — transactions, balances, records — and I have owned the full testing cycle for a product, from requirement questions to release recommendation. That is exactly what a senior manual role needs.",
    },
    {
      question: 'You have worked in many domains. Is that a strength or a lack of focus?',
      answer:
        "A strength. Testing principles transfer; what changes is where the risk hides — money in banking, patient results in healthcare, legal records in government. Joining a new domain quickly and finding its risk areas is itself a senior skill, and my ISTQB (International Software Testing Qualifications Board) and business analysis training gave me a repeatable way to do it.",
    },
  ],
  'mi-02': [
    {
      question: "Why can't you grow where you are?",
      answer:
        "I have grown a lot there, and I am grateful for it. The limit is scope: I want official ownership of quality for a product area and a voice in test strategy, and the current structure does not offer that next step. I would rather move toward that scope than wait and stagnate.",
    },
    {
      question: 'What would make you stay in a role long term?',
      answer:
        "Real ownership, a team that treats quality as a shared responsibility, and room to keep growing — technically in automation and AI-assisted testing, and in influence. I am choosing carefully because I want to stay and build, not hop every year.",
    },
  ],
  'mi-10': [
    {
      question: 'How did you balance being both BA (Business Analyst) and tester? Is that not a conflict of interest?',
      answer:
        "It is a real risk: you can become blind to your own assumptions. I mitigated it with evidence outside my head — demos with stakeholders, acceptance discussions with end users, and defect data. The advantage outweighed it: requirements I analyzed were testable from the start, and user feedback reached testing immediately.",
    },
    {
      question: 'With no other tester, how did you decide what to test first?',
      answer:
        "By risk to citizens and to the agency: registration correctness and legal status data first, then core workflows, then reporting and cosmetics. I made coverage visible to stakeholders, so what was not covered was an agreed decision, never a surprise.",
    },
  ],
  'mi-13': [
    {
      question: 'How do you test API (Application Programming Interface) authentication and authorization?',
      answer:
        "I test missing, expired, and tampered tokens; role boundaries — a normal user token must not reach admin endpoints; and object-level access, changing an ID in the request to reach another user's data. Negative authorization tests find the defects that matter most, because the happy path rarely reveals them.",
    },
    {
      question: 'What do you do when the API (Application Programming Interface) documentation is wrong or missing?',
      answer:
        "I probe the API exploratorily to discover actual behavior, then confirm intent with developers — the gap between documentation and behavior is itself a defect worth logging. I record the verified contract in my test collection so the team has one source of truth until the documentation is fixed.",
    },
  ],
  'mi-15': [
    {
      question: 'How do you maintain automated tests so they do not become a burden?',
      answer:
        "Stable selectors, independent test data, and tests that assert business outcomes rather than implementation details. I review the suite regularly, remove duplicates and low-value checks, and treat flaky tests as defects to fix or quarantine immediately. Automation that nobody trusts is worse than no automation.",
    },
    {
      question: 'What percentage of your testing is automated?',
      answer:
        "I do not chase a percentage, because it measures activity, not risk reduction. My core is manual, API (Application Programming Interface), and database testing; automation covers stable regression flows — API collections, Playwright for web, Maestro for mobile. The right measure is regression time saved and defects caught early, and both keep improving.",
    },
  ],
  'mi-17': [
    {
      question: 'Give an example where AI output was wrong. How did you catch it?',
      answer:
        "AI can draft a test case that looks perfect but expects the wrong business result — for example, assuming a fee or a status transition our rules do not have. I catch those because I verify expected results against requirements and domain rules before anything enters the suite. AI drafts, I decide; that rule has protected quality more than once.",
    },
    {
      question: 'Do you worry AI will replace manual testers?',
      answer:
        "No. AI is strong at generating variations and first drafts; it is weak at judgment — knowing which risk matters, what the business rule should be, and when evidence is sufficient to release. Those are senior tester skills. AI makes a good tester faster; it does not replace the accountability.",
    },
  ],
  'mi-21': [
    {
      question: 'How did you convince the team it was critical?',
      answer:
        "With data, not adjectives. I showed before-and-after records: balances that did not equal the sum of their transactions, traced to a specific transaction type. Once the team saw money data silently wrong, prioritization was easy. Evidence ends arguments.",
    },
    {
      question: 'What did you change afterward so it would not recur?',
      answer:
        "The reconciliation queries became a standing release routine, and data-integrity checks joined regression permanently. A defect found once should become a check that runs forever — that is how testing compounds instead of repeating itself.",
    },
  ],
  'mi-27': [
    {
      question: 'Give an example of influencing quality early.',
      answer:
        "In refinement I question acceptance criteria and bring edge cases from the data side — duplicate submissions, invalid state transitions, reconciliation needs — before code exists. On the government portal, wearing the BA (Business Analyst) hat meant requirements were testable from the start. Every ambiguity removed in a meeting is a defect that never gets built.",
    },
    {
      question: 'How do you influence without formal authority?',
      answer:
        "With evidence and options, in business language. I do not say 'testing needs more time'; I say 'these three risks remain, here is what each could cost, and here are the options.' People follow clarity about consequences far more than job titles.",
    },
  ],
  'mi-32': [
    {
      question: 'How do you decide which regression tests to remove?',
      answer:
        "Candidates are tests that never fail, duplicate other coverage, or protect low-risk areas that no longer change. I review removals with the team and never prune money, data, or legal-record paths just to save time. The goal is a suite that is fast because it is focused, not because it is thin.",
    },
    {
      question: 'How long should regression take?',
      answer:
        "Layered: a smoke set in minutes to accept a build, and full regression inside the release window without blocking the team for days. If full regression takes too long, that is a signal to automate the stable core and prune — not to skip it under pressure.",
    },
  ],
  'mi-36': [
    {
      question: 'What if management still insists on releasing everything on time?',
      answer:
        "Then I make the risk explicit and documented: what was not tested, what could break, and my recommendation on record. If the business accepts that risk with open eyes, I support the release professionally — including production verification and a rollback plan. My job is informed decisions, not vetoes.",
    },
    {
      question: 'How do you decide what to cut first?',
      answer:
        "By risk: user impact, money or data involvement, size of the change, and defect history of the area. Cosmetic and low-traffic areas are cut before core flows. I state the cut list openly so stakeholders see exactly what protection they are giving up.",
    },
  ],
  'mi-38': [
    {
      question: 'How do you run a root cause analysis without blame?',
      answer:
        "We reconstruct the timeline and ask what in the process allowed the defect through: unclear requirement, missing test design, environment gap, or a path nobody considered. The focus stays on the system, not the person — blame makes people hide the next defect, and hidden defects are the expensive ones.",
    },
    {
      question: 'How do you know your improvement actually worked?',
      answer:
        "I watch defect leakage and recurrence: does the same class of defect escape again? Improvements become regression cases, charters, or checklists, and I review leakage trends per release. If the trend does not move, the improvement was theater and we try something else.",
    },
  ],
  'mi-48': [
    {
      question: 'What if your estimate is challenged as too high?',
      answer:
        "I show the breakdown — design, data, execution, regression, retest — and the assumptions behind it. Then I offer honest options: reduce scope, accept named risks, or add resource. What I do not do is silently compress the number and let quality absorb the difference invisibly.",
    },
    {
      question: 'How accurate are your estimates usually?',
      answer:
        "They start as ranges and narrow as requirements clarify, which is the honest pattern. I compare estimates with actuals after releases, especially where defects and retest consumed time, so the next estimate is calibrated by evidence rather than optimism.",
    },
  ],
  'mi-49': [
    {
      question: 'Have you ever refused to sign off a release?',
      answer:
        "I have given clear no-go recommendations when evidence showed unacceptable risk — for example, data-integrity defects in money flows — always with options and the cost of each. Sign-off is a professional statement; if I cannot defend it with evidence, I do not sign, and the risk decision moves to the business with documentation.",
    },
    {
      question: 'What if the release goes ahead and fails?',
      answer:
        "Then I support the incident fully — reproduction, hotfix verification, regression — and afterward we review the decision with the documented risks on the table. The point of documentation is learning, not I-told-you-so. Teams that review honestly make better release decisions next time.",
    },
  ],
  'mi-55': [
    {
      question: 'How exactly are you improving that weakness?',
      answer:
        "Two ways. On raising risks earlier: I now flag quality risks in refinement and status reports as soon as I see them, even when it is uncomfortable. On automation depth: I practice with Playwright and Maestro on real flows and keep expanding what I automate, while my manual, API (Application Programming Interface), and database depth remains the core strength.",
    },
    {
      question: 'Is a manual background a weakness for a senior role?',
      answer:
        "No — it is the foundation. Senior quality work is risk judgment, test design, and evidence; automation is one delivery mechanism for checks. I bring deep manual craft plus growing automation, which is a stronger combination than scripts without testing thinking behind them.",
    },
  ],
  'mi-66': [
    {
      question: 'What is your current salary?',
      answer:
        "I would rather anchor on the value and scope of this role and the market range for it, since packages differ in structure between companies. If you share your budgeted range, I will tell you honestly whether we are aligned — that saves us both time.",
    },
    {
      question: 'Is your expectation flexible?',
      answer:
        "Within reason, yes — I weigh the total package, the ownership scope, and growth opportunities, not only base salary. For the right role I am pragmatic, as long as the overall package is fair for a senior position.",
    },
  ],
  'mi-67': [
    {
      question: 'How do you assess likelihood and impact in practice?',
      answer:
        "Likelihood from evidence: change size, code complexity, defect history of the area, and how new the integration is. Impact from the business: users affected, money or data at stake, legal exposure, and whether failure is reversible. I score them simply — high, medium, low — because false precision helps nobody; the ranking is what drives where testing depth goes.",
    },
    {
      question: 'Who decides the risks with you?',
      answer:
        "It is shared. I bring defect and change evidence and the testing view; the product owner brings business impact; developers bring technical fragility. We agree the top risks together, so coverage decisions are owned by the team — and if a high risk goes untested, that is a documented business decision, not a QA (Quality Assurance) oversight.",
    },
  ],
  'mi-123': [
    {
      question: "Why do customers get surprised by interest after paying the minimum?",
      answer:
        "Because paying the minimum avoids the late fee but not the interest: the grace period is lost, so interest is charged from the original transaction dates on the real daily balance, and new purchases in the next cycle also accrue immediately until a statement is paid in full again. A good statement and a good support answer must make that visible, and I test that the projected interest figure reflects it before the customer is billed.",
    },
  ],
  'mi-126': [
    {
      question: "What is the most common installment defect you look for?",
      answer:
        "Double counting: the original purchase billing in full on the statement while the first installment also bills, or the available limit staying reduced by the full amount after installments are paid. Both come from the conversion not cleanly replacing the original receivable with the installment schedule, so my first checks after conversion are always statement content and available limit.",
    },
  ],
  'mi-129': [
    {
      question: "How do you debug a rejected ISO 8583 message?",
      answer:
        "I compare the raw message field by field against a known-good one for the same transaction type: MTI (Message Type Indicator) first, then the bitmap against the elements actually present, then each element's length and format — fixed or variable length, numeric or alphanumeric, currency exponent in the amount. Then I check the response code and the host logs for which validation failed. Nine times out of ten it is a length prefix, a missing mandatory element for that processing code, or a value outside the agreed code list.",
    },
  ],
  'mi-132': [
    {
      question: "How do you keep simulator tests trustworthy?",
      answer:
        "I validate the simulator itself against known-good messages first, keep templates under version control with the test cases, and always assert the platform-side result, not only the response code. If the simulator and the host disagree, the raw message log is the evidence — I keep it attached to any defect so developers see exact bytes, not my summary of them.",
    },
  ],
  'mi-139': [
    {
      question: "What if the customer pays everything except one unit of currency?",
      answer:
        "By a strict reading the statement is not fully paid, so the grace is lost and interest applies to the original balance. Many issuers configure a small tolerance for this. I test just below, at, and just above that tolerance, and if the policy does not mention one, I raise it as a question instead of assuming.",
    },
  ],
  'mi-142': [
    {
      question: "A merchant sends a clearing record after the card was cancelled. Is posting it a defect?",
      answer:
        "Not by itself. If a valid authorization existed before cancellation, the issuer normally has to settle it. It becomes a defect if the amount does not match the authorization beyond what the rules allow, if there was no authorization and no exception was raised, or if the customer cannot see or dispute it.",
    },
  ],
  'mi-143': [
    {
      question: "What happens if the customer closes the browser right after paying?",
      answer:
        "The booking must still be confirmed, because the webhook reaches our server without the browser. I test it by closing the tab just after confirming the payment, then checking that the booking, email, and slot are correct, and that reopening the app shows the confirmed booking instead of asking for payment again.",
    },
  ],
  'mi-146': [
    {
      question: "Should the system confirm the booking from the success page instead, to avoid the delay?",
      answer:
        "Not from the page alone, because a customer can open that URL without paying. A safe option is for the server to ask Stripe for the payment status when the page loads, and to keep the webhook as well. Then both paths may run, so I test that together they confirm the booking only once.",
    },
  ],
  'mi-150': [
    {
      question: "The customer has already spent the points that must be taken back. What do you expect?",
      answer:
        "That is a business decision: allow a negative balance, take only what is left, or deduct the value from the refund. I ask the product owner to choose, then test it, including what a negative balance does to the next earning and to redemption. If nobody decided, it is also an abuse risk: book, earn, spend the points, then cancel.",
    },
  ],
};

for (const item of MOCK_ITEMS) {
  const followUps = MOCK_FOLLOW_UPS[item.id];
  if (followUps) item.followUps = followUps;
}

// Bản 30 giây cho từng câu: ý chính + một bằng chứng + câu chốt, để luyện nói nhanh.
const MOCK_SHORT: Record<string, string> = {
  'mi-01':
    "I'm a software tester with almost five years across banking, insurance, healthcare, government, and e-commerce, now testing a family-activity marketplace. I'm ISTQB (International Software Testing Qualifications Board) Advanced certified in three tracks and hold a CCBA (Certification of Capability in Business Analysis), so I combine deep API (Application Programming Interface) and database testing with strong requirement analysis. Recently I've added Playwright, Maestro, and AI-assisted testing. I'm looking for a Senior Tester role where I own quality for a product area.",
  'mi-02':
    "I've already been doing senior-level work — owning all testing phases for a government portal and acting as BA (Business Analyst). Now I want that ownership to be official: influencing test strategy and being the quality voice in planning, while growing further in automation and AI-assisted testing.",
  'mi-03':
    'Three strengths: requirement analysis — I find ambiguities before development starts; API (Application Programming Interface) and database testing with Postman, SoapUI, and SQL (Structured Query Language), catching defects UI (User Interface) testing misses; and fast adoption of new tools, from automation courses to Playwright, Maestro, and AI in daily work.',
  'mi-04':
    'My three ISTQB (International Software Testing Qualifications Board) Advanced certifications structure how I work: Test Analyst sharpened my test design techniques, Technical strengthened API (Application Programming Interface), database, and non-functional testing, and Test Manager changed how I plan — risk-based prioritization, entry and exit criteria, honest reporting.',
  'mi-27':
    "A mid-level tester executes testing well; a senior owns the quality outcome. That means thinking in risk, influencing requirements early, and giving stakeholders a clear release recommendation with honest risks. I've already worked that way, owning all testing phases for a government portal.",
  'mi-28':
    "Automation checks what we already expect, fast and repeatedly. Manual testing finds what nobody expected — confusing flows, contradictory rules, undesigned states. As a senior I design the strategy: what to explore by hand, what to automate, what to verify at API (Application Programming Interface) and data layers. I use Playwright and Maestro myself; it's one toolbox, not a replacement.",
  'mi-55':
    "Earlier I raised risks later than I should; now I flag them in refinement and status reports as soon as I see them. I'm also still deepening automation with Playwright and Maestro — my core depth is manual, API (Application Programming Interface), and database testing, and I'd rather be honest about that curve than oversell it.",
  'mi-56':
    'Three habits: structured learning — three ISTQB (International Software Testing Qualifications Board) Advanced certifications, a CCBA (Certification of Capability in Business Analysis), automation courses; building — I maintain a personal science platform, which keeps me close to how software is really built; and experimenting with AI in daily testing, always reviewing its output.',
  'mi-68':
    'First 30 days: learn the product, domain, and where defects concentrate, while testing real work. By 60: own testing for my area — design, regression, triage, trusted quality reporting. By 90: bring improvements — highest-value automation, process gaps closed, an agreed test approach.',
  'mi-78':
    "Not by bug count. I measure outcomes: defects escaping from areas I own, risks surfaced early, stakeholder trust in my release assessments, and regression getting faster and more reliable. A senior's effectiveness shows in the product's quality trend and the team's habits.",
  'mi-05':
    'On a core card banking system, I tested card issuance and transaction processing mainly at API (Application Programming Interface) and database layers — Postman and SoapUI for requests, SQL (Structured Query Language) to verify balances, records, and statuses. In card systems the UI (User Interface) can look fine while data is wrong, so verifying transaction records was critical.',
  'mi-06':
    'On an automotive finance and insurance platform, new dealers and products integrated continuously. I tested the integration APIs (Application Programming Interfaces) and did basic performance checks, watching response times as dealers onboarded and reporting slow endpoints. It was not a full load test; I am learning JMeter now to do that properly. It taught me that a feature that works for one dealer but degrades with fifty is not really working.',
  'mi-07':
    'For an ERP (Enterprise Resource Planning) wallet module handling company money, I designed SQL (Structured Query Language) reconciliation checks: balances must equal transaction sums, every debit needs its matching credit, no orphan records. Mismatches were investigated with developers and prioritized by financial impact.',
  'mi-08':
    'I tested an upgrade of a 20-year-old hematology and urine analyzer system to cloud. With legacy systems, old behavior is the specification, so regression was critical: new features tested functionally, existing workflows verified to behave exactly as before, with careful test evidence because correctness affects patient results.',
  'mi-09':
    "On e-commerce middleware microservices, isolation testing verified each service's API (Application Programming Interface) alone, often with stubs; integration testing verified real conversations — an order must create the right warehouse reservation and shipping request. Most serious defects appeared at integration level: field mismatches and timeout handling.",
  'mi-10':
    'I owned all testing for a government portal registering travel-ban and entry-restriction cases — planning, design, execution, reporting — while also acting as BA (Business Analyst) with end users. I ran stakeholder demos, wrote user manuals, and supported users after release. Testing starts at the requirement, not the test case.',
  'mi-11':
    'I test a two-sided marketplace — parent app, vendor dashboard, admin portal — where booking data must stay consistent across three clients. I use Claude across the lifecycle for requirement analysis, test cases, and defect drafts, but I review everything: AI drafts, I decide.',
  'mi-12':
    'I build a multilingual science encyclopedia with Next.js and Supabase, deployed on Vercel, using AI-assisted development. Building software myself made me a better tester — I understand code paths and failure modes behind the UI (User Interface), and it keeps my technical skills current.',
  'mi-29':
    "Being trusted to own quality end to end for a government system where data errors affect people's right to travel — testing, business analysis, stakeholder demos, user manuals. Stakeholders relied on my quality assessment for release decisions. Three ISTQB (International Software Testing Qualifications Board) Advanced certifications reflect how seriously I take the craft.",
  'mi-57':
    'On the ERP (Enterprise Resource Planning) project, after reconciliation queries exposed silent wallet mismatches, I made those checks a standing release routine and part of regression. Generally I improve where pain repeats: smoke criteria before builds reach QA (Quality Assurance), defect evidence standards, pruning regression so it stays trusted.',
  'mi-58':
    'Closely and early. With my CCBA (Certification of Capability in Business Analysis) background I review requirements for ambiguity and untestable statements before development, bring data-side edge cases, and report quality risks in business terms. Having been both tester and BA (Business Analyst), I know most expensive defects are born as requirement misunderstandings.',
  'mi-13':
    'I start from Swagger and requirements, then layer tests: happy paths, negative cases, boundary values. I check status codes, response structure, and business data, then verify effects in the database with SQL (Structured Query Language). Postman for exploration and collections, SoapUI for SOAP (Simple Object Access Protocol) services.',
  'mi-14':
    'Three things: verifying UI (User Interface) and API (Application Programming Interface) operations wrote correct data, checking integrity rules and reconciliation between tables, and validating reports against raw data. I write SQL (Structured Query Language) with joins and aggregations, and test edge cases like duplicate submissions never creating duplicate records.',
  'mi-15':
    "Stable, repetitive, high-value checks first: smoke tests, core regression, API (Application Programming Interface) scenarios run every release. Not features changing daily or one-off checks. I use Playwright for web and Maestro for mobile. Automation must measurably reduce regression burden, otherwise it's just code to maintain.",
  'mi-16':
    'I test core booking flows on real devices, under slow networks and interruptions — calls, backgrounding mid-booking. Most importantly, consistency across clients: an app booking must appear correctly in vendor dashboard and admin portal. Maestro covers regression of main flows.',
  'mi-17':
    "I use Claude for test ideas, draft cases, data variations, and defect patterns — real speed gains. The risks are accuracy and complacency: AI sounds confident and can still be wrong, and it doesn't know our business rules. I review every artifact; AI never marks anything passed.",
  'mi-18':
    'Functional and regression everywhere; API (Application Programming Interface) and integration on banking, insurance, microservices; database testing with SQL (Structured Query Language) on banking and ERP (Enterprise Resource Planning); basic performance checks during integrations; UAT (User Acceptance Testing) support on the government portal. I choose the mix by risk — money and data flows get the deepest checks.',
  'mi-30':
    'I match technique to requirement shape: equivalence partitioning and boundaries for inputs and calculations, decision tables for combined business rules, state transition for lifecycles like card or booking statuses, use-case scenarios end to end, plus error guessing from domain experience.',
  'mi-31':
    'Chartered, time-boxed sessions with a clear mission — for example, booking cancellation across app, dashboard, and admin. I follow discovered risks, take notes, and turn findings into defects or scripted cases. Scripted tests confirm the known; exploration discovers the unknown.',
  'mi-32':
    'Selected by risk: core flows, money and data paths, previously broken areas, frequently changed modules. Layered — fast smoke first, then full regression. I prune obsolete and duplicate cases, and automate the stable core so manual effort goes to new and risky areas.',
  'mi-33':
    "I prepare data for every role and state — parent, provider, admin; bookings in each status — using SQL (Structured Query Language) to set up precise states and boundary values. Never real production data, especially banking and healthcare. Data must be repeatable so tests don't fail from yesterday's run.",
  'mi-34':
    'I map requirements to test cases and review gaps with the product owner, so uncovered requirements are explicit risk decisions. But I measure coverage by risk, not just percentage, and track defect leakage to see where my coverage model is wrong.',
  'mi-35':
    'Usability, compatibility across browsers and devices, performance on key endpoints, accessibility basics. For security at manual level: authentication and session timeout, role-based access — changing a URL (Uniform Resource Locator) or ID must not reach admin functions — input validation, and no sensitive data exposed in API (Application Programming Interface) responses.',
  'mi-59':
    'Money flows get my deepest testing: duplicate submission must never create two transactions, partial failure must not deduct without a record, boundary amounts, every status transition — then database reconciliation: balances equal transaction sums, debits match credits. The UI (User Interface) can lie politely; data tells the truth.',
  'mi-60':
    'A report a developer can reproduce and judge without asking me anything: clear title, exact steps, expected versus actual, environment, data, role, and evidence — screenshots, requests, database records. Plus severity and business impact. Precise reports get fixed faster and argued about less.',
  'mi-61':
    'I separate what I can prove now from what needs the real partner. With stubs I verify our side: request format, error codes, timeouts, malformed responses, retries, and the contract itself. When the partner is available, a focused end-to-end pass plus reconciliation. I always state what was verified against the real system.',
  'mi-62':
    'Metrics that drive decisions: defect leakage and root causes, open defects by severity and age, risk-weighted coverage, regression pass rate and duration, blocked time. I avoid vanity metrics — pass percentage alone can look green while real risk grows.',
  'mi-67':
    'I allocate testing depth by risk — likelihood times damage — instead of spreading effort evenly. On the ERP (Enterprise Resource Planning) wallet, data integrity was the top risk: silent, financial, hard to reverse. So I built SQL (Structured Query Language) reconciliation checks that found mismatches the UI (User Interface) never showed, and fixes were prioritized by financial impact. Risk decides where my hours go.',
  'mi-69':
    'Strategy is the long-term approach: risk thinking, test levels, automation direction, entry and exit criteria, quality reporting. A plan applies it to one release: scope, schedule, resources, data, environments. Teams suffer with plans but no strategy, or strategy never turned into a plan. A senior connects both.',
  'mi-70':
    'Entry: requirements reviewed, environment and data ready, build passes smoke on core flows. Exit: planned tests executed, no open critical or high defects without documented risk acceptance, regression passed, high-risk coverage complete. Criteria stop quality being negotiated under deadline pressure.',
  'mi-71':
    "I read requirements for what's missing: ambiguous words, unstated rules, missing error handling, untestable acceptance criteria — and check consistency across documents, screens, and API (Application Programming Interface) contracts. Questions raised in refinement are defects that never get coded. It's the highest-return testing I do.",
  'mi-72':
    'Relevance first: exact, partial, synonyms, Vietnamese with and without diacritics, typos, helpful empty results. Then filters, sorting, pagination, performance, edge inputs and injection attempts. Consistency too: new items become searchable, deleted ones disappear. And usability: can a parent find a class near home in a minute?',
  'mi-73':
    'Reconciliation at scale: record counts source versus target, field mapping samples — dates, statuses, amounts, encoding — relationships intact, no orphans. Edge data deliberately: nulls, duplicates, ancient records. On the healthcare cloud upgrade, comparing old and new outputs on identical inputs was central. Migration is done when data proves it.',
  'mi-74':
    'The pipeline is quality gates: fast smoke and API (Application Programming Interface) contract checks every commit, fuller regression before release, results visible to everyone. My role is deciding which checks belong in which gate and keeping suites trustworthy — a pipeline everyone ignores is worse than none.',
  'mi-79':
    'Postman and SoapUI for APIs (Application Programming Interfaces), Swagger for documentation; SQL Server, Oracle, and DBeaver for databases; Jira and Redmine for defects, Confluence for docs; Playwright for web automation, Maestro for mobile; Claude as AI assistant with my review. Tools change — testing thinking transfers.',
  'mi-80':
    'Severity is technical impact; priority is business urgency. A crash in a monthly admin report is high severity, lower priority. A wrong homepage logo is low severity, high priority — every customer sees it. In triage I assess severity from evidence and help set priority by user and business impact.',
  'mi-81':
    'Beyond valid and invalid credentials: lockout after repeated failures, session timeout, logout invalidating sessions, password-reset token expiry and single use, role access after login, remember-me, concurrent sessions, and error messages that help users without helping attackers. Authentication guards sensitive data, so I test it like a front door.',
  'mi-82':
    "Boundaries first: max size, zero-byte, disguised file types — an executable renamed as image must be rejected — long filenames. Then progress, cancel, retry, network drops, duplicates. Finally verify the stored file, metadata, and permissions so users can't fetch others' files by guessing URLs (Uniform Resource Locator).",
  'mi-83':
    "Right event, right person, exactly once — duplicates and missing notifications are the classic failures. Content correctness and deep links, opt-out and quiet hours respected, graceful behavior offline or app killed. On a marketplace, confirmations to parent and provider must match the booking's real state.",
  'mi-84':
    "You can't assert exact answers, so test properties and boundaries: on-topic, safe refusals, never inventing prices, policies, or personal data. Representative and adversarial prompt sets, judged by pass rates over repeated runs. Low confidence must fall back safely, and logging, permissions, and data access are verified deterministically.",
  'mi-19':
    'Clear reports with evidence and severity, tracked in Jira or Redmine through triage, fix, retest, and regression around the fix. Triage prioritizes by user and business impact. I watch defect trends per module — clusters usually signal design problems, not individual mistakes.',
  'mi-20':
    'I make it an evidence discussion: reproduce live, show the requirement or business rule, show the data. Most disagreements are unclear requirements, which we clarify and document. If it persists, I escalate with risk in business terms — the defect stays visible, never quietly deleted.',
  'mi-21':
    'Reconciliation queries showed wallet balances not matching transaction sums while the UI (User Interface) looked normal — silent, data-level, nobody had reported it. I traced it to a specific transaction type and proved it with before-and-after SQL (Structured Query Language). The most dangerous defects are the silent ones.',
  'mi-22':
    "I list questions and assumptions explicitly and review them with the BA (Business Analyst) or product owner before writing test cases. If answers are delayed, I test what's clear and explore the ambiguous areas, raising clarifications as I go. I never silently guess expected results — a wrong guess becomes a false pass.",
  'mi-23':
    'I review requirements and raise questions before estimation, design cases while development progresses, prepare data and environments early, and agree entry criteria like smoke passing. During execution I report progress and risks continuously, ending with a clear quality summary and release recommendation.',
  'mi-24':
    "Reports focus on decisions: what's tested and passed, what's blocked and why, open defects by severity, remaining risks for the date — in plain business language. If a release is at risk, I say it early and bring options, like which scope to cut with least risk.",
  'mi-36':
    'Prioritize by risk immediately: core flows, changed areas, money and data paths first. Then communicate honestly — tested, not tested, what could break — with options: reduce scope, delay, or release with named risks. I never silently skip testing and report green.',
  'mi-37':
    'Evidence first: reproduction, affected users, data impact, workaround. Then inform the product owner with options — fix and regression with estimate, disable the feature, or release with workaround and hotfix plan — plus my clear recommendation. If it corrupts money or personal data, my recommendation is no-go.',
  'mi-38':
    'Own my part, verify the hotfix and regression, then root cause analysis: requirement gap, design gap, environment difference, or unconsidered path? Each answer improves something — a regression case, a charter, better data. I track defect leakage; patterns mean my coverage model needs changing.',
  'mi-39':
    'QA (Quality Assurance) starts at refinement, not sprint end: questioning acceptance criteria, surfacing edge cases, estimating testing effort. During the sprint I test stories as they complete and keep regression sustainable. Definition of Done includes tested, with evidence. Finding a misunderstanding in refinement is cheaper than in production.',
  'mi-40':
    'Report with evidence — logs, steps, frequency — separating environment problems from product defects. While blocked, I continue test design, data preparation, API (Application Programming Interface) checks, and unaffected areas, and escalate blocked hours early. Long term, I push for a smoke gate before builds reach QA (Quality Assurance).',
  'mi-41':
    "Specific, constructive review of test cases and defect reports — not just what to change, but the risk behind it. Pairing on exploratory sessions, sharing domain knowledge and checklists so quality doesn't depend on one person's memory. A senior who hoards knowledge is a bottleneck; one who multiplies the team is an asset.",
  'mi-43':
    "I treat it as a data problem: check build version, environment, test data, role, exact steps, and share evidence — video, request and response, database state. If it still won't reproduce, we pair live on both environments. Intermittent bugs are still bugs; my job is making them happen on demand.",
  'mi-44':
    'Learn the product as a user, ask developers and support where it breaks, read tickets and defect history. Build a risk map: money, data, and legal flows get documented cases first, the rest exploratory charters. Within early releases: smoke suite, regression core, defect process, trusted reporting.',
  'mi-45':
    'Impact analysis first: what changed, which behavior and test cases it touches, what new risks appear. Update cases, add change coverage, define regression scope, then state the testing cost plainly — date moves, scope shrinks, or named risk is accepted. I price changes honestly instead of silently absorbing them.',
  'mi-46':
    "I've lived it — sole tester and BA (Business Analyst) on the government portal. Ruthless risk prioritization and visible coverage: stakeholders see what's tested, explored, or not covered. Lean regression core, developers' unit checks, strong quality gates. And say early when workload exceeds one person.",
  'mi-47':
    'I bring it back to impact: users affected, money or data at risk, reversibility, release dependencies — and state testing capacity honestly. Stakeholders rank against each other with trade-offs visible, instead of each ranking against me. If everything is priority one, nothing is.',
  'mi-48':
    'Ranges with stated assumptions, never one confident number built on fog. I break down review, design, data and environment preparation, execution, regression, and retest — the parts people forget. Based on similar features and risk, narrowing as requirements clarify.',
  'mi-49':
    "I present facts: tested, not tested, open defects by severity, specific release risks in business language — with options and my clear recommendation. If the business releases anyway, risk acceptance is documented with their name. I never mark testing passed when it wasn't; my signature must mean something.",
  'mi-50':
    'Triage with users: real defects, requirement misunderstandings, or training and data problems — each has a different owner. Then ask why our testing missed what users caught; usually realistic data or workflows we never simulated. Those scenarios join our test design so UAT (User Acceptance Testing) stops being where reality first appears.',
  'mi-51':
    'Clustering is a signal, not bad luck. I find the pattern — one rule, one integration, unclear requirements — deepen testing there, and raise it in triage as a quality risk. Sometimes refactoring the module is the answer, and defect data is the evidence that convinces management.',
  'mi-52':
    'With our own numbers: manual regression time per release, feedback delay, escaped-defect cost. Then a small measurable start — automate smoke or the most painful flows — and report time saved after two releases. Management funds proven returns; I make the return visible and the first step low-risk.',
  'mi-53':
    'Disagree with data, in private first: risk, evidence, recommendation. Managers see constraints I may not, so I listen before insisting. If the decision goes the other way, I execute professionally with accepted risk documented. Candor upward, loyalty after the call.',
  'mi-54':
    "Checklist discipline: smoke core flows with a test account, flag behavior for enabled and disabled users, verify created data directly, watch logs and error rates during rollout, confirm rollback works before it's needed. Production verification is the last safety net, not a substitute for pre-release testing.",
  'mi-63':
    'QA (Quality Assurance) becomes a fast, calm verification partner: reproduce to confirm scope, identify affected users and data, verify hotfix or rollback with regression around it, keep evidence and timeline. Afterward the incident becomes test design — a case, a charter, a monitoring check.',
  'mi-64':
    'Privately and specifically: review missed defects together, find the pattern — design, domain knowledge, rushing, unasked questions — then fix the cause with pairing, case reviews, checklists, gradually increasing ownership. Clear expectations with follow-up. Kindness without standards helps neither the person nor the product.',
  'mi-75':
    'Flaky tests are defects in the test system. Classify the cause — timing, data, environment, or a real intermittent product bug — quarantine, fix root cause, then restore. Never re-run until green; that trains everyone to ignore failures, including real ones.',
  'mi-76':
    "I separate signal from tone and check the evidence — often they're right about a gap I can close. I ask what they needed and adjust: better evidence, earlier warnings, deeper coverage. Where I disagree, I explain with data, calmly. A tester who can't receive feedback can't credibly give it.",
  'mi-85':
    'Remote work raises the price of ambiguity, so I write things down: reproducible defect reports, plain-language risk status, recorded decisions. I overlap hours for triage and refinement, use async updates for status, and demo findings proactively. Clear evidence, early signals, no surprises.',
  'mi-25':
    "A rare combination: deep manual craft across five domains, strong API (Application Programming Interface) and database testing, three ISTQB (International Software Testing Qualifications Board) Advanced certifications plus business analysis, and current automation and AI-assisted testing. I've owned a full testing cycle and tested core banking transactions. I can own a product area's quality from the first month.",
  'mi-26':
    "How is the QA (Quality Assurance) team structured, and what would this role own in three months? What does your automation and CI (Continuous Integration) setup look like, and where should it go? What's the biggest quality challenge right now? These show I'm already thinking like an owner.",
  'mi-42':
    'Owning quality strategy for a product area — test approach, mentoring, trusted release decisions — while deepening Playwright, Maestro, and AI-assisted testing alongside manual craft. My ISTQB (International Software Testing Qualifications Board) Test Manager direction points the same way. I want the scope where senior ownership is the job.',
  'mi-65':
    "I look for a product where quality matters to users, a team treating QA (Quality Assurance) as a planning partner, and room to grow toward owning quality strategy. From your product and this role's description, all three seem present. I'm choosing carefully — I want to stay and build, not hop.",
  'mi-66':
    "I've researched the market range for a Senior Tester with my experience and certifications, and I'm looking for a package in line with that range and this role's ownership scope. I weigh the total package and I'm flexible within reason for the right role.",
  'mi-77':
    'That I can be trusted with ownership — I was given full testing and BA (Business Analyst) responsibility on a government product, including demos and user support, because my assessments were honest and reporting clear. I raise risks early and keep growing: certifications, automation, AI-assisted testing.',
  'mi-86':
    'My Arabic degree gave me precise communication and comfort with complex rule systems. I trained formally in testing and automation, then proved commitment with five years of practice, three ISTQB (International Software Testing Qualifications Board) Advanced certifications, and a CCBA (Certification of Capability in Business Analysis). Language taught me small differences change meaning; in software, small differences change behavior — finding them is my job.',
  'mi-87':
    'Each move added a domain and responsibility: e-commerce, then banking, insurance, ERP (Enterprise Resource Planning), and healthcare for over two years, then owning testing and BA (Business Analyst) for a government portal, now a marketplace. I move when learning flattens and scope grows — from executing tests to owning quality end to end. Now I want a senior role to stay and build in.',
  'mi-88':
    'Early on I trusted the UI (User Interface) too much: screens looked correct, so I moved on. Wallet reconciliation exposed that — balances looked plausible while data was wrong, and only SQL (Structured Query Language) checks revealed it. I changed how I test money and data flows permanently. Failures that change your system are tuition; failures you hide are debt.',
  'mi-89':
    'I test a large internal B2B (Business-to-Business) platform built over thirteen sprints: identity, operations and permissions, a marketplace for products, quotations and orders, contract lifecycle, project management with formulas, and a wallet with an internal token. I verify data consistency as it flows from order to contract to wallet.',
  'mi-90':
    'Sprint by sprint I analyse scope, design and execute functional and regression tests, support UAT (User Acceptance Testing), and report quality status and release risk. With many modules, impact analysis is a big part of my job — a contract change means checking orders and wallet flows too.',
  'mi-91':
    'I test listing, quotation, and order as one journey: visibility rules per unit, approval of listing and edits, quotation acceptance and rejection, order creation carrying exactly the agreed price, plus negative paths like double acceptance. Data behind the screens is verified, not just the screens.',
  'mi-92':
    'Templates, creation requests, review and approval, signed-file upload and download, versioning, and liquidation. I focus on state transitions — no editing under review, no payment after liquidation — permissions per step, and file handling: correct version, appendices never replacing the main contract.',
  'mi-93':
    'I build a role-versus-function-and-data-scope matrix and test both directions, in the UI (User Interface) and at the API (Application Programming Interface), because hiding a button is not security. Risky cases: data leakage between units, switched roles keeping old access, and self-approval.',
  'mi-94':
    'The internal token funds advances, payments, and acceptance; it can be issued, transferred, converted, and locked. I treat it like real money: balances verified before and after, locked amounts cannot be spent twice, duplicate submissions blocked, and history reconciled against balances with SQL (Structured Query Language).',
  'mi-95':
    'With worked examples calculated independently first, then boundary values, division by zero, missing inputs, and formula changes over existing data. I also check who can edit formulas and whether changes are tracked, because a silent formula change alters money figures across projects.',
  'mi-96':
    'The deterministic shell — permissions, file handling, error states — is tested normally. For AI (Artificial Intelligence) output I use contracts with known key points, check extraction accuracy and hallucinated clauses, repeat inputs for consistency, and ensure output is assistance for human review, never auto-approval.',
  'mi-97':
    'I prepare realistic multi-unit data, support business users, reproduce and classify findings, and verify fixes. Regression is risk-based per module with cross-module journeys always included; shared-logic fixes expand regression beyond the changed module. UAT (User Acceptance Testing) should find business-fit issues, not basic defects.',
  'mi-98':
    'Interconnection: one flow crosses identity, permissions, marketplace, contract, project, and wallet, so small changes break journeys modules away, usually as wrong data. I answer with end-to-end journeys, direct data verification, and risk-based regression that keeps pace with thirteen sprints of new scope.',
  'mi-99':
    'I test an internal blockchain-based project-capital token platform: the capital fund issues tokens into a project wallet split into compartments per product-tree node, units earn handover only when work is accepted and signed by both sides, and three token types track production funding, completed assets, and locked profit. My focus is money correctness — balances, state transitions, permissions, reconciliation.',
  'mi-100':
    'Blockchain gives three things a normal database cannot: history that cannot be edited, a ledger many parties hold, and smart contracts that execute rules automatically when conditions are met. We keep it hybrid — token movements, ownership, and document hashes on-chain; metadata, logs, and document files off-chain — and I verify the hash always matches the stored document.',
  'mi-101':
    'Production-capital tokens fund the work, one token to one dong, and carry a daily capital fee. On acceptance they become asset tokens representing completed value still to collect, burned as cash arrives at an exchange rate encoding planned profit. Leftover surplus becomes locked profit tokens, held as warranty until final settlement. Production, then asset, then cash.',
  'mi-102':
    'The rate encodes the profit commitment: funded at 1,000 billion and expecting 1,200 billion revenue means a rate of one to 1.2, so collecting 120 billion cash burns exactly 100 billion asset tokens. Changing it needs investment-board approval and is recorded on-chain; I test who can change it and that collections use the correct rate before and after.',
  'mi-103':
    'The product tree lists every product with value, owning unit, inputs, and outputs; node values sum to the credit limit and branch weights are fixed. After investment-board approval it is locked, so value is never renegotiated at handover. Leaf nodes — sales and operating revenue — are where asset tokens finally become cash.',
  'mi-104':
    'Handover needs one hundred percent of a unit\u2019s products complete plus acceptance minutes signed by both sides; no partial handover. Then one atomic transaction moves ownership downstream, burns leftover production tokens into locked profit, and mints asset tokens equal to accepted value. All three together or not at all.',
  'mi-105':
    'The receiving unit carries the capital fee for its whole downstream branch because downstream units depend entirely on its output; if it is late, the whole branch is late and the project still pays. Subtree ownership forces speed and quality, and fee responsibility moves exactly with ownership at each handover.',
  'mi-106':
    'The project token wallet is the on-chain vault, split into compartments per product node with one owner each. Unit wallets hold tokens advanced from those compartments for daily activity. The single project cash wallet holds real money from loans, equity commitments, and sales, kept near zero with just-in-time funding.',
  'mi-107':
    'The green flow is internal tokens; the red flow is real bank cash. The conversion team bridges them and checks scope, contract purpose, and that the coverage ratio stays at or above one hundred percent before approving. Only then are tokens burned and cash paid out; unapproved conversions must never reach the cash wallet.',
  'mi-108':
    'I test against the invariants: burned production tokens equal cash converted plus locked profit; asset tokens minted equal original funding; cash collected equals asset tokens times rate; the fee base only falls when cash is collected. I verify with SQL (Structured Query Language) and API (Application Programming Interface) reconciliation, recomputing balances from history after every scenario.',
  'mi-109':
    'Atomic means all steps or none. I force failures at each step — bad account, insufficient cash, timeout after burning, duplicate and concurrent submissions — then verify full state: balances either unchanged or fully converted, locks released, retry safe without double-paying, and invariants still balancing exactly.',
  'mi-110':
    'The fee base is active production plus active asset tokens, so handover never reduces it; only collecting cash does. I calculate expected fees independently, then test date boundaries, leap year, mid-period rate changes, handovers, and collections, plus rerunning the daily job without double-charging.',
  'mi-111':
    'Conversion exactly at the remaining allocation passes; one dong above fails, even split into smaller requests. Extra funding needs a formal request, investment-board approval, and new minting, which raises the whole project\u2019s fee base. I test approval rights at the API (Application Programming Interface) level and that earlier fee days stay unchanged.',
  'mi-112':
    'Ninety-nine percent triggers nothing; one hundred percent with both signatures does. Missing or wrong-unit signatures block, duplicate minutes are rejected, tampered documents fail the hash check, and concurrent handovers produce exactly one ownership change. Split branches must pass ownership to all receivers atomically.',
  'mi-113':
    'The same money truth lives in the on-chain ledger, the off-chain database, the cash wallet and bank, and accounting records; I compare totals across sources after key scenarios. The coverage ratio must stay at or above one hundred percent, and conversions that would break it are blocked — tested exactly at the threshold.',
  'mi-114':
    'Leftover tokens from finishing under budget become locked profit: earned surplus held as warranty so a unit cannot take profit and walk away. Unlock only at final settlement after warranty, reduced by any penalties, exactly once. I test early and partial unlock attempts and that locked balances are never spendable.',
  'mi-115':
    'I model the contract as a state machine with money attached: every state, transition, and precondition, with emphasis on negative cases, because immutable records cannot be edited. Add idempotency, concurrency, a complete audit trail reconstructing balances, independently calculated numeric examples, and invariant-based regression after every change.',
  'mi-116':
    'Correctness is global: one handover touches ownership, two token types, locked profit, and fee responsibility, and defects appear as quietly wrong money on an immutable ledger. I answer with invariant-based checks, reconciliation from transaction history, realistic multi-unit journeys, and heavy failure-path testing against half-finished states.',
  'mi-117':
    "I tested debit, credit, and prepaid cards on a card management platform: product configuration, issuance, transactions, statements, interest, and installments, using a transaction simulator that sends ISO 8583 (International Organization for Standardization 8583) messages like a real terminal. The focus was money correctness — limits, balances, interest, and fees matching hand calculations, and every transaction reconciling end to end.",
  'mi-118':
    "Debit spends the customer's balance, credit spends the bank's money up to a limit, prepaid spends money loaded in advance. So I test balance and freeze cases for debit; limit, statement, interest, and overdue for credit; top-up and loaded-balance expiry for prepaid — plus BIN (Bank Identification Number) routing each card range to the right product rules.",
  'mi-119':
    "Application approved, contract created under a product, plastic produced and delivered inactive, then activation with identity verification and PIN (Personal Identification Number) setup. After that it is status transitions: active, customer block, bank block, replacement, renewal, closure. I test each transition's preconditions and side effects — inactive or blocked cards decline, repayments still work, replacement moves balance and limit while the old number dies at once.",
  'mi-120':
    "A card product is configuration: tariffs, service packages, usage limiters, accounting schemes, contract subtypes, events and states. I test it with scripted scenarios on a test database — create contract, set banking date, authorize, advance date, run end-of-day — and compare balances and fees with expected or standard results, check limiter boundaries and effective dates, and make sure test tooling never touches production.",
  'mi-121':
    "Available limit is the ceiling minus outstanding balance minus uncleared authorization holds, so holds reduce spending power immediately. For an increase I test spending exactly at and one unit above the new available limit, balance and statement unchanged, supplementary cards sharing it, temporary increases expiring on schedule, and decreases below outstanding balance handled by policy instead of going negative.",
  'mi-122':
    "Transactions posted by the statement date form a statement with total and minimum payment; the due date follows a fixed number of days later, and paying in full by then makes purchases interest-free — up to about forty-five days depending on purchase timing. Cash advances get no grace. I verify month-end and leap-year date math, cut-off placement, minimum payment percentage with its floor, and full payment exactly on the due date.",
  'mi-123':
    "Interest accrues on the actual daily balance. Pay in full by the due date and purchases are interest-free, while cash advances accrue from day one. Pay only the minimum and grace is lost: interest runs from each transaction date until full repayment. Below minimum adds a late fee and possibly an overdue rate. I test with hand-worked examples across full, minimum, and below-minimum payments, comparing accrued interest day by day.",
  'mi-124':
    "Minimum payment is a percentage of the closing balance, five percent for example, with a floor. Paying less or late adds a late fee on the unpaid minimum and starts overdue aging; at thirty, sixty, ninety days consequences escalate from reminders and temporary blocking to overdue rates and recovery. I test each bucket boundary day by day, payments that cure the overdue amount, blocking that still allows repayment, and fee floors.",
  'mi-125':
    "A partial payment is allocated in a defined order — usually fees and interest before principal, older debt before newer — and that order decides tomorrow's interest, especially because cash advances accrue from day one. I test partial payments against multi-component balances, verify each remainder and next-day interest, plus overpayment, payment-date boundaries, and refunds not accidentally restoring grace.",
  'mi-126':
    "An eligible purchase is split into equal monthly installments over a tenor like three to twenty-four months, at a partner merchant or by registering afterwards; each installment plus any monthly fee bills on the statement, and available limit recovers as installments are paid. I test eligibility, schedule rounding on the last installment, no double billing of the original purchase, limit release, missed-payment behavior, and who bears the fee in partner versus non-partner flows.",
  'mi-127':
    "The system totals remaining installment principal plus any early settlement fee, usually requiring the outstanding statement balance to be paid too; on confirmation the schedule closes and available limit is restored. I verify the figure by hand early, mid-plan, and with one installment left, fee waiver rules, rejection when overdue, no double settlement, and a clean next statement.",
  'mi-128':
    "Authorization is the real-time approval and hold; clearing is the acquirer's later formal claim that posts to the account, sometimes with an adjusted amount; settlement is netted money movement between banks. I test holds expiring when clearing never comes, clearing amounts within and above tolerance, duplicate clearing, and clearing without authorization — checking limit and balance at every stage.",
  'mi-129':
    "ISO 8583 (International Organization for Standardization 8583) is the standard for card transaction messages between terminals, acquirers, switches, and issuers: header, then MTI (Message Type Indicator) — 0100 authorization request, 0110 response, 0200 financial, 0400 reversal, 0800 network management — then a bitmap flagging which of up to one hundred twenty-eight data elements are present, then the elements in order. Reading the bitmap shows exactly what a message claims to contain.",
  'mi-130':
    "I check DE2 (Data Element 2) card number, DE3 processing code, DE4 amount with DE49 currency, DE7 and DE11 for message identity and duplicates, DE22 entry mode, DE35 or DE55 chip data, DE41 and DE42 terminal and merchant, DE52 PIN (Personal Identification Number) block — and DE39 response codes mapping to correct customer messages and retry behavior, with sensitive data masked everywhere.",
  'mi-131':
    "A reversal undoes an approved transaction after a failure or timeout, referencing the original message so the hold is released; an advice notifies of something already done and must apply safely even late or duplicated. I simulate dropped and delayed responses — approve then reverse, double reversal, unknown reversal, late advice — and verify exactly one correct balance with no orphaned hold.",
  'mi-132':
    "The simulator plays terminal and acquirer: configure host connection, terminal and merchant IDs, card data and PIN (Personal Identification Number), and message templates, editing ISO 8583 (International Organization for Standardization 8583) fields per scenario. After sending, I check the response and authorization code, then verify hold, balance, and posting in the card platform. Saved scripts make regression repeatable and allow malformed, duplicate, and timeout cases real terminals cannot produce on demand.",
  'mi-133':
    "I cross transaction types — POS (Point of Sale) purchase, e-commerce with 3-D Secure (Three-Domain Secure), ATM (Automated Teller Machine) withdrawal, inquiry, refund, reversal, installment — with card states, using pairwise and risk-based selection plus amount and limiter boundaries. Each scenario asserts three layers: response code, money movement, and records including statement and fees.",
  'mi-134':
    "Insufficient limit or balance, wrong PIN (Personal Identification Number) with its blocking counter, expired, blocked or inactive card, limiter breaches, disabled channels, fraud velocity rules, and issuer unavailable. A good decline returns the right code and message, moves no money, leaves no hold, charges no improper fee, and is recorded — and recovery after repayment or unblocking must work.",
  'mi-135':
    "I test the portal as a workflow: request types with states, documents, approvals, and SLAs (Service Level Agreements); maker-checker permissions; audit trails; safe search without exposing full card numbers; status and limit matching the card platform; no half-issued cards or duplicates from failed or repeated submissions; plus session timeout and concurrent edits.",
  'mi-136':
    "The cardholder claims a transaction is wrong; the issuer records it within scheme deadlines, may grant temporary credit, and chargebacks the acquirer with a reason code; the merchant can represent with evidence. I test claim linkage, deadline math, temporary credit and its reversal, minimum payment and interest treatment of disputed amounts, single final posting, and customer status updates — against configured policy, not assumed rules.",
  'mi-137':
    "Three records must agree: scheme clearing file, card platform postings, and core account movements. I run a mixed day of transactions through end-of-day reconciliation, verify totals and one-to-one matching, then inject breaks — missing authorization, duplicate file, amount mismatch, wrong currency, late file — each must surface as an exception. Money in must equal money out plus reported exceptions.",
  'mi-138':
    "I calculate expected results independently from policy text, choosing amounts that force rounding fractions, fee floors, uneven installment division, and currency conversion decimals, then verify where and how rounding is applied, calendar edges like weekends and leap years, and that statement and support figures match the ledger. Same examples rerun after every tariff change.",
  'mi-139':
    "Paying part of the statement loses the grace period, so interest goes back to the purchase date. With 10,000,000 bought on 5 June and 6,000,000 paid on 5 July at 24%, I expect 30 days on 10,000,000 plus 15 days on 4,000,000, about 236,712 by the next statement. The classic bug is charging only the remaining 4,000,000. I confirm day count, payment-day treatment, and rounding in the policy first.",
  'mi-140':
    "Cash withdrawals have no grace: interest runs from day one, plus a fee with a floor. For example 5,000,000 for 15 days at 24% is about 49,315 plus the fee. I test early repayment, purchase and cash mixed in one cycle, partial payment allocation, the fee floor, the separate cash limit, and a failed ATM (Automated Teller Machine) withdrawal whose reversal must remove principal, fee, and interest.",
  'mi-141':
    "I separate normal interest, late fee, and overdue rate. If the minimum is 500,000 and 200,000 is paid, four percent of the missing 300,000 is only 12,000, so a 100,000 floor applies. I test the due date and cut-off time, weekends, split payments, curing the overdue status, no double fee when the end-of-day job reruns, and repayment on a card blocked for overdue.",
  'mi-142':
    "New spending is declined with the right code, no hold, no fee. But a purchase approved before the block still posts, reversals release holds, refunds credit the customer, and repayments reduce debt. I test each block type — temporary, lost or stolen, overdue, cancelled — plus timing: blocking during an authorization, delay across channels, and the old number after replacement.",
  'mi-143':
    "Three records must agree: our booking, the Stripe payment, and what the customer sees. I model booking states, then run success, declines, authentication, abandonment, and refund with Stripe test cards. Each time I check status, amount in the smallest currency unit, payment id, slot availability, email, and points. A booking is confirmed by the server from Stripe's result, never just by reaching the success page.",
  'mi-144':
    "I group failures: card declines, authentication failures, and technical failures. Stripe has test cards for each decline type. I expect no confirmed booking, no points, a clear message, an easy retry, and the slot released on time. The dangerous case is a timeout after Stripe accepted the payment: the system must check the real result before asking the customer to pay again.",
  'mi-145':
    "I turn the refund policy into a decision table and test the time boundaries. Refunds equal what was actually paid, partial refunds never exceed it, and rounding loses nothing. A refund can be pending or fail later, so status must be honest. I check slot, commission, points, and email, then double refunds and refunds made directly in the Stripe dashboard.",
  'mi-146':
    "Stripe does not guarantee event order and retries failed deliveries for up to about three days. I block the endpoint, pay, and expect a 'processing' state, then resend the event and expect one confirmation. I also send events in the wrong order. The hardest case is success arriving after the slot was given away: the requirement must define refund or rebooking.",
  'mi-147':
    "Duplicate webhooks are normal, so the handler must be idempotent. I resend the same event, then count database rows: one confirmation, one payment, one set of points, one email. I send copies in parallel to expose race conditions, fail halfway and retry, and send an invalid signature, which must be rejected.",
  'mi-148':
    "A disabled button is not protection. I double-click, refresh, go back, pay in two tabs, then send parallel requests straight to the API (Application Programming Interface). I expect one Stripe payment and one booking. The idempotency key must stay the same when an attempt is retried, and a genuine second booking must not be blocked.",
  'mi-149':
    "Rounding defects come from unclear rules, so I ask: round down or nearest, per item or total, before or after discount? Three items at 9.99, one point per pound rounded down, give 27 per item but 29 on the total. I test around each boundary, small amounts, and multipliers, and check that preview, history, balance, and the ledger sum all agree.",
  'mi-150':
    "Two directions: earned points are taken back, spent points are returned. A 30-pound refund on a 100-pound booking that earned 100 points removes 30, and several partial refunds never remove more than was earned. The reversal is a new ledger entry. I test pending points, expired points, campaign multipliers, and a repeated refund webhook.",
  'mi-151':
    "Confirmed bookings must never exceed capacity, and nobody pays for a place they do not get. I set capacity to one and send parallel payments from two accounts: one succeeds, the other is not charged or is refunded. I test the hold expiring during payment, group bookings, and released places, then compare confirmed places with capacity in the database.",
  'mi-152':
    "I order by damage: money, booking, points, then display. First success, decline and retry, authentication, double click, repeated webhook, and refunds, comparing booking, Stripe, and database. Then the last place, cancellation boundary, and expired hold, then earning and reversing points. I report untested areas honestly and ask for monitoring of payments without bookings.",
};

for (const item of MOCK_ITEMS) {
  const short = MOCK_SHORT[item.id];
  if (short) item.shortAnswer = short;
}
