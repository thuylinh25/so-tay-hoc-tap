'use client';

import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, RotateCcw, Search, Volume2, X } from 'lucide-react';
import { PHRASES, PHRASE_TOPICS, topicLabel, type Phrase } from '@/lib/english';
import { PHRASE_VI } from '@/lib/english-phrases-vi';
import { QA_ITEMS, QA_CATEGORIES, type QaItem, type QaCategory } from '@/lib/english-qa';
import { QA_VI } from '@/lib/english-qa-vi';
import { MOCK_ITEMS, MOCK_CATEGORIES } from '@/lib/english-mock';
import { MOCK_VI } from '@/lib/english-mock-vi';
import { STAR_ITEMS, STAR_CATEGORIES } from '@/lib/english-star';
import { STAR_VI } from '@/lib/english-star-vi';
import { EXERCISE_ITEMS, EXERCISE_CATEGORIES } from '@/lib/english-exercise';
import { EXERCISE_VI } from '@/lib/english-exercise-vi';
import { deleteItemNote, moveItemNote, saveItemNote, setReviewLang, useLearning } from '@/lib/store';

type ReviewLang = 'en' | 'vi';

interface ViEntry {
  q: string;
  a: string;
  short?: string;
  followUps?: { question: string; answer: string }[];
}

/** Đổi nội dung ngân hàng hỏi–đáp sang tiếng Việt khi chọn VI; id giữ nguyên nên note dùng chung. */
function localizeItems(items: QaItem[], vi: Record<string, ViEntry>, lang: ReviewLang): QaItem[] {
  if (lang !== 'vi') return items;
  return items.map((it) => {
    const v = vi[it.id];
    if (!v) return it;
    return { ...it, question: v.q, answer: v.a, shortAnswer: v.short, followUps: v.followUps };
  });
}
import { ItemNote } from '../sticky-note';
import { PageHeader } from '../ui';
import { Btn } from './common';

/** Đọc to một câu bằng giọng đọc có sẵn của trình duyệt, theo ngôn ngữ đang chọn. */
function speak(text: string, lang: ReviewLang = 'en') {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang === 'vi' ? 'vi-VN' : 'en-US';
  const voice = window.speechSynthesis.getVoices().find((v) => v.lang.toLowerCase().startsWith(lang));
  if (voice) u.voice = voice;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(u);
}

