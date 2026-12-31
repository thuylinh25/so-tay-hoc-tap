'use client';

import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, SkipForward, Undo2, Volume2 } from 'lucide-react';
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
import { deleteItemNote, markReviewSeen, moveItemNote, reviewCard, reviewKey, saveItemNote, saveResume, saveReviewPos, setReviewLang, setReviewMode, setReviewSkipped, useLearning, readLearning, type LearningState, type QaState, type Rating, type ReviewMode } from '@/lib/store';
import { Breadcrumb } from '@/components/breadcrumb';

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

// Chữ viết tắt kèm giải nghĩa trong ngoặc, ví dụ "QA (Quality Assurance — đảm bảo chất lượng)".
// Chỉ nhận khi phần trong ngoặc bắt đầu bằng chữ hoa trùng chữ đầu của từ viết tắt, để không
// đụng tới ngoặc thường như "ID (identity)" hay "(500)". Nhận cả số nhiều: "APIs (…)".
const GLOSS_RE = /\b([A-Z][A-Z0-9]*(?:[/&-][A-Z0-9]+)*)(s?) \(([^()]+)\)/g;

/**
 * Giải nghĩa chữ viết tắt chỉ một lần trên mỗi thẻ: giữ ở lần xuất hiện đầu tiên theo thứ tự
 * hiển thị (câu hỏi → bản 30 giây → trả lời mẫu → hỏi đào sâu), các lần sau chỉ còn chữ viết tắt.
 * Chỉ đổi ở tầng hiển thị — dữ liệu gốc giữ nguyên.
 */
function glossOnce(item: QaItem): QaItem {
  const seen = new Set<string>();
  const strip = (text: string) =>
    text.replace(GLOSS_RE, (whole, acr: string, plural: string, inner: string) => {
      if ((acr.match(/[A-Z]/g)?.length ?? 0) < 2 || inner[0] !== acr[0]) return whole;
      if (seen.has(acr)) return acr + plural;
      seen.add(acr);
      return whole;
    });
  const question = strip(item.question);
  const shortAnswer = item.shortAnswer && strip(item.shortAnswer);
  const answer = strip(item.answer);
  const followUps = item.followUps?.map((f) => ({ question: strip(f.question), answer: strip(f.answer) }));
  return { ...item, question, shortAnswer, answer, followUps };
}
import { ItemNote } from '../sticky-note';
import { Btn, Kbd, RatingButtons, RATINGS } from './common';
import { EmptyState } from '../ui';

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

/** Mục đặc biệt: các thẻ đã tự chấm và tới hạn ôn lại (chỉ có ở chế độ Tự nhớ). */
const DUE = 'due';

/** Thẻ đến hạn của một ngân hàng, hạn sớm nhất trước. */
function dueIds(s: LearningState, book: string, items: { id: string }[]): string[] {
  const now = Date.now();
  const at = (id: string) => s.qa[reviewKey(book, id)]?.due ?? Infinity;
  return items
    .map((i) => i.id)
    .filter((id) => at(id) <= now)
    .sort((a, b) => at(a) - at(b));
}

/**
 * Bộ thẻ dùng chung cho Cụm câu và Hỏi đáp: vị trí, phím tắt, mở đáp án, tự chấm.
 * Mục "Đến hạn" chụp hàng đợi lúc vào — chấm xong thẻ không biến mất giữa chừng làm nhảy thẻ;
 * thẻ "Quên" quay lại cuối hàng đợi.
 */
