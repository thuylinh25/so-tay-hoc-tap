// Dịch cú pháp MySQL/PostgreSQL (và tương thích ngược một tập T-SQL cũ) sang
// SQLite, để người học viết SQL kiểu MySQL/PostgreSQL mà vẫn chấm được ngay
// trong trình duyệt (sql.js). Chỉ dịch các cấu trúc dùng trong bộ bài Practice
// và các biến thể thường gặp:
//   LIMIT/OFFSET (gốc SQLite) · SELECT TOP n → LIMIT n (tương thích ngược)
//   EXTRACT(YEAR/MONTH/DAY FROM x) · YEAR/MONTH/DAY · DATE_FORMAT/TO_CHAR
//   DATEDIFF(a,b) 2 tham số · DATE_ADD/DATE_SUB INTERVAL · x ± INTERVAL 'n unit'
//   NOW/CURDATE/CURRENT_DATE · LENGTH · CONCAT/CONCAT_WS · COALESCE/IFNULL
//   ILIKE → LIKE · x::kiểu → bỏ cast · `tên`/[tên] → "tên" · WITH → WITH RECURSIVE
// Ngoài tập này (biến, thủ tục…) không hỗ trợ — bộ bài không dùng.

interface CallMatch {
  start: number;
  end: number; // vị trí ngay sau dấu ) đóng
  args: string[];
}

/** Tìm lời gọi hàm `name(...)` đầu tiên trong text và tách tham số theo dấu phẩy ở tầng ngoài cùng. */
function findCall(text: string, name: string): CallMatch | null {
  const re = new RegExp(`\\b${name}\\s*\\(`, 'i');
  const m = re.exec(text);
  if (!m) return null;
  const open = m.index + m[0].length - 1;
  let depth = 0;
  for (let i = open; i < text.length; i++) {
    const ch = text[i];
    if (ch === '(') depth++;
    else if (ch === ')') {
      depth--;
      if (depth === 0) {
        const inner = text.slice(open + 1, i);
        const args: string[] = [];
        let d = 0;
        let last = 0;
        for (let j = 0; j < inner.length; j++) {
          if (inner[j] === '(') d++;
          else if (inner[j] === ')') d--;
          else if (inner[j] === ',' && d === 0) {
            args.push(inner.slice(last, j).trim());
            last = j + 1;
          }
        }
        args.push(inner.slice(last).trim());
        return { start: m.index, end: i + 1, args };
      }
    }
  }
  return null;
}

/** Thay mọi lời gọi `name(...)` bằng kết quả của fn(args); fn trả null = giữ nguyên lời gọi đó
 *  (đánh dấu tạm để bỏ qua, vẫn dịch tiếp các lời gọi khác cùng tên). Lặp tới khi ổn định. */
function rewriteCalls(text: string, name: string, fn: (args: string[]) => string | null): string {
  for (let pass = 0; pass < 40; pass++) {
    const call = findCall(text, name);
    if (!call) return text;
    const replacement = fn(call.args);
    if (replacement === null) {
      text = text.slice(0, call.start) + `\u0004${name}\u0005` + text.slice(call.start + name.length);
      continue;
    }
    text = text.slice(0, call.start) + replacement + text.slice(call.end);
  }
  return text;
}

