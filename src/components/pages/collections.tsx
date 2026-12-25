'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { Bookmark, Languages, MessagesSquare, NotebookPen, Plus, Search, StickyNote, Terminal, Trash2 } from 'lucide-react';
import { domains, getDoc, tocHeadings } from '@/lib/content';
import { useQa } from '@/lib/qa';
import { fold } from '@/lib/text';
import { deleteItemNote, deleteQaNote, removeBookmark, saveResume, useLearning, type ItemNote, readLearning } from '@/lib/store';
import { NoteCard, NoteEditor, RichNoteText } from '../notes';
import { stripNoteImages } from '@/lib/note-image';
import { cardHover, EmptyState, KindIcon, PageHeader, formatDate } from '../ui';

export function BookmarksPage() {
  const s = useLearning();
  return (
    <div className="mx-auto flex w-full max-w-[880px] flex-col gap-8 px-4 py-8 sm:px-8">
      <PageHeader crumbs={[{ label: 'Bookmark' }]} title="Đã đánh dấu" icon={<Bookmark className="size-6" />} stat={{ value: String(s.bookmarks.length), label: 'bookmark' }}>
        Bookmark cả bài bằng nút trong trang đọc, hoặc bookmark từng mục bằng biểu tượng cạnh mục đó trong mục lục.
      </PageHeader>
      {!s.bookmarks.length && <EmptyState icon={<Bookmark className="size-6" />} title="Chưa có bookmark" />}
      {domains.map((dm) => {
        const list = s.bookmarks.filter((b) => getDoc(b.docSlug)?.domain === dm.id);
        if (!list.length) return null;
        return (
          <section key={dm.id} className="flex flex-col gap-3">
            <h2 className="font-display text-lg font-semibold">
              {dm.title} <span className="tabular text-sm font-normal text-muted">· {list.length}</span>
            </h2>
            <ul className="flex flex-col divide-y divide-line overflow-hidden rounded-xl border border-line bg-surface">
              {list.map((b) => {
                const d = getDoc(b.docSlug)!;
                return (
                  <li key={b.id} className="flex items-center gap-3 px-4 py-3 motion-safe:transition-colors hover:bg-sunk">
                    <KindIcon kind={d.kind} className="size-4 text-muted" />
                    <Link href={`/learn/${d.slug}${b.sectionId ? `#${b.sectionId}` : ''}`} className="flex min-w-0 flex-1 flex-col hover:text-accent">
                      <span className="font-medium">{b.sectionTitle ?? d.title}</span>
                      <span className="truncate text-xs text-muted">{b.sectionTitle ? d.title : 'Cả bài'} · {formatDate(b.createdAt)}</span>
                    </Link>
                    <button type="button" onClick={() => removeBookmark(b.id)} className="grid size-9 shrink-0 place-items-center rounded-lg text-muted motion-safe:transition-colors hover:bg-danger-soft hover:text-danger" aria-label="Bỏ bookmark">
                      <Trash2 className="size-4" />
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </div>
  );
}

/** Một mục note theo mục/trang trên trang Ghi chú (Practice, English, note từ nút nổi). */
function ItemNoteSection({
  icon,
  title,
  entries,
  openLabel,
}: {
  icon: ReactNode;
  title: string;
  entries: { key: string; note: ItemNote; label: string; href: string }[];
  openLabel: string;
}) {
  if (!entries.length) return null;
  return (
    <section className="flex flex-col gap-3">
      <h2 className="flex items-center gap-2 font-display font-semibold">
        {icon}
        {title}
        <span className="tabular text-sm font-normal text-muted">· {entries.length}</span>
      </h2>
      <div className="grid gap-3 md:grid-cols-2">
        {entries.map(({ key, note, label, href }) => (
          <article key={key} className={`flex flex-col gap-2 rounded-xl border border-line bg-surface p-4 ${cardHover}`}>
            <p className="line-clamp-2 text-sm font-medium">{label}</p>
            <RichNoteText text={note.text} className="text-sm" />
            <div className="mt-auto flex items-center gap-3 pt-1 text-xs text-muted">
              <span>{formatDate(note.at)}</span>
              <Link href={href} className="shrink-0 text-accent hover:underline">
                {openLabel}
              </Link>
              <button
                type="button"
                aria-label="Xoá ghi chú này"
                title="Xoá ghi chú này"
                onClick={() => {
                  if (window.confirm('Xoá ghi chú này?')) deleteItemNote(key);
                }}
                className="ml-auto grid size-7 shrink-0 place-items-center rounded text-muted hover:bg-sunk hover:text-danger"
              >
                <Trash2 className="size-4" />
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/**
 * Suy nhãn + đường dẫn chính xác cho note theo mục từ chính khoá note
 * (english:<tab>:<id>, practice:<exerciseId>) bằng cách tra ngân hàng
 * câu hỏi/bài tập — note cũ chỉ lưu câu hỏi cũng hiện rõ tab/mục.
 * Nạp động để trang Ghi chú không phải gánh toàn bộ ngân hàng ngay từ đầu;
 * trong lúc chờ (hoặc tra không thấy) dùng nhãn/link đã lưu kèm note.
 */
function useResolvedItemNotes(entries: { key: string; note: ItemNote }[]) {
  const [resolved, setResolved] = useState<Map<string, { label: string; href: string }>>(new Map());
  const keys = entries.map((e) => e.key).join('|');
  useEffect(() => {
    if (!entries.some((e) => e.key.startsWith('english:') || e.key.startsWith('practice:'))) return;
    let alive = true;
    void (async () => {
      const [qa, qaVi, mock, mockVi, star, starVi, ex, exVi, phrases, phraseVi, company, chinook, sakila, employees, mystery, dataqa, automation] = await Promise.all([
        import('@/lib/english-qa'),
        import('@/lib/english-qa-vi'),
        import('@/lib/english-mock'),
        import('@/lib/english-mock-vi'),
        import('@/lib/english-star'),
        import('@/lib/english-star-vi'),
        import('@/lib/english-exercise'),
        import('@/lib/english-exercise-vi'),
        import('@/lib/english'),
        import('@/lib/english-phrases-vi'),
        import('@/lib/practice'),
        import('@/lib/practice-chinook'),
        import('@/lib/practice-sakila'),
        import('@/lib/practice-employees'),
        import('@/lib/practice-mystery'),
        import('@/lib/practice-dataqa'),
        import('@/lib/practice-automation'),
      ]);
      if (!alive) return;
      const books: Record<string, { label: string; cats: { id: string; label: string }[]; items: { id: string; category: string; question: string }[]; vi: Record<string, { q: string }> }> = {
        qa: { label: 'Hỏi đáp kỹ thuật QA', cats: qa.QA_CATEGORIES, items: qa.QA_ITEMS, vi: qaVi.QA_VI },
        mock: { label: 'Mock interview', cats: mock.MOCK_CATEGORIES, items: mock.MOCK_ITEMS, vi: mockVi.MOCK_VI },
        star: { label: 'STAR stories', cats: star.STAR_CATEGORIES, items: star.STAR_ITEMS, vi: starVi.STAR_VI },
        exercise: { label: 'Live exercise', cats: ex.EXERCISE_CATEGORIES, items: ex.EXERCISE_ITEMS, vi: exVi.EXERCISE_VI },
      };
      const dbs: { label: string; items: { id: string; title: string }[] }[] = [
        { label: 'Database công ty', items: company.EXERCISES },
        { label: 'Chinook · Cửa hàng nhạc', items: chinook.CHINOOK_EXERCISES },
        { label: 'Sakila · Cho thuê phim', items: sakila.SAKILA_EXERCISES },
        { label: 'Employees · Nhân sự lớn', items: employees.EMPLOYEES_EXERCISES },
        { label: 'Phá án · Murder Mystery', items: mystery.MYSTERY_STEPS },
        { label: 'Kiểm dữ liệu QA', items: dataqa.DATAQA_EXERCISES },
        ...automation.AUTOMATION_TRACKS.map((t) => ({ label: `Automation ${t.label}`, items: t.exercises })),
      ];
      const out = new Map<string, { label: string; href: string }>();
      for (const { key } of entries) {
        if (key.startsWith('english:phrases:')) {
          const id = key.slice('english:phrases:'.length);
          const p = phrases.PHRASES.find((x) => x.id === id);
          if (p)
            out.set(key, {
              label: `Ôn tập · Cụm câu giao tiếp · ${phrases.topicLabel(p.topic)} — ${phraseVi.PHRASE_VI[p.id] ?? p.phrase}`,
              href: `/english?book=phrases&cat=${p.topic}&card=${p.id}`,
            });
        } else if (key.startsWith('english:')) {
          const [, book, id] = key.split(':');
          const bank = books[book];
          const item = bank?.items.find((x) => x.id === id);
          if (bank && item) {
            const cat = bank.cats.find((c) => c.id === item.category)?.label ?? item.category;
            out.set(key, {
              label: `Ôn tập · ${bank.label} · ${cat} — ${bank.vi[item.id]?.q ?? item.question}`,
              href: `/english?book=${book}&cat=${item.category}&card=${item.id}`,
            });
          }
        } else if (key.startsWith('practice:')) {
          const id = key.slice('practice:'.length);
          for (const db of dbs) {
            const i = db.items.findIndex((x) => x.id === id);
            if (i >= 0) {
              out.set(key, { label: `Practice · ${db.label} — Bài ${i + 1}: ${db.items[i].title}`, href: `/practice?ex=${id}` });
              break;
            }
          }
        }
      }
      setResolved(out);
    })();
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [keys]);
  return resolved;
}

export function NotesPage() {
  const s = useLearning();
  const qa = useQa();
  const [q, setQ] = useState('');
  const [creating, setCreating] = useState(false);
  const [restored, setRestored] = useState(false);
  useEffect(() => {
    const pos = readLearning().resume?.notes as { q?: string } | undefined;
    if (pos?.q) setQ(pos.q);
    setRestored(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    if (restored) saveResume('notes', { q });
  }, [restored, q]);
  const needle = fold(q.trim());
  const filtered = useMemo(() => {
    if (!needle) return s.notes;
    return s.notes.filter((n) => fold(`${stripNoteImages(n.body)} ${n.sectionTitle ?? ''} ${getDoc(n.docSlug)?.title ?? ''}`).includes(needle));
  }, [s.notes, needle]);
  // Ghi chú tạo trong lúc làm QA (tờ note vàng trên từng câu hỏi) cũng gom về trang này.
  const qaEntries = useMemo(() => {
    if (!Array.isArray(qa)) return [];
    const byId = new Map(qa.map((i) => [i.id, i]));
    return Object.entries(s.qaNotes ?? {})
      .flatMap(([itemId, note]) => {
        const item = byId.get(itemId);
        return item ? [{ item, note }] : [];
      })
      .sort((a, b) => b.note.at - a.note.at);
  }, [qa, s.qaNotes]);
  const filteredQa = needle
    ? qaEntries.filter(({ item, note }) => fold(`${stripNoteImages(note.text)} ${item.q} ${getDoc(item.doc)?.title ?? ''}`).includes(needle))
    : qaEntries;
  // Note theo mục (Practice / English) và note theo trang (nút nổi “Tạo note”) cũng gom về trang này.
  const itemEntries = useMemo(
    () =>
      Object.entries(s.itemNotes ?? {})
        .map(([key, note]) => ({ key, note }))
        .sort((a, b) => b.note.at - a.note.at),
    [s.itemNotes],
  );
  const resolved = useResolvedItemNotes(itemEntries);
  const decorate = (e: { key: string; note: ItemNote }) => {
    const r = resolved.get(e.key);
    const fallbackHref = e.key.startsWith('practice:')
      ? `/practice?ex=${e.key.slice('practice:'.length)}`
      : e.key.startsWith('english:')
        ? `/english?book=${e.key.split(':')[1]}&card=${e.key.split(':')[2]}`
        : e.key.slice('page:'.length);
    return { ...e, label: r?.label ?? e.note.label, href: r?.href ?? e.note.href ?? fallbackHref };
  };
  const matchItem = (e: { key: string; note: ItemNote }) =>
    !needle || fold(`${stripNoteImages(e.note.text)} ${e.note.label} ${resolved.get(e.key)?.label ?? ''}`).includes(needle);
  const practiceEntries = itemEntries.filter((e) => e.key.startsWith('practice:') && matchItem(e)).map(decorate);
  const englishEntries = itemEntries.filter((e) => e.key.startsWith('english:') && matchItem(e)).map(decorate);
  const pageEntries = itemEntries.filter((e) => e.key.startsWith('page:') && matchItem(e)).map(decorate);
  const hasAny = s.notes.length > 0 || qaEntries.length > 0 || itemEntries.length > 0;
  const standalone = filtered.filter((n) => n.docSlug === '');
  const bySlug = new Map<string, typeof filtered>();
  for (const n of filtered) if (n.docSlug) bySlug.set(n.docSlug, [...(bySlug.get(n.docSlug) ?? []), n]);

  return (
    <div className="mx-auto flex w-full max-w-[880px] flex-col gap-8 px-4 py-8 sm:px-8">
      <PageHeader
        crumbs={[{ label: 'Ghi chú' }]}
        title="Ghi chú cá nhân"
        icon={<NotebookPen className="size-6" />}
        stat={{ value: String(s.notes.length + qaEntries.length + itemEntries.length), label: 'ghi chú' }}
        action={
          !creating && (
            <button
              type="button"
              onClick={() => setCreating(true)}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-accent-ink motion-safe:transition hover:opacity-90"
            >
              <Plus className="size-4" aria-hidden /> Tạo note
            </button>
          )
        }
      >
        Mọi ghi chú (trang đọc, câu hỏi, Practice, Ôn tập) đều gom về đây · hỗ trợ Markdown và dán/kéo-thả ảnh.
      </PageHeader>
      {creating && <NoteEditor docSlug="" headings={[]} onDone={() => setCreating(false)} onCancel={() => setCreating(false)} />}
      <label className="flex h-11 items-center gap-2 rounded-lg border border-line bg-surface px-3.5 motion-safe:transition-colors focus-within:border-accent">
        <Search className="size-4 text-muted" aria-hidden />
        <input id="notes-search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Tìm trong ghi chú…" className="min-w-0 flex-1 bg-transparent text-sm outline-none" />
      </label>
      {qa !== null && !hasAny && !creating && <EmptyState icon={<NotebookPen className="size-6" />} title="Chưa có ghi chú" />}
      {hasAny && !filtered.length && !filteredQa.length && !practiceEntries.length && !englishEntries.length && !pageEntries.length && (
        <p className="text-sm text-muted">Không có ghi chú nào khớp “{q}”.</p>
      )}
      {standalone.length > 0 && (
        <section className="flex flex-col gap-3">
          <h2 className="flex items-center gap-2 font-display font-semibold">
            <NotebookPen className="size-4 text-muted" aria-hidden />
            Ghi chú tự do
            <span className="tabular text-sm font-normal text-muted">· {standalone.length}</span>
          </h2>
          <div className="grid gap-3 md:grid-cols-2">
            {standalone.map((n) => (
              <NoteCard key={n.id} note={n} headings={[]} />
            ))}
          </div>
        </section>
      )}
      {filteredQa.length > 0 && (
        <section className="flex flex-col gap-3">
          <h2 className="flex items-center gap-2 font-display font-semibold">
            <MessagesSquare className="size-4 text-muted" aria-hidden />
            Ghi chú trên câu hỏi
            <span className="tabular text-sm font-normal text-muted">· {filteredQa.length}</span>
          </h2>
          <div className="grid gap-3 md:grid-cols-2">
            {filteredQa.map(({ item, note }) => (
              <article key={item.id} className={`flex flex-col gap-2 rounded-xl border border-line bg-surface p-4 ${cardHover}`}>
                <p className="line-clamp-2 text-sm font-medium">{item.q}</p>
                <RichNoteText text={note.text} className="text-sm" />
                <div className="mt-auto flex items-center gap-3 pt-1 text-xs text-muted">
                  <span>
                    Câu hỏi · {getDoc(item.doc)?.title ?? item.doc}
                    {item.group ? ` · ${item.group}` : ''} · {formatDate(note.at)}
                  </span>
                  <Link href={`/learn/${item.doc}${item.anchor ? `#${item.anchor}` : ''}`} className="shrink-0 text-accent hover:underline">
                    Mở tài liệu →
                  </Link>
                  <button
                    type="button"
                    aria-label="Xoá ghi chú này"
                    title="Xoá ghi chú này"
                    onClick={() => {
                      if (window.confirm('Xoá ghi chú này?')) deleteQaNote(item.id);
                    }}
                    className="ml-auto grid size-7 shrink-0 place-items-center rounded text-muted hover:bg-sunk hover:text-danger"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
      <ItemNoteSection icon={<Terminal className="size-4 text-muted" aria-hidden />} title="Ghi chú trong Practice" entries={practiceEntries} openLabel="Mở bài →" />
      <ItemNoteSection icon={<Languages className="size-4 text-muted" aria-hidden />} title="Ghi chú trong Ôn tập" entries={englishEntries} openLabel="Mở Ôn tập →" />
      {[...bySlug.entries()].map(([slug, notes]) => {
        const d = getDoc(slug);
        if (!d) return null;
        return (
          <section key={slug} className="flex flex-col gap-3">
            <h2 className="flex items-center gap-2 font-display font-semibold">
              <KindIcon kind={d.kind} className="size-4 text-muted" />
              <Link href={`/learn/${slug}`} className="hover:text-accent">
                {d.title}
              </Link>
              <span className="tabular text-sm font-normal text-muted">· {notes.length}</span>
            </h2>
            <div className="grid gap-3 md:grid-cols-2">
              {notes.map((n) => (
                <NoteCard
                  key={n.id}
                  note={n}
                  headings={tocHeadings(d)}
                  showDoc={
                    n.sectionId ? (
                      <Link href={`/learn/${slug}#${n.sectionId}`} className="text-accent">
                        Mở mục →
                      </Link>
                    ) : undefined
                  }
                />
              ))}
            </div>
          </section>
        );
      })}
      <ItemNoteSection icon={<StickyNote className="size-4 text-muted" aria-hidden />} title="Ghi chú tại các trang khác" entries={pageEntries} openLabel="Mở trang →" />
    </div>
  );
}
