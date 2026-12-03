'use client';

import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, CheckCircle2, RotateCcw, Search, Volume2, X } from 'lucide-react';
import { PHRASES, PHRASE_TOPICS, topicLabel, type Phrase } from '@/lib/english';
import { setEnglishKnown, useLearning } from '@/lib/store';
import { PageHeader } from '../ui';
import { Btn } from './common';

/** Đọc to một câu tiếng Anh bằng giọng đọc có sẵn của trình duyệt. */
function speak(text: string) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'en-US';
  const voice = window.speechSynthesis.getVoices().find((v) => v.lang.toLowerCase().startsWith('en'));
  if (voice) u.voice = voice;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(u);
}

function SpeakBtn({ text, className = '' }: { text: string; className?: string }) {
  return (
    <button
      type="button"
      onClick={() => speak(text)}
      aria-label="Nghe đọc câu này"
      title="Nghe đọc câu này"
      className={`inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-line bg-bg text-accent transition-colors hover:border-accent ${className}`}
    >
      <Volume2 className="size-4.5" aria-hidden />
    </button>
  );
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function TopicChips({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const chip = (id: string, label: string) => (
    <button
      key={id}
      type="button"
      onClick={() => onChange(id)}
      aria-pressed={value === id}
      className={`rounded-full border px-3.5 py-1.5 text-[13px] transition-colors ${
        value === id ? 'border-accent bg-accent-soft font-semibold text-accent' : 'border-line bg-surface text-ink-2 hover:border-ink-2'
      }`}
    >
      {label}
    </button>
  );
  return (
    <div className="flex flex-wrap gap-2">
      {chip('all', 'Tất cả')}
      {PHRASE_TOPICS.map((t) => chip(t.id, t.label))}
    </div>
  );
}

function byTopic(topic: string): Phrase[] {
  return topic === 'all' ? PHRASES : PHRASES.filter((p) => p.topic === topic);
}

// ————————————————— Tra cứu —————————————————

function LookupView({ topic, known }: { topic: string; known: Record<string, boolean> }) {
  const [q, setQ] = useState('');
  const query = q.trim().toLowerCase();
  const pool = byTopic(topic).filter(
    (p) => !query || p.phrase.toLowerCase().includes(query) || p.context.toLowerCase().includes(query),
  );
  return (
    <div className="flex flex-col gap-6">
      <label className="relative block">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted" aria-hidden />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Tìm cụm câu theo tiếng Anh…"
          className="h-11 w-full rounded-md border border-line bg-surface pl-9 pr-3 text-sm outline-none focus:border-accent"
          aria-label="Tìm cụm câu"
        />
      </label>
      <p className="text-sm text-muted">{pool.length} cụm câu</p>
      {PHRASE_TOPICS.map((t) => {
        const items = pool.filter((p) => p.topic === t.id);
        if (!items.length) return null;
        return (
          <section key={t.id} className="flex flex-col gap-2">
            <h2 className="eyebrow">{t.label}</h2>
            <ul className="flex flex-col gap-2">
              {items.map((p) => (
                <li key={p.id} className="rounded-lg border border-line bg-surface px-4 py-3.5">
                  <div className="flex items-start gap-3">
                    <p className="min-w-0 flex-1 font-medium leading-relaxed">{p.phrase}</p>
                    {known[p.id] && <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-success" aria-label="Đã thuộc" />}
                    <SpeakBtn text={p.phrase} className="-mr-1 -mt-1" />
                  </div>
                  <p className="mt-1.5 text-sm italic leading-relaxed text-muted">“{p.context}”</p>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
      {pool.length === 0 && <p className="text-sm text-muted">Không tìm thấy cụm câu nào khớp.</p>}
    </div>
  );
}

// ————————————————— Thẻ —————————————————

function CardsView({ topic, known }: { topic: string; known: Record<string, boolean> }) {
  const deck = useMemo(() => byTopic(topic), [topic]);
  const [index, setIndex] = useState(0);
  const current = deck[Math.min(index, deck.length - 1)];
  const knownInDeck = deck.filter((p) => known[p.id]).length;

  function go(i: number) {
    setIndex(((i % deck.length) + deck.length) % deck.length);
  }
  function mark(flag: boolean) {
    if (!current) return;
    setEnglishKnown(current.id, flag);
    go(index + 1);
  }

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA')) return;
      if (e.key === '1') mark(false);
      else if (e.key === '2') mark(true);
      else if (e.key === 'ArrowLeft') go(index - 1);
      else if (e.key === 'ArrowRight') go(index + 1);
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  if (!current) return null;
  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center gap-4">
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-line">
          <div className="h-full rounded-full bg-accent transition-all" style={{ width: `${deck.length ? (knownInDeck / deck.length) * 100 : 0}%` }} />
        </div>
        <span className="text-sm text-muted">
          Thẻ {Math.min(index + 1, deck.length)}/{deck.length}
        </span>
        <span className="text-sm text-muted">Đã thuộc {knownInDeck}</span>
      </div>

      <article className="flex flex-col gap-5 rounded-lg border border-line bg-surface p-5 sm:p-7">
        <div className="flex items-start gap-3">
          <div className="flex min-w-0 flex-1 flex-col gap-2.5">
            <span className="eyebrow">{topicLabel(current.topic)}</span>
            <p className="text-[24px] font-bold leading-snug sm:text-[27px]">{current.phrase}</p>
          </div>
          <SpeakBtn text={current.phrase} />
        </div>
        {known[current.id] && (
          <p className="inline-flex items-center gap-2 text-sm font-medium text-success">
            <CheckCircle2 className="size-4" aria-hidden /> Bạn đã đánh dấu thuộc cụm này.
          </p>
        )}
        <div className="flex flex-col gap-2 border-t border-line pt-4">
          <span className="eyebrow">Ngữ cảnh</span>
          <p className="italic leading-relaxed text-ink-2">“{current.context}”</p>
        </div>
        <div className="flex gap-2.5">
          <Btn onClick={() => mark(false)} className="flex-1">
            <X className="size-4" aria-hidden /> Chưa thuộc
          </Btn>
          <button
            type="button"
            onClick={() => mark(true)}
            className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-md border border-success/50 bg-success/10 px-4 text-sm font-medium text-success transition-colors hover:bg-success/20"
          >
            <Check className="size-4" aria-hidden /> Đã thuộc
          </button>
        </div>
      </article>

      <div className="flex items-center justify-between gap-3">
        <Btn onClick={() => go(index - 1)}>
          <ArrowLeft className="size-4" aria-hidden /> Thẻ trước
        </Btn>
        <span className="hidden text-center text-[13px] text-muted sm:block">Bấm 🔊 để nghe cả câu · phím 1 = Chưa thuộc, 2 = Đã thuộc</span>
        <Btn onClick={() => go(index + 1)}>
          Thẻ tiếp <ArrowRight className="size-4" aria-hidden />
        </Btn>
      </div>
    </div>
  );
}

// ————————————————— Quiz —————————————————

interface QuizQuestion {
  phrase: Phrase;
  options: Phrase[];
}

/** Câu ngữ cảnh với cụm bị khuyết thành “_____”. */
function gapContext(p: Phrase): string {
  const needle = p.phrase.replace(/[.?]$/, '');
  const i = p.context.toLowerCase().indexOf(needle.toLowerCase());
  if (i < 0) return p.context;
  return `${p.context.slice(0, i)} _____ ${p.context.slice(i + needle.length)}`;
}

function buildQuestions(topic: string): QuizQuestion[] {
  const pool = shuffle(byTopic(topic));
  return pool.slice(0, 10).map((p) => {
    const sameTopic = shuffle(PHRASES.filter((x) => x.topic === p.topic && x.id !== p.id));
    const others = shuffle(PHRASES.filter((x) => x.topic !== p.topic && x.id !== p.id));
    const distractors = [...sameTopic, ...others].slice(0, 3);
    return { phrase: p, options: shuffle([p, ...distractors]) };
  });
}

function QuizView({ topic }: { topic: string }) {
  const [round, setRound] = useState(0);
  const questions = useMemo(() => buildQuestions(topic), [topic, round]);
  const [qi, setQi] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [results, setResults] = useState<boolean[]>([]);
  const q = questions[qi];
  const done = qi >= questions.length;

  function pick(id: string) {
    if (picked || !q) return;
    setPicked(id);
    setResults((r) => [...r, id === q.phrase.id]);
  }
  function next() {
    setPicked(null);
    setQi((i) => i + 1);
  }
  function restart() {
    setRound((r) => r + 1);
    setQi(0);
    setPicked(null);
    setResults([]);
  }

  if (!questions.length) return null;

  if (done) {
    const score = results.filter(Boolean).length;
    const wrong = questions.filter((_, i) => !results[i]);
    return (
      <div className="flex flex-col gap-5">
        <article className="flex flex-col items-center gap-3 rounded-lg border border-line bg-surface p-7 text-center">
          <span className="eyebrow">Kết quả</span>
          <p className="font-display text-3xl font-bold">
            Đúng {score}/{questions.length}
          </p>
          <p className="text-sm text-muted">
            {score === questions.length ? 'Xuất sắc — bạn đã nắm hết các cụm trong lượt này.' : score >= questions.length / 2 ? 'Khá tốt — xem lại các cụm sai bên dưới nhé.' : 'Xem lại các cụm sai bên dưới rồi thử lại nhé.'}
          </p>
          <Btn tone="primary" onClick={restart}>
            <RotateCcw className="size-4" aria-hidden /> Làm lại lượt mới
          </Btn>
        </article>
        {wrong.length > 0 && (
          <section className="flex flex-col gap-2">
            <h2 className="eyebrow">Các cụm đã chọn sai</h2>
            <ul className="flex flex-col gap-2">
              {wrong.map(({ phrase }) => (
                <li key={phrase.id} className="rounded-lg border border-line bg-surface px-4 py-3.5">
                  <div className="flex items-start gap-3">
                    <p className="min-w-0 flex-1 font-medium leading-relaxed">{phrase.phrase}</p>
                    <SpeakBtn text={phrase.phrase} className="-mr-1 -mt-1" />
                  </div>
                  <p className="mt-1.5 text-sm italic leading-relaxed text-muted">“{phrase.context}”</p>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    );
  }

  const correctCount = results.filter(Boolean).length;
  const gapParts = gapContext(q.phrase).split('_____');
  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center gap-4">
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-line">
          <div className="h-full rounded-full bg-accent transition-all" style={{ width: `${(qi / questions.length) * 100}%` }} />
        </div>
        <span className="text-sm text-muted">
          Câu {qi + 1}/{questions.length}
        </span>
        <span className="text-sm text-muted">Đúng {correctCount}</span>
      </div>

      <article className="flex flex-col gap-5 rounded-lg border border-line bg-surface p-5 sm:p-7">
        <span className="eyebrow">Tình huống: {topicLabel(q.phrase.topic)} — chọn cụm câu đúng để điền vào chỗ trống</span>
        <p className="text-lg italic leading-relaxed text-ink-2">
          “{gapParts[0]}
          <span className="mx-1 inline-block min-w-16 rounded bg-accent-soft px-2 text-center font-bold not-italic text-accent">_____</span>
          {gapParts[1] ?? ''}”
        </p>
        <div className="flex flex-col gap-2">
          {q.options.map((o) => {
            const isCorrect = o.id === q.phrase.id;
            const isPicked = picked === o.id;
            let cls = 'border-line bg-bg text-ink hover:border-ink-2';
            if (picked) {
              if (isCorrect) cls = 'border-success/60 bg-success/10 text-ink';
              else if (isPicked) cls = 'border-danger/60 bg-danger/10 text-ink';
              else cls = 'border-line bg-bg text-muted';
            }
            return (
              <button
                key={o.id}
                type="button"
                onClick={() => pick(o.id)}
                disabled={!!picked}
                className={`rounded-md border px-4 py-3 text-left text-[15px] leading-relaxed transition-colors ${cls}`}
              >
                {o.phrase}
                {picked && isCorrect && <CheckCircle2 className="ml-2 inline size-4.5 text-success" aria-hidden />}
                {picked && isPicked && !isCorrect && <X className="ml-2 inline size-4.5 text-danger" aria-hidden />}
              </button>
            );
          })}
        </div>
        {picked && (
          <div className="flex flex-wrap items-center gap-3">
            <p className={`text-sm font-medium ${picked === q.phrase.id ? 'text-success' : 'text-danger'}`}>
              {picked === q.phrase.id ? 'Chính xác!' : 'Chưa đúng — cụm đúng đã được tô sáng.'}
            </p>
            <SpeakBtn text={q.phrase.phrase} />
            <Btn tone="primary" onClick={next} className="ml-auto">
              {qi === questions.length - 1 ? 'Xem kết quả' : 'Câu tiếp'} <ArrowRight className="size-4" aria-hidden />
            </Btn>
          </div>
        )}
      </article>
    </div>
  );
}

// ————————————————— Trang —————————————————

type Mode = 'lookup' | 'cards' | 'quiz';

export function EnglishPhrases() {
  const s = useLearning();
  const known = s.englishKnown ?? {};
  const [mode, setMode] = useState<Mode>('cards');
  const [topic, setTopic] = useState('all');
  const knownCount = PHRASES.filter((p) => known[p.id]).length;

  const modeBtn = (m: Mode, label: string) => (
    <button
      key={m}
      type="button"
      onClick={() => setMode(m)}
      aria-pressed={mode === m}
      className={`rounded-md px-5 py-2 text-sm transition-colors ${mode === m ? 'bg-accent-soft font-semibold text-accent' : 'text-muted hover:text-ink'}`}
    >
      {label}
    </button>
  );

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-8 sm:px-6">
      <PageHeader eyebrow="Ôn tập" title="Tiếng Anh IT · QA">
        {PHRASES.length} cụm câu giao tiếp dùng ngay trong công việc QA — họp stand-up, báo cáo bug, hỏi làm rõ yêu cầu, và cả cụm câu đi
        phỏng vấn Senior QA. Học cả cụm để nói được thành câu, không học từ rời rạc. Đã thuộc {knownCount}/{PHRASES.length} cụm.
      </PageHeader>

      <div className="inline-flex w-fit gap-1 rounded-lg border border-line bg-surface p-1" role="tablist" aria-label="Chế độ học">
        {modeBtn('lookup', 'Tra cứu')}
        {modeBtn('cards', 'Thẻ')}
        {modeBtn('quiz', 'Quiz')}
      </div>

      <TopicChips value={topic} onChange={setTopic} />

      {mode === 'lookup' && <LookupView topic={topic} known={known} />}
      {mode === 'cards' && <CardsView key={topic} topic={topic} known={known} />}
      {mode === 'quiz' && <QuizView key={topic} topic={topic} />}
    </div>
  );
}
