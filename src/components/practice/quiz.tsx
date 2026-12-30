'use client';

import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, ChevronDown, GraduationCap, RotateCcw, X } from 'lucide-react';
import { choicesFor, inScope, localizeAll, scopeFromUrl, scopeLabel, shuffle, sourceHref, useQa, type QaItem } from '@/lib/qa';
import { deleteQaNote, moveQaNote, recordAnswer, saveQaNote, saveResume, saveSession, useLearning, readLearning } from '@/lib/store';
import { ItemNote } from '../sticky-note';
import { PageHeader, ProgressBar, timeAgo } from '../ui';
import { AnswerBody, Btn, Kbd, QaGate, QaLangSelect, QuestionText, ScopeSelect, Segmented, SourceLink } from './common';

interface Question {
  item: QaItem;
  choices: string[];
  picked: number | null;
}

const quizable = (i: QaItem) => i.short.length > 0;

export function Quiz() {
  const items = useQa();
  const lang = useLearning().qaLang ?? 'vi';
  const localized = useMemo(() => (Array.isArray(items) ? localizeAll(items, lang) : items), [items, lang]);
  return (
    <div className="mx-auto flex w-full max-w-[860px] flex-col gap-6 px-4 py-8 sm:px-8">
      <PageHeader
        crumbs={[{ label: 'Quiz' }]}
        title="Quiz trắc nghiệm"
        icon={<GraduationCap className="size-6" />}
        stat={Array.isArray(localized) ? { value: String(localized.filter((i) => i.short.length > 0).length), label: 'câu hỏi' } : undefined}
      >
        Mỗi câu có 4 phương án. Phương án sai là đáp án của các câu khác cùng chủ đề trong tài liệu, không phải nội dung tự bịa. Câu trả lời sai sẽ vào Flashcards để ôn lại.
      </PageHeader>
      <QaGate items={localized}>{(all) => <QuizRunner all={all} />}</QaGate>
    </div>
  );
}

