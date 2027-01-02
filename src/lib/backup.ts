// Sao lưu / khôi phục dữ liệu cá nhân ra file JSON. Chỉ gồm hàm thuần: giao diện lo tải file và ghi store.
import type { Bookmark, DocProgress, DraftSession, ItemNote, LearningState, Note, PracticeAttempt, PracticeSession, QaNote, QaState } from './store';

const APP = 'so-tay-hoc-tap';
const DAY = 86_400_000;

export interface Backup {
  exportedAt: number | null;
  data: LearningState;
}

type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === 'object' && v !== null && !Array.isArray(v);
const isStr = (v: unknown): v is string => typeof v === 'string';
const isNum = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v);
const optNum = (v: unknown) => v === undefined || isNum(v);
const strOrNull = (v: unknown) => v === null || isStr(v);

export function serializeBackup(data: LearningState, now = Date.now()): string {
  return JSON.stringify({ app: APP, exportedAt: now, data });
}

export function backupFileName(d = new Date()): string {
  const p = (n: number) => String(n).padStart(2, '0');
  return `so-tay-hoc-tap-${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}.json`;
}

/** Giữ các mục đúng kiểu, bỏ mục hỏng: một mục sai kiểu lọt vào store có thể làm trang lỗi mỗi lần mở. */
function record<T>(v: unknown, ok: (x: Obj) => boolean): Record<string, T> {
  if (!isObj(v)) return {};
  return Object.fromEntries(Object.entries(v).filter(([, x]) => isObj(x) && ok(x))) as Record<string, T>;
}
function list<T>(v: unknown, ok: (x: Obj) => boolean): T[] {
  return Array.isArray(v) ? (v.filter((x) => isObj(x) && ok(x)) as T[]) : [];
}

const okNote = (n: Obj) => isStr(n.text) && isNum(n.at) && optNum(n.x) && optNum(n.y);
const okDraft = (d: Obj) =>
  isStr(d.sid) && isNum(d.at) && isStr(d.scope) && isNum(d.limit) && isNum(d.index) && Array.isArray(d.turns) && d.turns.length > 0 && d.turns.every((t) => isObj(t) && isStr(t.itemId) && isStr(t.draft));

/** Đọc nội dung file sao lưu. Ném lỗi kèm lời giải thích nếu không phải file của Sổ tay. */
export function parseBackup(text: string): Backup {
  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch {
    throw new Error('File không đọc được: không phải JSON hoặc đã bị cắt dở.');
  }
  if (!isObj(raw) || raw.app !== APP || !isObj(raw.data)) throw new Error('Đây không phải file sao lưu của Sổ tay học tập.');
  const d = raw.data;
  if (d.v !== 1) throw new Error('File được tạo từ phiên bản khác, chưa khôi phục được.');

  const itemNotes = record<ItemNote>(d.itemNotes, (n) => okNote(n) && isStr(n.label));
  for (const [k, n] of Object.entries(itemNotes)) {
    // Link trong ghi chú chỉ được trỏ vào trang của chính Sổ tay.
    if (n.href !== undefined && !(isStr(n.href) && /^\/(?![/\\])/.test(n.href))) itemNotes[k] = { ...n, href: undefined };
  }
  const pos = d.reviewPos;
  const data: LearningState = {
    v: 1,
    progress: record<DocProgress>(d.progress, (p) => (p.status === 'learning' || p.status === 'completed') && isNum(p.lastOpened) && isNum(p.readPct) && optNum(p.scrollY)),
    bookmarks: list<Bookmark>(d.bookmarks, (b) => isStr(b.id) && isStr(b.docSlug) && strOrNull(b.sectionId) && strOrNull(b.sectionTitle) && isNum(b.createdAt)),
    notes: list<Note>(d.notes, (n) => isStr(n.id) && isStr(n.docSlug) && strOrNull(n.sectionId) && strOrNull(n.sectionTitle) && isStr(n.body) && isNum(n.createdAt) && isNum(n.updatedAt)),
    days: Array.isArray(d.days) ? d.days.filter((x): x is string => isStr(x) && /^\d{4}-\d\d-\d\d$/.test(x)) : [],
    qa: record<QaState>(d.qa, (q) => isNum(q.seen) && isNum(q.right) && [q.due, q.ivl, q.ease, q.reps].every(optNum)),
    sessions: list<PracticeSession>(d.sessions, (x) => (x.kind === 'quiz' || x.kind === 'interview') && isNum(x.at) && isStr(x.scope) && isNum(x.total) && isNum(x.right) && optNum(x.avgScore)),
    draft: isObj(d.draft) && okDraft(d.draft) ? (d.draft as unknown as DraftSession) : null,
    sessionLog: list<DraftSession>(d.sessionLog, okDraft),
    qaNotes: record<QaNote>(d.qaNotes, okNote),
    itemNotes,
    practice: record<PracticeAttempt>(d.practice, (a) => isStr(a.sql) && typeof a.done === 'boolean' && isNum(a.at)),
    qaLang: d.qaLang === 'en' ? 'en' : 'vi',
    reviewLang: d.reviewLang === 'en' ? 'en' : 'vi',
    ...(d.reviewMode === 'recall' || d.reviewMode === 'read' ? { reviewMode: d.reviewMode } : {}),
    ...(isObj(pos) && isStr(pos.book) && isObj(pos.cats) && isObj(pos.cards) ? { reviewPos: pos as unknown as LearningState['reviewPos'] } : {}),
    ...(isObj(d.resume) ? { resume: d.resume } : {}),
    ...(isObj(d.resumeAt) ? { resumeAt: record<number>(d.resumeAt, isNum) } : {}),
  };
  return { exportedAt: isNum(raw.exportedAt) ? raw.exportedAt : null, data };
}