function useDeck<T extends { id: string }>({ all, inCat, category, book, mode, initialId, onCard }: { all: T[]; inCat: T[]; category: string; book: Book; mode: ReviewMode; initialId?: string; onCard?: (id: string) => void }) {
  const isDue = category === DUE;
  const recall = mode === 'recall';
  const [queue, setQueue] = useState<string[]>(() => (isDue ? dueIds(readLearning(), book, all) : []));
  const deck = useMemo(() => (isDue ? queue.flatMap((id) => all.find((x) => x.id === id) ?? []) : inCat), [isDue, queue, all, inCat]);
  const [index, setIndex] = useState(() => (isDue ? 0 : Math.max(0, deck.findIndex((x) => x.id === initialId))));
  const [revealed, setRevealed] = useState(false);
  const finished = isDue && index >= deck.length;
  const current: T | undefined = finished ? undefined : deck[Math.min(index, deck.length - 1)];

  // Báo thẻ đang xem lên trang cha ngay khi mở/đổi thẻ (resume + ngữ cảnh ghi chú).
  useEffect(() => {
    if (current) onCard?.(current.id);
    // Đổi thẻ thì ngắt giọng đọc của thẻ trước.
    return () => window.speechSynthesis?.cancel();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current?.id]);

  // Đáp án đang hiện thì tính là đã xem, để tô màu ở danh sách thẻ.
  const open = !recall || revealed;
  useEffect(() => {
    if (current && open) markReviewSeen(reviewKey(book, current.id));
  }, [current, open, book]);

  function go(i: number) {
    if (!deck.length) return;
    // Mục Đến hạn đi hết hàng đợi thì dừng; các mục khác quay vòng như cũ.
    setIndex(isDue ? Math.min(Math.max(i, 0), deck.length) : ((i % deck.length) + deck.length) % deck.length);
    setRevealed(false);
  }

  function rate(r: Rating) {
    if (!current) return;
    reviewCard(reviewKey(book, current.id), r);
    if (isDue) {
      if (r === 'again') setQueue((q) => [...q, current.id]);
      setIndex((i) => i + 1);
      setRevealed(false);
    } else go(index + 1);
  }

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.ctrlKey || e.metaKey || e.altKey || !current) return;
      const t = e.target instanceof HTMLElement ? e.target : null;
      if (t?.closest('input,textarea,select,[contenteditable="true"]')) return;
      if (e.key === 'ArrowLeft') go(index - 1);
      else if (e.key === 'ArrowRight') go(index + 1);
      else if (recall && !revealed && (e.key === ' ' || e.key === 'Enter')) {
        if (t?.closest('button,a')) return; // để phím bấm đúng nút đang focus
        e.preventDefault();
        setRevealed(true);
      } else if (recall && revealed) {
        const hit = RATINGS.find((x) => x.key === e.key);
        if (hit) rate(hit.r);
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const restart = () => {
    setQueue(dueIds(readLearning(), book, all));
    setIndex(0);
    setRevealed(false);
  };

  return { restart, deck, index, current, finished, recall, open, reveal: () => setRevealed(true), go, rate, isDue };
}

function DeckProgress({ index, total }: { index: number; total: number }) {
  const n = Math.min(index + 1, total);
  return (
    <div className="flex items-center gap-4">
      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-sunk">
        <div className="h-full rounded-full bg-accent motion-safe:transition-[width]" style={{ width: `${total ? (n / total) * 100 : 0}%` }} />
      </div>
      <span className="tabular text-sm text-muted">
        Thẻ {n}/{total}
      </span>
    </div>
  );
}

type CardStatus = 'good' | 'due' | 'again' | 'skipped' | 'seen' | 'none';

function cardStatus(q: QaState | undefined, now: number): CardStatus {
  if (q?.skipped) return 'skipped';
  if (q?.due != null) {
    if (!q.reps) return 'again';
    return q.due <= now ? 'due' : 'good';
  }
  return q?.seen ? 'seen' : 'none';
}

const CARD_STATUS: { id: CardStatus; label: string; tile: string; dot: string }[] = [
  { id: 'good', label: 'Đã nhớ', tile: 'border-success/50 bg-success/10 text-success', dot: 'bg-success' },
  { id: 'again', label: 'Quên', tile: 'border-danger/50 bg-danger/10 text-danger', dot: 'bg-danger' },
  { id: 'due', label: 'Đến hạn ôn', tile: 'border-warn/50 bg-warn/10 text-warn', dot: 'bg-warn' },
  { id: 'skipped', label: 'Đã bỏ qua', tile: 'border-dashed border-ink-2/60 bg-sunk text-ink-2', dot: 'border border-dashed border-ink-2' },
  { id: 'seen', label: 'Đã xem', tile: 'border-accent/40 bg-accent-soft text-accent', dot: 'bg-accent' },
  { id: 'none', label: 'Chưa xem', tile: 'border-line bg-surface text-muted', dot: 'bg-line' },
];

interface CardListProps {
  book: Book;
  /** `title` hiện khi rê chuột; ở chế độ Tự nhớ không được chứa đáp án. */
  cards: { id: string; title: string }[];
  current: number;
  onJump: (i: number) => void;
}

