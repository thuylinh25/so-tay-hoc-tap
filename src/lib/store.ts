'use client';

// Tiến độ học, bookmark và ghi chú, lưu trong localStorage của trình duyệt.
// Mọi thay đổi đi qua update(), nên sau này có thể thay bằng database mà không phải sửa giao diện.
import { useSyncExternalStore } from 'react';
import type { GradeResult } from './grade';

export type Status = 'not-started' | 'learning' | 'completed';

export interface DocProgress {
  status: Exclude<Status, 'not-started'>;
  lastOpened: number;
  readPct: number;
  completedAt?: number;
  /** Vị trí cuộn khi rời bài, để mở lại đúng chỗ đang đọc. */
  scrollY?: number;
}

export interface Bookmark {
  id: string;
  docSlug: string;
  sectionId: string | null;
  sectionTitle: string | null;
  createdAt: number;
}

export interface Note {
  id: string;
  docSlug: string;
  sectionId: string | null;
  sectionTitle: string | null;
  body: string;
  createdAt: number;
  updatedAt: number;
}

/** Trạng thái một câu hỏi: lịch flashcard (SM-2 rút gọn) + thống kê đúng/sai từ quiz và phỏng vấn. */
export interface QaState {
  due?: number;
  /** Khoảng cách ôn, tính bằng ngày. */
  ivl?: number;
  ease?: number;
  reps?: number;
  seen: number;
  right: number;
  /** Người học bấm "Bỏ qua" ở Ôn tập: để ôn sau. Tự chấm thẻ thì tự bỏ dấu này. */
  skipped?: boolean;
}

export type Rating = 'again' | 'hard' | 'good' | 'easy';

export interface PracticeSession {
  kind: 'quiz' | 'interview';
  at: number;
  scope: string;
  total: number;
  right: number;
  /** Điểm trung bình 0–100 của các câu đã nộp & được chấm (chỉ buổi phỏng vấn có nộp bài). */
  avgScore?: number;
}

/** Một lượt trong buổi QA đang làm dở, lưu để hôm sau làm tiếp. */
export interface DraftTurn {
  itemId: string;
  draft: string;
  grade: 'good' | 'partial' | 'miss' | null;
  evaluation: GradeResult | null;
  explains: { ask: string; text: string }[];
}

/** Note cá nhân gắn với một câu hỏi QA (tờ note vàng). */
export interface QaNote {
  text: string;
  at: number;
  /** Vị trí tự do (toạ độ viewport) khi người dùng đã kéo note đi nơi khác; chưa kéo thì để trống. */
  x?: number;
  y?: number;
}

/**
 * Note gắn với một mục ngoài QA: bài Practice (khoá `practice:<exerciseId>`), thẻ English
 * (`english:<bank>:<itemId>`) hoặc một trang bất kỳ qua nút nổi (`page:<pathname>`).
 * `label` là nhãn ngữ cảnh hiển thị ở trang Ghi chú.
 */
export interface ItemNote extends QaNote {
  label: string;
  /** Đường dẫn mở đúng chỗ đã tạo note (vd /english?book=mock&cat=banking&card=mi-117). */
  href?: string;
}

/** Buổi QA đang làm dở (chỉ giữ một buổi gần nhất). */
export interface DraftSession {
  at: number;
  /** Mã buổi, để đồng bộ các mục lịch sử “đang làm dở” của đúng buổi này. */
  sid: string;
  scope: string;
  limit: number;
  index: number;
  turns: DraftTurn[];
}