const DATEPART_EXPR: Record<string, (x: string) => string> = {
  year: (x) => `CAST(strftime('%Y', ${x}) AS INTEGER)`,
  yy: (x) => `CAST(strftime('%Y', ${x}) AS INTEGER)`,
  yyyy: (x) => `CAST(strftime('%Y', ${x}) AS INTEGER)`,
  quarter: (x) => `CAST((CAST(strftime('%m', ${x}) AS INTEGER) + 2) / 3 AS INTEGER)`,
  qq: (x) => `CAST((CAST(strftime('%m', ${x}) AS INTEGER) + 2) / 3 AS INTEGER)`,
  q: (x) => `CAST((CAST(strftime('%m', ${x}) AS INTEGER) + 2) / 3 AS INTEGER)`,
  month: (x) => `CAST(strftime('%m', ${x}) AS INTEGER)`,
  mm: (x) => `CAST(strftime('%m', ${x}) AS INTEGER)`,
  m: (x) => `CAST(strftime('%m', ${x}) AS INTEGER)`,
  day: (x) => `CAST(strftime('%d', ${x}) AS INTEGER)`,
  dd: (x) => `CAST(strftime('%d', ${x}) AS INTEGER)`,
  d: (x) => `CAST(strftime('%d', ${x}) AS INTEGER)`,
  dayofyear: (x) => `CAST(strftime('%j', ${x}) AS INTEGER)`,
  dy: (x) => `CAST(strftime('%j', ${x}) AS INTEGER)`,
  y: (x) => `CAST(strftime('%j', ${x}) AS INTEGER)`,
  hour: (x) => `CAST(strftime('%H', ${x}) AS INTEGER)`,
  hh: (x) => `CAST(strftime('%H', ${x}) AS INTEGER)`,
  minute: (x) => `CAST(strftime('%M', ${x}) AS INTEGER)`,
  mi: (x) => `CAST(strftime('%M', ${x}) AS INTEGER)`,
  n: (x) => `CAST(strftime('%M', ${x}) AS INTEGER)`,
  second: (x) => `CAST(strftime('%S', ${x}) AS INTEGER)`,
  ss: (x) => `CAST(strftime('%S', ${x}) AS INTEGER)`,
  s: (x) => `CAST(strftime('%S', ${x}) AS INTEGER)`,
  weekday: (x) => `(CAST(strftime('%w', ${x}) AS INTEGER) + 1)`,
  dw: (x) => `(CAST(strftime('%w', ${x}) AS INTEGER) + 1)`,
};

function partName(raw: string, literals: string[]): string {
  const ph = /^\u0001(\d+)\u0002$/.exec(raw.trim());
  if (ph) {
    const lit = literals[Number(ph[1])] ?? '';
    return lit.replace(/^N?'|'$/g, '').toLowerCase();
  }
  return raw.trim().replace(/^["[]|["\]]$/g, '').toLowerCase();
}

/** Độ dài dấu mở comment một dòng tại vị trí i: `--`, `//` → 2; `#` (MySQL) → 1; không phải → 0. */
function lineCommentAt(input: string, i: number): number {
  const two = input.slice(i, i + 2);
  if (two === '--' || two === '//') return 2;
  return input[i] === '#' ? 1 : 0;
}

/** Bỏ mọi comment (`-- …`, `# …`, `// …`, `/* … *\/`) khỏi câu SQL, giữ nguyên nội dung trong chuỗi '…'. */
export function stripSqlComments(input: string): string {
  let out = '';
  for (let i = 0; i < input.length; ) {
    const ch = input[i];
    if (ch === "'") {
      let j = i + 1;
      while (j < input.length) {
        if (input[j] === "'") {
          if (input[j + 1] === "'") j += 2;
          else break;
        } else j++;
      }
      out += input.slice(i, j + 1);
      i = j + 1;
      continue;
    }
    if (lineCommentAt(input, i)) {
      const j = input.indexOf('\n', i);
      i = j === -1 ? input.length : j;
      continue;
    }
    if (ch === '/' && input[i + 1] === '*') {
      const j = input.indexOf('*/', i + 2);
      i = j === -1 ? input.length : j + 2;
      out += ' ';
      continue;
    }
    out += ch;
    i++;
  }
  return out;
}

