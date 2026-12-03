'use client';

import Link from 'next/link';
import { useEffect, useMemo, useRef, useState, type PointerEvent as ReactPointerEvent, type ReactNode } from 'react';
import { ArrowLeft, ChevronDown, History, Lightbulb, Loader2, MessagesSquare, Plus, RotateCcw, Send, Timer, Trash2 } from 'lucide-react';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { explainAnswer } from '@/lib/explain';
import { gradeAnswer, type GradeResult } from '@/lib/grade';
import { inScope, scopeLabel, shuffle, sourceHref, useQa, type QaItem } from '@/lib/qa';
import { clearDraft, clearHistory, clearSessionLog, deleteHistoryEntry, deleteQaNote, deleteSessionSnapshot, moveQaNote, recordAnswer, saveDraft, saveHistoryEntry, saveQaNote, saveSession, saveSessionSnapshot, syncWipHistory, useLearning, type AnswerHistoryEntry, type DraftSession } from '@/lib/store';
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
      <PageHeader eyebrow="Ôn tập" title="QA" />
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
  const [openHistoryId, setOpenHistoryId] = useState<string | null>(null);
  const [showAllHistory, setShowAllHistory] = useState(false);
  const [sid, setSid] = useState('');

  const pool = useMemo(() => all.filter((i) => inScope(i, scope)), [all, scope]);
  const itemById = useMemo(() => new Map(all.map((i) => [i.id, i])), [all]);

  function startWith(items: QaItem[]) {
    if (!items.length) return;
    setSid(`${Date.now().toString(36)}-${Math.floor(Math.random() * 1e6).toString(36)}`);
    setTurns(items.map((item) => ({ item, draft: '', grade: null, evaluation: null, explains: [] })));
    setIndex(0);
    setRevealed(false);
    setLeft(limit);
    setAskDraft('');
    setExplainError('');
  }

  function start() {
    startWith(shuffle(pool).slice(0, size));
  }

  /** Khôi phục một lượt từ bản lưu: giữ nguyên bài làm, điểm, mức đã chốt và mở đúng câu đang làm dở. */
  function resumeFrom(d: DraftSession) {
    const restored: Turn[] = [];
    for (const dt of d.turns) {
      const item = itemById.get(dt.itemId);
      if (item) restored.push({ item, draft: dt.draft, grade: dt.grade, evaluation: dt.evaluation, explains: dt.explains ?? [] });
    }
    if (!restored.length) {
      deleteSessionSnapshot(d.sid);
      if (s.draft?.sid === d.sid) clearDraft();
      return;
    }
    const idx = Math.min(Math.max(d.index ?? 0, 0), restored.length - 1);
    setSid(d.sid || `legacy-${d.at}`);
    setScope(d.scope);
    setLimit(d.limit);
    setTurns(restored);
    setIndex(idx);
    setRevealed(restored[idx].grade !== null || restored[idx].evaluation !== null);
    setLeft(d.limit);
    setAskDraft('');
    setExplainError('');
  }

  function resumeDraft() {
    if (s.draft) resumeFrom(s.draft);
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

  // Tự lưu buổi đang làm dở để quay lại làm tiếp (đóng trang, bấm Dừng đều không mất).
  // Đồng thời đưa các câu đã gõ/nộp nhưng chưa chốt mức vào Lịch sử làm bài (mục “đang làm dở”,
  // tự cập nhật theo buổi; khi chốt mức, grade() thay bằng mục đã chốt).
  // Buổi đã chốt hết thì grade() tự xoá bản dở khi lưu buổi hoàn thành.
  useEffect(() => {
    if (!turns || !sid || turns.every((t) => t.grade !== null)) return;
    const snap = {
      sid,
      scope,
      limit,
      index,
      turns: turns.map((t) => ({ itemId: t.item.id, draft: t.draft, grade: t.grade, evaluation: t.evaluation, explains: t.explains })),
    };
    saveDraft(snap);
    saveSessionSnapshot(snap);
    const wips: AnswerHistoryEntry[] = turns
      .filter((t) => t.grade === null && t.draft.trim())
      .map((t) => ({
        id: `wip:${sid}:${t.item.id}`,
        at: Date.now(),
        itemId: t.item.id,
        doc: t.item.doc,
        anchor: t.item.anchor,
        q: t.item.q,
        answer: t.draft.trim().slice(0, 4000),
        grade: null,
        ...(t.evaluation ? { score: t.evaluation.score, method: t.evaluation.method } : {}),
        wip: true,
      }));
    syncWipHistory(sid, wips);
  }, [turns, index, scope, limit, sid]);

  // Ở màn hình bắt đầu: đưa các câu đang làm dở của buổi đã lưu vào Lịch sử ngay,
  // kể cả buổi được tạo từ trước khi có tính năng đồng bộ này.
  useEffect(() => {
    if (turns !== null) return;
    const d = s.draft;
    if (!d) return;
    const dsid = d.sid || `legacy-${d.at}`;
    const wips: AnswerHistoryEntry[] = [];
    for (const dt of d.turns) {
      if (dt.grade !== null || !dt.draft.trim()) continue;
      const item = itemById.get(dt.itemId);
      if (!item) continue;
      wips.push({
        id: `wip:${dsid}:${dt.itemId}`,
        at: d.at,
        itemId: dt.itemId,
        doc: item.doc,
        anchor: item.anchor,
        q: item.q,
        answer: dt.draft.trim().slice(0, 4000),
        grade: null,
        ...(dt.evaluation ? { score: dt.evaluation.score, method: dt.evaluation.method } : {}),
        wip: true,
      });
    }
    syncWipHistory(dsid, wips);
  }, [turns, s.draft, itemById]);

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

  /** Câu đã trả lời: đã chốt mức hoặc đã nộp bài được chấm. */
  const isAnswered = (t: Turn) => t.grade !== null || t.evaluation !== null;

  function jump(n: number) {
    if (!turns || n === index || n < 0 || n > turns.length) return;
    if (n < turns.length) {
      const target = turns[n];
      setRevealed(isAnswered(target));
      setLeft(limit);
      setAskDraft('');
      setExplainError('');
    }
    setIndex(n);
  }

  function grade(g: Grade) {
    if (!turns || !turn) return;
    recordAnswer(turn.item.id, g === 'good');
    if (sid) deleteHistoryEntry(`wip:${sid}:${turn.item.id}`);
    if (turn.draft.trim()) {
      saveHistoryEntry({
        itemId: turn.item.id,
        doc: turn.item.doc,
        anchor: turn.item.anchor,
        q: turn.item.q,
        answer: turn.draft.trim(),
        grade: g,
        ...(turn.evaluation ? { score: turn.evaluation.score, method: turn.evaluation.method } : {}),
      });
    }
    const next = turns.map((t, i) => (i === index ? { ...t, grade: g } : t));
    setTurns(next);
    if (next.every((t) => t.grade !== null)) {
      clearDraft();
      if (sid) deleteSessionSnapshot(sid);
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
    const history = s.history ?? [];
    const shownHistory = showAllHistory ? history : history.slice(0, 10);
    const gradeMeta = (g: Grade) => GRADES.find((x) => x.g === g)!;
    const latestByItem = new Map<string, (typeof history)[number]>();
    for (const h of history) if (!latestByItem.has(h.itemId)) latestByItem.set(h.itemId, h);
    const reviewItems = [...latestByItem.values()]
      .filter((h) => h.grade !== null && h.grade !== 'good')
      .map((h) => itemById.get(h.itemId))
      .filter((i): i is QaItem => !!i);
    const draft = s.draft;
    const draftDone = draft ? draft.turns.filter((t) => t.grade !== null).length : 0;
    const draftRemaining = draft ? draft.turns.length - draftDone : 0;
    // Các lượt chưa làm xong: nhật ký lượt + buổi dở hiện tại (nếu chưa có trong nhật ký).
    const sessionLog = s.sessionLog ?? [];
    const rounds: DraftSession[] = draft && !sessionLog.some((x) => x.sid === draft.sid) ? [draft, ...sessionLog] : sessionLog;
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
        {draft && draftRemaining > 0 && (
          <section className="flex flex-col gap-2 rounded-lg border border-accent/40 bg-surface p-4">
            <h2 className="eyebrow inline-flex items-center gap-1.5">
              <History className="size-3.5" aria-hidden /> Buổi đang dở
            </h2>
            <p className="text-sm">
              Đã làm <strong>{draftDone}/{draft.turns.length}</strong> câu · {scopeLabel(draft.scope)} · {timeAgo(draft.at)}
            </p>
            <div className="flex flex-wrap gap-2">
              <Btn tone="primary" onClick={resumeDraft}>
                <RotateCcw className="size-4" aria-hidden /> Làm tiếp {draftRemaining} câu còn lại
              </Btn>
            </div>
            <p className="text-xs text-muted">Bài làm đã xong và câu đang làm dở đều nằm trong Lịch sử làm bài bên dưới để xem lại.</p>
          </section>
        )}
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
        {(history.length > 0 || rounds.length > 0) && (
          <section className="flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2">
              <h2 className="eyebrow inline-flex items-center gap-1.5">
                <History className="size-3.5" aria-hidden /> Lịch sử làm bài{history.length > 0 ? ` (${history.length})` : ''}
              </h2>
              <button
                type="button"
                onClick={() => {
                  if (window.confirm('Xoá toàn bộ lịch sử câu trả lời?')) {
                    clearHistory();
                    clearSessionLog();
                  }
                }}
                className="inline-flex items-center gap-1 text-xs text-muted underline-offset-2 hover:text-danger hover:underline"
              >
                <Trash2 className="size-3.5" aria-hidden /> Xoá lịch sử
              </button>
            </div>
            {reviewItems.length > 0 && (
              <Btn onClick={() => startWith(reviewItems)} className="self-start">
                <RotateCcw className="size-4" aria-hidden /> Luyện lại {reviewItems.length} câu chưa tốt trong lịch sử
              </Btn>
            )}
            {rounds.length > 0 && (
              <ul className="flex flex-col divide-y divide-line rounded-lg border border-line bg-surface text-sm">
                {rounds.map((snap) => {
                  const doneCount = snap.turns.filter((t) => t.grade !== null).length;
                  const atQuestion = Math.min((snap.index ?? 0) + 1, snap.turns.length);
                  return (
                    <li key={snap.sid} className="flex items-center">
                      <button type="button" onClick={() => resumeFrom(snap)} className="flex min-w-0 flex-1 flex-col gap-0.5 px-4 py-3 text-left">
                        <span className="flex items-center gap-2 font-medium">
                          <RotateCcw className="size-3.5 shrink-0 text-accent" aria-hidden />
                          Lượt {snap.turns.length} câu · {scopeLabel(snap.scope)}
                        </span>
                        <span className="pl-6 text-xs text-muted">
                          Đang ở câu {atQuestion}/{snap.turns.length} · đã chốt {doneCount}/{snap.turns.length} · {timeAgo(snap.at)} — bấm để làm tiếp đúng câu này
                        </span>
                      </button>
                      <button
                        type="button"
                        aria-label="Xoá lượt này"
                        title="Xoá lượt này"
                        onClick={() => deleteSessionSnapshot(snap.sid)}
                        className="mr-2 shrink-0 rounded-md p-2 text-muted transition-colors hover:bg-danger-soft hover:text-danger"
                      >
                        <Trash2 className="size-4" aria-hidden />
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
            {shownHistory.length > 0 && (
            <ul className="flex flex-col divide-y divide-line rounded-lg border border-line bg-surface text-sm">
              {shownHistory.map((h) => {
                const meta = h.grade ? gradeMeta(h.grade) : null;
                const wipLabel = h.score != null ? 'Đã nộp, chưa chốt mức' : 'Chưa nộp';
                const open = openHistoryId === h.id;
                return (
                  <li key={h.id}>
                    <div className="flex items-center">
                      <button
                        type="button"
                        onClick={() => setOpenHistoryId(open ? null : h.id)}
                        className="flex min-w-0 flex-1 items-center gap-3 px-4 py-3 text-left"
                        aria-expanded={open}
                      >
                        <span className={`size-2 shrink-0 rounded-full ${h.grade === null ? 'bg-line' : h.grade === 'good' ? 'bg-success' : h.grade === 'partial' ? 'bg-warn' : 'bg-danger'}`} aria-hidden />
                        <span className="line-clamp-2 flex-1">{h.q}</span>
                        {h.score != null && <span className={`tabular text-xs font-semibold ${meta?.ink ?? 'text-muted'}`}>{h.score}/100</span>}
                        {h.grade === null && <span className="shrink-0 text-xs text-muted">{wipLabel}</span>}
                        <span className="hidden w-24 shrink-0 text-right text-xs text-muted sm:block">{timeAgo(h.at)}</span>
                        <ChevronDown className={`size-4 shrink-0 text-muted transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden />
                      </button>
                      <button
                        type="button"
                        aria-label="Xoá mục lịch sử này"
                        title="Xoá mục lịch sử này"
                        onClick={() => {
                          deleteHistoryEntry(h.id);
                          if (open) setOpenHistoryId(null);
                        }}
                        className="mr-2 shrink-0 rounded-md p-2 text-muted transition-colors hover:bg-danger-soft hover:text-danger"
                      >
                        <Trash2 className="size-4" aria-hidden />
                      </button>
                    </div>
                    {open && (
                      <div className="flex flex-col gap-3 px-4 pb-4 pl-9">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
                          <span className={`font-semibold ${meta?.ink ?? 'text-muted'}`}>{meta ? meta.label : wipLabel}</span>
                          {h.score != null && (
                            <span>
                              {h.score}/100 · {h.method === 'ai' ? 'AI chấm' : 'ước lượng trên máy'}
                            </span>
                          )}
                          <span>{new Date(h.at).toLocaleString('vi-VN')}</span>
                          <Link href={`/learn/${h.doc}${h.anchor ? `#${h.anchor}` : ''}`} className="text-accent underline-offset-2 hover:underline">
                            Xem đáp án mẫu trong tài liệu
                          </Link>
                        </div>
                        <div className="flex flex-col gap-1">
                          <span className="eyebrow">Câu trả lời của bạn</span>
                          <p className="whitespace-pre-wrap rounded-md border border-line bg-bg px-3 py-2 text-sm">{h.answer}</p>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {itemById.get(h.itemId) && (
                            <Btn onClick={() => startWith([itemById.get(h.itemId)!])}>
                              <RotateCcw className="size-4" aria-hidden /> Làm lại câu này
                            </Btn>
                          )}
                          <button
                            type="button"
                            onClick={() => {
                              deleteHistoryEntry(h.id);
                              setOpenHistoryId(null);
                            }}
                            className="inline-flex items-center gap-1.5 self-center text-sm text-muted underline-offset-2 hover:text-danger hover:underline"
                          >
                            <Trash2 className="size-4" aria-hidden /> Xoá mục này
                          </button>
                        </div>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
            )}
            {history.length > 10 && (
              <button type="button" onClick={() => setShowAllHistory((v) => !v)} className="self-start text-sm text-accent underline-offset-2 hover:underline">
                {showAllHistory ? 'Thu gọn' : `Xem tất cả ${history.length} câu`}
              </button>
            )}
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
    <div className="relative flex flex-col gap-4">
      <QuestionTabs turns={turns} index={index} onJump={jump} isAnswered={isAnswered} variant="panel" />
      <QuestionNote key={`side-${t.item.id}`} itemId={t.item.id} variant="side" />
      <QuestionTabs turns={turns} index={index} onJump={jump} isAnswered={isAnswered} variant="strip" />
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

      {revealed && !t.grade && (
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

      {revealed && t.grade && (
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-sm text-muted">
            Bạn đã chốt mức <strong className={GRADES.find((x) => x.g === t.grade)?.ink}>{VERDICT_LABEL[t.grade]}</strong> cho câu này.
          </span>
          {index < turns.length - 1 ? (
            <Btn onClick={() => jump(index + 1)}>Câu tiếp theo</Btn>
          ) : (
            <Btn onClick={() => setIndex(turns.length)}>Xem kết quả buổi</Btn>
          )}
        </div>
      )}

      <div>
        <button
          type="button"
          onClick={() => setTurns(null)}
          className="inline-flex items-center gap-1.5 rounded-md border border-line bg-surface px-3.5 py-2 text-sm text-muted transition-colors hover:text-ink"
        >
          <ArrowLeft className="size-4" aria-hidden />
          Quay lại
        </button>
      </div>

      <QuestionNote key={`below-${t.item.id}`} itemId={t.item.id} variant="below" />
    </div>
  );
}

/** Dải số câu hỏi: panel bên phải trên màn hình rộng, dải ngang phía trên thẻ câu hỏi khi màn hình hẹp. */
function QuestionTabs({
  turns,
  index,
  onJump,
  isAnswered,
  variant,
}: {
  turns: Turn[];
  index: number;
  onJump: (n: number) => void;
  isAnswered: (t: Turn) => boolean;
  variant: 'panel' | 'strip';
}) {
  const buttons = turns.map((t, i) => {
    const answered = isAnswered(t);
    const current = i === index;
    return (
      <button
        key={t.item.id}
        type="button"
        onClick={() => onJump(i)}
        aria-current={current ? 'true' : undefined}
        title={answered ? `Câu ${i + 1} — đã trả lời` : `Câu ${i + 1} — chưa trả lời`}
        className={`flex ${variant === 'panel' ? 'size-8' : 'size-9'} items-center justify-center rounded-md border text-sm tabular transition-colors ${
          answered ? 'border-success/50 bg-success-soft font-semibold text-success' : 'border-line bg-surface text-muted hover:text-ink'
        } ${current ? 'font-bold ring-2 ring-accent' : ''}`}
      >
        {i + 1}
      </button>
    );
  });

  if (variant === 'strip') {
    return <div className="flex flex-wrap gap-1.5 min-[1350px]:hidden">{buttons}</div>;
  }

  const done = turns.filter(isAnswered).length;
  return (
    <aside className="absolute left-full top-0 ml-8 hidden w-52 min-[1350px]:block">
      <div className="flex flex-col gap-2.5 rounded-lg border border-line bg-surface p-3">
        <span className="eyebrow">Danh sách câu hỏi</span>
        <div className="grid grid-cols-5 gap-1">{buttons}</div>
        <div className="flex flex-col gap-1 text-xs text-muted">
          <span className="inline-flex items-center gap-2">
            <span className="size-2 rounded-full bg-success" aria-hidden /> Đã trả lời ({done})
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="size-2 rounded-full bg-line" aria-hidden /> Chưa trả lời ({turns.length - done})
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="size-2 rounded-full ring-2 ring-accent" aria-hidden /> Câu hiện tại
          </span>
        </div>
      </div>
    </aside>
  );
}

/**
 * Note cá nhân cho một câu hỏi QA, hiển thị như tờ note vàng nhạt (ghim 📌, góc phải gấp mép).
 * Màn hình rất rộng: cột trái cố định (sticky) cạnh thẻ câu hỏi. Hẹp hơn: nằm dưới thẻ câu hỏi.
 * Mặc định chỉ hiện nút “Tạo note”; bấm vào mới mở tờ note. Kích thước tờ note tự theo nội dung.
 */
function QuestionNote({ itemId, variant }: { itemId: string; variant: 'side' | 'below' }) {
  const s = useLearning();
  const note = s.qaNotes?.[itemId];
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState('');
  const taRef = useRef<HTMLTextAreaElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  // Kéo-thả note: vị trí đã lưu trong store + vị trí tạm trong lúc đang kéo.
  const stored = note?.x != null && note?.y != null ? { x: note.x, y: note.y } : null;
  const [drag, setDrag] = useState<{ x: number; y: number } | null>(null);
  const dragOff = useRef<{ dx: number; dy: number } | null>(null);
  const pos = drag ?? stored;

  function handleDown(e: ReactPointerEvent<HTMLDivElement>) {
    if (!note || editing) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    const el = sheetRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    dragOff.current = { dx: e.clientX - r.left, dy: e.clientY - r.top };
    setDrag({ x: r.left, y: r.top });
    e.currentTarget.setPointerCapture(e.pointerId);
  }

  function handleMove(e: ReactPointerEvent<HTMLDivElement>) {
    const d = dragOff.current;
    if (!d) return;
    const w = sheetRef.current?.offsetWidth ?? 300;
    setDrag({
      x: Math.min(Math.max(e.clientX - d.dx, -w + 90), window.innerWidth - 70),
      y: Math.min(Math.max(e.clientY - d.dy, 0), window.innerHeight - 44),
    });
  }

  function handleUp() {
    if (dragOff.current && drag) moveQaNote(itemId, Math.round(drag.x), Math.round(drag.y));
    dragOff.current = null;
    setDrag(null);
  }

  // Ô nhập tự giãn chiều cao theo nội dung đang gõ.
  useEffect(() => {
    const ta = taRef.current;
    if (ta) {
      ta.style.height = 'auto';
      ta.style.height = `${ta.scrollHeight}px`;
    }
  }, [text, editing]);

  function openEditor() {
    setText(note?.text ?? '');
    setEditing(true);
  }

  function save() {
    const v = text.trim();
    if (v) saveQaNote(itemId, v);
    else if (note) deleteQaNote(itemId);
    setEditing(false);
  }

  function remove() {
    if (window.confirm('Xoá note của câu này?')) deleteQaNote(itemId);
  }

  const ghostBtn =
    'rounded-lg border-[1.5px] border-[#c2b34a] px-4 py-2 text-sm font-semibold text-[#8a7a1e] transition-colors hover:bg-[#45400d]/5';
  const darkBtn =
    'rounded-lg bg-[#45400d] px-4 py-2 text-sm font-bold text-[#faf3a1] transition-opacity hover:opacity-90 disabled:opacity-40';

  let content: ReactNode;
  if (editing || note) {
    content = (
      <div ref={sheetRef} className="relative rounded-[10px] bg-gradient-to-b from-[#faf3a1] via-[#f7ef97] to-[#f3ea8a] px-6 pb-5 pt-8 text-[#45400d] shadow-[0_18px_40px_rgba(0,0,0,0.45)]">
        <span
          aria-hidden
          className="absolute right-0 top-0"
          style={{ width: 0, height: 0, borderStyle: 'solid', borderWidth: '0 28px 28px 0', borderColor: 'transparent var(--bg) transparent transparent' }}
        />
        <span
          aria-hidden
          className="absolute right-0 top-0"
          style={{
            width: 0,
            height: 0,
            borderStyle: 'solid',
            borderWidth: '28px 0 0 28px',
            borderColor: 'transparent transparent transparent #e9df74',
            filter: 'drop-shadow(-2px 2px 2px rgba(0,0,0,0.18))',
          }}
        />
        <span aria-hidden className="absolute -top-3 left-5 -rotate-12 text-[20px]" style={{ filter: 'drop-shadow(2px 3px 2px rgba(0,0,0,0.3))' }}>
          📌
        </span>
        <div
          className={`mb-3 flex items-center justify-between pl-8 text-xs font-bold tracking-wide text-[#8a7a1e] ${note && !editing ? 'cursor-grab touch-none select-none active:cursor-grabbing' : ''}`}
          title={note && !editing ? 'Kéo để di chuyển note' : undefined}
          onPointerDown={handleDown}
          onPointerMove={handleMove}
          onPointerUp={handleUp}
          onPointerCancel={handleUp}
        >
          <span>{editing ? (note ? 'SỬA GHI CHÚ' : 'GHI CHÚ MỚI') : 'GHI CHÚ CỦA BẠN'}</span>
          {note && !editing && <span>{timeAgo(note.at)}</span>}
        </div>
        {editing ? (
          <>
            <textarea
              ref={taRef}
              value={text}
              onChange={(e) => setText(e.target.value)}
              autoFocus
              rows={3}
              placeholder="Ghi lại kiến thức rút ra từ câu này…"
              className="w-full resize-none bg-transparent text-[14.5px] leading-[1.6] outline-none placeholder:text-[#a08c2e]"
            />
            <div className="mt-4 flex justify-end gap-2">
              <button type="button" onClick={() => setEditing(false)} className={ghostBtn}>
                Huỷ
              </button>
              <button type="button" onClick={save} disabled={!text.trim() && !note} className={darkBtn}>
                Lưu note
              </button>
            </div>
          </>
        ) : (
          <>
            <p className="whitespace-pre-wrap text-[14.5px] leading-[1.6]">
              {note!.text}
            </p>
            <div className="mt-4 flex justify-end gap-2">
              <button type="button" onClick={remove} className={ghostBtn}>
                Xoá
              </button>
              <button type="button" onClick={openEditor} className={darkBtn}>
                Sửa note
              </button>
            </div>
          </>
        )}
      </div>
    );
  } else {
    content = (
      <button
        type="button"
        onClick={openEditor}
        className="flex w-full items-center gap-3 rounded-[10px] bg-[#f7ef97] px-4 py-3.5 text-left text-[#45400d] shadow-[0_10px_24px_rgba(0,0,0,0.35)] transition-transform hover:-translate-y-0.5"
      >
        <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[#45400d] text-[#faf3a1]">
          <Plus className="size-4" aria-hidden />
        </span>
        <span>
          <span className="block text-[15px] font-bold">Tạo note cho câu này</span>
          <span className="block text-xs opacity-70">Ghi lại kiến thức rút ra từ câu hỏi này</span>
        </span>
      </button>
    );
  }

  // Note đã được kéo đi: nổi tự do tại vị trí đã lưu, hiện ở mọi bề rộng màn hình.
  if (variant === 'side') {
    if (pos) {
      return (
        <div className="fixed z-50 w-[300px] max-w-[calc(100vw-16px)]" style={{ left: pos.x, top: pos.y }}>
          {content}
        </div>
      );
    }
    return (
      <aside className="absolute bottom-0 right-full top-0 mr-8 hidden w-[300px] min-[1680px]:block">
        <div className="sticky top-24">{content}</div>
      </aside>
    );
  }
  if (stored) return null; // bản "side" đã hiển thị note nổi
  if (pos) {
    return (
      <div className="fixed z-50 w-[300px] max-w-[calc(100vw-16px)]" style={{ left: pos.x, top: pos.y }}>
        {content}
      </div>
    );
  }
  return <div className="min-[1680px]:hidden">{content}</div>;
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