export interface LearningState {
  v: 1;
  progress: Record<string, DocProgress>;
  bookmarks: Bookmark[];
  notes: Note[];
  /** Các ngày có học (YYYY-MM-DD, giờ địa phương) để tính chuỗi ngày học. */
  days: string[];
  qa: Record<string, QaState>;
  sessions: PracticeSession[];
  draft: DraftSession | null;
  /** Các lượt QA chưa làm xong (bản chụp cả lượt, mới nhất trước) để vào lại đúng câu đang làm từ Lịch sử. */
  sessionLog: DraftSession[];
  qaNotes: Record<string, QaNote>;
  /** Note theo mục ở Practice / English / các trang (nút nổi “Tạo note”). */
  itemNotes: Record<string, ItemNote>;
  /** Tiến độ Practice SQL theo từng bài: bản nháp câu SQL + đã làm đúng hay chưa. */
  practice: Record<string, PracticeAttempt>;
  /** Ngôn ngữ câu hỏi QA / Flashcards / Quiz. */
  qaLang: 'vi' | 'en';
  /** Ngôn ngữ nội dung mục Ôn tập (cụm câu, mock interview, STAR, live exercise). */
  reviewLang: 'en' | 'vi';
  /** Vị trí đang xem ở mục Ôn tập để vào lại đúng chỗ đã dừng. */
  reviewPos?: ReviewPos;
  /** Cách học ở mục Ôn tập: đọc sẵn đáp án, hay tự nhớ trước rồi mới mở đáp án và tự chấm. */
  reviewMode?: ReviewMode;
  /** Chỗ đã dừng của các mục còn lại (Flashcards, Quiz, QA, Practice, Thư viện, Ghi chú…). */
  resume?: Record<string, unknown>;
  /** Lần gần nhất ghi chỗ dừng của từng mục (cùng khoá với `resume`), để Trang chủ biết mục nào học sau cùng. */
  resumeAt?: Record<string, number>;
}

export type ReviewMode = 'read' | 'recall';

/** Chỗ đang dừng ở mục Ôn tập: tab, mục lọc của từng tab, thẻ đang xem theo "tab:mục". */
export interface ReviewPos {
  book: string;
  cats: Record<string, string>;
  cards: Record<string, string>;
}

/** Một lần làm bài Practice SQL (bản nháp được lưu liên tục khi gõ). */
export interface PracticeAttempt {
  sql: string;
  done: boolean;
  at: number;
  /** Người học bấm "Bỏ qua": chưa làm, để làm sau. Làm đúng thì tự bỏ dấu này. */
  skipped?: boolean;
  /** Đã bấm Kiểm tra / Chạy & chấm mà sai (chưa làm đúng lần nào). Làm đúng thì tự bỏ dấu này. */
  wrong?: boolean;
}

export const KEY = 'so-tay-hoc-tap:v1';
const EMPTY: LearningState = { v: 1, progress: {}, bookmarks: [], notes: [], days: [], qa: {}, sessions: [], draft: null, sessionLog: [], qaNotes: {}, itemNotes: {}, practice: {}, qaLang: 'vi', reviewLang: 'vi' };

let state: LearningState = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === 'undefined') return;
  loaded = true;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) state = { ...EMPTY, ...JSON.parse(raw) };
  } catch {
    state = EMPTY;
  }
}

function persist(): 'ok' | 'quota' | 'blocked' {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(state));
    return 'ok';
  } catch (e) {
    // Hết dung lượng (note chứa ảnh base64 dễ chạm trần ~5MB) khác với trình duyệt
    // chặn storage (chế độ riêng tư…): trường hợp sau vẫn chạy trong phiên hiện tại.
    const err = e as { name?: string; code?: number };
    if (err?.name === 'QuotaExceededError' || err?.name === 'NS_ERROR_DOM_QUOTA_REACHED' || err?.code === 22) return 'quota';
    return 'blocked';
  }
}

/**
 * Áp một thay đổi và lưu xuống localStorage. Trả về false khi hết dung lượng:
 * thay đổi bị hoàn tác (không mất dữ liệu cũ, không âm thầm mất note mới) để
 * giao diện báo cho người dùng. Storage bị chặn (riêng tư) vẫn giữ trong phiên.
 */
