'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Bookmark, Library as LibraryIcon, Plus, SearchX } from 'lucide-react';
import { docSummary, type Doc } from '@/lib/content';
import { useIsAdmin, useMergedContent } from '@/lib/dynamic';
import { isBookmarked, percentDone, saveResume, statusOf, useLearning, type LearningState, readLearning } from '@/lib/store';
import { cardHover, chipClass, EmptyState, KindIcon, LevelBadge, PageHeader, ProgressBar, StatusBadge, StatusIcon } from '../ui';

const FILTERS = [
  { id: 'all', label: 'Tất cả' },
  { id: 'not-started', label: 'Chưa học' },
  { id: 'learning', label: 'Đang học' },
  { id: 'completed', label: 'Đã học' },
  { id: 'bookmarked', label: 'Bookmark' },
] as const;
type Filter = (typeof FILTERS)[number]['id'];

function matches(s: LearningState, d: Doc, f: Filter) {
  if (f === 'all') return true;
  if (f === 'bookmarked') return s.bookmarks.some((b) => b.docSlug === d.slug);
  return statusOf(s, d.slug) === f;
}

export function Library() {
  const s = useLearning();
  const admin = useIsAdmin();
  const { categories, docsInCategory, docsInDomain, docsInTopic, domainsInCategory, topicsInDomain } = useMergedContent();
  const [filter, setFilter] = useState<Filter>('all');
  const [restored, setRestored] = useState(false);
  useEffect(() => {
    const pos = readLearning().resume?.library as { filter?: Filter } | undefined;
    if (pos?.filter && FILTERS.some((f) => f.id === pos.filter)) setFilter(pos.filter);
    setRestored(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    if (restored) saveResume('library', { filter });
  }, [restored, filter]);
  // ?topic=<id> (từ sidebar): chỉ hiển thị bài của đúng chủ đề đó.
  const topicParam = useSearchParams().get('topic');
  const scope = (() => {
    if (!topicParam) return null;
    for (const cat of categories)
      for (const dm of domainsInCategory(cat.id)) {
        const topic = topicsInDomain(dm.id).find((t) => t.id === topicParam);
        if (topic) return { cat, dm, topic };
      }
    return null;
  })();
  const total = scope
    ? docsInTopic(scope.topic.id).filter((d) => matches(s, d, filter)).length
    : categories.reduce((n, c) => n + docsInCategory(c.id).filter((d) => matches(s, d, filter)).length, 0);
  const allDocs = scope ? docsInTopic(scope.topic.id) : categories.flatMap((c) => docsInCategory(c.id));
  const doneAll = allDocs.filter((d) => statusOf(s, d.slug) === 'completed').length;
  const overallPct = allDocs.length ? Math.round((doneAll / allDocs.length) * 100) : 0;

  const docList = (list: Doc[]) => (
    <ul className="flex flex-col divide-y divide-line overflow-hidden rounded-xl border border-line bg-surface">
      {list.map((d) => (
        <li key={d.slug}>
          <Link href={`/learn/${d.slug}`} className="group flex min-h-11 items-center gap-3 px-4 py-3 motion-safe:transition-colors hover:bg-sunk">
            <StatusIcon status={statusOf(s, d.slug)} />
            <KindIcon kind={d.kind} className="size-4 text-muted" />
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="font-medium group-hover:text-accent">{d.title}</span>
              {d.subtitle && <span className="truncate text-xs text-muted">{d.subtitle}</span>}
            </span>
            {isBookmarked(s, d.slug) && <Bookmark className="size-3.5 shrink-0 text-warn" fill="currentColor" aria-label="Đã bookmark" />}
            <span className="hidden shrink-0 text-xs text-muted sm:inline">{docSummary(d)}</span>
            <span className="hidden shrink-0 md:inline">
              <StatusBadge status={statusOf(s, d.slug)} />
            </span>
            <span className="hidden shrink-0 sm:inline">
              <LevelBadge level={d.level} />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );

  return (
    <div className="mx-auto flex w-full max-w-[1080px] flex-col gap-8 px-4 py-8 sm:px-8">
      {scope ? (
        <PageHeader
          crumbs={[
            { label: 'Thư viện', href: '/library' },
            { label: scope.cat.title },
            { label: scope.dm.title, href: `/library#${scope.dm.id}` },
            { label: scope.topic.title },
          ]}
          title={scope.topic.title}
          icon={<LibraryIcon className="size-6" />}
          stat={{ value: `${overallPct}%`, label: 'hoàn thành' }}
        >
          {allDocs.length} tài liệu trong chủ đề này.{' '}
          <Link href="/library" className="text-accent underline-offset-2 hover:underline">
            Xem toàn bộ thư viện
          </Link>
        </PageHeader>
      ) : (
        <PageHeader
          crumbs={[{ label: 'Thư viện' }]}
          title="Toàn bộ tài liệu"
          icon={<LibraryIcon className="size-6" />}
          stat={{ value: `${overallPct}%`, label: 'hoàn thành' }}
        >
          Xếp theo nhóm, lĩnh vực và chủ đề. Bài học (Markdown/HTML) đọc được và tìm được toàn văn; sổ tay dạng ảnh mới tìm được theo tên.
        </PageHeader>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Lọc theo trạng thái">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={filter === f.id}
              onClick={() => setFilter(f.id)}
              className={chipClass(filter === f.id)}
            >
              {f.label} <span className="tabular opacity-60">({allDocs.filter((d) => matches(s, d, f.id)).length})</span>
            </button>
          ))}
        </div>
        {admin && (
          <Link
            href="/new"
            className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-accent-ink motion-safe:transition hover:opacity-90"
          >
            <Plus className="size-4" aria-hidden /> Bài viết mới
          </Link>
        )}
      </div>

      {total === 0 && (
        <EmptyState icon={<SearchX className="size-6" />} title="Không có tài liệu nào">
          Không có tài liệu nào ở trạng thái này.
        </EmptyState>
      )}

      {scope && total > 0 && docList(docsInTopic(scope.topic.id).filter((d) => matches(s, d, filter)))}

      {!scope && categories.map((cat) => {
        const catDocs = docsInCategory(cat.id);
        const catVisible = catDocs.filter((d) => matches(s, d, filter));
        if (!catVisible.length) return null;
        const catPct = percentDone(
          s,
          catDocs.map((d) => d.slug),
        );
        return (
          <div key={cat.id} className="flex flex-col gap-6">
            <div className="flex flex-col gap-2 border-b border-line pb-3">
              <div className="flex flex-col gap-0.5">
                <h2 className="font-display text-2xl font-semibold">{cat.title}</h2>
                <p className="text-sm text-muted">{cat.description}</p>
              </div>
              <div className="flex max-w-sm items-center gap-2 text-xs text-muted">
                <ProgressBar value={catPct} className="flex-1" />
                <span className="tabular">
                  {catDocs.filter((d) => statusOf(s, d.slug) === 'completed').length}/{catDocs.length} bài xong · tiến độ {catPct}%
                </span>
              </div>
            </div>

            {cat.layout === 'flat' ? (
              // Sức khỏe: bài hiển thị trực tiếp dưới nhóm.
              <section id={cat.id} className="scroll-mt-20">{docList(catVisible)}</section>
            ) : (
              domainsInCategory(cat.id).map((dm) => {
                const all = docsInDomain(dm.id);
                const visible = all.filter((d) => matches(s, d, filter));
                if (!visible.length) return null;
                const pct = percentDone(
                  s,
                  all.map((d) => d.slug),
                );
                return (
                  <section key={dm.id} id={dm.id} className="flex scroll-mt-20 flex-col gap-4">
                    <div className="flex flex-col gap-1.5">
                      <div className="flex flex-col gap-0.5">
                        <h3 className="font-display text-xl font-semibold">{dm.title}</h3>
                        <p className="text-sm text-muted">{dm.description}</p>
                      </div>
                      <div className="flex max-w-xs items-center gap-2 text-xs text-muted">
                        <ProgressBar value={pct} className="flex-1" />
                        <span className="tabular">
                          {all.filter((d) => statusOf(s, d.slug) === 'completed').length}/{all.length} bài xong · tiến độ {pct}%
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-col gap-4">
                      {topicsInDomain(dm.id).map((t) => {
                        const list = docsInTopic(t.id).filter((d) => matches(s, d, filter));
                        if (!list.length) return null;
                        return (
                          <div key={t.id} className="flex flex-col gap-1.5">
                            <h4 className="eyebrow flex gap-2">
                              {t.title} <span className="tabular">· {docsInTopic(t.id).length}</span>
                            </h4>
                            {docList(list)}
                          </div>
                        );
                      })}
                    </div>
                  </section>
                );
              })
            )}
          </div>
        );
      })}
    </div>
  );
}
