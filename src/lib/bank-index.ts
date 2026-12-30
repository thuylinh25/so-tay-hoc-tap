// Danh mục câu Ôn tập và bài Practice, dùng chung cho tìm kiếm (Ctrl+K) và trang Ghi chú.
// Mọi ngân hàng nạp động: chỉ tải khi gọi loadBanks(), không nằm trong gói JS chung của các trang.

export interface BankItem {
  /** Trùng khoá note: english:<bank>:<id> hoặc practice:<exerciseId>. */
  key: string;
  kind: 'review' | 'practice';
  /** Ngân hàng / database chứa mục này, vd "english:mock", "practice:Chinook · Cửa hàng nhạc". */
  bank: string;
  href: string;
  title: string;
  /** Đường dẫn dạng chữ: "Ôn tập · Mock interview · Ngân hàng". */
  category: string;
  /** Nhãn đầy đủ hiện ở trang Ghi chú. */
  label: string;
  /** Nội dung hiện ở đoạn trích. Không chứa lời giải bài Practice. */
  text: string;
  /** Chỉ để tìm, không hiển thị (bản tiếng Anh của câu hỏi và câu trả lời, chủ đề bài). */
  extra: string;
}

let cache: Promise<BankItem[]> | null = null;

export function loadBanks(): Promise<BankItem[]> {
  cache ??= build().catch((e) => {
    cache = null; // lỗi mạng: lần gọi sau thử lại
    throw e;
  });
  return cache;
}

async function build(): Promise<BankItem[]> {
  const [qa, qaVi, mock, mockVi, star, starVi, ex, exVi, phrases, phraseVi, company, chinook, sakila, employees, mystery, dataqa, automation] = await Promise.all([
    import('./english-qa'),
    import('./english-qa-vi'),
    import('./english-mock'),
    import('./english-mock-vi'),
    import('./english-star'),
    import('./english-star-vi'),
    import('./english-exercise'),
    import('./english-exercise-vi'),
    import('./english'),
    import('./english-phrases-vi'),
    import('./practice'),
    import('./practice-chinook'),
    import('./practice-sakila'),
    import('./practice-employees'),
    import('./practice-mystery'),
    import('./practice-dataqa'),
    import('./practice-automation'),
  ]);
  const out: BankItem[] = [];

  type Vi = Record<string, { q: string; a: string; short?: string }>;
  const books: { id: string; label: string; cats: { id: string; label: string }[]; items: { id: string; category: string; question: string; answer: string; shortAnswer?: string }[]; vi: Vi }[] = [
    { id: 'qa', label: 'Hỏi đáp kỹ thuật QA', cats: qa.QA_CATEGORIES, items: qa.QA_ITEMS, vi: qaVi.QA_VI },
    { id: 'mock', label: 'Mock interview', cats: mock.MOCK_CATEGORIES, items: mock.MOCK_ITEMS, vi: mockVi.MOCK_VI },
    { id: 'star', label: 'STAR stories', cats: star.STAR_CATEGORIES, items: star.STAR_ITEMS, vi: starVi.STAR_VI },
    { id: 'exercise', label: 'Live exercise', cats: ex.EXERCISE_CATEGORIES, items: ex.EXERCISE_ITEMS, vi: exVi.EXERCISE_VI },
  ];
  for (const b of books)
    for (const it of b.items) {
      const vi = b.vi[it.id];
      const title = vi?.q ?? it.question;
      const category = `Ôn tập · ${b.label} · ${b.cats.find((c) => c.id === it.category)?.label ?? it.category}`;
      out.push({
        key: `english:${b.id}:${it.id}`,
        kind: 'review',
        bank: `english:${b.id}`,
        href: `/english?book=${b.id}&cat=${encodeURIComponent(it.category)}&card=${encodeURIComponent(it.id)}`,
        title,
        category,
        label: `${category} — ${title}`,
        text: [vi?.short ?? it.shortAnswer, vi?.a ?? it.answer].filter(Boolean).join(' '),
        extra: vi ? `${it.question} ${it.answer}` : '',
      });
    }

  for (const p of phrases.PHRASES) {
    const vi = phraseVi.PHRASE_VI[p.id];
    const category = `Ôn tập · Cụm câu giao tiếp · ${phrases.topicLabel(p.topic)}`;
    out.push({
      key: `english:phrases:${p.id}`,
      kind: 'review',
      bank: 'english:phrases',
      href: `/english?book=phrases&cat=${p.topic}&card=${p.id}`,
      title: p.phrase,
      category,
      label: `${category} — ${vi ?? p.phrase}`,
      text: vi ?? '',
      extra: p.context,
    });
  }

  const dbs: { label: string; items: { id: string; title: string; topic: string; prompt: string }[]; story?: boolean }[] = [
    { label: 'Database công ty', items: company.EXERCISES },
    { label: 'Chinook · Cửa hàng nhạc', items: chinook.CHINOOK_EXERCISES },
    { label: 'Sakila · Cho thuê phim', items: sakila.SAKILA_EXERCISES },
    { label: 'Employees · Nhân sự lớn', items: employees.EMPLOYEES_EXERCISES },
    { label: 'Phá án · Murder Mystery', items: mystery.MYSTERY_STEPS, story: true },
    { label: 'Kiểm dữ liệu QA', items: dataqa.DATAQA_EXERCISES },
    ...automation.AUTOMATION_TRACKS.map((t) => ({ label: `Automation ${t.label}`, items: t.exercises })),
  ];
  for (const db of dbs)
    db.items.forEach((e, i) =>
      out.push({
        key: `practice:${e.id}`,
        kind: 'practice',
        bank: `practice:${db.label}`,
        href: `/practice?ex=${e.id}`,
        title: e.title,
        category: `Practice · ${db.label} · Bài ${i + 1}`,
        label: `Practice · ${db.label} — Bài ${i + 1}: ${e.title}`,
        // Đề của phần Phá án kể tiếp kết quả bước trước: không trích ra để khỏi lộ truyện.
        text: db.story ? '' : e.prompt.replace(/`/g, ''),
        extra: e.topic,
      }),
    );
  return out;
}
