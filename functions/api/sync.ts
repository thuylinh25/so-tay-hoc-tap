import { type Ctx, isAdmin, json, badRequest, unauthorized } from '../_lib/auth';

// Dữ liệu học cá nhân (ghi chú, tiến độ, lịch ôn) dùng chung giữa các máy. Chỉ admin đọc/ghi được.
// Server chỉ giữ nguyên khối JSON và số phiên bản; việc gộp nằm ở client (src/lib/sync-merge.ts).

const MAX_CHARS = 12_000_000;
// D1 giới hạn 2 MB mỗi ô; một ký tự tối đa 3 byte UTF-8 nên 600k ký tự luôn vừa.
const CHUNK = 600_000;

function versionParam(ctx: Ctx, name: string): number | null {
  const raw = new URL(ctx.request.url).searchParams.get(name);
  return raw !== null && /^\d{1,15}$/.test(raw) ? Number(raw) : null;
}

const currentVersion = async (ctx: Ctx) => (await ctx.env.DB.prepare('SELECT version FROM learning_state WHERE id = 1').first<number>('version')) ?? 0;

// GET /api/sync?have=<phiên bản đang có> — trùng phiên bản thì không gửi lại dữ liệu.
export const onRequestGet = async (ctx: Ctx): Promise<Response> => {
  if (!(await isAdmin(ctx))) return unauthorized();
  const have = versionParam(ctx, 'have');
  if (have && have === (await currentVersion(ctx))) return json({ version: have, unchanged: true });
  const rows = (
    await ctx.env.DB.prepare(
      'SELECT s.version AS version, c.data AS data FROM learning_state s JOIN learning_chunks c ON c.version = s.version WHERE s.id = 1 ORDER BY c.i',
    ).all<{ version: number; data: string }>()
  ).results;
  if (!rows.length) return json({ version: await currentVersion(ctx), data: null });
  return json({ version: rows[0].version, data: rows.map((r) => r.data).join('') });
};

// PUT /api/sync?version=<phiên bản đã gộp> — thân là JSON. Máy khác đã ghi trước thì trả 409 để client gộp lại.
export const onRequestPut = async (ctx: Ctx): Promise<Response> => {
  if (!(await isAdmin(ctx))) return unauthorized();
  const base = versionParam(ctx, 'version');
  if (base === null) return badRequest('Thiếu version');
  const text = await ctx.request.text();
  if (!text.startsWith('{')) return badRequest('Dữ liệu không hợp lệ');
  if (text.length > MAX_CHARS) return json({ error: 'Dữ liệu quá lớn' }, { status: 413 });
  if (base !== (await currentVersion(ctx))) return json({ error: 'conflict' }, { status: 409 });

  const next = base + 1;
  const db = ctx.env.DB;
  const now = Date.now();
  // batch() là một transaction. `token` cho biết lần ghi này có thắng không: nếu máy khác vừa ghi xong
  // thì UPDATE không khớp version và mọi lệnh sau đều không làm gì.
  const token = crypto.randomUUID();
  const won = 'EXISTS (SELECT 1 FROM learning_state WHERE id = 1 AND token = ?)';
  const statements = [
    db.prepare("INSERT OR IGNORE INTO learning_state (id,version,token,updatedAt) VALUES (1,0,'',?)").bind(now),
    db.prepare('UPDATE learning_state SET version = ?, token = ?, updatedAt = ? WHERE id = 1 AND version = ?').bind(next, token, now, base),
    db.prepare(`DELETE FROM learning_chunks WHERE ${won}`).bind(token),
  ];
  for (let start = 0, i = 0; start < text.length; i++) {
    let end = Math.min(start + CHUNK, text.length);
    // Không cắt giữa một cặp surrogate (emoji), nếu không ký tự đó sẽ hỏng khi lưu.
    const last = text.charCodeAt(end - 1);
    if (end < text.length && last >= 0xd800 && last <= 0xdbff) end--;
    statements.push(db.prepare(`INSERT INTO learning_chunks (version,i,data) SELECT ?,?,? WHERE ${won}`).bind(next, i, text.slice(start, end), token));
    start = end;
  }
  const results = await db.batch(statements);
  if (!(results[1].meta as { changes?: number }).changes) return json({ error: 'conflict' }, { status: 409 });
  return json({ version: next });
};
