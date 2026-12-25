'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, CheckCircle2, Copy, Eye, EyeOff, Lightbulb, Loader2, Play, Terminal, Trash2, X } from 'lucide-react';
import { EXERCISES, PRACTICE_TABLES, type SqlExercise } from '@/lib/practice';
import { CHINOOK_EXERCISES, CHINOOK_TABLES } from '@/lib/practice-chinook';
import { SAKILA_EXERCISES } from '@/lib/practice-sakila';
import { EMPLOYEES_EXERCISES } from '@/lib/practice-employees';
import { MYSTERY_STEPS } from '@/lib/practice-mystery';
import { DATAQA_EXERCISES } from '@/lib/practice-dataqa';
import { checkExercise, getTablePreviews, locateErrorLine, runUserQuery, validateQuery, type CheckOutcome, type PracticeDbId, type QueryResult, type TablePreview } from '@/lib/sql-engine';
import { deleteItemNote, deletePracticeAttempt, markPracticeDone, moveItemNote, saveItemNote, savePracticeAttempt, saveResume, useLearning, readLearning } from '@/lib/store';
import { ItemNote } from '../sticky-note';
import { cardHover, PageHeader, ProgressBar, timeAgo } from '../ui';
import { Btn } from './common';
import { Breadcrumb } from '@/components/breadcrumb';

