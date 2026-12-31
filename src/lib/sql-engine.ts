'use client';

// Engine chấm Practice SQL chạy ngay trong trình duyệt: người học viết cú pháp
// MySQL/PostgreSQL, câu lệnh được dịch sang SQLite (xem ./tsql) rồi chạy trên
// sql.js (WebAssembly) với DB mẫu dựng từ SEED_SQL; chấm bằng cách so tập kết
// quả với câu đáp án trên cùng một DB.

import initSqlJs, { type Database } from 'sql.js';
import { PRACTICE_TABLES, SEED_SQL, type SqlExercise } from './practice';
import { CHINOOK_TABLES } from './practice-chinook';
import { SAKILA_TABLES } from './practice-sakila';
import { MYSTERY_TABLES } from './practice-mystery';
import { EMPLOYEES_TABLES } from './practice-employees';
import { DATAQA_SEED_SQL, DATAQA_TABLES } from './practice-dataqa';
import { stripSqlComments, translateTsql } from './tsql';

export type PracticeDbId = 'company' | 'chinook' | 'sakila' | 'employees' | 'mystery' | 'dataqa';

export interface QueryResult {
  columns: string[];
  rows: (string | number | null)[][];
}

export interface TablePreview {
  name: string;
  columns: string[];
  rows: (string | number | null)[][];
  total: number;
}

let sqlPromise: ReturnType<typeof initSqlJs> | null = null;

function getSql(): ReturnType<typeof initSqlJs> {
  if (!sqlPromise) {
    sqlPromise = (async () => {
      // Tự tải file wasm rồi đưa thẳng cho sql.js (wasmBinary) thay vì để thư viện
      // tự tìm đường dẫn + biên dịch streaming — tránh lỗi tuỳ thuộc cách bundler
      // đóng gói và cách host phục vụ file .wasm.
      const res = await fetch('/sql-wasm.wasm');
      if (!res.ok) throw new Error(`Không tải được /sql-wasm.wasm (HTTP ${res.status}).`);
      const wasmBinary = await res.arrayBuffer();
      return initSqlJs({ wasmBinary });
    })();
    // Lỗi thì bỏ promise đã hỏng để lần gọi sau thử lại từ đầu.
    sqlPromise.catch(() => {
      sqlPromise = null;
    });
  }
  return sqlPromise;
}

const dbPromises = new Map<PracticeDbId, Promise<Database>>();

function getDb(dbId: PracticeDbId): Promise<Database> {
  let p = dbPromises.get(dbId);
  if (!p) {
    p = (async () => {
      const SQL = await getSql();
      if (dbId === 'dataqa') {
        const db = new SQL.Database();
        db.run(DATAQA_SEED_SQL);
        return db;
      }
      if (dbId !== 'company') {
        const res = await fetch(`/${dbId}.sqlite`);
        if (!res.ok) throw new Error(`Không tải được /${dbId}.sqlite (HTTP ${res.status}).`);
        const buf = await res.arrayBuffer();
        return new SQL.Database(new Uint8Array(buf));
      }
      const db = new SQL.Database();
      db.run(SEED_SQL);
      return db;
    })();
    p.catch(() => {
      dbPromises.delete(dbId);
    });
    dbPromises.set(dbId, p);
  }
  return p;
}

function execToResult(db: Database, sql: string): QueryResult {
  const res = db.exec(sql);
  if (!res.length) return { columns: [], rows: [] };
  const { columns, values } = res[res.length - 1];
  return { columns, rows: values.map((row) => row.map((v) => (v instanceof Uint8Array ? '' : v))) };
}

const FORBIDDEN = /\b(insert|update|delete|drop|alter|create|replace|truncate|attach|detach|pragma|vacuum|reindex|grant|revoke)\b/i;

/** Kiểm tra câu SQL của người học: chỉ cho SELECT/WITH, một câu lệnh duy nhất. Trả về thông báo lỗi hoặc null. */
export function validateQuery(sql: string): string | null {
  const cleaned = stripSqlComments(sql).trim().replace(/;+\s*$/, '');
  if (!cleaned) return 'Hãy viết câu SQL trước đã.';
  if (cleaned.includes(';')) return 'Chỉ chạy một câu lệnh mỗi lần (bỏ dấu ; ở giữa).';
  if (!/^(select|with)\b/i.test(cleaned)) return 'Chỉ hỗ trợ câu truy vấn SELECT (hoặc WITH ... SELECT).';
  if (FORBIDDEN.test(cleaned)) return 'Câu lệnh chứa từ khóa không được phép trong bài luyện truy vấn.';
  return null;
}

/** Chạy câu SQL (MySQL/PostgreSQL) của người học trên DB được chọn. Ném Error nếu lỗi. */
export async function runUserQuery(sql: string, dbId: PracticeDbId): Promise<QueryResult> {
  const invalid = validateQuery(sql);
  if (invalid) throw new Error(invalid);
  const db = await getDb(dbId);
  try {
    return execToResult(db, translateTsql(sql));
  } catch (e) {
    throw new Error(e instanceof Error ? e.message : 'Câu SQL lỗi.');
  }
}

/**
 * Đoán dòng (đếm từ 1) gây ra lỗi `message` trong câu SQL của người học. sql.js không trả vị trí lỗi,
 * nên: lỗi "no such column/table/function: x" → dòng dùng sai x; còn lại → biên dịch thử
 * (prepare, không chạy) các đoạn đầu câu lệnh dài dần, đoạn ngắn nhất cho ra đúng lỗi đó kết thúc ở dòng lỗi.
 * Không đoán được thì trả null.
 */
