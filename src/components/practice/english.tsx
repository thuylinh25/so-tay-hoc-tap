'use client';

import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Volume2 } from 'lucide-react';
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
import { deleteItemNote, moveItemNote, saveItemNote, saveReviewPos, setReviewLang, useLearning } from '@/lib/store';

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

function TopicChips({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const chip = (id: string, label: string, count: number) => (
    <button
      key={id}
      type="button"
      onClick={() => onChange(id)}
      aria-pressed={value === id}
      className={`inline-flex min-h-9 items-center rounded-full border px-3.5 py-1.5 text-[13px] motion-safe:transition-colors ${
        value === id ? 'border-accent bg-accent-soft font-semibold text-accent' : 'border-line bg-surface text-ink-2 hover:border-ink-2'
      }`}
    >
      {label} <span className="tabular opacity-60">({count})</span>
    </button>
  );
  return (
    <div className="flex flex-wrap gap-2">
      {chip('all', 'Tất cả', PHRASES.length)}
      {PHRASE_TOPICS.map((t) => chip(t.id, t.label, PHRASES.filter((p) => p.topic === t.id).length))}
    </div>
  );
}

function byTopic(topic: string): Phrase[] {
  return topic === 'all' ? PHRASES : PHRASES.filter((p) => p.topic === topic);
}

// ————————————————— Thẻ —————————————————

function CardsView({ topic, lang, initialId, onCard }: { topic: string; lang: ReviewLang; initialId?: string; onCard?: (id: string) => void }) {
  const s = useLearning();
  const deck = useMemo(() => byTopic(topic), [topic]);
  const [index, setIndex] = useState(() => Math.max(0, deck.findIndex((p) => p.id === initialId)));
  const current = deck[Math.min(index, deck.length - 1)];

  function go(i: number) {
    const ni = ((i % deck.length) + deck.length) % deck.length;
    setIndex(ni);
    if (deck[ni]) onCard?.(deck[ni].id);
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
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-sunk">
          <div className="h-full rounded-full bg-accent motion-safe:transition-[width]" style={{ width: `${deck.length ? ((Math.min(index, deck.length - 1) + 1) / deck.length) * 100 : 0}%` }} />
        </div>
        <span className="tabular text-sm text-muted">
          Thẻ {Math.min(index + 1, deck.length)}/{deck.length}
        </span>
      </div>

      <article className="flex flex-col gap-5 rounded-2xl border border-line bg-surface p-5 shadow-pop sm:p-7">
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
        <Btn onClick={() => go(index + 1)}>
          Thẻ tiếp <ArrowRight className="size-4" aria-hidden />
        </Btn>
      </div>
    </div>
  );
}

// ————————————————— Hỏi đáp kỹ thuật QA —————————————————

const catLabel = (cats: QaCategory[], id: string) => cats.find((c) => c.id === id)?.label ?? id;

function byCategory(items: QaItem[], cat: string): QaItem[] {
  return cat === 'all' ? items : items.filter((q) => q.category === cat);
}

function QaCategoryChips({ value, onChange, categories, items }: { value: string; onChange: (v: string) => void; categories: QaCategory[]; items: QaItem[] }) {
  const chip = (id: string, label: string, count: number) => (
    <button
      key={id}
      type="button"
      onClick={() => onChange(id)}
      aria-pressed={value === id}
      className={`inline-flex min-h-9 items-center rounded-full border px-3.5 py-1.5 text-[13px] motion-safe:transition-colors ${
        value === id ? 'border-accent bg-accent-soft font-semibold text-accent' : 'border-line bg-surface text-ink-2 hover:border-ink-2'
      }`}
    >
      {label} <span className="tabular opacity-60">({count})</span>
    </button>
  );
  return (
    <div className="flex flex-wrap gap-2">
      {chip('all', 'Tất cả', items.length)}
      {categories.map((c) => chip(c.id, c.label, items.filter((q) => q.category === c.id).length))}
    </div>
  );
}

/**
 * Tách câu an toàn để chia đoạn hiển thị: ưu tiên Intl.Segmenter (hiểu số thập
 * phân "1.5", viết tắt "vd.", "TP. HCM"…), dự phòng regex thận trọng chỉ tách
 * khi sau dấu câu là chữ hoa/số và trước dấu không phải viết tắt một chữ.
 */
function splitSentences(text: string): string[] {
  const Seg = (Intl as unknown as { Segmenter?: typeof Intl.Segmenter }).Segmenter;
  if (Seg) {
    return [...new Seg('vi', { granularity: 'sentence' }).segment(text)].map((x) => x.segment.trim()).filter(Boolean);
  }
  return text
    .split(/(?<=[.!?…])\s+(?=[A-ZÀ-Ỹ0-9“"'])/u)
    .map((x) => x.trim())
    .filter(Boolean);
}

/**
 * Hiển thị câu trả lời dài thành các đoạn ngắn 2–3 câu cho dễ đọc (chỉ ở tầng
 * hiển thị, không sửa nội dung). Xuống dòng/gạch đầu dòng sẵn có được giữ nguyên:
 * dòng bắt đầu bằng -, • hoặc số thứ tự đứng riêng một đoạn.
 */
function AnswerText({ text, small }: { text: string; small?: boolean }) {
  const paras: string[] = [];
  for (const line of text.split('\n')) {
    const t = line.trim();
    if (!t) continue;
    if (/^([-*•]|\d+[.)])\s/.test(t) || t.length <= 160) {
      paras.push(t);
      continue;
    }
    let cur = '';
    let count = 0;
    for (const sent of splitSentences(t)) {
      cur = cur ? `${cur} ${sent}` : sent;
      count++;
      if ((count >= 2 && cur.length >= 200) || count >= 3) {
        paras.push(cur);
        cur = '';
        count = 0;
      }
    }
    if (cur) paras.push(cur);
  }
  return (
    <div className={`flex flex-col ${small ? 'gap-2' : 'gap-3'}`}>
      {paras.map((p, i) => (
        <p key={i} className={small ? 'text-sm leading-relaxed text-ink-2' : 'leading-relaxed text-ink-2'}>
          {p}
        </p>
      ))}
    </div>
  );
}

function ShortAnswer({ text, small }: { text?: string; small?: boolean }) {
  if (!text) return null;
  return (
    <div className={small ? 'mt-3 flex flex-col gap-1 border-t border-line pt-3' : 'flex flex-col gap-2 border-t border-line pt-4'}>
      <span className="eyebrow">Bản 30 giây</span>
      <AnswerText text={text} small={small} />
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
          <AnswerText text={f.answer} small={small} />
        </div>
      ))}
    </div>
  );
}