/** Gộp hai bảng theo khoá; trùng khoá thì `pick` quyết định. */
function mergeRecord<T>(a: Record<string, T>, b: Record<string, T>, pick: (x: T, y: T) => T): Record<string, T> {
  const out = { ...a };
  for (const [k, y] of Object.entries(b)) out[k] = Object.hasOwn(a, k) ? pick(a[k], y) : y;
  return out;
}
function mergeList<T>(a: T[], b: T[], key: (x: T) => string, pick: (x: T, y: T) => T): T[] {
  const m = new Map(a.map((x) => [key(x), x]));
  for (const y of b) {
    const x = m.get(key(y));
    m.set(key(y), x ? pick(x, y) : y);
  }
  return [...m.values()];
}
const newer = <T extends { at: number }>(x: T, y: T) => (y.at > x.at ? y : x);

/** Lần ôn gần nhất, suy từ hạn ôn trừ khoảng cách ôn. */
const reviewedAt = (q: QaState) => (q.due == null ? -Infinity : q.due - (q.ivl ?? 0) * DAY);

/** Hai bên cùng có một mục nhưng khác nhau: cách chọn / gộp theo từng loại dữ liệu (dùng chung với đồng bộ). */
export const pickItem = {
  progress: (x: DocProgress, y: DocProgress): DocProgress => ({ ...(y.lastOpened > x.lastOpened ? y : x), readPct: Math.max(x.readPct, y.readPct) }),
  notes: (x: Note, y: Note): Note => (y.updatedAt > x.updatedAt ? y : x),
  qa: (x: QaState, y: QaState): QaState => ({ ...(reviewedAt(y) > reviewedAt(x) ? y : x), seen: Math.max(x.seen, y.seen), right: Math.max(x.right, y.right) }),
  practice: (x: PracticeAttempt, y: PracticeAttempt): PracticeAttempt => {
    const n = newer(x, y);
    // Đã từng làm đúng ở một bên thì vẫn là làm đúng.
    return !n.done && (x.done || y.done) ? { sql: n.sql, at: n.at, done: true } : n;
  },
  newer,
};

export const bookmarkKey = (b: Bookmark) => `${b.docSlug}#${b.sectionId ?? ''}`;
export const sessionKey = (x: PracticeSession) => `${x.kind}:${x.at}`;

/** Gộp bản sao lưu vào dữ liệu đang có: không xoá gì, mục trùng nhau thì lấy bản mới hơn. */
export function mergeStates(cur: LearningState, inc: LearningState): LearningState {
  const drafts = [cur.draft, inc.draft].filter((d): d is DraftSession => !!d);
  return {
    ...cur,
    progress: mergeRecord(cur.progress, inc.progress, pickItem.progress),
    bookmarks: mergeList(cur.bookmarks, inc.bookmarks, bookmarkKey, (x) => x).sort((x, y) => y.createdAt - x.createdAt),
    notes: mergeList(cur.notes, inc.notes, (n) => n.id, pickItem.notes).sort((x, y) => y.createdAt - x.createdAt),
    days: [...new Set([...cur.days, ...inc.days])].sort().slice(-401),
    qa: mergeRecord(cur.qa, inc.qa, pickItem.qa),
    sessions: mergeList(cur.sessions, inc.sessions, sessionKey, (x) => x).sort((x, y) => x.at - y.at).slice(-50),
    draft: drafts.sort((x, y) => y.at - x.at)[0] ?? null,
    sessionLog: mergeList(cur.sessionLog ?? [], inc.sessionLog, (x) => x.sid, newer).sort((x, y) => y.at - x.at).slice(0, 10),
    qaNotes: mergeRecord(cur.qaNotes ?? {}, inc.qaNotes, newer),
    itemNotes: mergeRecord(cur.itemNotes ?? {}, inc.itemNotes, newer),
    practice: mergeRecord(cur.practice ?? {}, inc.practice, pickItem.practice),
    reviewPos: cur.reviewPos ?? inc.reviewPos,
    resume: { ...inc.resume, ...cur.resume },
    resumeAt: { ...inc.resumeAt, ...cur.resumeAt },
  };
}

/** Số liệu tóm tắt để người học đối chiếu trước khi khôi phục. */
export function summarize(s: LearningState) {
  return [
    { label: 'Bài đã mở', value: Object.keys(s.progress).length },
    { label: 'Ghi chú', value: s.notes.length + Object.keys(s.qaNotes ?? {}).length + Object.keys(s.itemNotes ?? {}).length },
    { label: 'Bookmark', value: s.bookmarks.length },
    { label: 'Thẻ đã ôn', value: Object.entries(s.qa).filter(([id, q]) => q.due != null || !id.startsWith('english:')).length },
    { label: 'Bài Practice', value: Object.keys(s.practice ?? {}).length },
    { label: 'Ngày học', value: s.days.length },
  ];
}
