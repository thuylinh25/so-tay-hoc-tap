'use client';

import Link from 'next/link';
import { useEffect, useState, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, CheckCircle2, CircleX, Copy, Eye, EyeOff, Lightbulb, Loader2, Play, Route, SkipForward, Trash2, Undo2 } from 'lucide-react';
import { AUTOMATION_EXERCISES, AUTOMATION_TRACKS, type AutoExercise, type AutoTrack } from '@/lib/practice-automation';
import { previewHtml, runCode, type RunReport } from '@/lib/code-runner';
import { deleteItemNote, deletePracticeAttempt, markPracticeDone, markPracticeWrong, moveItemNote, readLearning, saveItemNote, savePracticeAttempt, saveResume, setPracticeSkipped, useLearning } from '@/lib/store';
import { ItemNote } from '../sticky-note';
import { cardHover, PageHeader, ProgressBar, timeAgo } from '../ui';
import { Btn } from './common';
import { CodeEditor, ExerciseTiles, practiceStatus, PromptText, STATUS_LABEL, STATUS_TILE } from './exercise-parts';
import { Breadcrumb } from '@/components/breadcrumb';

const KIND_LABEL: Record<AutoExercise['kind'], string> = {
  js: 'Tự chấm',
  ts: 'Tự chấm',
  pm: 'Tự chấm',
  dom: 'Tự chấm',
  html: 'Tự chấm',
  css: 'Tự chấm',
  self: 'Tự đánh giá',
};

function CodeBlock({ code }: { code: string }) {
  return <pre className="whitespace-pre-wrap break-words rounded-lg border border-line bg-surface px-3.5 py-3 font-mono text-[13px] leading-relaxed">{code}</pre>;
}

/** Trang xem trước, không chạy script (sandbox rỗng). */
function Preview({ html, title }: { html: string; title: string }) {
  return <iframe title={title} sandbox="" srcDoc={html} className="h-48 w-full rounded-lg border border-line bg-white" />;
}