function QaCardsView({ category, items, categories, book, lang, initialId, onCard }: { category: string; items: QaItem[]; categories: QaCategory[]; book: 'qa' | 'mock' | 'star' | 'exercise'; lang: ReviewLang; initialId?: string; onCard?: (id: string) => void }) {
  const s = useLearning();
  const deck = useMemo(() => byCategory(items, category), [items, category]);
  const [index, setIndex] = useState(() => Math.max(0, deck.findIndex((q) => q.id === initialId)));
  const current = deck[Math.min(index, deck.length - 1)];

  function go(i: number) {
    const ni = ((i % deck.length) + deck.length) % deck.length;
    setIndex(ni);
    if (deck[ni]) onCard?.(deck[ni].id);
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
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-sunk">
          <div className="h-full rounded-full bg-accent motion-safe:transition-[width]" style={{ width: `${deck.length ? ((Math.min(index, deck.length - 1) + 1) / deck.length) * 100 : 0}%` }} />
        </div>
        <span className="tabular text-sm text-muted">
          Thẻ {Math.min(index + 1, deck.length)}/{deck.length}
        </span>
      </div>

      <article className="flex flex-col gap-5 rounded-2xl border border-line bg-surface p-5 shadow-pop sm:p-7">
        <div className="flex items-start gap-3">
          <div className="flex min-w-0 flex-1 flex-col gap-2.5">
            <span className="eyebrow">{catLabel(categories, current.category)} · Câu hỏi phỏng vấn</span>
            <p className="text-[22px] font-bold leading-snug sm:text-[25px]">{current.question}</p>
          </div>
          <SpeakBtn text={`${current.question} ${current.answer}`} lang={lang} />
        </div>
        <ShortAnswer text={current.shortAnswer} />
        <div className="flex flex-col gap-2 border-t border-line pt-4">
          <span className="eyebrow">Trả lời mẫu</span>
          <AnswerText text={current.answer} />
        </div>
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
        <Btn onClick={() => go(index + 1)}>
          Thẻ tiếp <ArrowRight className="size-4" aria-hidden />
        </Btn>
      </div>
    </div>
  );
}

// ————————————————— Trang —————————————————

type Book = 'phrases' | 'qa' | 'mock' | 'star' | 'exercise';