function SpeakBtn({ text, className = '', lang = 'en' }: { text: string; className?: string; lang?: ReviewLang }) {
  return (
    <button
      type="button"
      onClick={() => speak(text, lang)}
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

function LookupView({ topic, lang }: { topic: string; lang: ReviewLang }) {
  const [q, setQ] = useState('');
  const query = q.trim().toLowerCase();
  const pool = byTopic(topic).filter(
    (p) =>
      !query ||
      p.phrase.toLowerCase().includes(query) ||
      p.context.toLowerCase().includes(query) ||
      (PHRASE_VI[p.id] ?? '').toLowerCase().includes(query),
  );
  return (
    <div className="flex flex-col gap-6">
      <label className="relative block">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted" aria-hidden />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Tìm cụm câu theo tiếng Anh hoặc tiếng Việt…"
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
                    <p className="min-w-0 flex-1 font-medium leading-relaxed">{lang === 'vi' ? (PHRASE_VI[p.id] ?? p.phrase) : p.phrase}</p>
                    <SpeakBtn text={lang === 'vi' ? (PHRASE_VI[p.id] ?? p.phrase) : p.phrase} lang={lang} className="-mr-1 -mt-1" />
                  </div>
                  {lang === 'vi' && <p className="mt-1.5 text-sm leading-relaxed text-ink-2">{p.phrase}</p>}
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

function CardsView({ topic, lang }: { topic: string; lang: ReviewLang }) {
  const s = useLearning();
  const deck = useMemo(() => byTopic(topic), [topic]);
  const [index, setIndex] = useState(0);
  const current = deck[Math.min(index, deck.length - 1)];

  function go(i: number) {
    setIndex(((i % deck.length) + deck.length) % deck.length);
  }

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA')) return;
      if (e.key === 'ArrowLeft') go(index - 1);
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
          <div className="h-full rounded-full bg-accent transition-all" style={{ width: `${deck.length ? ((Math.min(index, deck.length - 1) + 1) / deck.length) * 100 : 0}%` }} />
        </div>
        <span className="text-sm text-muted">
          Thẻ {Math.min(index + 1, deck.length)}/{deck.length}
        </span>
      </div>

      <article className="flex flex-col gap-5 rounded-lg border border-line bg-surface p-5 sm:p-7">
        <div className="flex items-start gap-3">
          <div className="flex min-w-0 flex-1 flex-col gap-2.5">
            <span className="eyebrow">{topicLabel(current.topic)}</span>
            <p className="text-[24px] font-bold leading-snug sm:text-[27px]">{lang === 'vi' ? (PHRASE_VI[current.id] ?? current.phrase) : current.phrase}</p>
          </div>
          <SpeakBtn text={lang === 'vi' ? (PHRASE_VI[current.id] ?? current.phrase) : current.phrase} lang={lang} />
        </div>
        {lang === 'vi' && (
          <div className="flex flex-col gap-2 border-t border-line pt-4">
            <span className="eyebrow">Cụm tiếng Anh</span>
            <div className="flex items-start gap-3">
              <p className="min-w-0 flex-1 leading-relaxed text-ink-2">{current.phrase}</p>
              <SpeakBtn text={current.phrase} className="-mr-1 -mt-1" />
            </div>
          </div>
        )}
        <div className="flex flex-col gap-2 border-t border-line pt-4">
          <span className="eyebrow">Ngữ cảnh</span>
          <p className="italic leading-relaxed text-ink-2">“{current.context}”</p>
        </div>
      </article>

      <ItemNote
        key={current.id}
        note={s.itemNotes?.[`english:phrases:${current.id}`]}
        onSave={(t) => saveItemNote(`english:phrases:${current.id}`, current.phrase, t)}
        onDelete={() => deleteItemNote(`english:phrases:${current.id}`)}
        onMove={(x, y) => moveItemNote(`english:phrases:${current.id}`, x, y)}
        createLabel="Tạo note cho cụm này"
        title={current.phrase}
        placeholder="Ghi lại cách dùng, lưu ý về cụm câu này…"
      />

      <div className="flex items-center justify-between gap-3">
        <Btn onClick={() => go(index - 1)}>
          <ArrowLeft className="size-4" aria-hidden /> Thẻ trước
        </Btn>
        <span className="hidden text-center text-[13px] text-muted sm:block">Bấm 🔊 để nghe cả câu · phím ← → để chuyển thẻ</span>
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

// ————————————————— Hỏi đáp kỹ thuật QA —————————————————

const catLabel = (cats: QaCategory[], id: string) => cats.find((c) => c.id === id)?.label ?? id;

function byCategory(items: QaItem[], cat: string): QaItem[] {
  return cat === 'all' ? items : items.filter((q) => q.category === cat);
}

function QaCategoryChips({ value, onChange, categories }: { value: string; onChange: (v: string) => void; categories: QaCategory[] }) {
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
      {categories.map((c) => chip(c.id, c.label))}
    </div>
  );
}

function ShortAnswer({ text, small }: { text?: string; small?: boolean }) {
  if (!text) return null;
  return (
    <div className={small ? 'mt-3 flex flex-col gap-1 border-t border-line pt-3' : 'flex flex-col gap-2 border-t border-line pt-4'}>
      <span className="eyebrow">Bản 30 giây</span>
      <p className={small ? 'text-sm leading-relaxed text-ink-2' : 'leading-relaxed text-ink-2'}>{text}</p>
    </div>
  );
}

function FollowUps({ items, small }: { items?: { question: string; answer: string }[]; small?: boolean }) {
  if (!items?.length) return null;
  return (
    <div className={small ? 'mt-3 flex flex-col gap-2.5 border-t border-line pt-3' : 'flex flex-col gap-3 border-t border-line pt-4'}>
      <span className="eyebrow">Hỏi đào sâu</span>
      {items.map((f) => (
        <div key={f.question} className="flex flex-col gap-1">
          <p className={small ? 'text-sm font-semibold leading-relaxed' : 'font-semibold leading-relaxed'}>{f.question}</p>
          <p className={small ? 'text-sm leading-relaxed text-ink-2' : 'leading-relaxed text-ink-2'}>{f.answer}</p>
        </div>
      ))}
    </div>
  );
}

function QaLookupView({ category, items, categories, lang }: { category: string; items: QaItem[]; categories: QaCategory[]; lang: ReviewLang }) {
  const [q, setQ] = useState('');
  const query = q.trim().toLowerCase();
  const pool = byCategory(items, category).filter(
    (it) =>
      !query ||
      it.question.toLowerCase().includes(query) ||
      it.answer.toLowerCase().includes(query) ||
      it.followUps?.some((f) => f.question.toLowerCase().includes(query) || f.answer.toLowerCase().includes(query)),
  );
  return (
    <div className="flex flex-col gap-6">
      <label className="relative block">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted" aria-hidden />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Tìm câu hỏi hoặc nội dung câu trả lời…"
          className="h-11 w-full rounded-md border border-line bg-surface pl-9 pr-3 text-sm outline-none focus:border-accent"
          aria-label="Tìm câu hỏi"
        />
      </label>
      <p className="text-sm text-muted">{pool.length} câu hỏi</p>
      {categories.map((c) => {
        const items = pool.filter((it) => it.category === c.id);
        if (!items.length) return null;
        return (
          <section key={c.id} className="flex flex-col gap-2">
            <h2 className="eyebrow">{c.label}</h2>
            <ul className="flex flex-col gap-2">
              {items.map((it) => (
                <li key={it.id} className="rounded-lg border border-line bg-surface px-4 py-3.5">
                  <div className="flex items-start gap-3">
                    <p className="min-w-0 flex-1 font-semibold leading-relaxed">{it.question}</p>
                    <SpeakBtn text={`${it.question} ${it.answer}`} lang={lang} className="-mr-1 -mt-1" />
                  </div>
                  <p className="mt-1.5 whitespace-pre-line text-sm leading-relaxed text-ink-2">{it.answer}</p>
                  <ShortAnswer text={it.shortAnswer} small />
                  <FollowUps items={it.followUps} small />
                </li>
              ))}
            </ul>
          </section>
        );
      })}
      {pool.length === 0 && <p className="text-sm text-muted">Không tìm thấy câu hỏi nào khớp.</p>}
    </div>
  );
}

function QaCardsView({ category, items, categories, book, lang }: { category: string; items: QaItem[]; categories: QaCategory[]; book: 'qa' | 'mock' | 'star' | 'exercise'; lang: ReviewLang }) {
  const s = useLearning();
  const deck = useMemo(() => byCategory(items, category), [items, category]);
  const [index, setIndex] = useState(0);
  const current = deck[Math.min(index, deck.length - 1)];

  function go(i: number) {
    setIndex(((i % deck.length) + deck.length) % deck.length);
  }

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA')) return;
      if (e.key === 'ArrowLeft') go(index - 1);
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
          <div className="h-full rounded-full bg-accent transition-all" style={{ width: `${deck.length ? ((Math.min(index, deck.length - 1) + 1) / deck.length) * 100 : 0}%` }} />
        </div>
        <span className="text-sm text-muted">
          Thẻ {Math.min(index + 1, deck.length)}/{deck.length}
        </span>
      </div>

      <article className="flex flex-col gap-5 rounded-lg border border-line bg-surface p-5 sm:p-7">
        <div className="flex items-start gap-3">
          <div className="flex min-w-0 flex-1 flex-col gap-2.5">
            <span className="eyebrow">{catLabel(categories, current.category)} · Câu hỏi phỏng vấn</span>
            <p className="text-[22px] font-bold leading-snug sm:text-[25px]">{current.question}</p>
          </div>
          <SpeakBtn text={`${current.question} ${current.answer}`} lang={lang} />
        </div>
        <div className="flex flex-col gap-2 border-t border-line pt-4">
          <span className="eyebrow">Trả lời mẫu</span>
          <p className="whitespace-pre-line leading-relaxed text-ink-2">{current.answer}</p>
        </div>
        <ShortAnswer text={current.shortAnswer} />
        <FollowUps items={current.followUps} />
      </article>

      <ItemNote
        key={current.id}
        note={s.itemNotes?.[`english:${book}:${current.id}`]}
        onSave={(t) => saveItemNote(`english:${book}:${current.id}`, current.question, t)}
        onDelete={() => deleteItemNote(`english:${book}:${current.id}`)}
        onMove={(x, y) => moveItemNote(`english:${book}:${current.id}`, x, y)}
        createLabel="Tạo note cho câu này"
        title={current.question}
        placeholder="Ghi lại ý chính, từ vựng hay cần nhớ cho câu này…"
      />

      <div className="flex items-center justify-between gap-3">
        <Btn onClick={() => go(index - 1)}>
          <ArrowLeft className="size-4" aria-hidden /> Thẻ trước
        </Btn>
        <span className="hidden text-center text-[13px] text-muted sm:block">Bấm 🔊 để nghe cả câu hỏi và trả lời · phím ← → để chuyển thẻ</span>
        <Btn onClick={() => go(index + 1)}>
          Thẻ tiếp <ArrowRight className="size-4" aria-hidden />
        </Btn>
      </div>
    </div>
  );
}

// ————————————————— Trang —————————————————

type Mode = 'lookup' | 'cards' | 'quiz';
type Book = 'phrases' | 'qa' | 'mock' | 'star' | 'exercise';

export function EnglishPhrases() {
  const lang = useLearning().reviewLang ?? 'en';
  const qaItems = useMemo(() => localizeItems(QA_ITEMS, QA_VI, lang), [lang]);
  const mockItems = useMemo(() => localizeItems(MOCK_ITEMS, MOCK_VI, lang), [lang]);
  const starItems = useMemo(() => localizeItems(STAR_ITEMS, STAR_VI, lang), [lang]);
  const exerciseItems = useMemo(() => localizeItems(EXERCISE_ITEMS, EXERCISE_VI, lang), [lang]);
  const [book, setBook] = useState<Book>('phrases');
  const [mode, setMode] = useState<Mode>('cards');
  const [topic, setTopic] = useState('all');
  const [qaCat, setQaCat] = useState('all');
  const [mockCat, setMockCat] = useState('all');
  const [starCat, setStarCat] = useState('all');
  const [exerciseCat, setExerciseCat] = useState('all');
  const effMode: Mode = book !== 'phrases' && mode === 'quiz' ? 'cards' : mode;
  const segBtn = (active: boolean, onClick: () => void, label: string) => (
    <button
      key={label}
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-md px-5 py-2 text-sm transition-colors ${active ? 'bg-accent-soft font-semibold text-accent' : 'text-muted hover:text-ink'}`}
    >
      {label}
    </button>
  );

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-8 sm:px-6">
      <PageHeader eyebrow="Tiếng Anh IT · QA" title="Ôn tập phỏng vấn">
        {PHRASES.length} cụm câu giao tiếp dùng ngay trong công việc QA, {QA_ITEMS.length} câu hỏi–đáp kỹ thuật kèm trả lời mẫu,{' '}
        {MOCK_ITEMS.length} câu mock interview (đã ẩn tên công ty, dự án), {STAR_ITEMS.length} STAR stories từ dự án thật và{' '}
        {EXERCISE_ITEMS.length} bài live exercise cho phỏng vấn Senior QA. Học cả cụm để nói được thành câu, không học từ rời rạc.
      </PageHeader>

      <div className="inline-flex w-fit gap-1 rounded-lg border border-line bg-surface p-1" role="tablist" aria-label="Ngân hàng nội dung">
        {segBtn(book === 'phrases', () => setBook('phrases'), 'Cụm câu giao tiếp')}
        {segBtn(book === 'qa', () => setBook('qa'), 'Hỏi đáp kỹ thuật QA')}
        {segBtn(book === 'mock', () => setBook('mock'), 'Mock interview')}
        {segBtn(book === 'star', () => setBook('star'), 'STAR stories')}
        {segBtn(book === 'exercise', () => setBook('exercise'), 'Live exercise')}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="inline-flex w-fit gap-1 rounded-lg border border-line bg-surface p-1" role="tablist" aria-label="Chế độ học">
          {segBtn(effMode === 'lookup', () => setMode('lookup'), 'Tra cứu')}
          {segBtn(effMode === 'cards', () => setMode('cards'), 'Thẻ')}
          {book === 'phrases' && segBtn(mode === 'quiz', () => setMode('quiz'), 'Quiz')}
        </div>
        <div className="inline-flex w-fit gap-1 rounded-lg border border-line bg-surface p-1" role="tablist" aria-label="Ngôn ngữ nội dung">
          {segBtn(lang === 'en', () => setReviewLang('en'), 'English')}
          {segBtn(lang === 'vi', () => setReviewLang('vi'), 'Tiếng Việt')}
        </div>
      </div>

      {book === 'phrases' && (
        <>
          <TopicChips value={topic} onChange={setTopic} />
          {effMode === 'lookup' && <LookupView topic={topic} lang={lang} />}
          {effMode === 'cards' && <CardsView key={topic} topic={topic} lang={lang} />}
          {effMode === 'quiz' && <QuizView key={topic} topic={topic} />}
        </>
      )}
      {book === 'qa' && (
        <>
          <QaCategoryChips value={qaCat} onChange={setQaCat} categories={QA_CATEGORIES} />
          {effMode === 'lookup' && <QaLookupView category={qaCat} items={qaItems} categories={QA_CATEGORIES} lang={lang} />}
          {effMode === 'cards' && <QaCardsView key={qaCat} category={qaCat} items={qaItems} categories={QA_CATEGORIES} book="qa" lang={lang} />}
        </>
      )}
      {book === 'mock' && (
        <>
          <QaCategoryChips value={mockCat} onChange={setMockCat} categories={MOCK_CATEGORIES} />
          {effMode === 'lookup' && <QaLookupView category={mockCat} items={mockItems} categories={MOCK_CATEGORIES} lang={lang} />}
          {effMode === 'cards' && <QaCardsView key={mockCat} category={mockCat} items={mockItems} categories={MOCK_CATEGORIES} book="mock" lang={lang} />}
        </>
      )}
      {book === 'star' && (
        <>
          <QaCategoryChips value={starCat} onChange={setStarCat} categories={STAR_CATEGORIES} />
          {effMode === 'lookup' && <QaLookupView category={starCat} items={starItems} categories={STAR_CATEGORIES} lang={lang} />}
          {effMode === 'cards' && <QaCardsView key={starCat} category={starCat} items={starItems} categories={STAR_CATEGORIES} book="star" lang={lang} />}
        </>
      )}
      {book === 'exercise' && (
        <>
          <QaCategoryChips value={exerciseCat} onChange={setExerciseCat} categories={EXERCISE_CATEGORIES} />
          {effMode === 'lookup' && <QaLookupView category={exerciseCat} items={exerciseItems} categories={EXERCISE_CATEGORIES} lang={lang} />}
          {effMode === 'cards' && (
            <QaCardsView key={exerciseCat} category={exerciseCat} items={exerciseItems} categories={EXERCISE_CATEGORIES} book="exercise" lang={lang} />
          )}
        </>
      )}
    </div>
  );
}