/** Lưới số thẻ như danh sách bài tập ở Practice: tô màu theo trạng thái, bấm để nhảy tới thẻ. */
function CardTiles({ book, cards, current, onJump }: CardListProps) {
  const s = useLearning();
  const box = useRef<HTMLDivElement>(null);
  const now = Date.now();
  const statuses = cards.map((c) => cardStatus(s.qa[reviewKey(book, c.id)], now));

  // Giữ ô hiện tại trong khung cuộn. Không dùng scrollIntoView vì nó cuộn cả trang.
  useEffect(() => {
    const el = box.current;
    const tile = el?.querySelector<HTMLElement>('[aria-current]');
    if (!el || !tile) return;
    if (tile.offsetTop < el.scrollTop || tile.offsetTop + tile.offsetHeight > el.scrollTop + el.clientHeight)
      el.scrollTop = tile.offsetTop - (el.clientHeight - tile.offsetHeight) / 2;
  }, [current, cards.length]);

  return (
    <div className="flex flex-col gap-3">
      <div
        ref={box}
        className="relative -m-1 grid max-h-44 grid-cols-6 gap-1.5 overflow-y-auto p-1 [scrollbar-width:thin] sm:grid-cols-10 rail:max-h-[clamp(10rem,calc(100vh-21rem),24rem)] rail:grid-cols-5"
      >
        {cards.map((c, i) => {
          const st = CARD_STATUS.find((x) => x.id === statuses[i])!;
          const cur = i === current;
          return (
            <button
              // Mục Đến hạn có thể chứa một thẻ hai lần (thẻ "Quên" quay lại cuối hàng đợi).
              key={`${c.id}-${i}`}
              type="button"
              onClick={() => onJump(i)}
              title={c.title}
              aria-label={`Thẻ ${i + 1}: ${c.title} (${st.label.toLowerCase()})`}
              aria-current={cur ? 'true' : undefined}
              className={`flex h-9 items-center justify-center rounded-lg border text-[13px] motion-safe:transition-colors hover:brightness-95 ${st.tile} ${
                cur ? 'font-bold ring-2 ring-accent ring-offset-1 ring-offset-surface' : ''
              }`}
            >
              {i + 1}
            </button>
          );
        })}
      </div>
      <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted rail:flex-col">
        {CARD_STATUS.map((x) => (
          <span key={x.id} className="inline-flex items-center gap-2">
            <span className={`size-2 rounded-full ${x.dot}`} aria-hidden /> {x.label} ({statuses.filter((st) => st === x.id).length})
          </span>
        ))}
        <span className="inline-flex items-center gap-2">
          <span className="size-2 rounded-full ring-2 ring-accent" aria-hidden /> Thẻ hiện tại
        </span>
      </div>
    </div>
  );
}

/** Thanh nút dưới thẻ: lùi, bỏ qua (đánh dấu để ôn sau rồi sang thẻ kế), tiến. */
function CardNav({ id, onGo, prevDisabled }: { id: string; onGo: (step: 1 | -1) => void; prevDisabled: boolean }) {
  const skipped = !!useLearning().qa[id]?.skipped;
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <Btn onClick={() => onGo(-1)} disabled={prevDisabled}>
        <ArrowLeft className="size-4" aria-hidden /> Thẻ trước
      </Btn>
      <div className="flex flex-wrap gap-2">
        {skipped ? (
          <Btn onClick={() => setReviewSkipped(id, false)}>
            <Undo2 className="size-4" aria-hidden /> Bỏ dấu bỏ qua
          </Btn>
        ) : (
          <Btn
            onClick={() => {
              setReviewSkipped(id, true);
              onGo(1);
            }}
            title="Đánh dấu để ôn sau và sang thẻ kế"
          >
            <SkipForward className="size-4" aria-hidden /> Bỏ qua
          </Btn>
        )}
        <Btn onClick={() => onGo(1)}>
          Thẻ tiếp <ArrowRight className="size-4" aria-hidden />
        </Btn>
      </div>
    </div>
  );
}

/** Bố cục thẻ + danh sách thẻ: màn rộng danh sách nằm bên phải, màn hẹp nằm trên thẻ. */
function WithCardList({ children, ...list }: CardListProps & { children: ReactNode }) {
  return (
    <div className="relative flex flex-col gap-5">
      <div className="rail:hidden">
        <span className="eyebrow mb-2 block">Danh sách thẻ</span>
        <CardTiles {...list} />
      </div>
      {children}
      <aside className="absolute bottom-0 left-full top-0 ml-8 hidden w-[218px] rail:block">
        <div className="sticky top-24 rounded-xl border border-line bg-surface p-4 shadow-pop">
          <span className="eyebrow mb-3 block">Danh sách thẻ</span>
          <CardTiles {...list} />
        </div>
      </aside>
    </div>
  );
}

