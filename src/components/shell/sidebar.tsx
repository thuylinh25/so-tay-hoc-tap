'use client';

import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useState } from 'react';
import { Bookmark, BrainCircuit, ChevronRight, DatabaseBackup, GraduationCap, Home, Languages, Layers, Library, Lock, LogOut, Map, MessagesSquare, NotebookPen, Plus, Terminal } from 'lucide-react';
import { getDoc } from '@/lib/content';
import { refreshDynamic, useIsAdmin, useMergedContent } from '@/lib/dynamic';
import { percentDone, saveResume, useLearning } from '@/lib/store';
import { PRACTICE_MODE_EVENT, PRACTICE_MODES, type PracticeMode } from '@/lib/practice-mode';

export const navItems = [
  { href: '/', label: 'Trang chủ', icon: Home },
  { href: '/library', label: 'Thư viện', icon: Library },
  { href: '/roadmaps', label: 'Lộ trình', icon: Map },
  { href: '/bookmarks', label: 'Bookmark', icon: Bookmark },
  { href: '/notes', label: 'Ghi chú', icon: NotebookPen },
  { href: '/backup', label: 'Sao lưu', icon: DatabaseBackup },
  { href: '/flashcards', label: 'Flashcards', icon: Layers },
  { href: '/quiz', label: 'Quiz', icon: GraduationCap },
  { href: '/interview', label: 'Luyện trả lời', icon: MessagesSquare },
  { href: '/practice', label: 'Practice', icon: Terminal },
  { href: '/english', label: 'Ôn tập', icon: Languages },
] as const;

// Nhóm điều hướng: Học tập = mọi chế độ ôn luyện; Cá nhân = dữ liệu của riêng người học. Route giữ nguyên.
const navGroups: { title: string; hrefs: readonly string[] }[] = [
  { title: 'Khám phá', hrefs: ['/', '/library', '/roadmaps'] },
  { title: 'Học tập', hrefs: ['/flashcards', '/quiz', '/interview', '/practice', '/english'] },
  { title: 'Cá nhân', hrefs: ['/bookmarks', '/notes', '/backup'] },
];

const OPEN_KEY = 'so-tay-tree-open';

/** Đọc ?topic= của Thư viện. Tách riêng trong Suspense để phần còn lại của sidebar vẫn prerender được. */
function TopicParam({ onChange }: { onChange: (topic: string | null) => void }) {
  const topic = useSearchParams().get('topic');
  useEffect(() => onChange(topic), [topic, onChange]);
  return null;
}
const SUBLIST = 'mb-1 ml-[1.05rem] flex flex-col gap-0.5 border-l border-line pl-2';

