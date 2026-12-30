'use client';

import type { ReactNode } from 'react';
import Link from 'next/link';
import { ArrowRight, BookMarked, Bookmark, Check, Flame, Languages, Layers, RotateCcw, Sparkles, Terminal } from 'lucide-react';
import { docs, docsInDomain, domains, getDoc, getRoadmap, getTopic, type Doc } from '@/lib/content';
import { dueCounts, percentDone, setStatus, statusOf, streak, useLearning, type LearningState } from '@/lib/store';
import { cardHover, KindIcon, PageHeader, ProgressBar, StatusIcon, timeAgo } from '../ui';

function nextInRoadmap(s: LearningState, exclude: string | null): Doc | null {
  const r = getRoadmap('automation-tester');
  const slug = r?.steps.find((x) => statusOf(s, x) !== 'completed' && x !== exclude);
  return slug ? getDoc(slug) ?? null : null;
}

/** Tên các ngân hàng Ôn tập (chép nhãn, không import để khỏi kéo cả nội dung vào Trang chủ). */
const REVIEW_BOOKS: Record<string, string> = { phrases: 'Cụm câu giao tiếp', qa: 'Hỏi đáp kỹ thuật QA', mock: 'Mock interview', star: 'STAR stories', exercise: 'Live exercise' };

/** Việc nên làm hôm nay: thẻ đến hạn, bài Practice làm sai / đang dở. Chỉ đọc từ store, không nạp ngân hàng câu hỏi. */
function todayTasks(s: LearningState) {
  const tasks: { key: string; href: string; icon: ReactNode; title: string; sub: string; cta: string }[] = [];
  const due = dueCounts(s);
  if (due.cards > 0)
    tasks.push({ key: 'cards', href: '/flashcards', icon: <Layers className="size-5" />, title: `Flashcards: ${due.cards} thẻ đến hạn`, sub: 'Ôn đúng hạn để không quên', cta: 'Ôn ngay' });
  for (const [book, n] of Object.entries(due.review).sort((a, b) => b[1] - a[1]))
    tasks.push({
      key: `review:${book}`,
      href: `/english?book=${book}&cat=due`,
      icon: <Languages className="size-5" />,
      title: `Ôn tập: ${n} thẻ đến hạn`,
      sub: REVIEW_BOOKS[book] ?? 'Tự nhớ câu trả lời rồi mở đáp án',
      cta: 'Ôn ngay',
    });
  const wrong = Object.entries(s.practice ?? {})
    .filter(([, a]) => a.wrong && !a.done)
    .sort((a, b) => b[1].at - a[1].at);
  if (wrong.length)
    tasks.push({ key: 'wrong', href: `/practice?ex=${wrong[0][0]}`, icon: <RotateCcw className="size-5" />, title: `Practice: ${wrong.length} bài làm sai`, sub: 'Mở bài sai gần nhất để làm lại', cta: 'Làm lại' });
  const ctx = s.resume?.practiceCtx as { label?: string; href?: string } | undefined;
  const ex = ctx?.href?.split('ex=')[1];
  const attempt = ex ? s.practice?.[ex] : undefined;
  if (ctx?.href && ctx.label && attempt?.sql.trim() && !attempt.done && !attempt.wrong && !attempt.skipped)
    tasks.push({ key: 'draft', href: ctx.href, icon: <Terminal className="size-5" />, title: 'Practice: bài đang làm dở', sub: ctx.label.replace(/^Practice · /, ''), cta: 'Làm tiếp' });
  return tasks;
}

