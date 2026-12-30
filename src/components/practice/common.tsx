'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowUpRight, CircleAlert, Loader2 } from 'lucide-react';
import { scopeOptions, sourceHref, sourceLabel, type QaItem, type QaLang } from '@/lib/qa';
import { nextInterval, setQaLang, useLearning, type QaState, type Rating } from '@/lib/store';
import { EmptyState } from '../ui';

export function QaGate({ items, children }: { items: QaItem[] | null | 'error'; children: (items: QaItem[]) => ReactNode }) {
  if (items === null)
    return (
      <div className="flex items-center justify-center gap-2 rounded-xl border border-dashed border-line bg-surface px-6 py-12 text-sm text-muted" role="status">
        <Loader2 className="size-4 animate-spin" aria-hidden /> Đang tải câu hỏi…
      </div>
    );
  if (items === 'error' || !items.length)
    return (
      <EmptyState icon={<CircleAlert className="size-6" />} title={items === 'error' ? 'Không tải được câu hỏi' : 'Chưa có câu hỏi nào'}>
        {items === 'error' ? 'Thử tải lại trang.' : 'Câu hỏi được chép từ tài liệu vào thư mục qa/ rồi build lại.'}
      </EmptyState>
    );
  return <>{children(items)}</>;
}

export function ScopeSelect({ items, value, onChange, filter }: { items: QaItem[]; value: string; onChange: (v: string) => void; filter?: (i: QaItem) => boolean }) {
  const pool = filter ? items.filter(filter) : items;
  return (
    <label className="flex flex-col gap-1.5 text-sm">
      <span className="eyebrow">Phạm vi</span>
      <select value={value} onChange={(e) => onChange(e.target.value)} className="h-11 rounded-lg border border-line bg-surface px-3 motion-safe:transition-colors hover:border-ink-2 focus:border-accent">
        <option value="all">Tất cả ({pool.length} câu)</option>
        {scopeOptions(pool).map((g) => (
          <optgroup key={g.label} label={g.label}>
            {g.options.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label} ({o.n})
              </option>
            ))}
          </optgroup>
        ))}
      </select>
    </label>
  );
}

export function Segmented<T extends string | number>({ label, options, value, onChange }: { label: string; options: { value: T; label: string }[]; value: T; onChange: (v: T) => void }) {
  return (
    <div className="flex flex-col gap-1.5 text-sm">
      <span className="eyebrow">{label}</span>
      <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label={label}>
        {options.map((o) => (
          <button
            key={String(o.value)}
            type="button"
            role="radio"
            aria-checked={value === o.value}
            onClick={() => onChange(o.value)}
            className={`min-h-11 rounded-lg border px-3.5 text-sm motion-safe:transition-colors ${value === o.value ? 'border-accent bg-accent-soft font-semibold text-accent' : 'border-line bg-surface text-ink-2 hover:border-ink-2'}`}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export const RATINGS: { r: Rating; label: string; key: string; tone: string }[] = [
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

/** Bốn nút tự chấm sau khi xem đáp án, kèm khoảng thời gian thẻ sẽ quay lại. */
export function RatingButtons({ state, onRate }: { state: QaState | undefined; onRate: (r: Rating) => void }) {
  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4" role="group" aria-label="Bạn nhớ câu này tới đâu?">
      {RATINGS.map((x) => (
        <button
          key={x.r}
          type="button"
          onClick={() => onRate(x.r)}
          className={`flex min-h-11 flex-col items-center justify-center rounded-lg border bg-surface px-3 py-2 text-sm font-medium motion-safe:transition-colors ${x.tone}`}
        >
          <span className="flex items-center gap-1.5">
            {x.label} <Kbd>{x.key}</Kbd>
          </span>
          <span className="text-xs font-normal opacity-80">{formatIvl(nextInterval(state, x.r))}</span>
        </button>
      ))}
    </div>
  );
}

/** Chọn ngôn ngữ câu hỏi + đáp án mẫu (bản EN ghép cặp cùng id, tiến độ dùng chung). */
export function QaLangSelect() {
  const lang = useLearning().qaLang ?? 'vi';
  return (
    <Segmented<QaLang>
      label="Ngôn ngữ câu hỏi"
      value={lang}
      onChange={setQaLang}
      options={[
        { value: 'vi', label: 'Tiếng Việt' },
        { value: 'en', label: 'English' },
      ]}
    />
  );
}

export function QuestionText({ item, className = '' }: { item: QaItem; className?: string }) {
  return <h2 className={`qa-question font-display text-xl font-semibold leading-snug ${className}`} dangerouslySetInnerHTML={{ __html: item.qHtml }} />;
}

export function AnswerBody({ item }: { item: QaItem }) {
  return <div className="article text-[0.95rem]" dangerouslySetInnerHTML={{ __html: item.aHtml }} />;
}

export function SourceLink({ item }: { item: QaItem }) {
  return (
    <Link href={sourceHref(item)} className="inline-flex items-center gap-1 text-xs text-muted underline-offset-2 hover:text-accent hover:underline">
      Nguồn: {sourceLabel(item)}
      <ArrowUpRight className="size-3" aria-hidden />
    </Link>
  );
}

export function Btn({ children, onClick, tone = 'default', className = '', ...rest }: { children: ReactNode; onClick?: () => void; tone?: 'primary' | 'default'; className?: string; disabled?: boolean; title?: string; type?: 'button' | 'submit'; 'aria-expanded'?: boolean }) {
  const t = tone === 'primary' ? 'border-accent bg-accent text-accent-ink hover:opacity-90' : 'border-line bg-surface text-ink hover:border-ink-2';
  return (
    <button type="button" onClick={onClick} className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border px-4 text-sm font-medium motion-safe:transition disabled:opacity-50 ${t} ${className}`} {...rest}>
      {children}
    </button>
  );
}

export function Kbd({ children }: { children: ReactNode }) {
  return <kbd className="hidden rounded border border-current/30 px-1 font-mono text-[0.65rem] opacity-70 sm:inline">{children}</kbd>;
}