/** Đề bài: đoạn trong dấu ` hiển thị dạng code. */
/** Chữ thường + `code` trong backtick. */
function InlineCode({ text }: { text: string }) {
  return (
    <>
      {text.split('`').map((part, i) =>
        i % 2 === 1 ? (
          <code key={i} className="rounded bg-bg px-1.5 py-0.5 font-mono text-[0.85em] text-accent">
            {part}
          </code>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}

/**
 * Tách đề thành [câu hỏi, câu "Kết quả …", phần còn lại]. Câu "Kết quả" kết thúc ở dấu chấm đầu tiên
 * nằm ngoài ngoặc đơn và ngoài backtick, theo sau là khoảng trắng + chữ hoa (hoặc hết chuỗi).
 */
function splitPrompt(text: string): { question: string; result: string | null; after: string } {
  const start = text.search(/(^|\s)Kết quả /);
  if (start < 0) return { question: text, result: null, after: '' };
  const from = text[start] === 'K' ? start : start + 1;
  let depth = 0;
  let inCode = false;
  let end = text.length;
  for (let i = from; i < text.length; i++) {
    const ch = text[i];
    if (ch === '`') inCode = !inCode;
    else if (!inCode && ch === '(') depth++;
    else if (!inCode && ch === ')') depth = Math.max(0, depth - 1);
    else if (!inCode && depth === 0 && ch === '.' && (i === text.length - 1 || /^\s+\p{Lu}/u.test(text.slice(i + 1, i + 4)))) {
      end = i + 1;
      break;
    }
  }
  return {
    question: text.slice(0, from).trim(),
    result: text.slice(from + 'Kết quả '.length, end).trim(),
    after: text.slice(end).trim(),
  };
}

function PromptText({ text }: { text: string }) {
  const { question, result, after } = splitPrompt(text);
  return (
    <div className="flex flex-col gap-3 leading-relaxed text-ink-2">
      {question && (
        <p className="text-ink">
          <InlineCode text={question} />
        </p>
      )}
      {result && (
        <div className="rounded-lg border border-line bg-bg px-3.5 py-2.5 text-sm">
          <span className="eyebrow mb-1 block">Kết quả cần có</span>
          <InlineCode text={result.charAt(0).toUpperCase() + result.slice(1)} />
        </div>
      )}
      {after && (
        <p>
          <InlineCode text={after} />
        </p>
      )}
    </div>
  );
}

function DataTable({ columns, rows }: { columns: string[]; rows: (string | number | null)[][] }) {
  const shown = rows.slice(0, 50);
  return (
    <div className="overflow-x-auto">
      {/* w-max + nowrap: bảng giữ chiều rộng tự nhiên của nội dung và cuộn ngang khi thừa,
          thay vì bị ép vừa khung làm chữ bóp cột / cắt mất cột cuối như trước. */}
      <table className="w-max min-w-full border-collapse text-sm">
        <thead>
          <tr>
            {columns.map((c, j) => (
              <th key={c} className={`border-b border-line px-3 py-2 font-mono text-xs font-medium whitespace-nowrap text-muted ${j === 0 ? 'text-left' : 'text-center'}`}>
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {shown.map((row, i) => (
            <tr key={i} className="border-b border-line/60 last:border-0">
              {row.map((v, j) => (
                <td key={j} className={`px-3 py-1.5 whitespace-nowrap ${j === 0 ? (typeof v === 'number' ? 'text-right tabular' : '') : `text-center ${typeof v === 'number' ? 'tabular' : ''}`}`}>
                  {v === null ? <span className="italic text-muted">NULL</span> : String(v)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {rows.length > shown.length && <p className="px-3 py-1.5 text-xs text-muted">… còn {rows.length - shown.length} dòng nữa</p>}
    </div>
  );
}

/** Các bảng một bài tập thực sự dùng tới, suy ra từ câu đáp án (FROM/JOIN) để chỉ hiển thị những bảng đó. */
function tablesForExercise(exercise: SqlExercise, dbId: PracticeDbId): string[] {
  const known: readonly string[] = dbId === 'chinook' ? CHINOOK_TABLES : PRACTICE_TABLES;
  const used = new Set<string>();
  for (const m of exercise.solution.matchAll(/\b(?:from|join)\s+([A-Za-z_][A-Za-z0-9_]*)/gi)) {
    const hit = known.find((t) => t.toLowerCase() === m[1].toLowerCase());
    if (hit) used.add(hit);
  }
  return known.filter((t) => used.has(t));
}

function SampleTables({ previews }: { previews: TablePreview[] }) {
  return (
    <div className="flex flex-col gap-4">
      {previews.map((t) => (
        <div key={t.name} className="overflow-hidden rounded-md border border-line">
          <div className="bg-surface px-3 py-2 font-mono text-[13px] font-semibold text-accent">{t.name}</div>
          <DataTable columns={t.columns} rows={t.rows} />
          {t.total > t.rows.length && <p className="px-3 py-1.5 text-xs text-muted">Hiển thị {t.rows.length}/{t.total} dòng</p>}
        </div>
      ))}
    </div>
  );
}

function ExerciseTiles({
  exercises,
  current,
  doneIds,
  onJump,
}: {
  exercises: SqlExercise[];
  current: number;
  doneIds: Set<string>;
  onJump: (i: number) => void;
}) {
  return (
    <div className="flex flex-col gap-3">
      <div className="grid grid-cols-6 gap-1.5 min-[1350px]:grid-cols-5">
        {exercises.map((ex, i) => {
          const done = doneIds.has(ex.id);
          const cur = i === current;
          return (
            <button
              key={ex.id}
              type="button"
              onClick={() => onJump(i)}
              aria-label={`Bài ${i + 1}: ${ex.title}`}
              className={`flex h-9 items-center justify-center rounded-lg border text-[13px] motion-safe:transition-colors ${
                cur
                  ? 'border-accent font-bold text-accent ring-1 ring-accent'
                  : done
                    ? 'border-success/50 bg-success/10 text-success hover:border-success'
                    : 'border-line bg-surface text-muted hover:border-ink-2 hover:text-ink'
              }`}
            >
              {i + 1}
            </button>
          );
        })}
      </div>
      <div className="flex flex-col gap-1 text-xs text-muted">
        <span className="inline-flex items-center gap-2">
          <span className="size-2 rounded-full bg-success" aria-hidden /> Đã làm đúng ({doneIds.size})
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="size-2 rounded-full bg-line" aria-hidden /> Chưa làm ({exercises.length - doneIds.size})
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="size-2 rounded-full border-2 border-accent" aria-hidden /> Bài hiện tại
        </span>
      </div>
    </div>
  );
}

function ExerciseView({
  exercise,
  exercises,
  dbId,
  index,
  previews,
  engineError,
  doneIds,
  onBack,
  onJump,
}: {
  exercise: SqlExercise;
  exercises: SqlExercise[];
  dbId: PracticeDbId;
  index: number;
  previews: TablePreview[] | null;
  engineError: string;
  doneIds: Set<string>;
  onBack: () => void;
  onJump: (i: number) => void;
}) {
  const s = useLearning();
  const attempt = s.practice?.[exercise.id];
  // Ô soạn thảo luôn bắt đầu TRỐNG (chỉ khôi phục bản nháp người học đã tự gõ và được lưu lại).
  const [sql, setSql] = useState(() => attempt?.sql ?? '');
  const [running, setRunning] = useState(false);
  const [checking, setChecking] = useState(false);
  const [run, setRun] = useState<QueryResult | null>(null);
  const [runError, setRunError] = useState('');
  const [outcome, setOutcome] = useState<CheckOutcome | null>(null);
  // Dòng (từ 1) đoán là gây lỗi SQL — hiện ở thông báo lỗi và tô đỏ ở cột số dòng.
  const [errLine, setErrLine] = useState<number | null>(null);
  const gutterRef = useRef<HTMLDivElement>(null);
  const [showHint, setShowHint] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);
  const [answerResult, setAnswerResult] = useState<QueryResult | null>(null);
  const [answerError, setAnswerError] = useState('');
  const [answerLoading, setAnswerLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const total = exercises.length;
  const isLast = index === total - 1;
  const dbLabel = DBS.find((d) => d.id === dbId)?.label ?? dbId;
  const noteLabel = `Practice · ${dbLabel} — Bài ${index + 1}: ${exercise.title}`;
  // Ngữ cảnh hiện tại cho nút nổi Tạo note: mở lại đúng bài đang làm.
  useEffect(() => {
    saveResume('practiceCtx', { label: noteLabel, href: `/practice?ex=${exercise.id}` });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [exercise.id, dbId, index]);
  const relevantTables = tablesForExercise(exercise, dbId);
  const filteredPreviews = previews?.filter((t) => relevantTables.includes(t.name));
  const tablesToShow = filteredPreviews && filteredPreviews.length > 0 ? filteredPreviews : previews;

  function edit(v: string) {
    setSql(v);
    savePracticeAttempt(exercise.id, v);
    setRun(null);
    setRunError('');
    setOutcome(null);
    setErrLine(null);
  }

  /** Lỗi do SQLite (không phải lỗi kiểm tra đầu vào) thì đoán dòng lỗi. */
  function findErrLine(message: string) {
    setErrLine(null);
    if (validateQuery(sql)) return;
    const q = sql;
    void locateErrorLine(q, dbId, message).then((line) => setErrLine(line));
  }

  async function doRun() {
    if (running) return;
    setRunning(true);
    setRunError('');
    try {
      setRun(await runUserQuery(sql, dbId));
    } catch (e) {
      setRun(null);
      const msg = e instanceof Error ? e.message : 'Câu SQL lỗi.';
      setRunError(msg);
      findErrLine(msg);
    } finally {
      setRunning(false);
    }
  }

  async function doCheck() {
    if (checking) return;
    setChecking(true);
    try {
      const o = await checkExercise(exercise, sql, dbId);
      setOutcome(o);
      if (!o.ok && !o.result) findErrLine(o.reason);
      else setErrLine(null);
      if (o.ok) {
        markPracticeDone(exercise.id);
        setRun(o.result);
        setRunError('');
      }
    } finally {
      setChecking(false);
    }
  }

  async function toggleAnswer() {
    const next = !showAnswer;
    setShowAnswer(next);
    if (next && !answerResult && !answerLoading) {
      setAnswerLoading(true);
      setAnswerError('');
      try {
        setAnswerResult(await runUserQuery(exercise.solution, dbId));
      } catch (e) {
        setAnswerError(e instanceof Error ? e.message : 'Không chạy được đáp án.');
      } finally {
        setAnswerLoading(false);
      }
    }
  }

  async function copyAnswer() {
    try {
      await navigator.clipboard.writeText(exercise.solution);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="flex flex-col gap-5">
      <Breadcrumb
        items={[
          { label: 'Học tập' },
          { label: 'Practice', onClick: onBack },
          { label: DBS.find((d) => d.id === dbId)?.label ?? dbId, onClick: onBack },
          { label: `Bài ${index + 1} — ${exercise.title}` },
        ]}
      />
      <div className="flex items-center gap-4">
        <ProgressBar value={total ? Math.round((doneIds.size / total) * 100) : 0} className="flex-1" />
        <span className="tabular text-sm text-muted">
          Bài {index + 1}/{total} · đã đúng {doneIds.size}/{total}
        </span>
        <button type="button" onClick={onBack} className="text-sm text-muted underline-offset-2 hover:text-ink hover:underline">
          Dừng
        </button>
      </div>

      <div className="relative">
        <div className="mb-4 min-[1350px]:hidden">
          <span className="eyebrow mb-2 block">Danh sách bài tập</span>
          <ExerciseTiles exercises={exercises} current={index} doneIds={doneIds} onJump={onJump} />
        </div>

        <article className="flex flex-col gap-5 rounded-2xl border border-line bg-surface p-5 shadow-pop sm:p-7">
          <div className="flex flex-col gap-2">
            <span className="eyebrow">
              {exercise.topic} · Mức {exercise.level}
            </span>
            <h2 className="font-display text-[22px] font-semibold leading-snug">{exercise.title}</h2>
            <PromptText text={exercise.prompt} />
          </div>

          {engineError ? (
            <p className="text-sm text-danger">{engineError}</p>
          ) : tablesToShow ? (
            <SampleTables previews={tablesToShow} />
          ) : (
            <p className="inline-flex items-center gap-2 text-sm text-muted">
              <Loader2 className="size-4 animate-spin" aria-hidden /> Đang tải dữ liệu mẫu…
            </p>
          )}

          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="eyebrow">Câu SQL của bạn</span>
              <span className="text-xs text-muted">MySQL / PostgreSQL · Ctrl+Enter để chạy thử</span>
            </div>
            <div className="relative overflow-hidden rounded-lg border border-line bg-bg motion-safe:transition-colors focus-within:border-accent">
            <div
              ref={gutterRef}
              aria-hidden
              className="pointer-events-none absolute inset-y-0 left-0 w-10 select-none overflow-hidden border-r border-line bg-sunk/60 py-3 text-right font-mono text-sm leading-relaxed text-muted"
            >
              {sql.split('\n').map((_, i) => (
                <div key={i} className={`pr-2 ${errLine === i + 1 ? 'bg-danger-soft font-semibold text-danger' : ''}`}>
                  {i + 1}
                </div>
              ))}
            </div>
            <textarea
              value={sql}
              onScroll={(e) => {
                if (gutterRef.current) gutterRef.current.scrollTop = e.currentTarget.scrollTop;
              }}
              wrap="off"
              onChange={(e) => edit(e.target.value)}
              onKeyDown={(e) => {
                if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                  e.preventDefault();
                  void doRun();
                }
              }}
              rows={8}
              spellCheck={false}
              placeholder="SELECT ..."
              className="block w-full resize-y bg-transparent py-3 pl-12 pr-3.5 font-mono text-sm leading-relaxed outline-none"
              aria-label="Câu SQL của bạn"
              aria-invalid={errLine != null || undefined}
            />
            </div>
          </div>

          <ItemNote
            key={exercise.id}
            note={s.itemNotes?.[`practice:${exercise.id}`]}
            onSave={(t) => saveItemNote(`practice:${exercise.id}`, noteLabel, t, `/practice?ex=${exercise.id}`)}
            onDelete={() => deleteItemNote(`practice:${exercise.id}`)}
            onMove={(x, y) => moveItemNote(`practice:${exercise.id}`, x, y)}
            createLabel="Tạo note"
            title={`Bài ${index + 1} — ${exercise.title}`}
            placeholder="Ghi lại kiến thức rút ra từ bài này…"
          />

          <div className="flex flex-wrap gap-2">
            <Btn onClick={() => onJump(index - 1)} disabled={index === 0} title={index === 0 ? 'Đây là bài đầu tiên' : 'Về bài trước'}>
              <ArrowLeft className="size-4" aria-hidden /> Quay lại
            </Btn>
            <Btn tone="primary" onClick={() => void doRun()} disabled={running}>
              {running ? <Loader2 className="size-4 animate-spin" aria-hidden /> : <Play className="size-4" aria-hidden />}
              {running ? 'Đang chạy…' : 'Chạy thử'}
            </Btn>
            <Btn onClick={() => void doCheck()} disabled={checking}>
              {checking ? <Loader2 className="size-4 animate-spin" aria-hidden /> : <Check className="size-4" aria-hidden />}
              {checking ? 'Đang kiểm tra…' : 'Kiểm tra'}
            </Btn>
            <Btn onClick={() => setShowHint((v) => !v)}>
              <Lightbulb className="size-4" aria-hidden /> Gợi ý
            </Btn>
            <Btn onClick={() => void toggleAnswer()} aria-expanded={showAnswer}>
              {showAnswer ? <EyeOff className="size-4" aria-hidden /> : <Eye className="size-4" aria-hidden />}
              {showAnswer ? 'Ẩn đáp án' : 'Xem đáp án'}
            </Btn>
            {!isLast ? (
              <Btn tone="primary" onClick={() => onJump(index + 1)} className="ml-auto">
                Bài tiếp <ArrowRight className="size-4" aria-hidden />
              </Btn>
            ) : (
              <Btn tone="primary" onClick={onBack} className="ml-auto">
                Về danh sách
              </Btn>
            )}
          </div>

          {showHint && (
            <p className="rounded-lg border border-line bg-bg px-3.5 py-2.5 text-sm text-ink-2">{exercise.hint}</p>
          )}

          {showAnswer && (
            <div className="flex flex-col gap-3 rounded-lg border border-line bg-bg px-3.5 py-3">
              <div className="flex items-center justify-between gap-2">
                <span className="eyebrow">Đáp án</span>
                <button
                  type="button"
                  onClick={() => void copyAnswer()}
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-line bg-surface px-3 text-sm font-medium text-ink-2 motion-safe:transition hover:border-ink-2"
                >
                  {copied ? <Check className="size-4" aria-hidden /> : <Copy className="size-4" aria-hidden />}
                  {copied ? 'Đã sao chép' : 'Sao chép'}
                </button>
              </div>
              <pre className="overflow-x-auto rounded-lg border border-line bg-surface px-3.5 py-3 font-mono text-sm leading-relaxed whitespace-pre">{exercise.solution}</pre>
              {answerLoading ? (
                <p className="inline-flex items-center gap-2 text-sm text-muted">
                  <Loader2 className="size-4 animate-spin" aria-hidden /> Đang chạy đáp án…
                </p>
              ) : answerError ? (
                <p className="font-mono text-[13px] text-danger">{answerError}</p>
              ) : answerResult ? (
                <div className="flex flex-col gap-2">
                  <span className="eyebrow">Kết quả đúng ({answerResult.rows.length} dòng)</span>
                  <div className="overflow-hidden rounded-lg border border-line bg-surface">
                    <DataTable columns={answerResult.columns} rows={answerResult.rows} />
                  </div>
                </div>
              ) : null}
            </div>
          )}

          {attempt?.done && !outcome && (
            <p className="inline-flex items-center gap-2 text-sm font-medium text-success">
              <CheckCircle2 className="size-4" aria-hidden /> Bạn đã làm đúng bài này.
            </p>
          )}

          {runError && (
            <p className="rounded-lg border border-danger/40 bg-danger-soft px-3.5 py-2.5 font-mono text-[13px] text-danger">
              {errLine != null && <span className="font-semibold">Dòng {errLine}: </span>}
              {runError}
            </p>
          )}

          {outcome &&
            (outcome.ok ? (
              <p className="inline-flex items-center gap-2 rounded-lg border border-success/40 bg-success-soft px-3.5 py-2.5 text-sm font-medium text-success">
                <CheckCircle2 className="size-4 shrink-0" aria-hidden /> Chính xác! Kết quả của bạn khớp với đáp án ({outcome.result.rows.length} dòng).
              </p>
            ) : (
              <p className="inline-flex items-start gap-2 rounded-lg border border-danger/40 bg-danger-soft px-3.5 py-2.5 text-sm text-danger">
                <X className="mt-0.5 size-4 shrink-0" aria-hidden />
                <span>
                  {!outcome.result && errLine != null && <span className="font-semibold">Dòng {errLine}: </span>}
                  {outcome.reason}
                </span>
              </p>
            ))}

          {run && (
            <div className="flex flex-col gap-2">
              <span className="eyebrow">Kết quả của bạn</span>
              <div className="overflow-hidden rounded-lg border border-line">
                <DataTable columns={run.columns} rows={run.rows} />
              </div>
              {run.rows.length === 0 && <p className="text-sm text-muted">Câu truy vấn chạy được nhưng không ra dòng nào.</p>}
            </div>
          )}

          {outcome && !outcome.ok && outcome.expected && (
            <div className="flex flex-col gap-2">
              <span className="eyebrow">Kết quả kỳ vọng (đáp án)</span>
              <div className="overflow-hidden rounded-lg border border-line">
                <DataTable columns={outcome.expected.columns} rows={outcome.expected.rows} />
              </div>
            </div>
          )}
        </article>

        <aside className="absolute bottom-0 left-full top-0 ml-8 hidden w-[218px] min-[1350px]:block">
          <div className="sticky top-24 rounded-xl border border-line bg-surface p-4 shadow-pop">
            <span className="eyebrow mb-3 block">Danh sách bài tập</span>
            <ExerciseTiles exercises={exercises} current={index} doneIds={doneIds} onJump={onJump} />
          </div>
        </aside>
      </div>
    </div>
  );
}

const DBS: { id: PracticeDbId; label: string }[] = [
  { id: 'company', label: 'Database công ty' },
  { id: 'chinook', label: 'Chinook · Cửa hàng nhạc' },
  { id: 'sakila', label: 'Sakila · Cho thuê phim' },
  { id: 'employees', label: 'Employees · Nhân sự lớn' },
  { id: 'mystery', label: 'Phá án · Murder Mystery' },
  { id: 'dataqa', label: 'Kiểm dữ liệu QA' },
];

export function SqlPractice() {
  const s = useLearning();
  const [dbId, setDbId] = useState<PracticeDbId>('company');
  const [current, setCurrent] = useState<number | null>(null);
  const [previews, setPreviews] = useState<TablePreview[] | null>(null);
  const [engineError, setEngineError] = useState('');
  const [restored, setRestored] = useState(false);
  const exercises =
    dbId === 'company'
      ? EXERCISES
      : dbId === 'chinook'
        ? CHINOOK_EXERCISES
        : dbId === 'sakila'
          ? SAKILA_EXERCISES
          : dbId === 'employees'
            ? EMPLOYEES_EXERCISES
            : dbId === 'dataqa'
              ? DATAQA_EXERCISES
              : MYSTERY_STEPS;
  const doneIds = new Set(exercises.filter((e) => s.practice?.[e.id]?.done).map((e) => e.id));
  // Mở thẳng một bài khi đến từ trang Ghi chú (/practice?ex=<exerciseId>).
  useEffect(() => {
    const ex = new URLSearchParams(window.location.search).get('ex');
    if (!ex) {
      // Vào lại đúng chỗ đã dừng: database và bài đang làm dở.
      const pos = readLearning().resume?.practice as { dbId?: PracticeDbId; current?: number | null } | undefined;
      if (pos?.dbId) setDbId(pos.dbId);
      if (pos?.current != null) setCurrent(pos.current);
      setRestored(true);
      return;
    }
    const banks: [PracticeDbId, SqlExercise[]][] = [
      ['chinook', CHINOOK_EXERCISES],
      ['sakila', SAKILA_EXERCISES],
      ['employees', EMPLOYEES_EXERCISES],
      ['mystery', MYSTERY_STEPS],
      ['dataqa', DATAQA_EXERCISES],
      ['company', EXERCISES],
    ];
    for (const [db, list] of banks) {
      const i = list.findIndex((e) => e.id === ex);
      if (i >= 0) {
        setDbId(db);
        setCurrent(i);
        setRestored(true);
        return;
      }
    }
    // Mã bài không tồn tại: quay về vị trí resume như vào trang bình thường.
    const pos = readLearning().resume?.practice as { dbId?: PracticeDbId; current?: number | null } | undefined;
    if (pos?.dbId) setDbId(pos.dbId);
    if (pos?.current != null) setCurrent(pos.current);
    setRestored(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    if (restored) saveResume('practice', { dbId, current });
  }, [restored, dbId, current]);

  useEffect(() => {
    let alive = true;
    setPreviews(null);
    setEngineError('');
    getTablePreviews(dbId)
      .then((p) => {
        if (alive) setPreviews(p);
      })
      .catch((e) => {
        if (alive) setEngineError(`Không khởi động được bộ máy chấm bài: ${e instanceof Error ? e.message : String(e)}`);
      });
    return () => {
      alive = false;
    };
  }, [dbId]);

  if (current !== null) {
    const exercise = exercises[current];
    return (
      <div className="mx-auto w-full max-w-[860px] px-4 py-8 sm:px-6">
        <ExerciseView
          key={exercise.id}
          exercise={exercise}
          exercises={exercises}
          dbId={dbId}
          index={current}
          previews={previews}
          engineError={engineError}
          doneIds={doneIds}
          onBack={() => setCurrent(null)}
          onJump={(i) => setCurrent(i)}
        />
      </div>
    );
  }

  let lastTopic = '';
  return (
    <div className="mx-auto flex w-full max-w-[860px] flex-col gap-8 px-4 py-8 sm:px-6">
      <PageHeader
        crumbs={[{ label: 'Học tập' }, { label: 'Practice' }]}
        title="Practice SQL"
        icon={<Terminal className="size-6" />}
        stat={{ value: `${exercises.length ? Math.round((doneIds.size / exercises.length) * 100) : 0}%`, label: 'hoàn thành' }}
        progress={{
          value: exercises.length ? Math.round((doneIds.size / exercises.length) * 100) : 0,
          label: 'Tiến độ học tập',
          sub: `${doneIds.size}/${exercises.length} bài đã làm đúng · ${DBS.find((d) => d.id === dbId)?.label ?? dbId}`,
        }}
      />

      <div className="flex w-fit max-w-full flex-wrap gap-1 rounded-xl border border-line bg-surface p-1" role="tablist" aria-label="Chọn database">
        {DBS.map((d) => (
          <button
            key={d.id}
            type="button"
            onClick={() => {
              setDbId(d.id);
              setCurrent(null);
            }}
            aria-pressed={dbId === d.id}
            className={`min-h-10 rounded-lg px-3.5 py-2 text-sm motion-safe:transition-colors sm:px-5 ${dbId === d.id ? 'bg-accent-soft font-semibold text-accent' : 'text-muted hover:text-ink'}`}
          >
            {d.label}
          </button>
        ))}
      </div>

      {(() => {
        // Lịch sử làm bài: 10 bài làm gần nhất ở mọi database (đang dở và đã làm đúng), gần nhất trước — bấm vào là mở lại đúng bài đó.
        const lookup = new Map<string, { exercise: SqlExercise; db: PracticeDbId; index: number }>();
        EXERCISES.forEach((e, i) => lookup.set(e.id, { exercise: e, db: 'company', index: i }));
        CHINOOK_EXERCISES.forEach((e, i) => lookup.set(e.id, { exercise: e, db: 'chinook', index: i }));
        SAKILA_EXERCISES.forEach((e, i) => lookup.set(e.id, { exercise: e, db: 'sakila', index: i }));
        EMPLOYEES_EXERCISES.forEach((e, i) => lookup.set(e.id, { exercise: e, db: 'employees', index: i }));
        MYSTERY_STEPS.forEach((e, i) => lookup.set(e.id, { exercise: e, db: 'mystery', index: i }));
        DATAQA_EXERCISES.forEach((e, i) => lookup.set(e.id, { exercise: e, db: 'dataqa', index: i }));
        const history = Object.entries(s.practice ?? {})
          .filter(([, a]) => a.done || a.sql?.trim())
          .flatMap(([id, a]) => {
            const hit = lookup.get(id);
            return hit ? [{ id, at: a.at, done: !!a.done, ...hit }] : [];
          })
          .sort((x, y) => y.at - x.at)
          .slice(0, 10);
        return (
          <section className="flex flex-col gap-3">
            <h2 className="eyebrow">Lịch sử làm bài</h2>
            {history.length === 0 ? (
              <p className="rounded-xl border border-dashed border-line bg-surface px-4 py-3.5 text-sm text-muted">
                Chưa làm bài nào. Mở một bài và bắt đầu viết SQL — bài vừa làm sẽ hiện ở đây để bạn mở lại.
              </p>
            ) : (
              <ul className="flex flex-col divide-y divide-line overflow-hidden rounded-xl border border-line bg-surface">
              {history.map(({ id, at, done, exercise, db, index }) => (
                <li key={id} className="flex items-center gap-2 px-4 py-3">
                  <button
                    type="button"
                    onClick={() => {
                      setDbId(db);
                      setCurrent(index);
                    }}
                    className="flex min-w-0 flex-1 flex-col text-left hover:text-accent"
                  >
                    <span className="font-medium">{exercise.title}</span>
                    <span className="text-xs text-muted">
                      {DBS.find((d) => d.id === db)?.label ?? db} · {done ? <span className="text-success">Đã làm đúng</span> : 'Đang làm dở'} · {timeAgo(at)}
                    </span>
                  </button>
                  {!done && (
                  <button
                    type="button"
                    aria-label="Xoá bản nháp này"
                    title="Xoá bản nháp này"
                    onClick={() => {
                      if (window.confirm('Xoá bản nháp của bài này?')) deletePracticeAttempt(id);
                    }}
                    className="grid size-8 shrink-0 place-items-center rounded text-muted hover:bg-sunk hover:text-danger"
                  >
                    <Trash2 className="size-4" aria-hidden />
                  </button>
                  )}
                </li>
              ))}
              </ul>
            )}
          </section>
        );
      })()}

      <section className="flex flex-col gap-5">
        {exercises.map((ex, i) => {
          const head = ex.topic !== lastTopic ? ex.topic : null;
          lastTopic = ex.topic;
          const done = doneIds.has(ex.id);
          const attempted = !!s.practice?.[ex.id]?.sql && !done;
          return (
            <div key={ex.id} className="flex flex-col gap-2">
              {head && <h2 className="eyebrow mt-2">{head}</h2>}
              <button
                type="button"
                onClick={() => setCurrent(i)}
                className={`flex min-h-11 items-center gap-3.5 rounded-xl border border-line bg-surface px-4 py-3.5 text-left ${cardHover}`}
              >
                <span
                  className={`flex size-9 shrink-0 items-center justify-center rounded-lg border text-[13px] font-semibold ${
                    done ? 'border-success/50 bg-success/10 text-success' : 'border-line text-muted'
                  }`}
                >
                  {i + 1}
                </span>
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="font-medium">{ex.title}</span>
                  <span className="text-xs text-muted">Mức {ex.level}{attempted ? ' · đang làm dở' : ''}</span>
                </span>
                {done && <CheckCircle2 className="size-5 shrink-0 text-success" aria-hidden />}
              </button>
            </div>
          );
        })}
      </section>

      {dbId === 'chinook' && (
        <p className="text-xs text-muted">
          Database Chinook © Luis Rocha — giấy phép MIT (github.com/lerocha/chinook-database). Đã làm đúng {doneIds.size}/
          {exercises.length} bài của database này.
        </p>
      )}

      {dbId === 'sakila' && (
        <p className="text-xs text-muted">
          Database Sakila © Oracle — giấy phép BSD (database mẫu chính thức của MySQL). Đã làm đúng {doneIds.size}/
          {exercises.length} bài của database này.
        </p>
      )}

      {dbId === 'employees' && (
        <p className="text-xs text-muted">
          Database employees (test_db) — dữ liệu của Fusheng Wang & Carlo Zaniolo, lược đồ của Giuseppe Maxia, giấy phép CC
          BY-SA 3.0. Bản ở đây là bản rút gọn (mẫu 1/60 nhân viên, giữ trọn lịch sử của họ) từ bộ đầy đủ 300.024 nhân viên. Đã
          làm đúng {doneIds.size}/{exercises.length} bài của database này.
        </p>
      )}

      {dbId === 'dataqa' && (
        <p className="text-xs text-muted">
          Database tự soạn với dữ liệu giả và lỗi bẩn cài sẵn có chủ đích (trùng, mồ côi, NULL, sai định dạng, lệch đối soát) để
          luyện truy vấn kiểm dữ liệu khi test. Đã làm đúng {doneIds.size}/{exercises.length} bài của database này.
        </p>
      )}

      {dbId === 'mystery' && (
        <p className="text-xs text-muted">
          SQL Murder Mystery của Knight Lab, Đại học Northwestern (tác giả Joon Park & Cathy He) — code theo giấy phép MIT,
          nội dung theo CC BY-SA 4.0; phần dẫn truyện tiếng Việt là bản chuyển thể. Đã phá án được {doneIds.size}/
          {exercises.length} bước.
        </p>
      )}
    </div>
  );
}
