// Gộp ba chiều cho đồng bộ giữa các máy. Chỉ gồm hàm thuần; phần mạng nằm ở sync.ts.
// Mỗi máy nhớ "dấu vân tay" của từng mục ở lần đồng bộ trước (base). So với base thì biết bên nào đã đổi
// hoặc xoá mục đó, nên việc xoá cũng được đồng bộ chứ không bị bản ở máy kia làm sống lại.
import { bookmarkKey, parseBackup, pickItem, serializeBackup, sessionKey } from './backup';
import type { Bookmark, DraftSession, ItemNote, LearningState, Note, PracticeSession, QaNote } from './store';

const COLLECTIONS = ['progress', 'bookmarks', 'notes', 'days', 'qa', 'sessions', 'draft', 'sessionLog', 'qaNotes', 'itemNotes', 'practice'] as const;
type Collection = (typeof COLLECTIONS)[number];
type Flat = Record<Collection, Record<string, unknown>>;
export type Hashes = Partial<Record<Collection, Record<string, string>>>;

const byKey = <T>(xs: T[], key: (x: T) => string) => Object.fromEntries(xs.map((x) => [key(x), x]));

// Vị trí tờ note là toạ độ màn hình nên để riêng từng máy.
function withoutPosition<T extends QaNote>(notes: Record<string, T> | undefined) {
  return Object.fromEntries(Object.entries(notes ?? {}).map(([k, { x: _x, y: _y, ...rest }]) => [k, rest]));
}

function flatten(s: LearningState): Flat {
  return {
    progress: s.progress,
    bookmarks: byKey(s.bookmarks, bookmarkKey),
    notes: byKey(s.notes, (n) => n.id),
    days: Object.fromEntries(s.days.map((d) => [d, 1])),
    qa: s.qa,
    sessions: byKey(s.sessions, sessionKey),
    draft: s.draft ? { current: s.draft } : {},
    sessionLog: byKey(s.sessionLog ?? [], (x) => x.sid),
    qaNotes: withoutPosition(s.qaNotes),
    itemNotes: withoutPosition(s.itemNotes),
    practice: s.practice ?? {},
  };
}

/** Dựng lại state từ các mục đã gộp; lựa chọn riêng của máy (ngôn ngữ, chỗ đang xem, vị trí note) lấy từ `local`. */
function unflatten(f: Flat, local: LearningState): LearningState {
  const list = <T>(c: Collection) => Object.values(f[c]) as T[];
  const placed = <T extends QaNote>(c: 'qaNotes' | 'itemNotes') =>
    Object.fromEntries(
      Object.entries(f[c] as Record<string, T>).map(([k, n]) => {
        const at = local[c]?.[k];
        return [k, at?.x != null && at?.y != null ? { ...n, x: at.x, y: at.y } : n];
      }),
    );
  return {
    ...local,
    progress: f.progress as LearningState['progress'],
    bookmarks: list<Bookmark>('bookmarks').sort((x, y) => y.createdAt - x.createdAt),
    notes: list<Note>('notes').sort((x, y) => y.createdAt - x.createdAt),
    days: Object.keys(f.days).sort().slice(-401),
    qa: f.qa as LearningState['qa'],
    sessions: list<PracticeSession>('sessions').sort((x, y) => x.at - y.at).slice(-50),
    draft: (f.draft.current as DraftSession | undefined) ?? null,
    sessionLog: list<DraftSession>('sessionLog').sort((x, y) => y.at - x.at).slice(0, 10),
    qaNotes: placed<QaNote>('qaNotes'),
    itemNotes: placed<ItemNote>('itemNotes'),
    practice: f.practice as LearningState['practice'],
  };
}

/** JSON với khoá đã sắp xếp, để cùng nội dung luôn ra cùng chuỗi. */
function stable(v: unknown): string {
  return JSON.stringify(v, (_, x) =>
    typeof x === 'object' && x !== null && !Array.isArray(x) ? Object.fromEntries(Object.entries(x).sort(([a], [b]) => (a < b ? -1 : 1))) : x,
  );
}

/** cyrb53: băm 53 bit, đủ để nhận ra một mục đã đổi hay chưa (không dùng cho bảo mật). */
function hash(v: unknown): string {
  const s = stable(v);
  let a = 0xdeadbeef;
  let b = 0x41c6ce57;
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i);
    a = Math.imul(a ^ c, 2654435761);
    b = Math.imul(b ^ c, 1597334677);
  }
  a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909);
  b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
  return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36);
}

export function hashesOf(s: LearningState): Hashes {
  const f = flatten(s);
  return Object.fromEntries(COLLECTIONS.map((c) => [c, Object.fromEntries(Object.entries(f[c]).map(([k, v]) => [k, hash(v)]))]));
}

export function sameHashes(a: Hashes, b: Hashes): boolean {
  return COLLECTIONS.every((c) => {
    const x = a[c] ?? {};
    const y = b[c] ?? {};
    const keys = Object.keys(x);
    return keys.length === Object.keys(y).length && keys.every((k) => x[k] === y[k]);
  });
}

const PICK: Partial<Record<Collection, (x: never, y: never) => unknown>> = {
  progress: pickItem.progress,
  notes: pickItem.notes,
  qa: pickItem.qa,
  practice: pickItem.practice,
  draft: pickItem.newer,
  sessionLog: pickItem.newer,
  qaNotes: pickItem.newer,
  itemNotes: pickItem.newer,
};

/**
 * Gộp `remote` vào `local` theo mốc chung `base`. Chỉ một bên đổi (hoặc xoá) thì theo bên đó;
 * một bên sửa, một bên xoá thì giữ bản sửa; cả hai cùng sửa thì chọn theo PICK (thường là bản mới hơn).
 */
export function merge3(base: Hashes, local: LearningState, remote: LearningState): LearningState {
  const l = flatten(local);
  const r = flatten(remote);
  const out = {} as Flat;
  for (const c of COLLECTIONS) {
    const items: [string, unknown][] = [];
    for (const k of new Set([...Object.keys(l[c]), ...Object.keys(r[c])])) {
      const x = Object.hasOwn(l[c], k) ? l[c][k] : undefined;
      const y = Object.hasOwn(r[c], k) ? r[c][k] : undefined;
      const hx = x === undefined ? undefined : hash(x);
      const hy = y === undefined ? undefined : hash(y);
      const was = base[c]?.[k];
      let v: unknown;
      if (hx === hy || hy === was) v = x;
      else if (hx === was) v = y;
      else if (x === undefined || y === undefined) v = x ?? y;
      else v = PICK[c] ? PICK[c](x as never, y as never) : x;
      if (v !== undefined) items.push([k, v]);
    }
    out[c] = Object.fromEntries(items);
  }
  return unflatten(out, local);
}

const BLANK: LearningState = { v: 1, progress: {}, bookmarks: [], notes: [], days: [], qa: {}, sessions: [], draft: null, sessionLog: [], qaNotes: {}, itemNotes: {}, practice: {}, qaLang: 'vi', reviewLang: 'vi' };

/** Phần dữ liệu gửi lên server: bỏ lựa chọn riêng của máy và mục hỏng (bên nhận cũng sẽ bỏ các mục đó). */
export function outgoing(s: LearningState): { body: string; hashes: Hashes } {
  const clean = parseBackup(serializeBackup(unflatten(flatten(s), BLANK))).data;
  return { body: serializeBackup(clean), hashes: hashesOf(clean) };
}
