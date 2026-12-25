import type { ReactNode } from 'react';
import { BookOpenText, CheckCircle2, CircleDashed, CircleDot, FileText, Globe, Images } from 'lucide-react';
import type { DocKind, Level } from '@/lib/content';
import { levelLabel } from '@/lib/content';
import type { Status } from '@/lib/store';
import { Breadcrumb, type Crumb } from './breadcrumb';

export const statusLabel: Record<Status, string> = {
  'not-started': 'Chưa học',
  learning: 'Đang học',
  completed: 'Đã học',
};

export function StatusIcon({ status, className = 'size-4' }: { status: Status; className?: string }) {
  if (status === 'completed') return <CheckCircle2 aria-label="Đã học" className={`${className} text-success`} />;
  if (status === 'learning') return <CircleDot aria-label="Đang học" className={`${className} text-accent`} />;
  return <CircleDashed aria-label="Chưa học" className={`${className} text-muted`} />;
}

export function StatusBadge({ status }: { status: Status }) {
  const tone =
    status === 'completed' ? 'bg-success-soft text-success' : status === 'learning' ? 'bg-accent-soft text-accent' : 'bg-sunk text-muted';
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-medium ${tone}`}>
      <StatusIcon status={status} className="size-3.5" />
      {statusLabel[status]}
    </span>
  );
}

export function LevelBadge({ level }: { level: Level }) {
  return <span className="rounded border border-line px-1.5 py-0.5 font-mono text-[0.68rem] uppercase tracking-wide text-muted">{levelLabel[level]}</span>;
}

export function KindIcon({ kind, className = 'size-4' }: { kind: DocKind; className?: string }) {
  const Icon = kind === 'gallery' ? Images : kind === 'pdf' ? FileText : kind === 'html' ? Globe : BookOpenText;
  return <Icon aria-hidden className={`${className} shrink-0`} />;
}

export function ProgressBar({ value, className = '' }: { value: number; className?: string }) {
  return (
    <div
      className={`h-1.5 overflow-hidden rounded-full bg-sunk ${className}`}
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div className="h-full rounded-full bg-accent motion-safe:transition-[width]" style={{ width: `${value}%` }} />
    </div>
  );
}

/** Hover chuẩn của thẻ bấm được (chuẩn trang Lộ trình): viền accent + bóng nổi. */
export const cardHover = 'motion-safe:transition hover:border-accent hover:shadow-pop';

/** Chip lọc chuẩn (chuẩn chip Ôn tập): pill, trạng thái chọn accent-soft. */
export function chipClass(active: boolean) {
  return `inline-flex min-h-9 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[13px] motion-safe:transition-colors ${
    active ? 'border-accent bg-accent-soft font-semibold text-accent' : 'border-line bg-surface text-ink-2 hover:border-ink-2'
  }`;
}

/**
 * Header hành trình chuẩn trang Lộ trình: thẻ gradient nhẹ, icon tile, eyebrow,
 * tiêu đề, mô tả, chỉ số lớn bên phải, khối tiến độ và CTA chính (tuỳ chọn).
 * Chỉ truyền số liệu thật của trang; thiếu thì bỏ trống, không bịa.
 */
export function PageHeader({
  eyebrow,
  crumbs,
  title,
  icon,
  stat,
  progress,
  action,
  children,
}: {
  eyebrow?: string;
  /** Breadcrumb (sau "Trang chủ"), thay cho eyebrow. */
  crumbs?: Crumb[];
  title: string;
  icon?: ReactNode;
  stat?: { value: string; label: string };
  progress?: { value: number; label: string; sub?: string };
  action?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className="overflow-hidden rounded-2xl border border-line bg-gradient-to-br from-accent-soft via-surface to-surface p-5 sm:p-7">
      <div className="flex items-start gap-4">
        {icon && (
          <span className="hidden size-12 shrink-0 place-items-center rounded-xl bg-surface text-accent shadow-pop sm:grid" aria-hidden>
            {icon}
          </span>
        )}
        <div className="min-w-0 flex-1">
          {crumbs ? <Breadcrumb items={crumbs} /> : eyebrow && <div className="eyebrow">{eyebrow}</div>}
          <h1 className="mt-1 font-display text-2xl font-bold tracking-tight sm:text-3xl">{title}</h1>
          {children && <div className="mt-2 max-w-[65ch] text-ink-2">{children}</div>}
        </div>
        {stat && (
          <div className="shrink-0 text-right">
            <div className="tabular font-display text-3xl font-bold">{stat.value}</div>
            <div className="text-xs text-muted">{stat.label}</div>
          </div>
        )}
      </div>
      {(progress || action) && (
        <div className="mt-6 flex flex-col gap-3">
          {progress && (
            <>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-sm">
                <span className="font-medium">{progress.label}</span>
                {progress.sub && <span className="tabular text-muted">{progress.sub}</span>}
              </div>
              <ProgressBar value={progress.value} />
            </>
          )}
          {action && <div className="flex flex-wrap items-center gap-3">{action}</div>}
        </div>
      )}
    </header>
  );
}

export function EmptyState({ icon, title, children }: { icon: ReactNode; title: string; children?: ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-2.5 rounded-xl border border-dashed border-line bg-surface px-6 py-12 text-center">
      <span className="grid size-11 place-items-center rounded-xl bg-sunk text-muted" aria-hidden>
        {icon}
      </span>
      <div className="font-display font-semibold">{title}</div>
      {children && <div className="max-w-[50ch] text-sm text-muted">{children}</div>}
    </div>
  );
}

export function formatDate(ts: number) {
  return new Date(ts).toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

export function timeAgo(ts: number) {
  const m = Math.round((Date.now() - ts) / 60000);
  if (m < 1) return 'vừa xong';
  if (m < 60) return `${m} phút trước`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h} giờ trước`;
  const d = Math.round(h / 24);
  if (d < 30) return `${d} ngày trước`;
  return formatDate(ts);
}
