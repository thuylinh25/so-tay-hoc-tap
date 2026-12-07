'use client';

import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Pencil } from 'lucide-react';
import { deleteItemNote, saveItemNote, useLearning } from '@/lib/store';
import { ItemNote } from './sticky-note';

const PAGE_NAMES: Record<string, string> = {
  '/': 'Trang chủ',
  '/library': 'Thư viện',
  '/roadmaps': 'Lộ trình',
  '/bookmarks': 'Bookmark',
  '/flashcards': 'Flashcards',
  '/quiz': 'Quiz',
  '/interview': 'QA',
  '/practice': 'Practice',
  '/english': 'English',
};

function pageLabel(pathname: string): string {
  if (PAGE_NAMES[pathname]) return `Tại trang ${PAGE_NAMES[pathname]}`;
  if (pathname.startsWith('/learn/')) return 'Tại trang đọc tài liệu';
  return `Tại trang ${pathname}`;
}

/**
 * Nút nổi “Tạo note” ở góc phải dưới, xuất hiện ở mọi trang (trừ trang Ghi chú):
 * ghi nhanh một note gắn với trang hiện tại; note được gom về trang Ghi chú,
 * mục “Ghi chú tại các trang khác”. Mỗi trang một note (mở lại là thấy note cũ).
 */
export function NoteFab() {
  const pathname = usePathname();
  const s = useLearning();
  const [open, setOpen] = useState(false);
  if (pathname === '/notes') return null;
  const key = `page:${pathname}`;
  const label = pageLabel(pathname);
  const note = s.itemNotes?.[key];
  return (
    <>
      {open && (
        <div className="fixed bottom-24 right-4 z-50 w-[330px] max-w-[calc(100vw-2rem)] sm:right-5">
          <ItemNote
            panel
            note={note}
            onSave={(t) => saveItemNote(key, label, t)}
            onDelete={() => {
              deleteItemNote(key);
              setOpen(false);
            }}
            onClose={() => setOpen(false)}
            createLabel="Tạo note"
            title={label}
            placeholder="Ghi nhanh điều cần nhớ ở trang này…"
          />
        </div>
      )}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label="Tạo note tại trang này"
        className="fixed bottom-5 right-4 z-50 inline-flex items-center gap-2 rounded-full border border-accent bg-accent px-4 py-2.5 text-sm font-semibold text-accent-ink shadow-[0_10px_24px_rgba(0,0,0,0.3)] transition-opacity hover:opacity-90 sm:right-5"
      >
        <Pencil className="size-4" aria-hidden /> Tạo note
      </button>
    </>
  );
}
