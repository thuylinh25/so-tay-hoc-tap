'use client';

import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Layers, RotateCcw } from 'lucide-react';
import { inScope, localizeAll, scopeLabel, shuffle, useQa, type QaItem } from '@/lib/qa';
import { deleteQaNote, moveQaNote, nextInterval, reviewCard, saveQaNote, saveResume, useLearning, type LearningState, type Rating, readLearning } from '@/lib/store';
import { ItemNote } from '../sticky-note';
import { EmptyState, PageHeader, ProgressBar } from '../ui';
import { AnswerBody, Btn, Kbd, QaGate, QaLangSelect, QuestionText, ScopeSelect, Segmented, SourceLink } from './common';

const RATINGS: { r: Rating; label: string; key: string; tone: string }[] = [
  { r: 'again', label: 'Quên', key: '1', tone: 'border-danger/40 text-danger hover:bg-danger-soft' },
  { r: 'hard', label: 'Khó', key: '2', tone: 'border-warn/40 text-warn hover:bg-warn-soft' },
  { r: 'good', label: 'Nhớ', key: '3', tone: 'border-success/40 text-success hover:bg-success-soft' },
  { r: 'easy', label: 'Dễ', key: '4', tone: 'border-accent/40 text-accent hover:bg-accent-soft' },
];

function formatIvl(days: number) {
  if (days === 0) return '< 1 phút';
  if (days < 30) return `${days} ngày`;
  if (days < 365) return `${Math.round(days / 30)} tháng`;
  return `${(days / 365).toFixed(1)} năm`;
}

function deckStats(s: LearningState, pool: QaItem[], now: number) {
  let due = 0;
  let fresh = 0;
  let learned = 0;
  for (const i of pool) {
    const q = s.qa[i.id];
    if (q?.due == null) fresh++;
    else if (q.due <= now) due++;
    else learned++;
  }
  return { due, fresh, learned };
}

export function Flashcards() {
  const items = useQa();
  const lang = useLearning().qaLang ?? 'vi';
  const localized = useMemo(() => (Array.isArray(items) ? localizeAll(items, lang) : items), [items, lang]);
  return (
    <div className="mx-auto flex w-full max-w-[860px] flex-col gap-6 px-4 py-8 sm:px-8">
      <PageHeader
        crumbs={[{ label: 'Học tập' }, { label: 'Flashcards' }]}
        title="Flashcards"
        icon={<Layers className="size-6" />}
        stat={Array.isArray(localized) ? { value: String(localized.length), label: 'thẻ' } : undefined}
      >
        Lặp lại ngắt quãng: thẻ nhớ tốt sẽ lâu mới gặp lại, thẻ quên sẽ quay lại ngay. Câu trả lời sai trong Quiz và QA cũng được đưa vào đây.
      </PageHeader>
      <QaGate items={localized}>{(all) => <Deck all={all} />}</QaGate>
    </div>
  );
}