/** Mục Đến hạn đã hết thẻ (ôn xong lượt, hoặc chưa có thẻ nào tới hạn). */
function DeckDone({ total, left, onRestart, onAll }: { total: number; left: number; onRestart: () => void; onAll: () => void }) {
  if (left > 0)
    return (
      <EmptyState icon={<CheckCircle2 className="size-6" />} title={`Còn ${left} thẻ đến hạn chưa chấm`}>
        <span className="flex flex-col items-center gap-3">
          Thẻ chỉ được xếp lịch ôn lại sau khi bạn mở đáp án và tự chấm.
          <span className="flex flex-wrap justify-center gap-2">
            <Btn tone="primary" onClick={onRestart}>
              Ôn tiếp {left} thẻ
            </Btn>
            <Btn onClick={onAll}>Xem tất cả thẻ</Btn>
          </span>
        </span>
      </EmptyState>
    );
  return (
    <EmptyState icon={<CheckCircle2 className="size-6 text-success" />} title={total ? 'Xong lượt ôn!' : 'Chưa có thẻ nào đến hạn'}>
      <span className="flex flex-col items-center gap-3">
        {total ? 'Các thẻ sẽ quay lại đúng lúc cần ôn.' : 'Tự chấm thẻ ở chế độ Tự nhớ, thẻ sẽ hiện ở đây khi tới hạn ôn lại.'}
        <Btn onClick={onAll}>Xem tất cả thẻ</Btn>
      </span>
    </EmptyState>
  );
}

function RevealBox({ onReveal, hint }: { onReveal: () => void; hint: string }) {
  return (
    <div className="flex flex-col items-center gap-3 border-t border-line pt-6 pb-2 text-center">
      <p className="text-sm text-muted">{hint}</p>
      <Btn tone="primary" onClick={onReveal}>
        Hiện đáp án <Kbd>Space</Kbd>
      </Btn>
    </div>
  );
}

// Chọn mục bằng hàng tag bấm một lần là lọc, thấy hết chủ đề kèm số thẻ.
function CategoryTags({ value, onChange, options, total, due }: { due?: number; value: string; onChange: (v: string) => void; options: { id: string; label: string; n: number }[]; total: number }) {
  const tag = (id: string, label: string, n: number) => (
    <button
      key={id}
      type="button"
      onClick={() => onChange(id)}
      aria-pressed={value === id}
      className={`inline-flex min-h-9 items-center gap-1 rounded-full border px-3.5 py-1.5 text-[13px] motion-safe:transition-colors ${
        value === id ? 'border-accent bg-accent-soft font-semibold text-accent' : 'border-line bg-surface text-ink-2 hover:border-ink-2'
      }`}
    >
      {label} <span className="tabular opacity-60">({n})</span>
    </button>
  );
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Mục">
      {tag('all', 'Tất cả', total)}
      {due != null && tag(DUE, 'Đến hạn ôn', due)}
      {options.map((o) => tag(o.id, o.label, o.n))}
    </div>
  );
}

function TopicChips({ value, onChange, due }: { due?: number; value: string; onChange: (v: string) => void }) {
  return (
    <CategoryTags
      value={value}
      onChange={onChange}
      total={PHRASES.length}
      due={due}
      options={PHRASE_TOPICS.map((t) => ({ id: t.id, label: t.label, n: PHRASES.filter((p) => p.topic === t.id).length }))}
    />
  );
}

function byTopic(topic: string): Phrase[] {
  return topic === 'all' ? PHRASES : PHRASES.filter((p) => p.topic === topic);
}

// ————————————————— Thẻ —————————————————