export async function locateErrorLine(sql: string, dbId: PracticeDbId, message: string): Promise<number | null> {
  const lines = sql.split('\n');
  let db: Database;
  try {
    db = await getDb(dbId);
  } catch {
    return null;
  }
  const errorOf = (text: string): string | null => {
    try {
      db.prepare(translateTsql(text)).free();
      return null;
    } catch (e) {
      return e instanceof Error ? e.message : '';
    }
  };
  const missing = message.match(/no such (column|table|function): ([^\s]+)/i);
  if (missing) {
    const code = lines.map((l) => stripSqlComments(l));
    const name = missing[2].toLowerCase();
    const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    // Tìm đúng tên trong thông báo trước ("e.employee_id" không khớp "ep.employee_id" hay "x.e.employee_id");
    // không thấy (vd. viết `e`.`employee_id`) mới tìm theo phần tên sau dấu chấm.
    const exact = new RegExp(`(^|[^\\w.])${esc(name)}(?!\\w)`, 'gi');
    const bare = new RegExp(`(^|[^\\w])${esc(name.split('.').pop()!)}(?!\\w)`, 'gi');
    for (const re of [exact, bare]) {
      const hits = code.flatMap((l, i) => (l.search(re) >= 0 ? [i] : []));
      if (!hits.length) continue;
      if (hits.length > 1 && missing[1].toLowerCase() === 'column') {
        // Cùng một tên có thể đúng ở vế trên, sai ở vế dưới của UNION: thay dần bằng NULL từ dưới lên,
        // lỗi biến mất ở dòng nào thì đó là dòng sai đầu tiên.
        const trial = [...code];
        for (const i of [...hits].reverse()) {
          trial[i] = trial[i].replace(re, '$1NULL');
          if (errorOf(trial.join('\n')) !== message) return i + 1;
        }
      }
      return hits[0] + 1;
    }
  }
  for (let k = 1; k <= lines.length; k++) {
    const part = lines.slice(0, k).join('\n');
    if (part.trim() && errorOf(part) === message) return k;
  }
  return null;
}

/** Bảng có từng này dòng trở xuống thì hiện đủ, để đề bài không nhắc tới dữ liệu mà người học không thấy. */
const FULL_PREVIEW_ROWS = 20;

/** Dữ liệu mẫu để hiển thị: cả bảng nếu nhỏ, không thì vài dòng đầu; kèm tổng số dòng của từng bảng. */
export async function getTablePreviews(dbId: PracticeDbId): Promise<TablePreview[]> {
  const db = await getDb(dbId);
  const tables: readonly string[] =
    dbId === 'chinook'
      ? CHINOOK_TABLES
      : dbId === 'sakila'
        ? SAKILA_TABLES
        : dbId === 'employees'
          ? EMPLOYEES_TABLES
          : dbId === 'mystery'
            ? MYSTERY_TABLES
            : dbId === 'dataqa'
              ? DATAQA_TABLES
              : PRACTICE_TABLES;
  return tables.map((name) => {
    const count = execToResult(db, `SELECT COUNT(*) AS n FROM ${name}`);
    const total = Number(count.rows[0]?.[0] ?? 0);
    const head = execToResult(db, `SELECT * FROM ${name} LIMIT ${total <= FULL_PREVIEW_ROWS ? FULL_PREVIEW_ROWS : 6}`);
    return { name, columns: head.columns, rows: head.rows, total };
  });
}

function normValue(v: string | number | null): string | number | null {
  if (typeof v === 'number') return Math.round(v * 100) / 100;
  return v;
}

function rowsEqual(a: (string | number | null)[][], b: (string | number | null)[][], ordered: boolean): boolean {
  const na = a.map((r) => r.map(normValue));
  const nb = b.map((r) => r.map(normValue));
  if (na.length !== nb.length) return false;
  if (ordered) return na.every((r, i) => JSON.stringify(r) === JSON.stringify(nb[i]));
  const sa = na.map((r) => JSON.stringify(r)).sort();
  const sb = nb.map((r) => JSON.stringify(r)).sort();
  return sa.every((r, i) => r === sb[i]);
}

export type CheckOutcome =
  | { ok: true; result: QueryResult }
  | { ok: false; reason: string; result?: QueryResult; expected?: QueryResult };

/** Chấm một bài: chạy câu của người học và câu đáp án, so hai tập kết quả. */
export async function checkExercise(exercise: SqlExercise, sql: string, dbId: PracticeDbId): Promise<CheckOutcome> {
  const invalid = validateQuery(sql);
  if (invalid) return { ok: false, reason: invalid };
  const db = await getDb(dbId);
  let result: QueryResult;
  try {
    result = execToResult(db, translateTsql(sql));
  } catch (e) {
    return { ok: false, reason: e instanceof Error ? e.message : 'Câu SQL lỗi.' };
  }
  const expected = execToResult(db, translateTsql(exercise.solution));
  if (result.columns.length !== expected.columns.length) {
    return {
      ok: false,
      reason: `Số cột chưa đúng: bạn ra ${result.columns.length} cột, đáp án có ${expected.columns.length} cột.`,
      result,
      expected,
    };
  }
  if (!rowsEqual(result.rows, expected.rows, exercise.ordered ?? false)) {
    return {
      ok: false,
      reason:
        result.rows.length !== expected.rows.length
          ? `Số dòng chưa đúng: bạn ra ${result.rows.length} dòng, đáp án có ${expected.rows.length} dòng.`
          : 'Các dòng chưa khớp với đáp án — xem bảng kỳ vọng bên dưới để đối chiếu.',
      result,
      expected,
    };
  }
  return { ok: true, result };
}