export function translateTsql(input: string): string {
  // 1) Bảo vệ literal chuỗi và comment bằng placeholder (chứa \u0001<i>\u0002)
  //    để các bước dịch sau không đụng vào nội dung bên trong chúng.
  const literals: string[] = [];
  let text = '';
  for (let i = 0; i < input.length; ) {
    const ch = input[i];
    const isQuoteStart = ch === "'" || ((ch === 'N' || ch === 'n') && input[i + 1] === "'");
    if (isQuoteStart) {
      let j = ch === "'" ? i + 1 : i + 2;
      while (j < input.length) {
        if (input[j] === "'") {
          if (input[j + 1] === "'") j += 2;
          else break;
        } else j++;
      }
      // Bỏ tiền tố N của literal Unicode (N'...') — SQLite không hiểu tiền tố này.
      literals.push(input.slice(ch === "'" ? i : i + 1, j + 1));
      text += `\u0001${literals.length - 1}\u0002`;
      i = j + 1;
      continue;
    }
    const lineComment = lineCommentAt(input, i);
    if (lineComment) {
      let j = input.indexOf('\n', i);
      if (j === -1) j = input.length;
      // # (MySQL) và // đổi thành -- để SQLite hiểu; luôn kết thúc bằng xuống dòng để
      // LIMIT gắn vào cuối câu (bước 9) không bị comment ở dòng cuối nuốt mất.
      literals.push(`--${input.slice(i + lineComment, j)}\n`);
      text += `\u0001${literals.length - 1}\u0002`;
      i = j;
      continue;
    }
    if (ch === '/' && input[i + 1] === '*') {
      let j = input.indexOf('*/', i + 2);
      j = j === -1 ? input.length : j + 2;
      literals.push(input.slice(i, j));
      text += `\u0001${literals.length - 1}\u0002`;
      i = j;
      continue;
    }
    text += ch;
    i++;
  }

  // 2) [tên] và `tên` → "tên"; bỏ tiền tố schema dbo.
  text = text.replace(/\[([^\]]+)\]/g, (_m, name: string) => `"${name.replace(/"/g, '""')}"`);
  text = text.replace(/`([^`]+)`/g, (_m, name: string) => `"${name.replace(/"/g, '""')}"`);
  text = text.replace(/"dbo"\s*\.\s*/gi, '').replace(/\bdbo\s*\.\s*/gi, '');

  // 2b) PostgreSQL: ILIKE → LIKE; bỏ cast kiểu ::text/::int/::date…
  text = text.replace(/\bILIKE\b/gi, 'LIKE');
  text = text.replace(/::\s*[A-Za-z]+(?:\s*\(\s*[\d,\s]+\))?(?:\s*\[\])?/g, '');

  // 3) CAST(x AS kiểu T-SQL) → CAST kiểu SQLite / date() / datetime()
  text = rewriteCalls(text, 'CAST', (args) => {
    if (args.length !== 1) return null;
    const m = /^([\s\S]+?)\s+AS\s+([A-Za-z]+)\s*(?:\(\s*[\d,\s]+\))?$/i.exec(args[0]);
    if (!m) return null;
    const [, expr, rawType] = m;
    const t = rawType.toUpperCase();
    if (['VARCHAR', 'NVARCHAR', 'CHAR', 'NCHAR', 'TEXT', 'NTEXT', 'UNIQUEIDENTIFIER'].includes(t)) return `CAST(${expr} AS TEXT)`;
    if (['INT', 'BIGINT', 'SMALLINT', 'TINYINT', 'BIT'].includes(t)) return `CAST(${expr} AS INTEGER)`;
    if (['DECIMAL', 'NUMERIC', 'MONEY', 'SMALLMONEY', 'FLOAT', 'REAL', 'DOUBLE'].includes(t)) return `CAST(${expr} AS REAL)`;
    if (t === 'DATE') return `date(${expr})`;
    if (['DATETIME', 'DATETIME2', 'SMALLDATETIME'].includes(t)) return `datetime(${expr})`;
    return null;
  });

  // 4) Các hàm ngày tháng và hàm vô hướng T-SQL
  const yearOf = (x: string) => `CAST(strftime('%Y', ${x}) AS INTEGER)`;
  const monthOf = (x: string) => `CAST(strftime('%m', ${x}) AS INTEGER)`;
  text = rewriteCalls(text, 'GETDATE', (a) => (a.length === 1 && a[0] === '' ? "datetime('now', 'localtime')" : null));
  text = rewriteCalls(text, 'NOW', (a) => (a.length === 1 && a[0] === '' ? "datetime('now', 'localtime')" : null));
  text = rewriteCalls(text, 'CURDATE', (a) => (a.length === 1 && a[0] === '' ? "date('now', 'localtime')" : null));
  text = rewriteCalls(text, 'CURTIME', (a) => (a.length === 1 && a[0] === '' ? "time('now', 'localtime')" : null));
  text = text.replace(/\bCURRENT_DATE\b/gi, "date('now', 'localtime')");
  text = text.replace(/\bCURRENT_TIMESTAMP\b/gi, "datetime('now', 'localtime')");
  // EXTRACT(YEAR|MONTH|DAY|HOUR|MINUTE|SECOND FROM x) — PostgreSQL và MySQL đều có.
  text = rewriteCalls(text, 'EXTRACT', (a) => {
    if (a.length !== 1) return null;
    const m = /^\s*([A-Za-z]+)\s+FROM\s+([\s\S]+)$/i.exec(a[0]);
    if (!m) return null;
    const f = DATEPART_EXPR[m[1].toLowerCase()];
    return f ? f(m[2].trim()) : null;
  });
  // DATE_FORMAT(x, '%Y-%m') của MySQL và TO_CHAR(x, 'YYYY-MM') của PostgreSQL.
  const fmtLiteral = (raw: string): string | null => {
    const ph = /^\u0001(\d+)\u0002$/.exec(raw.trim());
    return ph ? (literals[Number(ph[1])] ?? '').replace(/^N?'|'$/g, '') : null;
  };
  text = rewriteCalls(text, 'DATE_FORMAT', (a) => {
    if (a.length !== 2) return null;
    const pattern = fmtLiteral(a[1]);
    if (pattern === null || /%[^YymdHhSsi%]/.test(pattern)) return null;
    const mapped = pattern.replace(/%i/g, '%M').replace(/%s/g, '%S').replace(/%h/g, '%H');
    return `strftime('${mapped}', ${a[0]})`;
  });
  text = rewriteCalls(text, 'TO_CHAR', (a) => {
    if (a.length !== 2) return null;
    const pattern = fmtLiteral(a[1]);
    if (pattern === null) return null;
    if (/[A-Za-z]/.test(pattern.replace(/YYYY|YY|MM|DD|HH24|HH12|MI|SS/g, ''))) return null;
    const mapped = pattern
      .replace(/YYYY/g, '\u0003Y').replace(/YY/g, '\u0003y').replace(/MM/g, '\u0003m')
      .replace(/DD/g, '\u0003d').replace(/HH24/g, '\u0003H').replace(/HH12/g, '\u0003H')
      .replace(/MI/g, '\u0003M').replace(/SS/g, '\u0003S').replace(/\u0003/g, '%');
    return `strftime('${mapped}', ${a[0]})`;
  });
  // DATE_ADD/DATE_SUB(x, INTERVAL n DAY) của MySQL; x ± INTERVAL 'n day' của PostgreSQL.
  const intervalUnit = (u: string) => ({ year: 'years', month: 'months', week: 'days', day: 'days', hour: 'hours', minute: 'minutes', second: 'seconds' })[u.toLowerCase()] ?? null;
  for (const [fn, sign] of [['DATE_ADD', 1], ['DATE_SUB', -1]] as const) {
    text = rewriteCalls(text, fn, (a) => {
      if (a.length !== 2) return null;
      const m = /^INTERVAL\s+(-?\d+)\s+([A-Za-z]+)$/i.exec(a[1].trim());
      if (!m) return null;
      const unit = intervalUnit(m[2]);
      if (!unit) return null;
      const n = sign * Number(m[1]) * (m[2].toLowerCase() === 'week' ? 7 : 1);
      return `datetime(${a[0]}, '${n >= 0 ? '+' : ''}${n} ${unit}')`;
    });
  }
  text = text.replace(/([A-Za-z_][\w.]*|\u0001\d+\u0002)\s*([+-])\s*INTERVAL\s+(\u0001\d+\u0002)/gi, (whole, expr: string, op: string, ph: string) => {
    const lit = fmtLiteral(ph);
    const m = lit ? /^(-?\d+)\s+([A-Za-z]+)$/.exec(lit.trim()) : null;
    if (!m) return whole;
    const unit = intervalUnit(m[2]);
    if (!unit) return whole;
    const n = (op === '-' ? -1 : 1) * Number(m[1]) * (m[2].toLowerCase() === 'week' ? 7 : 1);
    return `datetime(${expr}, '${n >= 0 ? '+' : ''}${n} ${unit}')`;
  });
  text = rewriteCalls(text, 'GETUTCDATE', (a) => (a.length === 1 && a[0] === '' ? "datetime('now')" : null));
  text = rewriteCalls(text, 'SYSDATETIME', (a) => (a.length === 1 && a[0] === '' ? "datetime('now', 'localtime')" : null));
  text = rewriteCalls(text, 'YEAR', (a) => (a.length === 1 ? yearOf(a[0]) : null));
  text = rewriteCalls(text, 'MONTH', (a) => (a.length === 1 ? monthOf(a[0]) : null));
  text = rewriteCalls(text, 'DAY', (a) => (a.length === 1 ? `CAST(strftime('%d', ${a[0]}) AS INTEGER)` : null));
  text = rewriteCalls(text, 'DATEPART', (a) => {
    if (a.length !== 2) return null;
    const f = DATEPART_EXPR[partName(a[0], literals)];
    return f ? f(a[1]) : null;
  });
  text = rewriteCalls(text, 'DATEDIFF', (a) => {
    // MySQL: DATEDIFF(end, start) → số ngày.
    if (a.length === 2) return `CAST(julianday(date(${a[0]})) - julianday(date(${a[1]})) AS INTEGER)`;
    if (a.length !== 3) return null;
    const p = partName(a[0], literals);
    const [from, to] = [a[1], a[2]];
    switch (p) {
      case 'year':
      case 'yy':
      case 'yyyy':
        return `(${yearOf(to)} - ${yearOf(from)})`;
      case 'month':
      case 'mm':
      case 'm':
        return `((${yearOf(to)} - ${yearOf(from)}) * 12 + (${monthOf(to)} - ${monthOf(from)}))`;
      case 'day':
      case 'dd':
      case 'd':
        return `CAST(julianday(date(${to})) - julianday(date(${from})) AS INTEGER)`;
      case 'hour':
      case 'hh':
        return `CAST((julianday(${to}) - julianday(${from})) * 24 AS INTEGER)`;
      case 'minute':
      case 'mi':
      case 'n':
        return `CAST((julianday(${to}) - julianday(${from})) * 1440 AS INTEGER)`;
      case 'second':
      case 'ss':
      case 's':
        return `CAST((julianday(${to}) - julianday(${from})) * 86400 AS INTEGER)`;
      default:
        return null;
    }
  });
  text = rewriteCalls(text, 'DATEADD', (a) => {
    if (a.length !== 3) return null;
    const p = partName(a[0], literals);
    const [n, d] = [a[1], a[2]];
    const unit: Record<string, string> = {
      year: 'years', yy: 'years', yyyy: 'years',
      month: 'months', mm: 'months', m: 'months',
      day: 'days', dd: 'days', d: 'days',
      hour: 'hours', hh: 'hours',
      minute: 'minutes', mi: 'minutes', n: 'minutes',
      second: 'seconds', ss: 'seconds', s: 'seconds',
    };
    if (p === 'quarter' || p === 'qq' || p === 'q') return `datetime(${d}, (${n}) * 3 || ' months')`;
    if (p === 'week' || p === 'wk' || p === 'ww') return `datetime(${d}, (${n}) * 7 || ' days')`;
    return unit[p] ? `datetime(${d}, (${n}) || ' ${unit[p]}')` : null;
  });
  text = rewriteCalls(text, 'EOMONTH', (a) => {
    if (a.length === 1) return `date(${a[0]}, 'start of month', '+1 month', '-1 day')`;
    if (a.length === 2) return `date(${a[0]}, 'start of month', (${a[1]}) || ' months', '+1 month', '-1 day')`;
    return null;
  });
  text = rewriteCalls(text, 'FORMAT', (a) => {
    if (a.length !== 2) return null;
    const ph = /^\u0001(\d+)\u0002$/.exec(a[1].trim());
    if (!ph) return null;
    const pattern = (literals[Number(ph[1])] ?? '').replace(/^N?'|'$/g, '');
    if (/[a-zA-Z]/.test(pattern.replace(/yyyy|yy|MM|dd|HH|mm|ss/g, ''))) return null; // mẫu lạ (MMM, dddd…) — không dịch
    const mapped = pattern
      .replace(/yyyy/g, '\u0003Y')
      .replace(/MM/g, '\u0003m')
      .replace(/dd/g, '\u0003d')
      .replace(/HH/g, '\u0003H')
      .replace(/mm/g, '\u0003M')
      .replace(/ss/g, '\u0003S')
      .replace(/yy/g, '\u0003y')
      .replace(/\u0003/g, '%');
    return `strftime('${mapped}', ${a[0]})`;
  });
  text = rewriteCalls(text, 'LEN', (a) => (a.length === 1 ? `LENGTH(${a[0]})` : null));
  text = rewriteCalls(text, 'CHARINDEX', (a) => {
    if (a.length === 2) return `INSTR(${a[1]}, ${a[0]})`;
    if (a.length === 3)
      return `(CASE WHEN INSTR(SUBSTR(${a[1]}, ${a[2]}), ${a[0]}) = 0 THEN 0 ELSE INSTR(SUBSTR(${a[1]}, ${a[2]}), ${a[0]}) + ${a[2]} - 1 END)`;
    return null;
  });
  text = rewriteCalls(text, 'LEFT', (a) => (a.length === 2 ? `SUBSTR(${a[0]}, 1, ${a[1]})` : null));
  text = rewriteCalls(text, 'RIGHT', (a) => (a.length === 2 ? `SUBSTR(${a[0]}, -(${a[1]}))` : null));
  text = rewriteCalls(text, 'SUBSTRING', (a) => (a.length === 3 ? `SUBSTR(${a[0]}, ${a[1]}, ${a[2]})` : null));
  text = rewriteCalls(text, 'CONCAT', (a) => (a.length >= 2 ? `(${a.join(' || ')})` : a.length === 1 ? `(${a[0]})` : null));
  text = rewriteCalls(text, 'CONCAT_WS', (a) => {
    if (a.length < 2) return null;
    const sep = a[0];
    return `(${a.slice(1).join(` || ${sep} || `)})`;
  });
  text = rewriteCalls(text, 'IFNULL', (a) => (a.length === 2 ? `COALESCE(${a[0]}, ${a[1]})` : null));
  text = rewriteCalls(text, 'ISNULL', (a) => (a.length === 2 ? `COALESCE(${a[0]}, ${a[1]})` : null));
  text = rewriteCalls(text, 'IIF', (a) => (a.length === 3 ? `(CASE WHEN ${a[0]} THEN ${a[1]} ELSE ${a[2]} END)` : null));

  // 5) Nối chuỗi bằng + khi một vế là literal: 'a' + col / col + ' '
  text = text.replace(/(\u0002)\s*\+/g, '$1 ||').replace(/\s*\+\s*(\u0001)/g, ' || $1');

  // 6) OFFSET … FETCH / OFFSET … ROWS (phong cách phân trang T-SQL)
  let limit: number | null = null;
  let offset: number | null = null;
  const fetchM = /\bOFFSET\s+(\d+)\s+ROWS?\s+FETCH\s+(?:NEXT|FIRST)\s+(\d+)\s+ROWS?\s+ONLY\b/i.exec(text);
  if (fetchM) {
    offset = Number(fetchM[1]);
    limit = Number(fetchM[2]);
    text = text.replace(fetchM[0], '');
  } else {
    const offM = /\bOFFSET\s+(\d+)\s+ROWS?\b/i.exec(text);
    if (offM) {
      offset = Number(offM[1]);
      text = text.replace(offM[0], '');
    }
  }

  // 7) SELECT TOP n ở tầng ngoài cùng → LIMIT ở cuối câu
  if (limit === null) {
    const topRe = /\bSELECT\b(\s+(?:DISTINCT|ALL)\b)?\s+TOP\s+(?:\(\s*(\d+)\s*\)|(\d+))(\s+PERCENT)?/gi;
    let m: RegExpExecArray | null;
    while ((m = topRe.exec(text)) !== null) {
      const before = text.slice(0, m.index);
      let depth = 0;
      for (const ch of before) {
        if (ch === '(') depth++;
        else if (ch === ')') depth--;
      }
      if (depth !== 0 || m[4]) continue;
      limit = Number(m[2] ?? m[3]);
      text = text.slice(0, m.index) + `SELECT${m[1] ?? ''}` + text.slice(m.index + m[0].length);
      break;
    }
  }

  // 8) CTE đệ quy của T-SQL không có từ khóa RECURSIVE, SQLite thì bắt buộc có.
  text = text.replace(/^(\s*)WITH\s+(?!RECURSIVE\b)/i, '$1WITH RECURSIVE ');

  // 9) Gắn LIMIT/OFFSET và khôi phục literal
  text = text.replace(/[\s;]+$/, '');
  if (limit !== null) text += ` LIMIT ${limit}`;
  if (offset !== null) text += limit === null ? ` LIMIT -1 OFFSET ${offset}` : ` OFFSET ${offset}`;
  text = text.replace(/\u0001(\d+)\u0002/g, (_m, i: string) => literals[Number(i)] ?? '');
  // Các lời gọi không dịch được đã bị đánh dấu ở bước 4 — trả lại tên gốc.
  text = text.replace(/\u0004([A-Za-z]+)\u0005/g, '$1');
  return text;
}