export function Sidebar() {
  const pathname = usePathname();
  const learning = useLearning();
  const { categories, docsInCategory, docsInDomain, docsInTopic, domainsInCategory, topicsInDomain } = useMergedContent();
  const admin = useIsAdmin();

  async function logout() {
    await fetch('/api/logout', { method: 'POST', credentials: 'same-origin' });
    await refreshDynamic();
  }
  const activeSlug = pathname.startsWith('/learn/') ? decodeURIComponent(pathname.split('/')[2] ?? '') : null;
  const activeDoc = activeSlug ? getDoc(activeSlug) : undefined;
  // Mọi nhánh chứa bài đang mở sẽ tự bung (trừ khi người dùng đã tự đóng).
  // Đang xem một chủ đề trong Thư viện (/library?topic=<id>): tô sáng và bung nhánh của chủ đề đó.
  const [topicParam, setTopicParam] = useState<string | null>(null);
  const libraryTopic = pathname.startsWith('/library') ? topicParam : null;
  const topicDoc = libraryTopic ? docsInTopic(libraryTopic)[0] : undefined;
  const trailDoc = activeDoc ?? topicDoc;
  const activeTrail = new Set<string>(trailDoc ? [trailDoc.category, trailDoc.domain, trailDoc.topic] : []);
  const [open, setOpen] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      setOpen(JSON.parse(localStorage.getItem(OPEN_KEY) ?? '{}'));
    } catch {}
  }, []);

  const isOpen = (id: string) => open[id] ?? activeTrail.has(id);
  const toggle = (id: string) =>
    setOpen((o) => {
      const next = { ...o, [id]: !(o[id] ?? activeTrail.has(id)) };
      try {
        localStorage.setItem(OPEN_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });

  // Lá cuối của sidebar là chủ đề (topic) — không liệt kê bài để sidebar không dài theo số lượng bài.
  // Bấm vào chủ đề sẽ mở Thư viện chỉ hiển thị các bài của đúng chủ đề đó.
  function TopicLink({ id, title, slugs }: { id: string; title: string; slugs: string[] }) {
    const active = activeDoc ? activeDoc.topic === id : libraryTopic === id;
    const pct = percentDone(learning, slugs);
    return (
      <li>
        <Link
          href={`/library?topic=${encodeURIComponent(id)}`}
          className={`flex items-center gap-2 rounded-md px-2 py-1.5 ${active ? 'bg-accent-soft text-accent' : 'text-ink-2 hover:bg-sunk hover:text-ink'}`}
          aria-current={active ? 'page' : undefined}
        >
          <span className="flex-1 leading-snug">{title}</span>
          <span className="tabular text-xs text-muted">{pct > 0 ? `${pct}%` : slugs.length}</span>
        </Link>
      </li>
    );
  }

  function Row({ id, title, slugs, weight }: { id: string; title: string; slugs: string[]; weight: string }) {
    const expanded = isOpen(id);
    const pct = percentDone(learning, slugs);
    return (
      <button
        type="button"
        onClick={() => toggle(id)}
        aria-expanded={expanded}
        className="flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left text-ink-2 hover:bg-sunk hover:text-ink"
      >
        <ChevronRight className={`size-3.5 shrink-0 text-muted transition-transform ${expanded ? 'rotate-90' : ''}`} aria-hidden />
        <span className={`flex-1 ${weight}`}>{title}</span>
        <span className="tabular text-xs text-muted">{pct > 0 ? `${pct}%` : slugs.length}</span>
      </button>
    );
  }

  return (
    <nav className="flex flex-col gap-6 px-3 py-4 text-sm" aria-label="Điều hướng chính">
      <Suspense fallback={null}>
        <TopicParam onChange={setTopicParam} />
      </Suspense>
      {navGroups.map((group) => (
        <div key={group.title} className="flex flex-col gap-1">
          <div className="eyebrow px-2.5 pb-1">{group.title}</div>
          <ul className="flex flex-col gap-0.5">
            {group.hrefs.map((href) => {
              const item = navItems.find((n) => n.href === href)!;
              const active = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
              const Icon = item.icon;
              if (item.href === '/practice') {
                // Practice có mục con: SQL / Lộ trình Automation. Tự bung khi đang ở trang Practice.
                const navId = 'nav:/practice';
                const expanded = isOpen(navId) || active;
                const current = (learning.resume?.practiceMode as PracticeMode | undefined) === 'automation' ? 'automation' : 'sql';
                const pick = (m: PracticeMode) => {
                  saveResume('practiceMode', m);
                  window.dispatchEvent(new CustomEvent(PRACTICE_MODE_EVENT, { detail: m }));
                };
                return (
                  <li key={item.href}>
                    <div className={`flex items-center rounded-md ${active ? 'bg-accent-soft font-medium text-accent' : 'text-ink-2 hover:bg-sunk hover:text-ink'}`}>
                      <Link href={item.href} className="flex flex-1 items-center gap-2.5 px-2.5 py-2" aria-current={active ? 'page' : undefined}>
                        <Icon className="size-4 shrink-0" aria-hidden />
                        <span className="flex-1">{item.label}</span>
                      </Link>
                      {!active && (
                        <button
                          type="button"
                          onClick={() => toggle(navId)}
                          aria-expanded={expanded}
                          aria-label={expanded ? 'Thu gọn mục Practice' : 'Mở các mục của Practice'}
                          className="grid size-8 shrink-0 place-items-center rounded-md text-muted hover:text-ink"
                        >
                          <ChevronRight className={`size-3.5 transition-transform ${expanded ? 'rotate-90' : ''}`} aria-hidden />
                        </button>
                      )}
                    </div>
                    {expanded && (
                      <ul className={`${SUBLIST} mt-0.5`}>
                        {PRACTICE_MODES.map((m) => {
                          const on = active && current === m.id;
                          return (
                            <li key={m.id}>
                              <Link
                                href="/practice"
                                onClick={() => pick(m.id)}
                                className={`flex items-center rounded-md px-2 py-1.5 leading-snug ${on ? 'bg-accent-soft font-medium text-accent' : 'text-ink-2 hover:bg-sunk hover:text-ink'}`}
                                aria-current={on ? 'true' : undefined}
                              >
                                {m.label}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </li>
                );
              }
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`flex items-center gap-2.5 rounded-md px-2.5 py-2 ${active ? 'bg-accent-soft font-medium text-accent' : 'text-ink-2 hover:bg-sunk hover:text-ink'}`}
                    aria-current={active ? 'page' : undefined}
                  >
                    <Icon className="size-4 shrink-0" aria-hidden />
                    <span className="flex-1">{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}

      <div className="flex flex-col gap-1">
        <div className="eyebrow flex items-center gap-2 px-2.5 pb-1">
          <BrainCircuit className="size-3.5" aria-hidden /> Chủ đề
        </div>
        <ul className="flex flex-col gap-0.5">
          {categories.map((cat) => {
            const catDocs = docsInCategory(cat.id);
            if (!catDocs.length) return null;
            return (
              <li key={cat.id}>
                <Row id={cat.id} title={cat.title} slugs={catDocs.map((d) => d.slug)} weight="font-semibold" />
                {isOpen(cat.id) && (
                  <ul className={SUBLIST}>
                    {domainsInCategory(cat.id).map((dm) => {
                      const dmDocs = docsInDomain(dm.id);
                      if (!dmDocs.length) return null;
                      return (
                        <li key={dm.id}>
                          <Row id={dm.id} title={dm.title} slugs={dmDocs.map((d) => d.slug)} weight="font-medium" />
                          {isOpen(dm.id) && (
                            <ul className={SUBLIST}>
                              {topicsInDomain(dm.id).map((t) => {
                                const tDocs = docsInTopic(t.id);
                                if (!tDocs.length) return null;
                                return <TopicLink key={t.id} id={t.id} title={t.title} slugs={tDocs.map((d) => d.slug)} />;
                              })}
                            </ul>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                )}
              </li>
            );
          })}
          <li>
            <Link
              href="/english"
              className={`flex items-center gap-2 rounded-md px-2.5 py-1.5 ${pathname.startsWith('/english') ? 'bg-accent-soft text-accent' : 'text-ink-2 hover:bg-sunk hover:text-ink'}`}
              aria-current={pathname.startsWith('/english') ? 'page' : undefined}
            >
              <ChevronRight className="size-3.5 shrink-0 text-muted" aria-hidden />
              <span className="flex-1 font-semibold">English</span>
            </Link>
          </li>
        </ul>
      </div>

      <div className="mt-auto flex flex-col gap-0.5 border-t border-line pt-3">
        {admin ? (
          <>
            <Link href="/new" className="flex items-center gap-2.5 rounded-md px-2.5 py-2 text-ink-2 hover:bg-sunk hover:text-ink">
              <Plus className="size-4 shrink-0" aria-hidden />
              <span className="flex-1">Bài viết mới</span>
            </Link>
            <button type="button" onClick={logout} className="flex items-center gap-2.5 rounded-md px-2.5 py-2 text-left text-ink-2 hover:bg-sunk hover:text-ink">
              <LogOut className="size-4 shrink-0" aria-hidden />
              <span className="flex-1">Đăng xuất</span>
            </button>
          </>
        ) : (
          <Link
            href="/admin"
            className={`flex items-center gap-2.5 rounded-md px-2.5 py-2 ${pathname.startsWith('/admin') ? 'bg-accent-soft font-medium text-accent' : 'text-ink-2 hover:bg-sunk hover:text-ink'}`}
          >
            <Lock className="size-4 shrink-0" aria-hidden />
            <span className="flex-1">Admin</span>
          </Link>
        )}
      </div>
    </nav>
  );
}