function CardsView({ topic, lang, mode, initialId, onCard, onAll }: { topic: string; lang: ReviewLang; mode: ReviewMode; initialId?: string; onCard?: (id: string) => void; onAll: () => void }) {
  const s = useLearning();
  const inCat = useMemo(() => byTopic(topic), [topic]);
  const { deck, index, current, finished, recall, open, reveal, go, rate, isDue, restart } = useDeck({ all: PHRASES, inCat, category: topic, book: 'phrases', mode, initialId, onCard });

  if (finished) return <DeckDone total={deck.length} left={dueIds(s, 'phrases', PHRASES).length} onRestart={restart} onAll={onAll} />;
  if (!current) return null;
  // Tự nhớ: đưa nghĩa tiếng Việt làm đề, người học tự nói cụm tiếng Anh rồi mới mở.
  const asVi = lang === 'vi' || !open;
  const prompt = asVi ? (PHRASE_VI[current.id] ?? current.phrase) : current.phrase;
  return (
    <div className="flex flex-col gap-5">
      <DeckProgress index={index} total={deck.length} />

      <WithCardList book="phrases" cards={deck.map((p) => ({ id: p.id, title: recall ? (PHRASE_VI[p.id] ?? topicLabel(p.topic)) : p.phrase }))} current={index} onJump={go}>
        <article className="flex flex-col gap-5 rounded-2xl border border-line bg-surface p-5 shadow-pop sm:p-7">
          <div className="flex items-start gap-3">
            <div className="flex min-w-0 flex-1 flex-col gap-2.5">
              <span className="eyebrow">{topicLabel(current.topic)}</span>
              <p className="text-[24px] font-bold leading-snug sm:text-[27px]">{prompt}</p>
            </div>
            <SpeakBtn text={prompt} lang={asVi ? 'vi' : lang} />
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
          {recall && open && (
            <div className="flex flex-col gap-2 border-t border-line pt-4">
              <span className="eyebrow">Nghĩa tiếng Việt</span>
              <p className="leading-relaxed text-ink-2">{PHRASE_VI[current.id]}</p>
            </div>
          )}
          {open ? (
            <div className="flex flex-col gap-2 border-t border-line pt-4">
              <span className="eyebrow">Ngữ cảnh</span>
              <p className="italic leading-relaxed text-ink-2">“{current.context}”</p>
            </div>
          ) : (
            <RevealBox onReveal={reveal} hint="Nói thành tiếng cụm tiếng Anh tương ứng, rồi mở ra so." />
          )}
        </article>

        {recall && open && <RatingButtons state={s.qa[reviewKey('phrases', current.id)]} onRate={rate} />}

        {/* Note có thể chứa đáp án: ở chế độ Tự nhớ chỉ hiện sau khi mở đáp án. */}
        {open && (
          <ItemNote
            key={current.id}
            note={s.itemNotes?.[`english:phrases:${current.id}`]}
            onSave={(t) =>
              saveItemNote(
                `english:phrases:${current.id}`,
                `Ôn tập · Cụm câu giao tiếp · ${topicLabel(current.topic)} — ${current.phrase}`,
                t,
                englishHref('phrases', current.topic, current.id),
              )
            }
            onDelete={() => deleteItemNote(`english:phrases:${current.id}`)}
            onMove={(x, y) => moveItemNote(`english:phrases:${current.id}`, x, y)}
            createLabel="Tạo note cho cụm này"
            title={current.phrase}
            placeholder="Ghi lại cách dùng, lưu ý về cụm câu này…"
          />
        )}

        <CardNav id={reviewKey('phrases', current.id)} onGo={(step) => go(index + step)} prevDisabled={isDue && index === 0} />
      </WithCardList>
    </div>
  );
}

// ————————————————— Hỏi đáp kỹ thuật QA —————————————————

const catLabel = (cats: QaCategory[], id: string) => cats.find((c) => c.id === id)?.label ?? id;

function byCategory(items: QaItem[], cat: string): QaItem[] {
  return cat === 'all' ? items : items.filter((q) => q.category === cat);
}