export function update(fn: (s: LearningState) => LearningState): boolean {
  load();
  const prev = state;
  state = fn(state);
  if (persist() === 'quota') {
    state = prev;
    listeners.forEach((l) => l());
    return false;
  }
  listeners.forEach((l) => l());
  return true;
}

function subscribe(l: () => void) {
  listeners.add(l);
  const onStorage = (e: StorageEvent) => {
    if (e.key !== KEY) return;
    loaded = false;
    load();
    l();
  };
  window.addEventListener('storage', onStorage);
  const onFocus = () => {
    loaded = false;
    load();
    l();
  };
  window.addEventListener('focus', onFocus);
  document.addEventListener('visibilitychange', onFocus);
  return () => {
    listeners.delete(l);
    window.removeEventListener('storage', onStorage);
    window.removeEventListener('focus', onFocus);
    document.removeEventListener('visibilitychange', onFocus);
  };
}

function getSnapshot() {
  load();
  return state;
}

/**
 * Đọc trạng thái hiện tại ngoài render (vd. trong useEffect khôi phục vị trí khi mount).
 * Lúc hydrate, useLearning() trả EMPTY ở lần render đầu, nên effect mount đọc giá trị đó sẽ
 * thấy rỗng rồi ghi đè vị trí đã lưu.
 */
export function readLearning(): LearningState {
  load();
  return state;
}

/** Đọc lại từ localStorage trước khi đồng bộ, để tab này không dùng bản cũ hơn bản một tab khác vừa ghi. */
export function reloadLearning(): LearningState {
  loaded = false;
  load();
  return state;
}

/** Nghe mọi thay đổi dữ liệu học (kể cả từ tab khác), ngoài React. */
export const onLearningChange = subscribe;

export function useLearning(): LearningState {
  return useSyncExternalStore(subscribe, getSnapshot, () => EMPTY);
}

// ---------- selectors ----------

export const statusOf = (s: LearningState, slug: string): Status => s.progress[slug]?.status ?? 'not-started';

export function isBookmarked(s: LearningState, slug: string, sectionId: string | null = null) {
  return s.bookmarks.some((b) => b.docSlug === slug && b.sectionId === sectionId);
}

export function percentDone(s: LearningState, slugs: string[]) {
  if (!slugs.length) return 0;
  const score = slugs.reduce((n, slug) => {
    const p = s.progress[slug];
    if (!p) return n;
    return n + (p.status === 'completed' ? 1 : Math.min(p.readPct, 0.95) * 0.9);
  }, 0);
  return Math.round((score / slugs.length) * 100);
}

const dayKey = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

export function streak(s: LearningState) {
  const days = new Set(s.days);
  const d = new Date();
  if (!days.has(dayKey(d))) d.setDate(d.getDate() - 1); // chưa học hôm nay thì chuỗi tính tới hôm qua
  let n = 0;
  while (days.has(dayKey(d))) {
    n++;
    d.setDate(d.getDate() - 1);
  }
  return n;
}

/** Khoá lịch ôn của một thẻ Ôn tập trong `qa` (tách với thẻ Flashcards bằng tiền tố). */
export const reviewKey = (book: string, id: string) => `english:${book}:${id}`;

/** Số thẻ đến hạn: Flashcards riêng, Ôn tập đếm theo từng ngân hàng. */
export function dueCounts(s: LearningState, now = Date.now()) {
  let cards = 0;
  const review: Record<string, number> = {};
  for (const [id, q] of Object.entries(s.qa)) {
    if (q.due == null || q.due > now) continue;
    if (!id.startsWith('english:')) cards++;
    else {
      const book = id.split(':')[1];
      review[book] = (review[book] ?? 0) + 1;
    }
  }
  return { cards, review };
}

// ---------- actions ----------

const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36);

function touchDay(s: LearningState): string[] {
  const today = dayKey();
  return s.days.includes(today) ? s.days : [...s.days.slice(-400), today];
}

