// Bộ STAR stories dựng từ dự án thật của chủ trang — ĐÃ ẨN DANH như mock interview:
// không nêu tên công ty/dự án, chỉ mô tả loại hệ thống. Mỗi story luyện thuộc để
// tái sử dụng cho nhiều câu behavioral; cuối mỗi story ghi rõ dùng cho câu hỏi nào.
import type { QaCategory, QaItem } from './english-qa';

export const STAR_CATEGORIES: QaCategory[] = [
  { id: 'defect', label: 'Defect khó & dữ liệu' },
  { id: 'ownership', label: 'Sở hữu & lãnh đạo' },
  { id: 'strategy', label: 'Chiến lược kiểm thử' },
  { id: 'current', label: 'Hiện tại & AI' },
];

export const STAR_ITEMS: QaItem[] = [
  {
    id: 'star-01',
    category: 'defect',
    question: 'The silent wallet defect — ERP (Enterprise Resource Planning) wallet module',
    answer:
      'Situation: On an ERP project, a new wallet module handled internal company money, replacing manual Excel processes. The screens looked correct and users reported nothing.\n' +
      'Task: I judged data integrity the top risk — a wrong balance is silent, financial, and hard to reverse — and I needed proof the money data was right, not just plausible.\n' +
      'Action: Instead of only testing screens, I designed SQL (Structured Query Language) reconciliation checks: every balance must equal the sum of its transactions, every debit needs its matching credit, and no orphan records may exist. The checks found balances that did not match their transactions. I traced the mismatch to a specific transaction type and proved it with before-and-after data, then worked with developers to prioritize the fix by financial impact.\n' +
      'Result: A critical, invisible defect was caught and fixed before it scaled, and reconciliation became a standing release routine in regression. It permanently changed how I test: verify data, not appearance.\n' +
      'Use for: difficult defect, risk-based testing, data integrity, failure and learning, process improvement.',
    shortAnswer:
      'On an ERP (Enterprise Resource Planning) wallet module moving company money, the UI (User Interface) looked fine, but I judged data integrity the top risk and built SQL (Structured Query Language) reconciliation checks — balances versus transaction sums, debits versus credits. They exposed silent mismatches nobody had reported. I proved them with data, we fixed by financial impact, and reconciliation became a permanent release routine.',
  },
  {
    id: 'star-02',
    category: 'ownership',
    question: 'Owning quality alone — government registration portal',
    answer:
      'Situation: A government portal registered individuals subject to temporary travel bans and entry restrictions — data errors affect a real person\'s right to travel. I was the only tester, and also the business analyst.\n' +
      'Task: Own quality end to end and give stakeholders assessments they could trust for release decisions.\n' +
      'Action: I ran the full cycle — test planning, design, execution, reporting — prioritized by risk to citizens and the agency, and made coverage visible so gaps were agreed decisions. Wearing the BA (Business Analyst) hat, I analyzed issues directly with end users, proposed improvements, ran stakeholder demos, wrote the user manuals, and supported users after release.\n' +
      'Result: Stakeholders relied on my quality assessment to decide releases. It remains my clearest proof of senior ownership: one person, full accountability, honest risk reporting.\n' +
      'Use for: ownership, leadership, sole tester, stakeholder management, unclear requirements, biggest achievement.',
    shortAnswer:
      'For a government portal managing travel-ban registrations, I was the sole tester and also the BA (Business Analyst). I owned planning, design, execution, and reporting, prioritized by risk, ran stakeholder demos, wrote manuals, and supported end users. Stakeholders trusted my assessment for release decisions — full ownership, honestly reported.',
  },
  {
    id: 'star-03',
    category: 'strategy',
    question: 'Regression as a safety net — healthcare system upgrade',
    answer:
      'Situation: A 20-year-old hematology and urine analyzer system was being upgraded to a cloud platform. Documentation was incomplete, and errors could affect patient results.\n' +
      'Task: Make sure the new system behaved exactly like the old one where it mattered, while new features worked correctly.\n' +
      'Action: I treated the old system\'s behavior as the specification. I built systematic regression around existing analyzer workflows, tested new features functionally, compared old and new outputs on the same inputs, and kept disciplined test evidence, tracking every defect in Jira through to closure.\n' +
      'Result: Regression became the safety net that made the upgrade trustworthy. It taught me that in high-stakes domains, careful evidence is part of the product.\n' +
      'Use for: regression strategy, legacy systems, data migration, risk and care, test planning.',
    shortAnswer:
      'Upgrading a 20-year-old healthcare analyzer system to cloud, documentation was incomplete and errors could affect patient results. I treated old behavior as the specification, built systematic regression around existing workflows, and compared old and new outputs on identical inputs. Regression became the safety net for the whole upgrade.',
  },
  {
    id: 'star-04',
    category: 'defect',
    question: 'Verifying money at the data layer — core card banking',
    answer:
      'Situation: On a core card banking system, new features for card issuance and transaction processing were being developed. In card systems, the UI (User Interface) can look perfect while the underlying data is wrong.\n' +
      'Task: Verify that processing rules were applied correctly, not just that screens responded.\n' +
      'Action: I tested mainly at the API (Application Programming Interface) and database layers: requests through Postman and SoapUI for issuance and transaction flows, then SQL (Structured Query Language) verification of balances, transaction records, and statuses. Before testing each feature, I clarified the processing rules with the product owner and developers, so expected results came from business rules, not assumptions.\n' +
      'Result: Data-level defects were caught that UI testing alone would have missed. This project built my conviction that money flows must be verified where the data lives.\n' +
      'Use for: API testing, database testing, payment flows, technical depth, attention to detail.',
    shortAnswer:
      'On core card banking, I tested issuance and transactions at API (Application Programming Interface) and database layers — Postman and SoapUI for requests, SQL (Structured Query Language) to verify balances, records, and statuses — clarifying processing rules with the product owner first. In card systems the UI (User Interface) can look fine while data is wrong; verifying records was the critical part.',
  },
  {
    id: 'star-05',
    category: 'current',
    question: 'Consistency across three clients, with AI — family-activity marketplace',
    answer:
      'Situation: My current product is a two-sided marketplace connecting parents with local activity providers: a consumer mobile app, a vendor web dashboard, and an admin portal. The same booking must stay consistent across all three.\n' +
      'Task: Cover cross-client consistency and mobile behavior, while speeding up test design without lowering quality.\n' +
      'Action: I test core booking flows on real devices, including slow networks and interruptions, and verify every state change across app, dashboard, and admin. Maestro covers regression of main mobile flows. I apply Claude across the lifecycle — requirement analysis, test case drafting, defect reports — with a strict rule: AI drafts, I decide, and nothing AI produces enters the suite unreviewed.\n' +
      'Result: Consistency risks are covered where users actually feel them, and AI gives real speed with judgment intact. It is my current proof of senior testing: deep craft, modern tools, clear accountability.\n' +
      'Use for: current project, AI in testing, mobile testing, innovation, keeping skills current.',
    shortAnswer:
      'I test a two-sided marketplace across parent app, vendor dashboard, and admin portal, verifying booking consistency on real devices and under interruptions, with Maestro for mobile regression. I use Claude across the lifecycle for analysis and drafts — but AI drafts, I decide. Speed with judgment intact.',
  },
  {
    id: 'star-06',
    category: 'strategy',
    question: 'Defects live between services — e-commerce microservices',
    answer:
      'Situation: An e-commerce middleware connected the web app with warehouse and shipping systems as microservices. Each service could look correct alone while the whole flow failed.\n' +
      'Task: Verify both individual service logic and the real conversations between services.\n' +
      'Action: In isolation testing I exercised each service\'s API (Application Programming Interface) on its own, often with dependencies stubbed, for fast logic verification. In integration testing I followed real orders end to end: an order in the web app must produce the right warehouse reservation and shipping request, with correct fields and timeout handling.\n' +
      'Result: The most serious defects appeared at integration level — mismatched field formats and timeout behavior — which is why I always push for clear contracts between services. Systems fail at their seams; senior testing looks there first.\n' +
      'Use for: integration testing, API testing, systems thinking, third-party dependencies.',
    shortAnswer:
      'On e-commerce microservices connecting web, warehouse, and shipping, I tested services in isolation with stubs, then real order flows end to end. The serious defects lived between services — field mismatches and timeout handling. Systems fail at their seams; senior testing looks there first.',
  },
];