function QaCategoryChips({ value, onChange, categories, items, due }: { due?: number; value: string; onChange: (v: string) => void; categories: QaCategory[]; items: QaItem[] }) {
  return (
    <CategoryTags
      value={value}
      onChange={onChange}
      total={items.length}
      due={due}
      options={categories.map((c) => ({ id: c.id, label: c.label, n: items.filter((q) => q.category === c.id).length }))}
    />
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

function QaCardsView({ category, items, categories, book, lang, mode, initialId, onCard, onAll }: { category: string; items: QaItem[]; categories: QaCategory[]; book: 'qa' | 'mock' | 'star' | 'exercise'; lang: ReviewLang; mode: ReviewMode; initialId?: string; onCard?: (id: string) => void; onAll: () => void }) {
  const s = useLearning();
  const inCat = useMemo(() => byCategory(items, category), [items, category]);
  const { deck, index, current, finished, recall, open, reveal, go, rate, isDue, restart } = useDeck({ all: items, inCat, category, book, mode, initialId, onCard });
  const shown = useMemo(() => (current ? glossOnce(current) : undefined), [current]);

  if (finished) return <DeckDone total={deck.length} left={dueIds(s, book, items).length} onRestart={restart} onAll={onAll} />;
  if (!current || !shown) return null;
  return (
    <div className="flex flex-col gap-5">
      <DeckProgress index={index} total={deck.length} />

      <WithCardList book={book} cards={deck.map((q) => ({ id: q.id, title: q.question }))} current={index} onJump={go}>
        <article className="flex flex-col gap-5 rounded-2xl border border-line bg-surface p-5 shadow-pop sm:p-7">
          <div className="flex items-start gap-3">
            <div className="flex min-w-0 flex-1 flex-col gap-2.5">
              <span className="eyebrow">{catLabel(categories, current.category)} · Câu hỏi phỏng vấn</span>
              <p className="text-[22px] font-bold leading-snug sm:text-[25px]">{shown.question}</p>
            </div>
            <SpeakBtn text={open ? `${shown.question} ${shown.answer}` : shown.question} lang={lang} />
          </div>
          {open ? (
            <>
              <ShortAnswer text={shown.shortAnswer} />
              <div className="flex flex-col gap-2 border-t border-line pt-4">
                <span className="eyebrow">Trả lời mẫu</span>
                <AnswerText text={shown.answer} />
              </div>
              <FollowUps items={shown.followUps} />
            </>
          ) : (
            <RevealBox onReveal={reveal} hint="Tự trả lời thành tiếng trong khoảng 30 giây, rồi mở đáp án để so." />
          )}
        </article>

        {recall && open && <RatingButtons state={s.qa[reviewKey(book, current.id)]} onRate={rate} />}

        {/* Note có thể chứa đáp án: ở chế độ Tự nhớ chỉ hiện sau khi mở đáp án. */}
        {open && (
          <ItemNote
            key={current.id}
            note={s.itemNotes?.[`english:${book}:${current.id}`]}
            onSave={(t) =>
              saveItemNote(
                `english:${book}:${current.id}`,
                `Ôn tập · ${BOOK_LABELS[book]} · ${catLabel(categories, current.category)} — ${current.question}`,
                t,
                englishHref(book, current.category, current.id),
              )
            }
            onDelete={() => deleteItemNote(`english:${book}:${current.id}`)}
            onMove={(x, y) => moveItemNote(`english:${book}:${current.id}`, x, y)}
            createLabel="Tạo note cho câu này"
            title={current.question}
            placeholder="Ghi lại ý chính, từ vựng hay cần nhớ cho câu này…"
          />
        )}

        <CardNav id={reviewKey(book, current.id)} onGo={(step) => go(index + step)} prevDisabled={isDue && index === 0} />
      </WithCardList>
    </div>
  );
}

// ————————————————— Trang —————————————————

type Book = 'phrases' | 'qa' | 'mock' | 'star' | 'exercise';

const BOOK_LABELS: Record<Book, string> = {
  phrases: 'Cụm câu giao tiếp',
  qa: 'Hỏi đáp kỹ thuật QA',
  mock: 'Mock interview',
  star: 'STAR stories',
  exercise: 'Live exercise',
};

/** Đường dẫn mở đúng tab/mục/thẻ ở trang Ôn tập (dùng cho ghi chú). */
export function englishHref(book: Book, cat: string, card: string): string {
  return `/english?book=${book}&cat=${encodeURIComponent(cat)}&card=${encodeURIComponent(card)}`;
}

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
    const pos = readLearning().reviewPos;
    if (pos) {
      if (['phrases', 'qa', 'mock', 'star', 'exercise'].includes(pos.book)) setBook(pos.book as Book);
      if (pos.cats?.phrases) setTopic(pos.cats.phrases);
      if (pos.cats?.qa) setQaCat(pos.cats.qa);
      if (pos.cats?.mock) setMockCat(pos.cats.mock);
      if (pos.cats?.star) setStarCat(pos.cats.star);
      if (pos.cats?.exercise) setExerciseCat(pos.cats.exercise);
    }
    // Deep link từ trang Ghi chú: /english?book=mock&cat=banking&card=mi-117
    // mở đúng tab/mục/thẻ đó, ghi đè vị trí resume cho lần vào này.
    const params = new URLSearchParams(window.location.search);
    const dBook = params.get('book');
    const dCat = params.get('cat');
    const dCard = params.get('card');
    if (dBook && ['phrases', 'qa', 'mock', 'star', 'exercise'].includes(dBook)) {
      const book = dBook as Book;
      const banks: Record<Book, { cats: QaCategory[]; items: { id: string; category: string }[] }> = {
        phrases: { cats: PHRASE_TOPICS, items: PHRASES.map((p) => ({ id: p.id, category: p.topic })) },
        qa: { cats: QA_CATEGORIES, items: QA_ITEMS },
        mock: { cats: MOCK_CATEGORIES, items: MOCK_ITEMS },
        star: { cats: STAR_CATEGORIES, items: STAR_ITEMS },
        exercise: { cats: EXERCISE_CATEGORIES, items: EXERCISE_ITEMS },
      };
      const bank = banks[book];
      const item = dCard ? bank.items.find((i) => i.id === dCard) : undefined;
      // Mục: ưu tiên cat hợp lệ chứa thẻ; thiếu/sai thì suy từ chính thẻ; không có thẻ thì cat hợp lệ hoặc Tất cả.
      let cat = 'all';
      if (item && dCat && (dCat === 'all' || (dCat === item.category && bank.cats.some((c) => c.id === dCat)))) cat = dCat;
      else if (item) cat = item.category;
      else if (dCat === DUE) {
        cat = DUE;
        setReviewMode('recall');
      } else if (dCat && (dCat === 'all' || bank.cats.some((c) => c.id === dCat))) cat = dCat;
      setBook(book);
      if (book === 'phrases') {
        setTopic(cat);
        if (lang === 'vi') setReviewLang('en'); // cụm câu giao tiếp chỉ hiện ở English
      } else if (book === 'qa') setQaCat(cat);
      else if (book === 'mock') setMockCat(cat);
      else if (book === 'star') setStarCat(cat);
      else setExerciseCat(cat);
      saveReviewPos({ book, cat: [book, cat], ...(item ? { card: [`${book}:${cat}`, item.id] as [string, string] } : {}) });
    }
    setRestored(true);
    // Chỉ khôi phục một lần khi vào trang.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const mode: ReviewMode = s.reviewMode ?? 'read';
  // Số thẻ đến hạn của ngân hàng đang mở (chỉ hiện ở chế độ Tự nhớ).
  const dueOf = (b: Book, items: { id: string }[]) => (mode === 'recall' ? dueIds(s, b, items).length : undefined);
  const pickMode = (m: ReviewMode) => {
    setReviewMode(m);
    // Mục "Đến hạn" không có ở chế độ Đọc: đưa các ngân hàng đang đứng ở đó về Tất cả.
    if (m === 'read') {
      const cats: [Book, string, (v: string) => void][] = [['phrases', topic, setTopic], ['qa', qaCat, setQaCat], ['mock', mockCat, setMockCat], ['star', starCat, setStarCat], ['exercise', exerciseCat, setExerciseCat]];
      for (const [b, cat, set] of cats) if (cat === DUE) pickCat(b, set)('all');
    }
  };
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
  // Ngữ cảnh hiện tại cho nút nổi Tạo note: note tạo ở trang Ôn tập ghi rõ
  // tab/mục/thẻ đang xem và mở lại đúng chỗ đó.
  const curCat = effBook === 'phrases' ? topic : effBook === 'qa' ? qaCat : effBook === 'mock' ? mockCat : effBook === 'star' ? starCat : exerciseCat;
  const curCardId = savedCard(`${effBook}:${curCat}`);
  useEffect(() => {
    if (!restored || !curCardId) return;
    if (effBook === 'phrases') {
      const p = PHRASES.find((x) => x.id === curCardId);
      if (!p) return;
      saveResume('englishCtx', {
        label: `Ôn tập · Cụm câu giao tiếp · ${topicLabel(p.topic)} — ${p.phrase}`,
        href: englishHref('phrases', p.topic, p.id),
      });
      return;
    }
    const banks = {
      qa: { items: qaItems, cats: QA_CATEGORIES },
      mock: { items: mockItems, cats: MOCK_CATEGORIES },
      star: { items: starItems, cats: STAR_CATEGORIES },
      exercise: { items: exerciseItems, cats: EXERCISE_CATEGORIES },
    } as const;
    const bank = banks[effBook];
    const item = bank.items.find((x) => x.id === curCardId);
    if (!item) return;
    saveResume('englishCtx', {
      label: `Ôn tập · ${BOOK_LABELS[effBook]} · ${catLabel(bank.cats, item.category)} — ${item.question}`,
      href: englishHref(effBook, item.category, item.id),
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [restored, effBook, curCat, curCardId, lang]);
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
  const bookLabel: Record<Book, string> = { phrases: 'Cụm câu giao tiếp', qa: 'Hỏi đáp kỹ thuật QA', mock: 'Mock interview', star: 'STAR stories', exercise: 'Live exercise' };
  return (
    <div className="mx-auto flex w-full max-w-[860px] flex-col gap-6 px-4 pt-8 pb-24 sm:px-6">
      <Breadcrumb items={[{ label: 'Ôn tập' }, { label: bookLabel[effBook] }]} />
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
        <div className="flex w-fit max-w-full flex-wrap gap-1 rounded-xl border border-line bg-surface p-1" role="group" aria-label="Cách học">
          {segBtn(mode === 'read', () => pickMode('read'), 'Đọc')}
          {segBtn(mode === 'recall', () => pickMode('recall'), 'Tự nhớ')}
        </div>
        {mode === 'recall' && <span className="text-xs text-muted">Đáp án được ẩn. Tự trả lời, mở ra so, rồi tự chấm để được nhắc ôn lại.</span>}
      </div>

      {effBook === 'phrases' && (
        <>
          <TopicChips due={dueOf('phrases', PHRASES)} value={topic} onChange={pickCat('phrases', setTopic)} />
          <CardsView key={`${topic}:${mode}`} mode={mode} onAll={() => pickCat('phrases', setTopic)('all')} topic={topic} lang={lang} initialId={savedCard(`phrases:${topic}`)} onCard={cardSaver(`phrases:${topic}`)} />
        </>
      )}
      {effBook === 'qa' && (
        <>
          <QaCategoryChips due={dueOf('qa', qaItems)} value={qaCat} onChange={pickCat('qa', setQaCat)} categories={QA_CATEGORIES} items={qaItems} />
          <QaCardsView key={`${qaCat}:${mode}`} mode={mode} onAll={() => pickCat('qa', setQaCat)('all')} category={qaCat} items={qaItems} categories={QA_CATEGORIES} book="qa" lang={lang} initialId={savedCard(`qa:${qaCat}`)} onCard={cardSaver(`qa:${qaCat}`)} />
        </>
      )}
      {effBook === 'mock' && (
        <>
          <QaCategoryChips due={dueOf('mock', mockItems)} value={mockCat} onChange={pickCat('mock', setMockCat)} categories={MOCK_CATEGORIES} items={mockItems} />
          <QaCardsView key={`${mockCat}:${mode}`} mode={mode} onAll={() => pickCat('mock', setMockCat)('all')} category={mockCat} items={mockItems} categories={MOCK_CATEGORIES} book="mock" lang={lang} initialId={savedCard(`mock:${mockCat}`)} onCard={cardSaver(`mock:${mockCat}`)} />
        </>
      )}
      {effBook === 'star' && (
        <>
          <QaCategoryChips due={dueOf('star', starItems)} value={starCat} onChange={pickCat('star', setStarCat)} categories={STAR_CATEGORIES} items={starItems} />
          <QaCardsView key={`${starCat}:${mode}`} mode={mode} onAll={() => pickCat('star', setStarCat)('all')} category={starCat} items={starItems} categories={STAR_CATEGORIES} book="star" lang={lang} initialId={savedCard(`star:${starCat}`)} onCard={cardSaver(`star:${starCat}`)} />
        </>
      )}
      {effBook === 'exercise' && (
        <>
          <QaCategoryChips due={dueOf('exercise', exerciseItems)} value={exerciseCat} onChange={pickCat('exercise', setExerciseCat)} categories={EXERCISE_CATEGORIES} items={exerciseItems} />
          <QaCardsView key={`${exerciseCat}:${mode}`} mode={mode} onAll={() => pickCat('exercise', setExerciseCat)('all')} category={exerciseCat} items={exerciseItems} categories={EXERCISE_CATEGORIES} book="exercise" lang={lang} initialId={savedCard(`exercise:${exerciseCat}`)} onCard={cardSaver(`exercise:${exerciseCat}`)} />
        </>
      )}
    </div>
  );
}