function ExerciseView({
  exercise,
  track,
  index,
  doneIds,
  onBack,
  onJump,
}: {
  exercise: AutoExercise;
  track: AutoTrack;
  index: number;
  doneIds: Set<string>;
  onBack: () => void;
  onJump: (i: number) => void;
}) {
  const s = useLearning();
  const attempt = s.practice?.[exercise.id];
  const [code, setCode] = useState(() => attempt?.sql ?? '');
  const [running, setRunning] = useState(false);
  const [report, setReport] = useState<RunReport | null>(null);
  const [ranCode, setRanCode] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);
  const [copied, setCopied] = useState(false);
  const [checked, setChecked] = useState<boolean[]>(() => (exercise.checklist ?? []).map(() => false));
  const exercises = track.exercises;
  const total = exercises.length;
  const isLast = index === total - 1;
  const auto = exercise.kind !== 'self';
  const noteKey = `practice:${exercise.id}`;
  const noteLabel = `Practice · Automation ${track.label} — Bài ${index + 1}: ${exercise.title}`;
  useEffect(() => {
    saveResume('practiceCtx', { label: noteLabel, href: `/practice?ex=${exercise.id}` });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [exercise.id]);

  const passed = report != null && !report.error && report.tests.length > 0 && report.tests.every((t) => t.ok);
  const errLine = report && code === ranCode ? (report.errLine ?? null) : null;

  function edit(v: string) {
    setCode(v);
    savePracticeAttempt(exercise.id, v);
  }

  async function doRun() {
    if (running || !auto || !exercise.tests) return;
    setRunning(true);
    try {
      const r = await runCode({ kind: exercise.kind as Exclude<AutoExercise['kind'], 'self'>, code, tests: exercise.tests, fixture: exercise.fixture });
      setReport(r);
      setRanCode(code);
      if (!r.error && r.tests.length > 0 && r.tests.every((t) => t.ok)) markPracticeDone(exercise.id);
      else if (code.trim()) markPracticeWrong(exercise.id);
    } catch (e) {
      if (code.trim()) markPracticeWrong(exercise.id);
      setReport({ tests: [], logs: [], error: e instanceof Error ? e.message : String(e) });
      setRanCode(code);
    } finally {
      setRunning(false);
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

  const showFixture = !!exercise.fixture;
  const previewable = exercise.kind === 'dom' || exercise.kind === 'css' || exercise.kind === 'html';

  return (
    <div className="flex flex-col gap-5">
      <Breadcrumb
        items={[
          { label: 'Practice', onClick: onBack },
          { label: `Automation · ${track.label}`, onClick: onBack },
          { label: `Bài ${index + 1} — ${exercise.title}` },
        ]}
      />
      <div className="flex items-center gap-4">
        <ProgressBar value={total ? Math.round((doneIds.size / total) * 100) : 0} className="flex-1" />
        <span className="tabular text-sm text-muted">
          Bài {index + 1}/{total} · đã xong {doneIds.size}/{total}
        </span>
        <button type="button" onClick={onBack} className="text-sm text-muted underline-offset-2 hover:text-ink hover:underline">
          Dừng
        </button>
      </div>

      <div className="relative">
        <div className="mb-4 rail:hidden">
          <span className="eyebrow mb-2 block">Danh sách bài tập</span>
          <ExerciseTiles exercises={exercises} current={index} doneIds={doneIds} onJump={onJump} />
        </div>

        <article className="flex flex-col gap-5 rounded-2xl border border-line bg-surface p-5 shadow-pop sm:p-7">
          <div className="flex flex-col gap-2">
            <span className="eyebrow">
              {exercise.topic} · Mức {exercise.level} · {KIND_LABEL[exercise.kind]}
            </span>
            <h2 className="font-display text-[22px] font-semibold leading-snug">{exercise.title}</h2>
            <PromptText text={exercise.prompt} />
          </div>

          {showFixture && (
            <div className="flex flex-col gap-2">
              <span className="eyebrow">{previewable ? 'Trang mẫu (HTML)' : 'Đoạn mẫu'}</span>
              <CodeBlock code={exercise.fixture ?? ''} />
              {previewable && <Preview html={previewHtml('html', exercise.fixture ?? '')} title="Xem trước trang mẫu" />}
            </div>
          )}

          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2">
              <span className="eyebrow">Bài làm của bạn · {exercise.lang}</span>
              <span className="text-xs text-muted">{auto ? 'Ctrl+Enter để chạy & chấm' : 'Viết xong thì mở đáp án mẫu để tự so'}</span>
            </div>
            <CodeEditor
              value={code}
              onChange={edit}
              onRun={auto ? () => void doRun() : undefined}
              errLine={errLine}
              rows={4}
              label={`Bài làm của bạn (${exercise.lang})`}
              placeholder={auto ? 'Viết code ở đây…' : 'Viết bài làm ở đây…'}
            />
            {exercise.kind === 'ts' && <p className="text-xs text-muted">Trình chạy thử chỉ bỏ phần khai báo kiểu rồi chạy, không kiểm lỗi kiểu — hãy tự khai báo kiểu cho đúng.</p>}
          </div>

          <ItemNote
            key={exercise.id}
            note={s.itemNotes?.[noteKey]}
            onSave={(t) => saveItemNote(noteKey, noteLabel, t, `/practice?ex=${exercise.id}`)}
            onDelete={() => deleteItemNote(noteKey)}
            onMove={(x, y) => moveItemNote(noteKey, x, y)}
            createLabel="Tạo note"
            title={`Bài ${index + 1} — ${exercise.title}`}
            placeholder="Ghi lại kiến thức rút ra từ bài này…"
          />

          <div className="flex flex-wrap gap-2">
            <Btn onClick={() => onJump(index - 1)} disabled={index === 0} title={index === 0 ? 'Đây là bài đầu tiên' : 'Về bài trước'}>
              <ArrowLeft className="size-4" aria-hidden /> Quay lại
            </Btn>
            {auto && (
              <Btn tone="primary" onClick={() => void doRun()} disabled={running}>
                {running ? <Loader2 className="size-4 animate-spin" aria-hidden /> : <Play className="size-4" aria-hidden />}
                {running ? 'Đang chạy…' : 'Chạy & chấm'}
              </Btn>
            )}
            <Btn onClick={() => setShowHint((v) => !v)}>
              <Lightbulb className="size-4" aria-hidden /> Gợi ý
            </Btn>
            <Btn onClick={() => setShowAnswer((v) => !v)} aria-expanded={showAnswer}>
              {showAnswer ? <EyeOff className="size-4" aria-hidden /> : <Eye className="size-4" aria-hidden />}
              {showAnswer ? 'Ẩn đáp án' : auto ? 'Xem đáp án' : 'Xem đáp án mẫu'}
            </Btn>
            <div className="ml-auto flex flex-wrap justify-end gap-2">
            {!attempt?.done &&
              (attempt?.skipped ? (
                <Btn onClick={() => setPracticeSkipped(exercise.id, false)}>
                  <Undo2 className="size-4" aria-hidden /> Bỏ dấu bỏ qua
                </Btn>
              ) : (
                <Btn
                  onClick={() => {
                    setPracticeSkipped(exercise.id, true);
                    if (isLast) onBack();
                    else onJump(index + 1);
                  }}
                  title="Đánh dấu bài này là đã bỏ qua (làm sau) và sang bài tiếp"
                >
                  <SkipForward className="size-4" aria-hidden /> Bỏ qua
                </Btn>
              ))}
            {!isLast ? (
              <Btn tone="primary" onClick={() => onJump(index + 1)}>
                Bài tiếp <ArrowRight className="size-4" aria-hidden />
              </Btn>
            ) : (
              <Btn tone="primary" onClick={onBack}>
                Về danh sách
              </Btn>
            )}
            </div>
          </div>

          {showHint && <p className="rounded-lg border border-line bg-bg px-3.5 py-2.5 text-sm text-ink-2">{exercise.hint}</p>}

          {showAnswer && (
            <div className="flex flex-col gap-3 rounded-lg border border-line bg-bg px-3.5 py-3">
              <div className="flex items-center justify-between gap-2">
                <span className="eyebrow">{auto ? 'Đáp án' : 'Đáp án mẫu'}</span>
                <button
                  type="button"
                  onClick={() => void copyAnswer()}
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-line bg-surface px-3 text-sm font-medium text-ink-2 motion-safe:transition hover:border-ink-2"
                >
                  {copied ? <Check className="size-4" aria-hidden /> : <Copy className="size-4" aria-hidden />}
                  {copied ? 'Đã sao chép' : 'Sao chép'}
                </button>
              </div>
              <CodeBlock code={exercise.solution} />
              {!auto && <p className="text-xs text-muted">Đây là một cách làm; bài của bạn khác vẫn đúng nếu đạt các tiêu chí bên dưới.</p>}
            </div>
          )}

          {!auto && exercise.checklist && (
            <fieldset className="flex flex-col gap-2 rounded-lg border border-line bg-bg px-3.5 py-3">
              <legend className="eyebrow px-1">Tự đánh giá</legend>
              {exercise.checklist.map((c, i) => (
                <label key={i} className="flex min-h-9 cursor-pointer items-start gap-2.5 text-sm text-ink-2">
                  <input
                    type="checkbox"
                    checked={checked[i] ?? false}
                    onChange={(e) => setChecked((prev) => prev.map((v, j) => (j === i ? e.target.checked : v)))}
                    className="mt-0.5 size-4 shrink-0 accent-[var(--color-accent)]"
                  />
                  <span>{c}</span>
                </label>
              ))}
              <div className="mt-1 flex flex-wrap items-center gap-3">
                <Btn
                  tone="primary"
                  onClick={() => markPracticeDone(exercise.id)}
                  disabled={!checked.every(Boolean) || !!attempt?.done}
                  title={checked.every(Boolean) ? undefined : 'Tích đủ các tiêu chí trước'}
                >
                  <CheckCircle2 className="size-4" aria-hidden /> Tôi đã làm đúng
                </Btn>
                {!checked.every(Boolean) && !attempt?.done && <span className="text-xs text-muted">Tích đủ {exercise.checklist.length} tiêu chí để đánh dấu hoàn thành.</span>}
              </div>
            </fieldset>
          )}

          {attempt?.done && !report && (
            <p className="inline-flex items-center gap-2 text-sm font-medium text-success">
              <CheckCircle2 className="size-4" aria-hidden /> {auto ? 'Bạn đã làm đúng bài này.' : 'Bạn đã đánh dấu hoàn thành bài này.'}
            </p>
          )}

          {report && (
            <div className="flex flex-col gap-3" aria-live="polite">
              {report.error ? (
                <p className="rounded-lg border border-danger/40 bg-danger-soft px-3.5 py-2.5 font-mono text-[13px] text-danger">
                  {errLine != null && <span className="font-semibold">Dòng {errLine}: </span>}
                  {report.error}
                </p>
              ) : passed ? (
                <p className="inline-flex items-center gap-2 rounded-lg border border-success/40 bg-success-soft px-3.5 py-2.5 text-sm font-medium text-success">
                  <CheckCircle2 className="size-4 shrink-0" aria-hidden /> Chính xác! Qua hết {report.tests.length} test.
                </p>
              ) : (
                <p className="inline-flex items-center gap-2 rounded-lg border border-danger/40 bg-danger-soft px-3.5 py-2.5 text-sm text-danger">
                  <CircleX className="size-4 shrink-0" aria-hidden /> Qua {report.tests.filter((t) => t.ok).length}/{report.tests.length} test.
                  {errLine != null && <span className="font-semibold">Lỗi ở dòng {errLine}.</span>}
                </p>
              )}
              {report.tests.length > 0 && (
                <ul className="flex flex-col divide-y divide-line overflow-hidden rounded-lg border border-line">
                  {report.tests.map((t, i) => (
                    <li key={i} className="flex items-start gap-2.5 px-3.5 py-2 text-sm">
                      {t.ok ? <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-success" aria-label="Qua" /> : <CircleX className="mt-0.5 size-4 shrink-0 text-danger" aria-label="Trượt" />}
                      <span className="flex min-w-0 flex-col">
                        <span className={t.ok ? 'text-ink-2' : 'font-medium text-ink'}>{t.name}</span>
                        {!t.ok && t.message && <span className="break-words font-mono text-[12.5px] text-danger">{t.message}</span>}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
              {report.logs.length > 0 && (
                <div className="flex flex-col gap-1.5">
                  <span className="eyebrow">console.log</span>
                  <pre className="max-h-48 overflow-auto rounded-lg border border-line bg-bg px-3.5 py-2.5 font-mono text-[12.5px] leading-relaxed whitespace-pre-wrap">{report.logs.join('\n')}</pre>
                </div>
              )}
              {(exercise.kind === 'html' || exercise.kind === 'css') && (
                <div className="flex flex-col gap-1.5">
                  <span className="eyebrow">Trang của bạn</span>
                  <Preview html={previewHtml(exercise.kind, ranCode, exercise.fixture)} title="Xem trước kết quả của bạn" />
                </div>
              )}
            </div>
          )}
        </article>

        <aside className="absolute bottom-0 left-full top-0 ml-8 hidden w-[218px] rail:block">
          <div className="sticky top-24 rounded-xl border border-line bg-surface p-4 shadow-pop">
            <span className="eyebrow mb-3 block">Danh sách bài tập</span>
            <ExerciseTiles exercises={exercises} current={index} doneIds={doneIds} onJump={onJump} />
          </div>
        </aside>
      </div>
    </div>
  );
}

/** Link tới chính /practice?ex=… phải tải lại trang để Practice đọc lại tham số ex. */
function LinkOrA({ href, className, children }: { href: string; className: string; children: ReactNode }) {
  return href.startsWith('/practice') ? (
    <a href={href} className={className}>
      {children}
    </a>
  ) : (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

type AutoPos = { trackId?: string; current?: number | null };

export function AutomationPractice({ modeSwitch }: { modeSwitch: ReactNode }) {
  const s = useLearning();
  const [trackId, setTrackId] = useState(AUTOMATION_TRACKS[0].id);
  const [current, setCurrent] = useState<number | null>(null);
  const [restored, setRestored] = useState(false);
  const track = AUTOMATION_TRACKS.find((t) => t.id === trackId) ?? AUTOMATION_TRACKS[0];
  const doneIds = new Set(track.exercises.filter((e) => s.practice?.[e.id]?.done).map((e) => e.id));
  const allDone = AUTOMATION_EXERCISES.filter((e) => s.practice?.[e.id]?.done).length;

  useEffect(() => {
    // ?ex= (từ trang Ghi chú), không thì bài mở gần nhất — kể cả khi lần trước đã quay về danh sách.
    const ex = new URLSearchParams(window.location.search).get('ex') ?? (readLearning().resume?.practiceAutoLast as string | undefined);
    const hit = ex ? AUTOMATION_TRACKS.map((t) => ({ t, i: t.exercises.findIndex((e) => e.id === ex) })).find((x) => x.i >= 0) : undefined;
    if (hit) {
      setTrackId(hit.t.id);
      setCurrent(hit.i);
    } else {
      const pos = readLearning().resume?.practiceAuto as AutoPos | undefined;
      const t = AUTOMATION_TRACKS.find((x) => x.id === pos?.trackId);
      if (t) {
        setTrackId(t.id);
        if (pos?.current != null && pos.current < t.exercises.length) setCurrent(pos.current);
      }
    }
    setRestored(true);
  }, []);
  useEffect(() => {
    if (restored) saveResume('practiceAuto', { trackId, current });
    if (restored && current !== null && track.exercises[current]) saveResume('practiceAutoLast', track.exercises[current].id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [restored, trackId, current]);

  if (current !== null && track.exercises[current]) {
    const exercise = track.exercises[current];
    return (
      <div className="mx-auto flex w-full max-w-[860px] flex-col gap-5 px-4 py-8 sm:px-6">
        {modeSwitch}
        <ExerciseView key={exercise.id} exercise={exercise} track={track} index={current} doneIds={doneIds} onBack={() => setCurrent(null)} onJump={(i) => setCurrent(i)} />
      </div>
    );
  }

  const pct = AUTOMATION_EXERCISES.length ? Math.round((allDone / AUTOMATION_EXERCISES.length) * 100) : 0;
  const lookup = new Map<string, { exercise: AutoExercise; track: AutoTrack; index: number }>();
  AUTOMATION_TRACKS.forEach((t) => t.exercises.forEach((e, i) => lookup.set(e.id, { exercise: e, track: t, index: i })));
  const history = Object.entries(s.practice ?? {})
    .filter(([, a]) => a.done || a.sql?.trim())
    .flatMap(([id, a]) => {
      const hit = lookup.get(id);
      return hit ? [{ id, at: a.at, done: !!a.done, ...hit }] : [];
    })
    .sort((x, y) => y.at - x.at)
    .slice(0, 1);
  let lastTopic = '';

  return (
    <div className="mx-auto flex w-full max-w-[860px] flex-col gap-8 px-4 py-8 sm:px-6">
      <PageHeader
        crumbs={[{ label: 'Practice' }]}
        title="Practice"
        icon={<Route className="size-6" />}
        stat={{ value: `${pct}%`, label: 'hoàn thành' }}
        progress={{ value: pct, label: 'Tiến độ lộ trình', sub: `${allDone}/${AUTOMATION_EXERCISES.length} bài · Lộ trình Automation Tester` }}
      />

      {modeSwitch}

      <div className="flex w-fit max-w-full flex-wrap gap-1 rounded-xl border border-line bg-surface p-1" role="tablist" aria-label="Chọn tháng hoặc chuyên mục">
        {AUTOMATION_TRACKS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => {
              setTrackId(t.id);
              setCurrent(null);
            }}
            aria-pressed={trackId === t.id}
            className={`min-h-10 rounded-lg px-3.5 py-2 text-sm motion-safe:transition-colors sm:px-4 ${trackId === t.id ? 'bg-accent-soft font-semibold text-accent' : 'text-muted hover:text-ink'}`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <section className="flex flex-col gap-3 rounded-xl border border-line bg-surface px-5 py-4">
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <span className="eyebrow block">Nội dung · {track.label}</span>
            <p className="mt-1 font-medium">{track.content}</p>
          </div>
          <div>
            <span className="eyebrow block">Kết quả cần đạt</span>
            <p className="mt-1 font-medium">{track.goal}</p>
          </div>
        </div>
        {track.exercises.length > 0 && (
          <div className="flex items-center gap-3">
            <ProgressBar value={Math.round((doneIds.size / track.exercises.length) * 100)} className="flex-1" />
            <span className="tabular text-xs text-muted">
              {doneIds.size}/{track.exercises.length} bài
            </span>
          </div>
        )}
      </section>

      {history.length > 0 && (
        <section className="flex flex-col gap-3">
          <h2 className="eyebrow">Lịch sử làm bài</h2>
          <ul className="flex flex-col divide-y divide-line overflow-hidden rounded-xl border border-line bg-surface">
            {history.map(({ id, at, done, exercise, track: t, index }) => (
              <li key={id} className="flex items-center gap-2 px-4 py-3">
                <button
                  type="button"
                  onClick={() => {
                    setTrackId(t.id);
                    setCurrent(index);
                  }}
                  className="flex min-w-0 flex-1 flex-col text-left hover:text-accent"
                >
                  <span className="font-medium">{exercise.title}</span>
                  <span className="text-xs text-muted">
                    {t.label} · {done ? <span className="text-success">Đã xong</span> : s.practice?.[id]?.wrong ? <span className="text-danger">Làm sai</span> : 'Đang làm dở'} · {timeAgo(at)}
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
        </section>
      )}

      {track.exercises.length > 0 && (
        <section className="flex flex-col gap-5">
          {track.exercises.map((ex, i) => {
            const head = ex.topic !== lastTopic ? ex.topic : null;
            lastTopic = ex.topic;
            const st = practiceStatus(s.practice?.[ex.id]);
            const done = st === 'done';
            return (
              <div key={ex.id} className="flex flex-col gap-2">
                {head && <h2 className="eyebrow mt-2">{head}</h2>}
                <button type="button" onClick={() => setCurrent(i)} className={`flex min-h-11 items-center gap-3.5 rounded-xl border border-line bg-surface px-4 py-3.5 text-left ${cardHover}`}>
                  <span className={`flex size-9 shrink-0 items-center justify-center rounded-lg border text-[13px] font-semibold ${STATUS_TILE[st]}`}>{i + 1}</span>
                  <span className="flex min-w-0 flex-1 flex-col">
                    <span className="font-medium">{ex.title}</span>
                    <span className="text-xs text-muted">
                      Mức {ex.level} · {KIND_LABEL[ex.kind]} · {ex.lang}
                      {st !== 'none' && st !== 'done' ? ` · ${STATUS_LABEL[st]}` : ''}
                    </span>
                  </span>
                  {done && <CheckCircle2 className="size-5 shrink-0 text-success" aria-hidden />}
                </button>
              </div>
            );
          })}
        </section>
      )}

      {track.links && track.links.length > 0 && (
        <section className="flex flex-col gap-3">
          <h2 className="eyebrow">{track.exercises.length ? 'Phần đã có trong sổ tay' : 'Luyện tiếp ở'}</h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {track.links.map((l) => (
              <li key={l.href}>
                <LinkOrA href={l.href} className={`flex h-full flex-col gap-1 rounded-xl border border-line bg-surface px-4 py-3.5 ${cardHover}`}>
                  <span className="inline-flex items-center gap-1 font-medium">
                    {l.label} <ArrowUpRight className="size-4" aria-hidden />
                  </span>
                  <span className="text-xs text-muted">{l.note}</span>
                </LinkOrA>
              </li>
            ))}
          </ul>
        </section>
      )}

      <p className="text-xs text-muted">
        Bài “Tự chấm” chạy code ngay trong trình duyệt và chấm bằng test. Bài “Tự đánh giá” (Playwright, Git, CI/CD…) cần chạy trên máy của bạn: viết bài, so với đáp án mẫu
        rồi tích các tiêu chí. Dữ liệu trong bài đều là dữ liệu giả.
      </p>
    </div>
  );
}
