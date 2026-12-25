'use client';

import Link from 'next/link';
import { ArrowRight, Check, Map } from 'lucide-react';
import { docSummary, getDoc, getRoadmap, getTopic, roadmaps, type Roadmap } from '@/lib/content';
import { percentDone, statusOf, useLearning, type LearningState } from '@/lib/store';
import { KindIcon, LevelBadge, PageHeader, ProgressBar } from '../ui';
import { Breadcrumb } from '@/components/breadcrumb';

type NodeState = 'completed' | 'current' | 'learning' | 'not-started';

/** Bước tiếp theo = bước đầu tiên chưa học xong. Các bước sau đó đang mở dở vẫn hiện "Đang học". */
export function roadmapStates(s: LearningState, r: Roadmap): NodeState[] {
  const current = r.steps.findIndex((slug) => statusOf(s, slug) !== 'completed');
  return r.steps.map((slug, i) => {
    const st = statusOf(s, slug);
    if (st === 'completed') return 'completed';
    if (i === current) return 'current';
    return st === 'learning' ? 'learning' : 'not-started';
  });
}

const stateLabel: Record<NodeState, string> = { completed: 'Đã học', current: 'Bước tiếp theo', learning: 'Đang học', 'not-started': 'Chưa học' };

const stateBadge: Record<NodeState, string> = {
  completed: 'bg-success-soft text-success',
  current: 'bg-accent-soft text-accent',
  learning: 'bg-accent-soft text-accent',
  'not-started': 'bg-sunk text-muted',
};