function QuizRunner({ all }: { all: QaItem[] }) {
  const s = useLearning();
  const [scope, setScope] = useState('all');
  const [size, setSize] = useState(10);
  const [questions, setQuestions] = useState<Question[] | null>(null);
  const [index, setIndex] = useState(0);
  const [showWhy, setShowWhy] = useState(false);
  const [restored, setRestored] = useState(false);
  // Mở từ cuối bài đọc (?scope=): chọn sẵn phạm vi bài đó. Đọc một lần rồi bỏ khỏi URL để tải lại trang vẫn mở đúng lượt đang dở.
  const [linked] = useState(() => scopeFromUrl(all));
  // Đang có lượt dở ở phạm vi khác: giữ nguyên bản lưu đó cho tới khi người học thật sự bắt đầu lượt mới.
  const keepSaved = useRef(false);
  // Vào lại đúng chỗ đã dừng: phạm vi, số câu và lượt làm đang dở (câu nào đã chọn gì).
  useEffect(() => {
    const pos = readLearning().resume?.quiz as
      | { scope?: string; size?: number; index?: number; questions?: { id: string; choices: string[]; picked: number | null }[] | null }
      | undefined;
    if (pos) {
      if (pos.scope) setScope(pos.scope);
      if (pos.size) setSize(pos.size);
      if (pos.questions?.length && (!linked || linked === pos.scope)) {
        const byId = new Map(all.map((i) => [i.id, i]));
        const restoredQs = pos.questions.flatMap((q) => {
          const item = byId.get(q.id);
          return item ? [{ item, choices: q.choices, picked: q.picked }] : [];
        });
        if (restoredQs.length && (pos.index ?? 0) < restoredQs.length) {
          setQuestions(restoredQs);
          setIndex(pos.index ?? 0);
        }
      }
    }
    if (linked) {
      keepSaved.current = !!pos?.questions?.length && linked !== pos.scope;
      setScope(linked);
      window.history.replaceState(null, '', window.location.pathname);
    }
    setRestored(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    if (!restored) return;
    if (questions) keepSaved.current = false;
    if (keepSaved.current) return;
    const active = questions && index < questions.length ? questions : null;
    saveResume('quiz', {
      scope,
      size,
      index,
      questions: active ? active.map((q) => ({ id: q.item.id, choices: q.choices, picked: q.picked })) : null,
    });
  }, [restored, scope, size, questions, index]);

  const usable = useMemo(() => all.filter(quizable), [all]);
  const pool = useMemo(() => usable.filter((i) => inScope(i, scope)), [usable, scope]);

  function start() {
    startWith(shuffle(pool).slice(0, size));
  }

  function startWith(items: QaItem[]) {
    setQuestions(items.map((item) => ({ item, choices: choicesFor(item, usable), picked: null })));
    setIndex(0);
    setShowWhy(false);
  }

  const finished = questions !== null && index >= questions.length;
  const current = questions && !finished ? questions[index] : null;

  function pick(n: number) {
    if (!current || current.picked !== null || !questions) return;
    const correct = current.choices[n] === current.item.short;
    recordAnswer(current.item.id, correct);
    const next = questions.map((q, i) => (i === index ? { ...q, picked: n } : q));
    setQuestions(next);
    if (index === questions.length - 1) {
      saveSession({ kind: 'quiz', scope, total: next.length, right: next.filter((q) => q.choices[q.picked!] === q.item.short).length });
    }
  }

  function advance() {
    setIndex((i) => i + 1);
    setShowWhy(false);
  }

  useEffect(() => {
    if (!current) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLElement && e.target.closest('input,textarea,select')) return;
      if (current.picked === null && /^[1-4]$/.test(e.key)) pick(Number(e.key) - 1);
      else if (current.picked !== null && e.key === 'Enter') advance();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  if (!questions) {
    const recent = s.sessions.filter((x) => x.kind === 'quiz').slice(-5).reverse();
    return (
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-6 rounded-2xl border border-line bg-surface p-5 sm:p-6">
          <ScopeSelect items={all} value={scope} onChange={setScope} filter={quizable} />
        <div className="flex flex-wrap gap-6">
          <QaLangSelect />
          <Segmented label="Số câu" value={size} onChange={setSize} options={[10, 20, 30].map((n) => ({ value: n, label: String(n) }))} />
        </div>
          <Btn tone="primary" onClick={start} disabled={pool.length < 4} className="self-start">
            <GraduationCap className="size-4" aria-hidden /> Làm {Math.min(size, pool.length)} câu
          </Btn>
        </div>
        {recent.length > 0 && (
          <section className="flex flex-col gap-2">
            <h2 className="eyebrow">Lần làm gần đây</h2>
            <ul className="flex flex-col divide-y divide-line overflow-hidden rounded-xl border border-line bg-surface text-sm">
              {recent.map((r) => (
                <li key={r.at} className="flex items-center gap-3 px-4 py-2.5">
                  <span className="flex-1">{scopeLabel(r.scope)}</span>
                  <span className="tabular font-medium">
                    {r.right}/{r.total}
                  </span>
                  <span className="w-28 text-right text-xs text-muted">{timeAgo(r.at)}</span>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    );
  }

  if (finished) return <Result questions={questions} scope={scope} onRestart={start} onRetry={(items) => startWith(shuffle(items))} onBack={() => setQuestions(null)} />;

  const q = current!;
  const answered = q.picked !== null;
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3 text-xs text-muted">
        <ProgressBar value={Math.round((index / questions.length) * 100)} className="flex-1" />
        <span className="tabular">
          Câu {index + 1}/{questions.length}
        </span>
        <button type="button" onClick={() => setQuestions(null)} className="underline-offset-2 hover:text-ink hover:underline">
          Dừng
        </button>
      </div>

      <article className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-5 shadow-pop sm:p-7">
        <span className="eyebrow">{q.item.group ?? scopeLabel(`doc:${q.item.doc}`)}</span>
        <QuestionText item={q.item} />
        <ol className="flex flex-col gap-2">
          {q.choices.map((c, n) => {
            const isRight = c === q.item.short;
            const tone = !answered
              ? 'border-line hover:border-accent hover:bg-accent-soft'
              : isRight
                ? 'border-success bg-success-soft'
                : n === q.picked
                  ? 'border-danger bg-danger-soft'
                  : 'border-line opacity-60';
            return (
              <li key={n}>
                <button
                  type="button"
                  disabled={answered}
                  onClick={() => pick(n)}
                  className={`flex min-h-11 w-full items-start gap-3 rounded-lg border px-3.5 py-3 text-left text-sm motion-safe:transition-colors ${tone}`}
                >
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border border-current/40 font-mono text-[0.7rem]">
                    {answered && isRight ? <Check className="size-3.5 text-success" /> : answered && n === q.picked ? <X className="size-3.5 text-danger" /> : n + 1}
                  </span>
                  <span className="flex-1">{c}</span>
                </button>
              </li>
            );
          })}
        </ol>

        {answered && (
          <div className="flex flex-col gap-3 border-t border-line pt-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className={`text-sm font-medium ${q.choices[q.picked!] === q.item.short ? 'text-success' : 'text-danger'}`}>
                {q.choices[q.picked!] === q.item.short ? 'Chính xác!' : 'Chưa đúng. Câu này đã được thêm vào Flashcards.'}
              </span>
              <button type="button" onClick={() => setShowWhy((v) => !v)} className="inline-flex items-center gap-1 text-sm text-accent">
                Đáp án đầy đủ <ChevronDown className={`size-4 transition-transform ${showWhy ? 'rotate-180' : ''}`} aria-hidden />
              </button>
            </div>
            {showWhy && <AnswerBody item={q.item} />}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <SourceLink item={q.item} />
              <Btn tone="primary" onClick={advance}>
                {index === questions.length - 1 ? 'Xem kết quả' : 'Câu tiếp'} <Kbd>Enter</Kbd>
              </Btn>
            </div>
          </div>
        )}
      </article>

      <ItemNote
        key={q.item.id}
        note={s.qaNotes?.[q.item.id]}
        onSave={(t) => saveQaNote(q.item.id, t)}
        onDelete={() => deleteQaNote(q.item.id)}
        onMove={(x, y) => moveQaNote(q.item.id, x, y)}
        createLabel="Tạo note cho câu này"
        placeholder="Ghi lại kiến thức rút ra từ câu này…"
      />
    </div>
  );
}

function Result({ questions, scope, onRestart, onRetry, onBack }: { questions: Question[]; scope: string; onRestart: () => void; onRetry: (items: QaItem[]) => void; onBack: () => void }) {
  const isRight = (q: Question) => q.choices[q.picked!] === q.item.short;
  const right = questions.filter(isRight).length;
  const pct = Math.round((right / questions.length) * 100);
  const wrong = questions.filter((q) => !isRight(q));

  // Điểm theo nhóm (chủ đề trong tài liệu) để chỉ ra phần còn yếu.
  const groups = new Map<string, { right: number; total: number }>();
  for (const q of questions) {
    const g = q.item.group ?? scopeLabel(`doc:${q.item.doc}`);
    const v = groups.get(g) ?? { right: 0, total: 0 };
    v.total++;
    if (isRight(q)) v.right++;
    groups.set(g, v);
  }
  const ranked = [...groups.entries()].sort((a, b) => a[1].right / a[1].total - b[1].right / b[1].total);

  return (
    <div className="flex flex-col gap-6">
      <section className="flex flex-col items-center gap-1 rounded-2xl border border-line bg-gradient-to-br from-accent-soft via-surface to-surface px-6 py-8 text-center">
        <span className="eyebrow">{scopeLabel(scope)}</span>
        <span className={`font-display text-5xl font-bold tabular ${pct >= 80 ? 'text-success' : pct >= 50 ? 'text-warn' : 'text-danger'}`}>
          {right}/{questions.length}
        </span>
        <span className="text-sm text-muted">{pct >= 80 ? 'Rất tốt!' : pct >= 50 ? 'Khá ổn, ôn thêm phần yếu nhé.' : 'Cần ôn lại, bắt đầu từ các chủ đề bên dưới.'}</span>
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          {wrong.length > 0 && (
            <Btn tone="primary" onClick={() => onRetry(wrong.map((q) => q.item))}>
              <RotateCcw className="size-4" aria-hidden /> Làm lại {wrong.length} câu sai
            </Btn>
          )}
          <Btn tone={wrong.length > 0 ? 'default' : 'primary'} onClick={onRestart}>
            Làm lượt mới
          </Btn>
          <Btn onClick={onBack}>Đổi phạm vi</Btn>
        </div>
      </section>

      {groups.size > 1 && (
        <section className="flex flex-col gap-2">
          <h2 className="eyebrow">Theo chủ đề (yếu nhất trước)</h2>
          <ul className="flex flex-col gap-3 rounded-xl border border-line bg-surface p-4 text-sm">
            {ranked.map(([g, v]) => (
              <li key={g} className="grid grid-cols-[1fr_6rem_3rem] items-center gap-3">
                <span className="truncate">{g}</span>
                <ProgressBar value={Math.round((v.right / v.total) * 100)} />
                <span className="text-right tabular text-muted">
                  {v.right}/{v.total}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {wrong.length > 0 && (
        <section className="flex flex-col gap-2">
          <h2 className="eyebrow">Câu trả lời sai ({wrong.length}), đã thêm vào Flashcards</h2>
          <ul className="flex flex-col divide-y divide-line overflow-hidden rounded-xl border border-line bg-surface text-sm">
            {wrong.map((q) => (
              <li key={q.item.id} className="flex flex-col gap-1 px-4 py-3">
                <Link href={sourceHref(q.item)} className="font-medium hover:text-accent">
                  {q.item.q}
                </Link>
                <span className="text-muted">
                  <span className="text-success">Đáp án:</span> {q.item.short}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
