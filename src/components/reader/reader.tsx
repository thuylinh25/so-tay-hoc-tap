'use client';

import Link from 'next/link';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Bookmark, Check, ChevronDown, GraduationCap, Info, Layers, NotebookPen, Paperclip, RotateCcw } from 'lucide-react';
import { getDoc, getDomain, getTopic, neighbours, tocHeadings, type Doc } from '@/lib/content';
import { isBookmarked, markOpened, recordReading, recordScroll, setStatus, statusOf, toggleBookmark, useLearning } from '@/lib/store';
import { GalleryView, HtmlFrame, MarkdownBody, PdfView, scrollToHeading, type BodyHandle } from './bodies';
import { Toc } from './toc';
import { NotesPanel } from '../notes';
import { cardHover, KindIcon, LevelBadge, ProgressBar, StatusBadge } from '../ui';
import { Breadcrumb } from '@/components/breadcrumb';

const SPY_OFFSET = 110;

export function Reader({ slug, html, hasQa = false }: { slug: string; html: string | null; hasQa?: boolean }) {
  const doc = getDoc(slug) as Doc;
  const learning = useLearning();
  const body = useRef<BodyHandle>(null);
  const content = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<string | null>(null);
  const [readPct, setReadPct] = useState(0);
  const [notesOpen, setNotesOpen] = useState(false);
  const [bodyReady, setBodyReady] = useState(doc.kind !== 'html');

  const headings = useMemo(() => tocHeadings(doc), [doc]);
  const domain = getDomain(doc.domain);
  const topic = getTopic(doc.topic);
  const { prev, next } = neighbours(slug);
  const status = statusOf(learning, slug);
  const notes = learning.notes.filter((n) => n.docSlug === slug);
  const docBookmarked = isBookmarked(learning, slug, null);

  useEffect(() => {
    markOpened(slug);
  }, [slug]);

  // Mục lục sáng theo vị trí đọc + tiến độ đọc.
  useEffect(() => {
    let raf = 0;
    let lastSave = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let pending: { pct: number; y: number } | null = null;
    // Lưu tối đa 1 lần/1,5s, nhưng luôn lưu giá trị cuối (cuộn nhanh tới cuối rồi rời trang vẫn ghi đủ).
    const save = () => {
      clearTimeout(timer);
      if (!pending) return;
      lastSave = Date.now();
      recordReading(slug, pending.pct);
      recordScroll(slug, pending.y);
      pending = null;
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        let current: string | null = null;
        for (const h of headings) {
          const top = body.current?.locate(h.id);
          if (top == null) continue;
          if (top <= SPY_OFFSET) current = h.id;
          else break;
        }
        setActive(current ?? headings[0]?.id ?? null);

        const el = content.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const pct = Math.max(0, Math.min(1, (window.innerHeight - rect.top) / Math.max(rect.height, 1)));
        setReadPct(pct);
        pending = { pct, y: window.scrollY };
        const wait = 1500 - (Date.now() - lastSave);
        if (wait <= 0) save();
        else {
          clearTimeout(timer);
          timer = setTimeout(save, wait);
        }
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    window.addEventListener('pagehide', save);
    return () => {
      cancelAnimationFrame(raf);
      save();
      window.removeEventListener('pagehide', save);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [headings, slug, bodyReady]);

  // Nhảy tới mục từ #hash (mở từ tìm kiếm / bookmark) khi nội dung đã sẵn sàng.
  useEffect(() => {
    if (!bodyReady) return;
    const go = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (!id) return;
      // Ảnh/iframe có thể làm layout thay đổi: thử lại vài lần.
      let tries = 0;
      const attempt = () => {
        if (scrollToHeading(body.current, id, false) && tries > 1) return;
        if (++tries < 4) setTimeout(attempt, 150 * tries);
      };
      attempt();
    };
    go();
    window.addEventListener('hashchange', go);
    window.addEventListener('go-anchor', go);
    return () => {
      window.removeEventListener('hashchange', go);
      window.removeEventListener('go-anchor', go);
    };
  }, [bodyReady, slug]);

  // Mở lại bài đúng chỗ đang đọc dở (trừ khi có #hash chỉ định mục).
  useEffect(() => {
    if (!bodyReady || window.location.hash) return;
    const y = learning.progress[slug]?.scrollY ?? 0;
    if (y < 200) return;
    let tries = 0;
    const attempt = () => {
      window.scrollTo(0, y);
      if (++tries < 4 && Math.abs(window.scrollY - y) > 80) setTimeout(attempt, 150 * tries);
    };
    attempt();
    // Chỉ khôi phục một lần khi mở bài.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bodyReady, slug]);

  const jump = useCallback((id: string) => {
    history.replaceState(null, '', `#${id}`);
    scrollToHeading(body.current, id);
  }, []);

  const onHtmlReady = useCallback(() => setBodyReady(true), []);
  const compact = doc.kind === 'html';

  return (
    <div className="relative">
      <div className="fixed top-14 right-0 left-0 z-20 h-0.5" aria-hidden>
        <div className="h-full bg-accent transition-[width] duration-150" style={{ width: `${Math.round(readPct * 100)}%` }} />
      </div>

      <div className={`mx-auto flex max-w-[88rem] gap-10 px-4 py-8 sm:px-8 ${compact ? '' : 'justify-center'}`}>
        {/* Bài Markdown/PDF: khung bài rộng đúng cột chữ (72ch) để mục lục nằm sát bên, không bỏ trống giữa. */}
        <article className={`min-w-0 flex-1 ${compact ? '' : 'xl:max-w-[72ch]'}`}>
          <header className={`flex flex-col gap-3 rounded-2xl border border-line bg-gradient-to-br from-accent-soft via-surface to-surface ${compact ? 'mb-6 p-5' : 'mb-10 max-w-[72ch] p-5 sm:p-7'}`}>
            <Breadcrumb
              items={[
                { label: 'Thư viện', href: '/library' },
                ...(domain ? [{ label: domain.title, href: `/library#${doc.domain}` }] : []),
                ...(topic ? [{ label: topic.title }] : []),
                { label: doc.title },
              ]}
            />
            <h1 className={`font-display font-bold tracking-tight ${compact ? 'text-2xl' : 'text-3xl sm:text-[2.1rem]'}`}>{doc.title}</h1>
            {doc.subtitle && <p className="text-ink-2">{doc.subtitle}</p>}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted">
              <StatusBadge status={status} />
              <LevelBadge level={doc.level} />
              <span className="inline-flex items-center gap-1.5">
                <KindIcon kind={doc.kind} className="size-3.5" />
                {doc.kind === 'gallery' ? `${doc.stats.pages} trang ảnh` : doc.kind === 'pdf' ? 'PDF' : `${doc.stats.minutes} phút đọc`}
              </span>
              {doc.stats.codeBlocks ? <span>{doc.stats.codeBlocks} đoạn code</span> : null}
              {doc.tags.includes('interview') && <span className="rounded bg-warn-soft px-1.5 py-0.5 text-xs text-warn">Phỏng vấn</span>}
            </div>
            <div className="flex flex-wrap gap-2 pt-1">
              <button
                type="button"
                onClick={() => setStatus(slug, status === 'completed' ? 'learning' : 'completed')}
                className={`inline-flex min-h-11 items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold motion-safe:transition ${
                  status === 'completed' ? 'bg-success-soft text-success' : 'bg-accent text-accent-ink hover:opacity-90'
                }`}
              >
                {status === 'completed' ? <RotateCcw className="size-4" /> : <Check className="size-4" />}
                {status === 'completed' ? 'Đánh dấu học lại' : 'Đánh dấu đã học'}
              </button>
              <button
                type="button"
                onClick={() => toggleBookmark(slug)}
                aria-pressed={docBookmarked}
                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-line bg-surface px-4 py-2 text-sm font-medium motion-safe:transition-colors hover:border-accent"
              >
                <Bookmark className={`size-4 ${docBookmarked ? 'text-warn' : ''}`} fill={docBookmarked ? 'currentColor' : 'none'} />
                {docBookmarked ? 'Đã bookmark' : 'Bookmark'}
              </button>
              <button
                type="button"
                onClick={() => setNotesOpen(true)}
                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-line bg-surface px-4 py-2 text-sm font-medium motion-safe:transition-colors hover:border-accent"
              >
                <NotebookPen className="size-4" /> Ghi chú{notes.length ? ` (${notes.length})` : ''}
              </button>
              {doc.attachments.map((a) => (
                <a
                  key={a.url}
                  href={a.url}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-line bg-surface px-4 py-2 text-sm font-medium motion-safe:transition-colors hover:border-accent"
                >
                  <Paperclip className="size-4" /> {a.label}
                </a>
              ))}
            </div>
            {doc.note && (
              <p className="flex items-start gap-2 rounded-md bg-warn-soft px-3 py-2 text-sm text-warn">
                <Info className="mt-0.5 size-4 shrink-0" /> {doc.note}
              </p>
            )}
          </header>

          {headings.length > 0 && (
            <details className="mb-8 rounded-xl border border-line bg-surface xl:hidden">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between px-4 py-3 text-sm font-medium">
                Mục lục ({headings.length}) <ChevronDown className="size-4 text-muted" />
              </summary>
              <div className="max-h-[50vh] overflow-y-auto px-3 pb-3">
                <Toc slug={slug} headings={headings} active={active} onJump={jump} />
              </div>
            </details>
          )}

          <div ref={content}>
            {doc.kind === 'markdown' && html != null && <MarkdownBody ref={body} html={html} />}
            {doc.kind === 'html' && <HtmlFrame ref={body} doc={doc} onReady={onHtmlReady} />}
            {doc.kind === 'pdf' && <PdfView ref={body} doc={doc} />}
            {doc.kind === 'gallery' && <GalleryView ref={body} doc={doc} />}
          </div>

          <footer className={`mt-16 flex flex-col gap-8 border-t border-line pt-8 ${compact ? '' : 'max-w-[72ch]'}`}>
            {status !== 'completed' && (
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-gradient-to-br from-accent-soft via-surface to-surface px-5 py-4">
                <span className="text-sm">Đọc xong bài này?</span>
                <button type="button" onClick={() => setStatus(slug, 'completed')} className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-accent-ink motion-safe:transition hover:opacity-90">
                  <Check className="size-4" /> Đánh dấu đã học
                </button>
              </div>
            )}

            {hasQa && (
              <section className="flex flex-col gap-3">
                <h2 className="eyebrow">Tự kiểm tra bài này</h2>
                <div className="grid gap-2 sm:grid-cols-2">
                  <Link href={`/quiz?scope=doc:${slug}`} className={`flex items-start gap-2.5 rounded-xl border border-line bg-surface px-4 py-3 text-sm ${cardHover}`}>
                    <GraduationCap className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
                    <span className="flex flex-col">
                      <span className="font-medium">Làm Quiz về bài này</span>
                      <span className="text-xs text-muted">Trắc nghiệm 4 phương án, chấm ngay</span>
                    </span>
                  </Link>
                  <Link href={`/flashcards?scope=doc:${slug}`} className={`flex items-start gap-2.5 rounded-xl border border-line bg-surface px-4 py-3 text-sm ${cardHover}`}>
                    <Layers className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
                    <span className="flex flex-col">
                      <span className="font-medium">Ôn bằng Flashcards</span>
                      <span className="text-xs text-muted">Tự nhớ, hệ thống nhắc ôn đúng hạn</span>
                    </span>
                  </Link>
                </div>
              </section>
            )}

            {doc.related.length > 0 && (
              <section className="flex flex-col gap-3">
                <h2 className="eyebrow">Tài liệu liên quan</h2>
                <ul className="grid gap-2 sm:grid-cols-2">
                  {doc.related.map((s) => {
                    const r = getDoc(s);
                    if (!r) return null;
                    return (
                      <li key={s}>
                        <Link href={`/learn/${s}`} className={`flex h-full items-start gap-2.5 rounded-xl border border-line bg-surface px-4 py-3 text-sm ${cardHover}`}>
                          <KindIcon kind={r.kind} className="mt-0.5 size-4 text-muted" />
                          <span className="flex flex-col">
                            <span className="font-medium">{r.title}</span>
                            <span className="text-xs text-muted">{getTopic(r.topic)?.title}</span>
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </section>
            )}

            <nav className="grid gap-3 sm:grid-cols-2" aria-label="Bài trước và bài tiếp">
              {prev ? (
                <Link href={`/learn/${prev.slug}`} className={`flex flex-col gap-1 rounded-xl border border-line bg-surface px-4 py-3.5 ${cardHover}`}>
                  <span className="flex items-center gap-1 text-xs text-muted">
                    <ArrowLeft className="size-3.5" /> Bài trước
                  </span>
                  <span className="font-medium">{prev.title}</span>
                </Link>
              ) : (
                <span />
              )}
              {next && (
                <Link href={`/learn/${next.slug}`} className={`flex flex-col items-end gap-1 rounded-xl border border-line bg-surface px-4 py-3.5 text-right ${cardHover}`}>
                  <span className="flex items-center gap-1 text-xs text-muted">
                    Bài tiếp <ArrowRight className="size-3.5" />
                  </span>
                  <span className="font-medium">{next.title}</span>
                </Link>
              )}
            </nav>
          </footer>
        </article>

        {headings.length > 0 && (
          <aside className="sticky top-20 hidden max-h-[calc(100dvh-6rem)] w-60 shrink-0 self-start overflow-y-auto pb-6 xl:block" aria-label="Mục lục">
            <div className="flex flex-col gap-3 rounded-xl border border-line bg-surface p-4">
              <div className="eyebrow">Trên trang này</div>
              <Toc slug={slug} headings={headings} active={active} onJump={jump} />
              <div className="mt-2 flex flex-col gap-1.5 border-t border-line pt-3 text-xs text-muted">
                <span className="tabular">Đã đọc {Math.round(Math.max(readPct, learning.progress[slug]?.readPct ?? 0) * 100)}%</span>
                <ProgressBar value={Math.round(Math.max(readPct, learning.progress[slug]?.readPct ?? 0) * 100)} />
              </div>
            </div>
          </aside>
        )}
      </div>

      <NotesPanel open={notesOpen} onClose={() => setNotesOpen(false)} docSlug={slug} headings={headings} notes={notes} activeSection={active} />
    </div>
  );
}