export function EnglishPhrases() {
  const s = useLearning();
  const lang = s.reviewLang ?? 'en';
  const qaItems = useMemo(() => localizeItems(QA_ITEMS, QA_VI, lang), [lang]);
  const mockItems = useMemo(() => localizeItems(MOCK_ITEMS, MOCK_VI, lang), [lang]);
  const starItems = useMemo(() => localizeItems(STAR_ITEMS, STAR_VI, lang), [lang]);
  const exerciseItems = useMemo(() => localizeItems(EXERCISE_ITEMS, EXERCISE_VI, lang), [lang]);
  const [book, setBook] = useState<Book>('phrases');
  const effBook: Book = lang === 'vi' && book === 'phrases' ? 'qa' : book;
  const [topic, setTopic] = useState('all');
  const [qaCat, setQaCat] = useState('all');
  const [mockCat, setMockCat] = useState('all');
  const [starCat, setStarCat] = useState('all');
  const [exerciseCat, setExerciseCat] = useState('all');
  const [restored, setRestored] = useState(false);
  useEffect(() => {
    const pos = s.reviewPos;
    if (pos) {
      if (['phrases', 'qa', 'mock', 'star', 'exercise'].includes(pos.book)) setBook(pos.book as Book);
      if (pos.cats?.phrases) setTopic(pos.cats.phrases);
      if (pos.cats?.qa) setQaCat(pos.cats.qa);
      if (pos.cats?.mock) setMockCat(pos.cats.mock);
      if (pos.cats?.star) setStarCat(pos.cats.star);
      if (pos.cats?.exercise) setExerciseCat(pos.cats.exercise);
    }
    setRestored(true);
    // Chỉ khôi phục một lần khi vào trang.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const pickBook = (b: Book) => {
    setBook(b);
    saveReviewPos({ book: b });
  };
  const pickCat = (key: string, set: (v: string) => void) => (v: string) => {
    set(v);
    saveReviewPos({ cat: [key, v] });
  };
  const cardSaver = (key: string) => (id: string) => saveReviewPos({ card: [key, id] });
  const savedCard = (key: string) => s.reviewPos?.cards?.[key];
  const segBtn = (active: boolean, onClick: () => void, label: string) => (
    <button
      key={label}
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`min-h-10 rounded-lg px-3.5 py-2 text-sm motion-safe:transition-colors sm:px-5 ${active ? 'bg-accent-soft font-semibold text-accent' : 'text-muted hover:text-ink'}`}
    >
      {label}
    </button>
  );

  if (!restored) return <div className="mx-auto w-full max-w-[860px] px-4 py-8 sm:px-6" aria-hidden />;
  return (
    <div className="mx-auto flex w-full max-w-[860px] flex-col gap-6 px-4 py-8 sm:px-6">
      <div className="flex w-fit max-w-full flex-wrap gap-1 rounded-xl border border-line bg-surface p-1" role="tablist" aria-label="Ngân hàng nội dung">
        {lang === 'en' && segBtn(effBook === 'phrases', () => pickBook('phrases'), 'Cụm câu giao tiếp')}
        {segBtn(effBook === 'qa', () => pickBook('qa'), 'Hỏi đáp kỹ thuật QA')}
        {segBtn(effBook === 'mock', () => pickBook('mock'), 'Mock interview')}
        {segBtn(effBook === 'star', () => pickBook('star'), 'STAR stories')}
        {segBtn(effBook === 'exercise', () => pickBook('exercise'), 'Live exercise')}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="flex w-fit max-w-full flex-wrap gap-1 rounded-xl border border-line bg-surface p-1" role="tablist" aria-label="Ngôn ngữ nội dung">
          {segBtn(lang === 'vi', () => setReviewLang('vi'), 'Tiếng Việt')}
          {segBtn(lang === 'en', () => setReviewLang('en'), 'English')}
        </div>
      </div>

      {effBook === 'phrases' && (
        <>
          <TopicChips value={topic} onChange={pickCat('phrases', setTopic)} />
          <CardsView key={topic} topic={topic} lang={lang} initialId={savedCard(`phrases:${topic}`)} onCard={cardSaver(`phrases:${topic}`)} />
        </>
      )}
      {effBook === 'qa' && (
        <>
          <QaCategoryChips value={qaCat} onChange={pickCat('qa', setQaCat)} categories={QA_CATEGORIES} items={qaItems} />
          <QaCardsView key={qaCat} category={qaCat} items={qaItems} categories={QA_CATEGORIES} book="qa" lang={lang} initialId={savedCard(`qa:${qaCat}`)} onCard={cardSaver(`qa:${qaCat}`)} />
        </>
      )}
      {effBook === 'mock' && (
        <>
          <QaCategoryChips value={mockCat} onChange={pickCat('mock', setMockCat)} categories={MOCK_CATEGORIES} items={mockItems} />
          <QaCardsView key={mockCat} category={mockCat} items={mockItems} categories={MOCK_CATEGORIES} book="mock" lang={lang} initialId={savedCard(`mock:${mockCat}`)} onCard={cardSaver(`mock:${mockCat}`)} />
        </>
      )}
      {effBook === 'star' && (
        <>
          <QaCategoryChips value={starCat} onChange={pickCat('star', setStarCat)} categories={STAR_CATEGORIES} items={starItems} />
          <QaCardsView key={starCat} category={starCat} items={starItems} categories={STAR_CATEGORIES} book="star" lang={lang} initialId={savedCard(`star:${starCat}`)} onCard={cardSaver(`star:${starCat}`)} />
        </>
      )}
      {effBook === 'exercise' && (
        <>
          <QaCategoryChips value={exerciseCat} onChange={pickCat('exercise', setExerciseCat)} categories={EXERCISE_CATEGORIES} items={exerciseItems} />
          <QaCardsView key={exerciseCat} category={exerciseCat} items={exerciseItems} categories={EXERCISE_CATEGORIES} book="exercise" lang={lang} initialId={savedCard(`exercise:${exerciseCat}`)} onCard={cardSaver(`exercise:${exerciseCat}`)} />
        </>
      )}
    </div>
  );
}