export function markOpened(slug: string) {
  update((s) => {
    const p = s.progress[slug];
    return {
      ...s,
      days: touchDay(s),
      progress: { ...s.progress, [slug]: { status: p?.status ?? 'learning', readPct: p?.readPct ?? 0, completedAt: p?.completedAt, scrollY: p?.scrollY, lastOpened: Date.now() } },
    };
  });
}

/** Lưu vị trí cuộn của bài đang đọc để mở lại đúng chỗ đã dừng. */
export function recordScroll(slug: string, y: number) {
  const p = getSnapshot().progress[slug];
  if (!p || Math.abs((p.scrollY ?? 0) - y) < 40) return;
  update((s) => ({ ...s, progress: { ...s.progress, [slug]: { ...s.progress[slug], scrollY: Math.round(y) } } }));
}

export function recordReading(slug: string, pct: number) {
  const p = getSnapshot().progress[slug];
  if (!p || pct <= p.readPct + 0.02) return;
  update((s) => ({ ...s, progress: { ...s.progress, [slug]: { ...s.progress[slug], readPct: Math.min(1, pct) } } }));
}

export function setStatus(slug: string, status: Status) {
  update((s) => {
    const progress = { ...s.progress };
    if (status === 'not-started') delete progress[slug];
    else
      progress[slug] = {
        lastOpened: progress[slug]?.lastOpened ?? Date.now(),
        readPct: status === 'completed' ? 1 : progress[slug]?.readPct ?? 0,
        status,
        completedAt: status === 'completed' ? Date.now() : undefined,
      };
    return { ...s, progress, days: status === 'completed' ? touchDay(s) : s.days };
  });
}

export function toggleBookmark(slug: string, sectionId: string | null = null, sectionTitle: string | null = null) {
  update((s) => {
    const exists = isBookmarked(s, slug, sectionId);
    return {
      ...s,
      bookmarks: exists
        ? s.bookmarks.filter((b) => !(b.docSlug === slug && b.sectionId === sectionId))
        : [{ id: uid(), docSlug: slug, sectionId, sectionTitle, createdAt: Date.now() }, ...s.bookmarks],
    };
  });
}

export function removeBookmark(id: string) {
  update((s) => ({ ...s, bookmarks: s.bookmarks.filter((b) => b.id !== id) }));
}

export function saveNote(input: { id?: string; docSlug: string; sectionId: string | null; sectionTitle: string | null; body: string }): boolean {
  const now = Date.now();
  return update((s) => {
    // Ghi chú đang sửa có thể vừa bị xoá ở máy khác: khi đó lưu thành ghi chú mới, không để mất phần đang viết.
    if (input.id && s.notes.some((n) => n.id === input.id)) {
      return { ...s, notes: s.notes.map((n) => (n.id === input.id ? { ...n, ...input, id: n.id, updatedAt: now } : n)) };
    }
    return { ...s, days: touchDay(s), notes: [{ ...input, id: uid(), createdAt: now, updatedAt: now }, ...s.notes] };
  });
}

export function deleteNote(id: string) {
  update((s) => ({ ...s, notes: s.notes.filter((n) => n.id !== id) }));
}

// ---------- ôn tập ----------

const DAY = 86_400_000;

/** Khoảng ôn tiếp theo (ngày) nếu chấm `r`; 0 = ôn lại ngay trong lượt này. */
export function nextInterval(q: QaState | undefined, r: Rating) {
  const ivl = q?.ivl ?? 0;
  const ease = q?.ease ?? 2.5;
  const reps = q?.reps ?? 0;
  if (r === 'again') return 0;
  if (r === 'hard') return Math.max(1, Math.round(ivl * 1.2));
  const good = reps === 0 ? 1 : reps === 1 ? 3 : Math.round(ivl * ease);
  return r === 'good' ? good : Math.round(Math.max(good, 2) * 1.3);
}

