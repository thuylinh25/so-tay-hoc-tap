'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { Lightbulb, Loader2, MessagesSquare, RotateCcw, Send, Timer } from 'lucide-react';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { explainAnswer } from '@/lib/explain';
import { gradeAnswer, type GradeResult } from '@/lib/grade';
import { inScope, scopeLabel, shuffle, sourceHref, useQa, type QaItem } from '@/lib/qa';
import { recordAnswer, saveSession, useLearning } from '@/lib/store';
import { PageHeader, ProgressBar, timeAgo } from '../ui';
import { AnswerBody, Btn, QaGate, QuestionText, ScopeSelect, Segmented, SourceLink } from './common';

type Grade = 'good' | 'partial' | 'miss';
const GRADES: { g: Grade; label: string; ink: string; tone: string }[] = [
  { g: 'good', label: 'Trả lời tốt', ink: 'text-success', tone: 'border-success/40 text-success hover:bg-success-soft' },
  { g: 'partial', label: 'Tạm được', ink: 'text-warn', tone: 'border-warn/40 text-warn hover:bg-warn-soft' },
  { g: 'miss', label: 'Chưa được', ink: 'text-danger', tone: 'border-danger/40 text-danger hover:bg-danger-soft' },
];

interface Turn {
  item: QaItem;
  draft: string;
  grade: Grade | null;
  evaluation: GradeResult | null;
  explains: { ask: string; text: string }[];
}

const VERDICT_LABEL: Record<Grade, string> = { good: 'Trả lời tốt', partial: 'Tạm được', miss: 'Chưa được' };

export function Interview() {
  const items = useQa();
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6 px-4 py-8 sm:px-8">
      <PageHeader eyebrow="Ôn tập" title="Luyện phỏng vấn">
        Đọc câu hỏi, gõ câu trả lời rồi bấm <strong>Nộp câu trả lời</strong> để được chấm điểm và nhận xét so với đáp án mẫu (AI chấm khi đã đăng nhập Admin, nếu không sẽ ước lượng trên máy). Chỗ nào trong đáp án chưa rõ, dùng mục <strong>Giải thích / Hỏi thêm</strong> ngay dưới đáp án mẫu. Cũng có thể bỏ qua và tự chấm như trước. Câu “Tạm được” và “Chưa được” sẽ vào Flashcards.
      </PageHeader>
      <QaGate items={items}>{(all) => <Session all={all} />}</QaGate>
    </div>
  );
}