export function Dashboard() {
  const s = useLearning();
  const opened = Object.entries(s.progress)
    .sort((a, b) => b[1].lastOpened - a[1].lastOpened)
    .map(([slug, p]) => ({ doc: getDoc(slug), p }))
    .filter((x): x is { doc: Doc; p: (typeof x)['p'] } => !!x.doc);
  const current = opened.find((x) => x.p.status === 'learning') ?? null;
  const recommended = nextInRoadmap(s, current?.doc.slug ?? null);
  // Không có bài đang học thì thẻ trái đã dùng `recommended` → thẻ phải gợi ý bước sau đó, tránh trùng.
  const upNext = current ? recommended : nextInRoadmap(s, recommended?.slug ?? null);
  const tasks = todayTasks(s);

  const completed = docs.filter((d) => statusOf(s, d.slug) === 'completed').length;
  const overallPct = docs.length ? Math.round((completed / docs.length) * 100) : 0;
  const learningCount = docs.filter((d) => statusOf(s, d.slug) === 'learning').length;
  const stats = [
    { label: 'Đã học', value: completed, sub: `/ ${docs.length} tài liệu` },
    { label: 'Đang học', value: learningCount },
    { label: 'Chưa học', value: docs.length - completed - learningCount },
    { label: 'Bookmark', value: s.bookmarks.length },
    { label: 'Ghi chú', value: s.notes.length + Object.keys(s.qaNotes ?? {}).length + Object.keys(s.itemNotes ?? {}).length },
    { label: 'Chuỗi ngày học', value: streak(s), sub: 'ngày', icon: <Flame className="size-4 text-warn" aria-hidden /> },
  ];

  return (
    <div className="mx-auto flex w-full max-w-[1080px] flex-col gap-8 px-4 py-8 sm:px-8">
      <PageHeader
        eyebrow={new Date().toLocaleDateString('vi-VN', { weekday: 'long', day: 'numeric', month: 'long' })}
        title="Sổ tay học tập"
        icon={<BookMarked className="size-6" />}
        stat={{ value: `${overallPct}%`, label: 'hoàn thành' }}
      >
        {docs.length} tài liệu trong {domains.length - 1} lĩnh vực.
      </PageHeader>

      <section className="grid gap-4 lg:grid-cols-[3fr_2fr]">
        <div className="flex flex-col gap-4 rounded-xl border border-accent bg-surface p-5 shadow-pop sm:p-6">
          <div className="eyebrow">{current ? 'Tiếp tục học' : 'Bắt đầu từ đây'}</div>
          {(() => {
            const d = current?.doc ?? recommended ?? docs[0];
            const pct = current ? Math.round(current.p.readPct * 100) : 0;
            return (
              <>
                <div className="flex flex-col gap-1">
                  <span className="text-sm text-muted">{getTopic(d.topic)?.title}</span>
                  <Link href={`/learn/${d.slug}`} className="font-display text-xl font-semibold hover:text-accent">
                    {d.title}
                  </Link>
                  {current && <span className="text-xs text-muted">Mở {timeAgo(current.p.lastOpened)}</span>}
                </div>
                {current && (
                  <div className="flex items-center gap-3">
                    <ProgressBar value={pct} className="flex-1" />
                    <span className="tabular text-sm text-muted">{pct}%</span>
                  </div>
                )}
                <div className="flex flex-wrap items-center gap-2">
                  <Link href={`/learn/${d.slug}`} className="inline-flex min-h-11 w-fit items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-accent-ink motion-safe:transition hover:opacity-90">
                    {current ? 'Học tiếp' : 'Bắt đầu'} <ArrowRight className="size-4" />
                  </Link>
                  {current && pct >= 95 && (
                    <button
                      type="button"
                      onClick={() => setStatus(d.slug, 'completed')}
                      className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-line px-4 py-2.5 text-sm font-medium hover:border-accent hover:text-accent"
                    >
                      <Check className="size-4" /> Đã đọc hết — đánh dấu đã học
                    </button>
                  )}
                </div>
              </>
            );
          })()}
        </div>

        <div className={`flex flex-col gap-3 rounded-xl border border-line bg-surface p-5 sm:p-6 ${cardHover}`}>
          <div className="eyebrow flex items-center gap-1.5">
            <Sparkles className="size-3.5" aria-hidden /> Bài nên học tiếp
          </div>
          {upNext ? (
            <>
              <Link href={`/learn/${upNext.slug}`} className="font-display text-lg font-semibold hover:text-accent">
                {upNext.title}
              </Link>
              <p className="text-sm text-muted">
                Bước tiếp theo trong{' '}
                <Link href="/roadmaps/automation-tester" className="text-accent underline underline-offset-2">
                  Lộ trình Automation Tester
                </Link>
                .
              </p>
            </>
          ) : (
            <p className="text-sm text-muted">
              {recommended && !current
                ? 'Bài bên trái là bước cuối của Lộ trình Automation Tester.'
                : 'Bạn đã hoàn thành Lộ trình Automation Tester.'}
            </p>
          )}
        </div>
      </section>

      {tasks.length > 0 && (
        <section className="flex flex-col gap-3">
          <h2 className="font-display text-lg font-semibold">Hôm nay nên ôn</h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {tasks.map((t) => (
              <li key={t.key}>
                <Link href={t.href} className={`flex h-full items-center gap-3 rounded-xl border border-warn/40 bg-warn-soft px-4 py-3.5 ${cardHover}`}>
                  <span className="shrink-0 text-warn" aria-hidden>
                    {t.icon}
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col">
                    <span className="tabular text-sm font-semibold">{t.title}</span>
                    <span className="truncate text-xs text-ink-2">{t.sub}</span>
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-warn">
                    {t.cta} <ArrowRight className="size-4" aria-hidden />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6" aria-label="Thống kê học tập">
        {stats.map((st) => (
          <div key={st.label} className="flex flex-col gap-1 rounded-xl border border-line bg-surface px-4 py-3.5">
            <span className="flex items-center gap-1.5 text-xs text-muted">
              {st.icon}
              {st.label}
            </span>
            <span className="tabular font-display text-2xl font-bold">
              {st.value}
              {st.sub && <span className="ml-1 text-sm font-normal text-muted">{st.sub}</span>}
            </span>
          </div>
        ))}
      </section>

      <div className="grid gap-10 lg:grid-cols-2">
        <section className="flex flex-col gap-4">
          <h2 className="font-display text-lg font-semibold">Tiến độ theo lĩnh vực</h2>
          <ul className="flex flex-col gap-4 rounded-xl border border-line bg-surface p-5">
            {domains.filter((dm) => dm.id !== 'giai-phau').map((dm) => {
              const list = docsInDomain(dm.id);
              const pct = percentDone(
                s,
                list.map((d) => d.slug),
              );
              const done = list.filter((d) => statusOf(s, d.slug) === 'completed').length;
              return (
                <li key={dm.id}>
                  <Link href={`/library#${dm.id}`} className="group flex flex-col gap-1.5">
                    <span className="flex items-baseline justify-between text-sm">
                      <span className="font-medium group-hover:text-accent">{dm.title}</span>
                      <span className="tabular text-muted">
                        {done}/{list.length} bài xong · tiến độ {pct}%
                      </span>
                    </span>
                    <ProgressBar value={pct} />
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="flex flex-col gap-4">
          <h2 className="font-display text-lg font-semibold">Xem gần đây</h2>
          {opened.length ? (
            <ul className="flex flex-col divide-y divide-line overflow-hidden rounded-xl border border-line bg-surface">
              {opened.slice(0, 6).map(({ doc, p }) => (
                <li key={doc.slug}>
                  <Link href={`/learn/${doc.slug}`} className="flex min-h-11 items-center gap-3 px-4 py-2.5 motion-safe:transition-colors hover:bg-sunk">
                    <StatusIcon status={statusOf(s, doc.slug)} />
                    <span className="min-w-0 flex-1 truncate text-sm">{doc.title}</span>
                    <span className="shrink-0 text-xs text-muted">{timeAgo(p.lastOpened)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted">Chưa mở bài nào.</p>
          )}

          {/* Chưa có bookmark thì ẩn cả mục: ô thống kê đã báo 0, hướng dẫn nằm ở trang Bookmark. */}
          {s.bookmarks.length > 0 && (
            <>
            <h2 className="mt-4 flex items-center gap-2 font-display text-lg font-semibold">
              <Bookmark className="size-4" aria-hidden /> Bookmark
            </h2>
            <ul className="flex flex-col divide-y divide-line overflow-hidden rounded-xl border border-line bg-surface">
              {s.bookmarks.slice(0, 5).map((b) => {
                const d = getDoc(b.docSlug);
                if (!d) return null;
                return (
                  <li key={b.id}>
                    <Link href={`/learn/${d.slug}${b.sectionId ? `#${b.sectionId}` : ''}`} className="flex min-h-11 items-center gap-2 px-4 py-2.5 text-sm motion-safe:transition-colors hover:bg-sunk">
                      <KindIcon kind={d.kind} className="size-3.5 text-muted" />
                      <span className="truncate">
                        {b.sectionTitle ? `${b.sectionTitle} — ` : ''}
                        <span className="text-muted">{d.title}</span>
                      </span>
                    </Link>
                  </li>
                );
              })}
              <li>
                <Link href="/bookmarks" className="flex min-h-11 items-center px-4 py-2.5 text-sm font-medium text-accent motion-safe:transition-colors hover:bg-sunk">
                  Xem tất cả →
                </Link>
              </li>
            </ul>
            </>
          )}
        </section>
      </div>
    </div>
  );
}