/** Đánh dấu một thẻ Ôn tập đã xem đáp án. Không đặt `due` nên không đụng tới lịch ôn. */
export function markReviewSeen(id: string) {
  if (getSnapshot().qa[id]?.seen) return;
  update((s) => ({ ...s, qa: { ...s.qa, [id]: { ...(s.qa[id] ?? { right: 0 }), seen: 1 } } }));
}

/** Đánh dấu / bỏ dấu "Bỏ qua" cho một thẻ Ôn tập; không đụng tới lịch ôn. */
export function setReviewSkipped(id: string, skipped: boolean) {
  update((s) => ({ ...s, qa: { ...s.qa, [id]: { ...(s.qa[id] ?? { seen: 0, right: 0 }), skipped: skipped || undefined } } }));
}

export function reviewCard(id: string, r: Rating) {
  update((s) => {
    const q = s.qa[id];
    const ivl = nextInterval(q, r);
    const ease = Math.max(1.3, (q?.ease ?? 2.5) + { again: -0.2, hard: -0.15, good: 0, easy: 0.15 }[r]);
    const next: QaState = {
      seen: q?.seen ?? 0,
      right: q?.right ?? 0,
      ivl,
      ease,
      reps: r === 'again' ? 0 : (q?.reps ?? 0) + 1,
      due: Date.now() + (ivl === 0 ? 60_000 : ivl * DAY),
    };
    return { ...s, days: touchDay(s), qa: { ...s.qa, [id]: next } };
  });
}

/** Ghi kết quả một câu trong quiz/phỏng vấn. Câu trả lời sai được đưa vào flashcard, đến hạn ngay. */
export function recordAnswer(id: string, correct: boolean) {
  update((s) => {
    const q = s.qa[id] ?? { seen: 0, right: 0 };
    const next: QaState = { ...q, seen: q.seen + 1, right: q.right + (correct ? 1 : 0) };
    if (!correct) Object.assign(next, { due: Date.now(), ivl: 0, reps: 0 });
    return { ...s, days: touchDay(s), qa: { ...s.qa, [id]: next } };
  });
}

export function saveSession(session: Omit<PracticeSession, 'at'>) {
  update((s) => ({ ...s, days: touchDay(s), sessions: [...s.sessions.slice(-49), { ...session, at: Date.now() }] }));
}

/** Lưu buổi QA đang làm dở (ghi đè buổi dở trước đó). */
export function saveDraft(draft: Omit<DraftSession, 'at'>) {
  update((s) => ({ ...s, draft: { ...draft, at: Date.now() } }));
}

export function clearDraft() {
  update((s) => ({ ...s, draft: null }));
}

/** Lưu/cập nhật bản chụp của một lượt QA chưa xong vào nhật ký lượt (tối đa 10 lượt, mới nhất trước). */
export function saveSessionSnapshot(draft: Omit<DraftSession, 'at'>) {
  update((s) => {
    const rest = (s.sessionLog ?? []).filter((x) => x.sid !== draft.sid);
    return { ...s, sessionLog: [{ ...draft, at: Date.now() }, ...rest].slice(0, 10) };
  });
}

/** Xoá một lượt khỏi nhật ký; nếu đó là buổi đang dở hiện tại thì xoá luôn buổi dở. */
export function deleteSessionSnapshot(sid: string) {
  update((s) => ({
    ...s,
    sessionLog: (s.sessionLog ?? []).filter((x) => x.sid !== sid),
    draft: s.draft?.sid === sid ? null : s.draft,
  }));
}

/** Xoá toàn bộ nhật ký lượt (giữ nguyên buổi đang dở hiện tại). */
export function clearSessionLog() {
  update((s) => ({ ...s, sessionLog: [] }));
}

/** Lưu note cho một câu hỏi QA (giữ nguyên vị trí đã kéo nếu có). */
export function saveQaNote(itemId: string, text: string): boolean {
  return update((s) => {
    const prev = (s.qaNotes ?? {})[itemId];
    const pos = prev?.x != null && prev?.y != null ? { x: prev.x, y: prev.y } : {};
    return { ...s, qaNotes: { ...(s.qaNotes ?? {}), [itemId]: { text, at: Date.now(), ...pos } } };
  });
}