function Session({ all }: { all: QaItem[] }) {
  const s = useLearning();
  const [scope, setScope] = useState('all');
  const [size, setSize] = useState(10);
  const [limit, setLimit] = useState(0);
  const [turns, setTurns] = useState<Turn[] | null>(null);
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [left, setLeft] = useState(0);
  const [grading, setGrading] = useState(false);
  const [askDraft, setAskDraft] = useState('');
  const [explaining, setExplaining] = useState(false);
  const [explainError, setExplainError] = useState('');

  const pool = useMemo(() => all.filter((i) => inScope(i, scope)), [all, scope]);

  function start() {
    setTurns(shuffle(pool).slice(0, size).map((item) => ({ item, draft: '', grade: null, evaluation: null, explains: [] })));
    setIndex(0);
    setRevealed(false);
    setLeft(limit);
    setAskDraft('');
    setExplainError('');
  }

  const finished = turns !== null && index >= turns.length;
  const turn = turns && !finished ? turns[index] : null;

  // Đếm ngược; hết giờ thì tự hiện đáp án. Đang chấm thì tạm dừng đếm.
  useEffect(() => {
    if (!turn || revealed || grading || !limit) return;
    if (left <= 0) {
      setRevealed(true);
      return;
    }
    const t = setTimeout(() => setLeft((v) => v - 1), 1000);
    return () => clearTimeout(t);
  }, [turn, revealed, grading, limit, left]);

  function setDraft(draft: string) {
    setTurns((ts) => ts && ts.map((t, i) => (i === index ? { ...t, draft } : t)));
  }

  async function submit() {
    if (!turns || !turn || grading || !turn.draft.trim()) return;
    setGrading(true);
    try {
      const evaluation = await gradeAnswer(turn.item, turn.draft.trim());
      setTurns((ts) => ts && ts.map((t, i) => (i === index ? { ...t, evaluation } : t)));
      setRevealed(true);
    } finally {
      setGrading(false);
    }
  }

  async function askExplain(ask: string) {
    if (!turns || !turn || explaining) return;
    setExplaining(true);
    setExplainError('');
    try {
      const text = await explainAnswer(turn.item, ask, turn.draft.trim());
      setTurns((ts) => ts && ts.map((t, i) => (i === index ? { ...t, explains: [...t.explains, { ask, text }] } : t)));
      if (ask) setAskDraft('');
    } catch (e) {
      setExplainError(e instanceof Error ? e.message : 'Giải thích không thành công, thử lại.');
    } finally {
      setExplaining(false);
    }
  }

  function grade(g: Grade) {
    if (!turns || !turn) return;
    recordAnswer(turn.item.id, g === 'good');
    const next = turns.map((t, i) => (i === index ? { ...t, grade: g } : t));
    setTurns(next);
    if (index === turns.length - 1) {
      const scored = next.filter((t) => t.evaluation);
      saveSession({
        kind: 'interview',
        scope,
        total: next.length,
        right: next.filter((t) => t.grade === 'good').length,
        ...(scored.length ? { avgScore: Math.round(scored.reduce((n, t) => n + (t.evaluation?.score ?? 0), 0) / scored.length) } : {}),
      });
    }
    setIndex(index + 1);
    setRevealed(false);
    setLeft(limit);
    setAskDraft('');
    setExplainError('');
  }

  if (!turns) {
    const recent = s.sessions.filter((x) => x.kind === 'interview').slice(-5).reverse();
    return (
      <div className="flex flex-col gap-6">
        <ScopeSelect items={all} value={scope} onChange={setScope} />
        <div className="flex flex-wrap gap-6">
          <Segmented label="Số câu" value={size} onChange={setSize} options={[10, 20, 30].map((n) => ({ value: n, label: String(n) }))} />
          <Segmented
            label="Thời gian mỗi câu"
            value={limit}
            onChange={setLimit}
            options={[
              { value: 0, label: 'Không giới hạn' },
              { value: 60, label: '1 phút' },
              { value: 120, label: '2 phút' },
            ]}
          />
        </div>
        <Btn tone="primary" onClick={start} disabled={!pool.length} className="self-start">
          <MessagesSquare className="size-4" aria-hidden /> Bắt đầu {Math.min(size, pool.length)} câu
        </Btn>
        {recent.length > 0 && (
          <section className="flex flex-col gap-2">
            <h2 className="eyebrow">Buổi luyện gần đây</h2>
            <ul className="flex flex-col divide-y divide-line rounded-lg border border-line bg-surface text-sm">
              {recent.map((r) => (
                <li key={r.at} className="flex items-center gap-3 px-4 py-2.5">
                  <span className="flex-1">{scopeLabel(r.scope)}</span>
                  {r.avgScore != null && (
                    <span className="tabular font-medium text-accent">
                      TB {r.avgScore}/100
                    </span>
                  )}
                  <span className="tabular font-medium">
                    {r.right}/{r.total} tốt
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

  if (finished) {
    const count = (g: Grade) => turns.filter((t) => t.grade === g).length;
    const review = turns.filter((t) => t.grade !== 'good');
    const scored = turns.filter((t) => t.evaluation);
    const avgScore = scored.length ? Math.round(scored.reduce((n, t) => n + (t.evaluation?.score ?? 0), 0) / scored.length) : null;
    return (
      <div className="flex flex-col gap-6">
        <section className="flex flex-col items-center gap-3 rounded-lg border border-line bg-surface px-6 py-8 text-center">
          <span className="eyebrow">{scopeLabel(scope)}</span>
          {avgScore != null && (
            <div className="flex flex-col">
              <span className="font-display text-4xl font-bold tabular text-accent">{avgScore}/100</span>
              <span className="text-xs text-muted">Điểm trung bình ({scored.length} câu đã nộp)</span>
            </div>
          )}
          <div className="flex gap-6">
            {GRADES.map((x) => (
              <div key={x.g} className="flex flex-col">
                <span className={`font-display text-3xl font-bold tabular ${x.ink}`}>{count(x.g)}</span>
                <span className="text-xs text-muted">{x.label}</span>
              </div>
            ))}
          </div>
          <div className="flex gap-2">
            <Btn tone="primary" onClick={start}>
              <RotateCcw className="size-4" aria-hidden /> Buổi mới
            </Btn>
            <Btn onClick={() => setTurns(null)}>Đổi phạm vi</Btn>
          </div>
        </section>
        {review.length > 0 && (
          <section className="flex flex-col gap-2">
            <h2 className="eyebrow">Cần luyện thêm ({review.length}), đã thêm vào Flashcards</h2>
            <ul className="flex flex-col divide-y divide-line rounded-lg border border-line bg-surface text-sm">
              {review.map((t) => (
                <li key={t.item.id} className="flex items-center gap-3 px-4 py-3">
                  <span className={`size-2 shrink-0 rounded-full ${t.grade === 'partial' ? 'bg-warn' : 'bg-danger'}`} aria-hidden />
                  <Link href={sourceHref(t.item)} className="flex-1 hover:text-accent">
                    {t.item.q}
                  </Link>
                  {t.evaluation && <span className="tabular text-xs font-medium text-muted">{t.evaluation.score}/100</span>}
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    );
  }

  const t = turn!;
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3 text-xs text-muted">
        <ProgressBar value={Math.round((index / turns.length) * 100)} className="flex-1" />
        <span className="tabular">
          Câu {index + 1}/{turns.length}
        </span>
        <button type="button" onClick={() => setTurns(null)} className="underline-offset-2 hover:text-ink hover:underline">
          Dừng
        </button>
      </div>

      <article className="flex flex-col gap-4 rounded-lg border border-line bg-surface p-5 shadow-(--shadow) sm:p-7">
        <div className="flex items-center justify-between gap-2">
          <span className="eyebrow">{t.item.group ?? scopeLabel(`doc:${t.item.doc}`)}</span>
          {limit > 0 && !revealed && (
            <span className={`inline-flex items-center gap-1 text-sm tabular ${left <= 10 ? 'text-danger' : 'text-muted'}`}>
              <Timer className="size-4" aria-hidden />
              {Math.floor(left / 60)}:{String(left % 60).padStart(2, '0')}
            </span>
          )}
        </div>
        <QuestionText item={t.item} />
        <label className="flex flex-col gap-1.5 text-sm">
          <span className="text-muted">Câu trả lời của bạn</span>
          <textarea
            value={t.draft}
            onChange={(e) => setDraft(e.target.value)}
            readOnly={revealed}
            rows={4}
            className="resize-y rounded-md border border-line bg-bg px-3 py-2 text-sm"
            placeholder="Gõ câu trả lời của bạn, rồi bấm Nộp câu trả lời để được chấm…"
          />
        </label>
        {!revealed ? (
          <div className="flex flex-wrap items-center gap-2">
            <Btn tone="primary" onClick={submit} disabled={!t.draft.trim() || grading}>
              {grading ? <Loader2 className="size-4 animate-spin" aria-hidden /> : <Send className="size-4" aria-hidden />}
              {grading ? 'Đang chấm…' : 'Nộp câu trả lời'}
            </Btn>
            <Btn onClick={() => setRevealed(true)} disabled={grading}>
              Xem đáp án mẫu
            </Btn>
            {!t.draft.trim() && <span className="text-xs text-muted">Gõ câu trả lời để bật nút nộp, hoặc xem đáp án mẫu và tự chấm.</span>}
          </div>
        ) : (
          <>
            {t.evaluation && <EvaluationPanel evaluation={t.evaluation} />}
            <div className="flex flex-col gap-3 border-t border-line pt-4">
              <span className="eyebrow">Đáp án mẫu</span>
              <AnswerBody item={t.item} />
              <SourceLink item={t.item} />
            </div>
            <div className="flex flex-col gap-3 border-t border-line pt-4">
              <span className="eyebrow inline-flex items-center gap-1.5">
                <Lightbulb className="size-3.5" aria-hidden /> Giải thích / Hỏi thêm về đáp án
              </span>
              {t.explains.map((x, i) => (
                <div key={i} className="flex flex-col gap-1.5 rounded-md border border-line bg-bg p-4">
                  {x.ask && <p className="text-sm font-medium text-accent">Hỏi: {x.ask}</p>}
                  <div className="article text-[0.95rem]">
                    <Markdown remarkPlugins={[remarkGfm]}>{x.text}</Markdown>
                  </div>
                </div>
              ))}
              <label className="flex flex-col gap-1.5 text-sm">
                <span className="text-muted">Chưa rõ phần nào trong đáp án? Cứ hỏi, AI sẽ giải thích dựa trên đáp án mẫu (cần đăng nhập Admin).</span>
                <textarea
                  value={askDraft}
                  onChange={(e) => setAskDraft(e.target.value)}
                  rows={2}
                  className="resize-y rounded-md border border-line bg-bg px-3 py-2 text-sm"
                  placeholder="Ví dụ: throughput khác latency ở chỗ nào?"
                />
              </label>
              {explainError && <p className="text-sm text-danger">{explainError}</p>}
              <div className="flex flex-wrap gap-2">
                <Btn tone="primary" onClick={() => askExplain(askDraft.trim())} disabled={!askDraft.trim() || explaining}>
                  {explaining ? <Loader2 className="size-4 animate-spin" aria-hidden /> : <Send className="size-4" aria-hidden />}
                  {explaining ? 'Đang giải thích…' : 'Hỏi'}
                </Btn>
                <Btn onClick={() => askExplain('')} disabled={explaining}>
                  <Lightbulb className="size-4" aria-hidden /> Giải thích toàn bộ đáp án
                </Btn>
              </div>
            </div>
          </>
        )}
      </article>

      {revealed && (
        <div className="flex flex-col gap-2">
          {t.evaluation && (
            <Btn tone="primary" onClick={() => grade(t.evaluation!.verdict)} className="self-start">
              Ghi nhận mức “{VERDICT_LABEL[t.evaluation.verdict]}” ({t.evaluation.score}/100) và sang câu tiếp
            </Btn>
          )}
          <span className="text-xs text-muted">{t.evaluation ? 'Hoặc tự chấm lại theo mức của bạn:' : 'Tự chấm câu này:'}</span>
          <div className="grid grid-cols-3 gap-2">
            {GRADES.map((x) => (
              <button key={x.g} type="button" onClick={() => grade(x.g)} className={`rounded-md border bg-surface px-3 py-2.5 text-sm font-medium ${x.tone}`}>
                {x.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function EvaluationPanel({ evaluation }: { evaluation: GradeResult }) {
  const ink = evaluation.verdict === 'good' ? 'text-success' : evaluation.verdict === 'partial' ? 'text-warn' : 'text-danger';
  const ai = evaluation.method === 'ai';
  return (
    <section className="flex flex-col gap-3 rounded-md border border-line bg-bg p-4" aria-live="polite">
      <div className="flex flex-wrap items-center gap-3">
        <span className={`font-display text-3xl font-bold tabular ${ink}`}>{evaluation.score}/100</span>
        <span className={`text-sm font-semibold ${ink}`}>{VERDICT_LABEL[evaluation.verdict]}</span>
        <span className="text-xs text-muted">{ai ? 'AI chấm theo đáp án mẫu' : 'Ước lượng trên máy theo từ khóa'}</span>
      </div>
      {evaluation.note && <p className="text-xs text-warn">{evaluation.note}</p>}
      {evaluation.feedback && <p className="text-sm">{evaluation.feedback}</p>}
      {(evaluation.strengths.length > 0 || evaluation.missing.length > 0) && (
        <div className="grid gap-3 sm:grid-cols-2">
          {evaluation.strengths.length > 0 && (
            <div className="flex flex-col gap-1">
              <span className="eyebrow">{ai ? 'Ý đã đạt' : 'Từ khóa đã nhắc tới'}</span>
              <ul className="list-disc pl-5 text-sm text-success">
                {evaluation.strengths.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          )}
          {evaluation.missing.length > 0 && (
            <div className="flex flex-col gap-1">
              <span className="eyebrow">{ai ? 'Ý còn thiếu / chưa đúng' : 'Từ khóa chưa nhắc tới'}</span>
              <ul className="list-disc pl-5 text-sm text-danger">
                {evaluation.missing.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