function Deck({ all }: { all: QaItem[] }) {
  const s = useLearning();
  const [scope, setScope] = useState('all');
  const [newLimit, setNewLimit] = useState(20);
  const [queue, setQueue] = useState<string[] | null>(null);
  const [done, setDone] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [restored, setRestored] = useState(false);
  // Vào lại đúng chỗ đã dừng: phạm vi, số thẻ mới và lượt ôn đang dở.
  useEffect(() => {
    const pos = readLearning().resume?.flashcards as { scope?: string; newLimit?: number; queue?: string[] | null; done?: number } | undefined;
    if (pos) {
      if (pos.scope) setScope(pos.scope);
      if (pos.newLimit) setNewLimit(pos.newLimit);
      if (pos.queue?.length) {
        setQueue(pos.queue.filter((id) => byId.has(id)));
        setDone(pos.done ?? 0);
      }
    }
    setRestored(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    if (!restored) return;
    saveResume('flashcards', { scope, newLimit, queue: queue?.length ? queue : null, done });
  }, [restored, scope, newLimit, queue, done]);

  const byId = useMemo(() => new Map(all.map((i) => [i.id, i])), [all]);
  const pool = useMemo(() => all.filter((i) => inScope(i, scope)), [all, scope]);
  const now = Date.now();
  const stats = deckStats(s, pool, now);

  function start() {
    const due = pool.filter((i) => (s.qa[i.id]?.due ?? Infinity) <= now).sort((a, b) => s.qa[a.id].due! - s.qa[b.id].due!);
    const fresh = shuffle(pool.filter((i) => s.qa[i.id]?.due == null)).slice(0, newLimit);
    setQueue([...due, ...fresh].map((i) => i.id));
    setDone(0);
    setRevealed(false);
  }

  const current = queue?.length ? byId.get(queue[0]) : undefined;

  function rate(r: Rating) {
    if (!current || !queue) return;
    reviewCard(current.id, r);
    const rest = queue.slice(1);
    setQueue(r === 'again' ? [...rest, current.id] : rest);
    if (r !== 'again') setDone((n) => n + 1);
    setRevealed(false);
  }

  useEffect(() => {
    if (!current) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLElement && e.target.closest('input,textarea,select')) return;
      if (!revealed && (e.key === ' ' || e.key === 'Enter')) {
        e.preventDefault();
        setRevealed(true);
      } else if (revealed) {
        const hit = RATINGS.find((x) => x.key === e.key);
        if (hit) rate(hit.r);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  if (queue === null) {
    return (
      <div className="flex flex-col gap-6 rounded-2xl border border-line bg-surface p-5 sm:p-6">
        <div className="grid grid-cols-3 gap-3">
          <Stat label="Đến hạn" value={stats.due} tone="text-warn" />
          <Stat label="Chưa học" value={stats.fresh} tone="text-accent" />
          <Stat label="Đã thuộc" value={stats.learned} tone="text-success" />
        </div>
        <ScopeSelect items={all} value={scope} onChange={setScope} />
        <div className="flex flex-wrap gap-6">
          <QaLangSelect />
          <Segmented
            label="Thẻ mới mỗi lượt"
            value={newLimit}
            onChange={setNewLimit}
            options={[10, 20, 50].map((n) => ({ value: n, label: String(n) }))}
          />
        </div>
        <Btn tone="primary" onClick={start} disabled={!stats.due && !stats.fresh} className="self-start">
          <Layers className="size-4" aria-hidden />
          Bắt đầu ôn {Math.min(stats.fresh, newLimit) + stats.due} thẻ
          {stats.due > 0 && stats.fresh > 0 && (
            <span className="font-normal opacity-80">
              ({stats.due} đến hạn + {Math.min(stats.fresh, newLimit)} mới)
            </span>
          )}
        </Btn>
        {!stats.due && !stats.fresh && <p className="text-sm text-muted">Không có thẻ nào đến hạn trong phạm vi này. Quay lại sau nhé.</p>}
      </div>
    );
  }

  if (!current) {
    return (
      <EmptyState icon={<CheckCircle2 className="size-6 text-success" />} title={`Xong! Đã ôn ${done} thẻ`}>
        <span className="flex flex-col items-center gap-3">
          Phạm vi: {scopeLabel(scope)}. Thẻ sẽ quay lại đúng lúc cần ôn.
          <Btn onClick={() => setQueue(null)}>
            <RotateCcw className="size-4" aria-hidden /> Về màn hình chọn
          </Btn>
        </span>
      </EmptyState>
    );
  }

  const total = done + queue.length;
  const q = s.qa[current.id];
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3 text-xs text-muted">
        <ProgressBar value={Math.round((done / total) * 100)} className="flex-1" />
        <span className="tabular">
          {done}/{total}
        </span>
        <button type="button" onClick={() => setQueue(null)} className="underline-offset-2 hover:text-ink hover:underline">
          Dừng
        </button>
      </div>

      <article className="flex min-h-72 flex-col gap-4 rounded-2xl border border-line bg-surface p-5 shadow-pop sm:p-7">
        <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
          <span className="eyebrow">{current.group ?? 'Câu hỏi'}</span>
          {q?.due == null && <span className="rounded bg-accent-soft px-1.5 py-0.5 text-accent">Mới</span>}
        </div>
        <QuestionText item={current} />
        {revealed ? (
          <div className="flex flex-col gap-3 border-t border-line pt-4">
            <AnswerBody item={current} />
            <SourceLink item={current} />
          </div>
        ) : (
          <Btn onClick={() => setRevealed(true)} className="mt-auto self-center">
            Hiện đáp án <Kbd>Space</Kbd>
          </Btn>
        )}
      </article>

      <ItemNote
        key={current.id}
        note={s.qaNotes?.[current.id]}
        onSave={(t) => saveQaNote(current.id, t)}
        onDelete={() => deleteQaNote(current.id)}
        onMove={(x, y) => moveQaNote(current.id, x, y)}
        createLabel="Tạo note cho câu này"
        placeholder="Ghi lại kiến thức rút ra từ câu này…"
      />

      {revealed && (
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {RATINGS.map((x) => (
            <button
              key={x.r}
              type="button"
              onClick={() => rate(x.r)}
              className={`flex min-h-11 flex-col items-center justify-center rounded-lg border bg-surface px-3 py-2 text-sm font-medium motion-safe:transition-colors ${x.tone}`}
            >
              <span className="flex items-center gap-1.5">
                {x.label} <Kbd>{x.key}</Kbd>
              </span>
              <span className="text-xs font-normal opacity-80">{formatIvl(nextInterval(q, x.r))}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function Stat({ label, value, tone }: { label: string; value: number; tone: string }) {
  return (
    <div className="flex flex-col gap-0.5 rounded-xl border border-line bg-sunk px-4 py-3.5">
      <span className={`font-display text-2xl font-bold tabular ${tone}`}>{value}</span>
      <span className="text-xs text-muted">{label}</span>
    </div>
  );
}