/**
 * Câu trùng đã ẩn (`was`) không còn mở được: chuyển lịch ôn và ghi chú sang câu tương đương còn hiện,
 * để không còn "thẻ đến hạn" ôn mãi không hết hay ghi chú bị khuất. Cả hai câu đều có thì gộp lại.
 */
export function adoptHiddenQa(items: { id: string; was?: string[] }[]) {
  const s = readLearning();
  const moves = items.flatMap((i) => (i.was ?? []).filter((w) => s.qa[w] || s.qaNotes?.[w]).map((from) => ({ from, to: i.id })));
  if (!moves.length) return;
  update((cur) => {
    const qa = { ...cur.qa };
    const qaNotes = { ...(cur.qaNotes ?? {}) };
    for (const { from, to } of moves) {
      const a = qa[to];
      const b = qa[from];
      if (b) {
        // Giữ lịch của câu đến hạn sớm hơn, cộng dồn số lần làm.
        const base = a && (b.due == null || (a.due != null && a.due <= b.due)) ? a : b;
        qa[to] = { ...base, seen: (a?.seen ?? 0) + b.seen, right: (a?.right ?? 0) + b.right };
        delete qa[from];
      }
      const m = qaNotes[to];
      const n = qaNotes[from];
      if (n) {
        qaNotes[to] = m ? { ...m, text: m.text === n.text ? m.text : `${m.text}\n\n${n.text}`, at: Math.max(m.at, n.at) } : n;
        delete qaNotes[from];
      }
    }
    return { ...cur, qa, qaNotes };
  });
}

/** Ghi vị trí mới sau khi người dùng kéo note của một câu hỏi QA. */
export function moveQaNote(itemId: string, x: number, y: number) {
  update((s) => {
    const prev = (s.qaNotes ?? {})[itemId];
    if (!prev) return s;
    return { ...s, qaNotes: { ...(s.qaNotes ?? {}), [itemId]: { ...prev, x, y } } };
  });
}

/** Xoá note của một câu hỏi QA. */
export function deleteQaNote(itemId: string) {
  update((s) => {
    const qaNotes = { ...(s.qaNotes ?? {}) };
    delete qaNotes[itemId];
    return { ...s, qaNotes };
  });
}

/** Lưu note theo mục (Practice / English / nút nổi theo trang), giữ nguyên vị trí đã kéo nếu có. */
export function saveItemNote(key: string, label: string, text: string, href?: string): boolean {
  return update((s) => {
    const prev = (s.itemNotes ?? {})[key];
    const pos = prev?.x != null && prev?.y != null ? { x: prev.x, y: prev.y } : {};
    return { ...s, itemNotes: { ...(s.itemNotes ?? {}), [key]: { text, at: Date.now(), label, href: href ?? prev?.href, ...pos } } };
  });
}

/** Ghi vị trí mới sau khi người dùng kéo một note theo mục. */
export function moveItemNote(key: string, x: number, y: number) {
  update((s) => {
    const prev = (s.itemNotes ?? {})[key];
    if (!prev) return s;
    return { ...s, itemNotes: { ...(s.itemNotes ?? {}), [key]: { ...prev, x, y } } };
  });
}

/** Xoá note theo mục. */
export function deleteItemNote(key: string) {
  update((s) => {
    const itemNotes = { ...(s.itemNotes ?? {}) };
    delete itemNotes[key];
    return { ...s, itemNotes };
  });
}

/** Xoá hẳn một lần làm bài Practice (bản nháp + trạng thái đúng) — dùng cho nút xoá ở Lịch sử làm bài. */
export function deletePracticeAttempt(id: string) {
  update((s) => {
    const practice = { ...(s.practice ?? {}) };
    delete practice[id];
    return { ...s, practice };
  });
}