export function RoadmapsIndex() {
  const s = useLearning();
  return (
    <div className="mx-auto flex w-full max-w-[880px] flex-col gap-8 px-4 py-8 sm:px-8">
      <PageHeader crumbs={[{ label: 'Lộ trình' }]} title="Lộ trình học">
        Mỗi lộ trình là chuỗi tài liệu thật trong kho, xếp theo thứ tự nên học.
      </PageHeader>
      <ul className="grid gap-4 md:grid-cols-2">
        {roadmaps.map((r) => {
          const pct = percentDone(s, r.steps);
          const states = roadmapStates(s, r);
          const done = states.filter((st) => st === 'completed').length;
          const cur = r.steps[states.indexOf('current')];
          return (
            <li key={r.id}>
              <Link
                href={`/roadmaps/${r.id}`}
                className="flex h-full flex-col gap-3 rounded-xl border border-line bg-surface p-5 motion-safe:transition hover:border-accent hover:shadow-pop"
              >
                <div className="flex items-start gap-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-accent-soft text-accent" aria-hidden>
                    <Map className="size-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <h2 className="font-display text-lg font-semibold">{r.title}</h2>
                    <p className="tabular text-sm text-muted">
                      {done}/{r.steps.length} chặng xong
                    </p>
                  </div>
                  <span className="shrink-0 text-right"><span className="tabular block font-display text-lg font-semibold">{pct}%</span><span className="block text-xs text-muted">tiến độ</span></span>
                </div>
                <p className="flex-1 text-sm text-ink-2">{r.description}</p>
                <div className="flex gap-1" aria-hidden>
                  {states.map((st, i) => (
                    <span
                      key={i}
                      className={`h-1.5 flex-1 rounded-full ${st === 'completed' ? 'bg-success' : st === 'current' ? 'bg-accent' : st === 'learning' ? 'bg-accent/40' : 'bg-sunk'}`}
                    />
                  ))}
                </div>
                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="truncate text-muted">{cur ? `Tiếp theo: ${getDoc(cur)?.title}` : 'Đã hoàn thành'}</span>
                  <span className="inline-flex shrink-0 items-center gap-1 font-medium text-accent">
                    {cur ? (done > 0 || statusOf(s, cur) === 'learning' ? 'Tiếp tục học' : 'Bắt đầu học') : 'Xem lại'}
                    <ArrowRight className="size-3.5" aria-hidden />
                  </span>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function RoadmapDetail({ id }: { id: string }) {
  const s = useLearning();
  const r = getRoadmap(id)!;
  const states = roadmapStates(s, r);
  const pct = percentDone(s, r.steps);
  const total = r.steps.length;
  const done = states.filter((st) => st === 'completed').length;
  const currentIndex = states.indexOf('current');
  const currentSlug = currentIndex >= 0 ? r.steps[currentIndex] : undefined;
  const currentDoc = currentSlug ? getDoc(currentSlug) : undefined;
  const started = done > 0 || (currentSlug ? statusOf(s, currentSlug) === 'learning' : false);
  const ctaSlug = currentSlug ?? r.steps[0];
  const ctaLabel = currentSlug ? (started ? 'Tiếp tục học' : 'Bắt đầu học') : 'Ôn lại từ đầu';

  return (
    <div className="mx-auto flex w-full max-w-[860px] flex-col gap-8 px-4 py-8 sm:px-8">
      <header className="overflow-hidden rounded-2xl border border-line bg-gradient-to-br from-accent-soft via-surface to-surface p-5 sm:p-7">
        <div className="flex items-start gap-4">
          <span className="hidden size-12 shrink-0 place-items-center rounded-xl bg-surface text-accent shadow-pop sm:grid" aria-hidden>
            <Map className="size-6" />
          </span>
          <div className="min-w-0 flex-1">
            <Breadcrumb items={[{ label: 'Lộ trình', href: '/roadmaps' }, { label: r.title }]} />
            <h1 className="mt-1 font-display text-2xl font-bold tracking-tight sm:text-3xl">{r.title}</h1>
            <p className="mt-2 max-w-[65ch] text-ink-2">{r.description}</p>
          </div>
          <div className="shrink-0 text-right">
            <div className="tabular font-display text-3xl font-bold">{pct}%</div>
            <div className="text-xs text-muted">tiến độ</div>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-sm">
            <span className="font-medium">Tiến độ học tập</span>
            <span className="tabular text-muted">
              {done}/{total} chặng xong
            </span>
          </div>
          <ProgressBar value={pct} />
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
            <p className="min-w-0 text-sm text-muted">
              {currentDoc ? (
                <>
                  Chặng tiếp theo: <span className="font-medium text-ink-2">{currentDoc.title}</span>
                </>
              ) : (
                'Bạn đã hoàn thành toàn bộ lộ trình này.'
              )}
            </p>
            {ctaSlug && (
              <Link
                href={`/learn/${ctaSlug}`}
                className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-accent-ink motion-safe:transition hover:opacity-90"
              >
                {ctaLabel} <ArrowRight className="size-4" aria-hidden />
              </Link>
            )}
          </div>
        </div>
      </header>

      <ol className="relative flex flex-col" aria-label={`Các chặng của ${r.title}`}>
        {r.steps.map((slug, i) => {
          const d = getDoc(slug);
          if (!d) return null;
          const st = states[i];
          const last = i === r.steps.length - 1;
          const action = st === 'completed' ? 'Đọc lại' : st === 'current' ? (statusOf(s, slug) === 'learning' ? 'Học tiếp' : 'Bắt đầu học') : 'Bắt đầu';
          return (
            <li key={slug} className="relative flex gap-3 pb-5 last:pb-0 sm:gap-4">
              {!last && (
                <span
                  className={`absolute top-10 bottom-0 left-[1.0625rem] w-0.5 rounded-full ${st === 'completed' ? 'bg-success' : 'bg-line'}`}
                  aria-hidden
                />
              )}
              <span
                className={`tabular z-10 grid size-9 shrink-0 place-items-center rounded-full border-2 text-sm font-semibold ${
                  st === 'completed'
                    ? 'border-success bg-success text-surface'
                    : st === 'current'
                      ? 'border-accent bg-accent text-accent-ink ring-4 ring-accent-soft'
                      : st === 'learning'
                        ? 'border-accent/60 bg-surface text-accent'
                        : 'border-line bg-surface text-muted'
                }`}
                aria-hidden
              >
                {st === 'completed' ? <Check className="size-4" /> : i + 1}
              </span>
              <Link
                href={`/learn/${slug}`}
                aria-current={st === 'current' ? 'step' : undefined}
                className={`flex min-w-0 flex-1 flex-col gap-2 rounded-xl border bg-surface p-4 motion-safe:transition hover:border-accent hover:shadow-pop sm:p-5 ${
                  st === 'current' ? 'border-accent shadow-pop' : 'border-line'
                }`}
              >
                <span className="flex flex-wrap items-center gap-x-2 gap-y-1.5 text-xs text-muted">
                  <span className="eyebrow">Chặng {String(i + 1).padStart(2, '0')}</span>
                  <span className="inline-flex items-center gap-1">
                    <KindIcon kind={d.kind} className="size-3.5" /> {getTopic(d.topic)?.title}
                  </span>
                  <span aria-hidden>·</span>
                  <span>{docSummary(d)}</span>
                  <LevelBadge level={d.level} />
                  <span className={`ml-auto rounded-full px-2 py-0.5 font-medium ${stateBadge[st]}`}>{stateLabel[st]}</span>
                </span>
                <span className={`font-display text-base font-semibold sm:text-lg ${st === 'completed' ? 'text-ink-2' : ''}`}>{d.title}</span>
                {d.subtitle && <span className="line-clamp-2 text-sm text-ink-2">{d.subtitle}</span>}
                <span className={`inline-flex items-center gap-1 text-sm font-medium ${st === 'current' ? 'text-accent' : 'text-muted'}`}>
                  {action} <ArrowRight className="size-3.5" aria-hidden />
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