/** Lưu bản nháp câu SQL của một bài Practice (gọi liên tục khi gõ, giữ nguyên trạng thái đã đúng). */
export function savePracticeAttempt(id: string, sql: string) {
  update((s) => ({
    ...s,
    practice: { ...(s.practice ?? {}), [id]: { ...s.practice?.[id], sql, done: s.practice?.[id]?.done ?? false, at: Date.now() } },
  }));
}

/** Đánh dấu bài vừa chấm sai (bài đã làm đúng thì giữ nguyên). */
export function markPracticeWrong(id: string) {
  update((s) => {
    const prev = s.practice?.[id];
    // Có làm bài là có học: tính vào chuỗi ngày kể cả khi trạng thái bài không đổi.
    const days = touchDay(s);
    if (prev?.done || prev?.wrong) return { ...s, days };
    return { ...s, days, practice: { ...(s.practice ?? {}), [id]: { ...prev, sql: prev?.sql ?? '', done: false, at: Date.now(), wrong: true } } };
  });
}

/** Đánh dấu / bỏ dấu "Bỏ qua" cho một bài Practice (bài đã làm đúng thì không đánh dấu). */
export function setPracticeSkipped(id: string, skipped: boolean) {
  update((s) => {
    const prev = s.practice?.[id];
    if (prev?.done || !!prev?.skipped === skipped) return s;
    return { ...s, practice: { ...(s.practice ?? {}), [id]: { sql: prev?.sql ?? '', done: false, at: prev?.at ?? Date.now(), skipped } } };
  });
}

/** Chọn ngôn ngữ câu hỏi QA / Flashcards / Quiz (tiến độ dùng chung hai ngôn ngữ). */
export function setQaLang(lang: 'vi' | 'en') {
  update((s) => (s.qaLang === lang ? s : { ...s, qaLang: lang }));
}

/** Chọn ngôn ngữ nội dung mục Ôn tập. */
export function setReviewLang(lang: 'en' | 'vi') {
  update((s) => (s.reviewLang === lang ? s : { ...s, reviewLang: lang }));
}

/** Chọn cách học ở mục Ôn tập. */
export function setReviewMode(mode: ReviewMode) {
  update((s) => (s.reviewMode === mode ? s : { ...s, reviewMode: mode }));
}

/** Lưu chỗ đang dừng ở mục Ôn tập (tab / mục lọc / thẻ) để vào lại đúng chỗ đó. */
export function saveReviewPos(patch: { book?: string; cat?: [string, string]; card?: [string, string] }) {
  update((s) => {
    const prev: ReviewPos = s.reviewPos ?? { book: 'qa', cats: {}, cards: {} };
    const next: ReviewPos = {
      book: patch.book ?? prev.book,
      cats: patch.cat ? { ...prev.cats, [patch.cat[0]]: patch.cat[1] } : prev.cats,
      cards: patch.card ? { ...prev.cards, [patch.card[0]]: patch.card[1] } : prev.cards,
    };
    return { ...s, reviewPos: next };
  });
}

/** Lưu chỗ đã dừng của một mục (Flashcards, Quiz, QA, Practice…) để vào lại đúng chỗ đó. */
export function saveResume(key: string, value: unknown) {
  update((s) => ({ ...s, resume: { ...(s.resume ?? {}), [key]: value }, resumeAt: { ...(s.resumeAt ?? {}), [key]: Date.now() } }));
}

/** Đánh dấu một bài Practice đã làm đúng. */
export function markPracticeDone(id: string) {
  update((s) => {
    const prev = s.practice?.[id];
    const days = touchDay(s);
    if (prev?.done) return { ...s, days };
    return { ...s, days, practice: { ...(s.practice ?? {}), [id]: { sql: prev?.sql ?? '', done: true, at: Date.now() } } };
  });
}

