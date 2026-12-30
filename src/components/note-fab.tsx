'use client';

import { usePathname } from 'next/navigation';
import { useRef, useState } from 'react';
import { Pencil } from 'lucide-react';
import { deleteItemNote, moveItemNote, saveItemNote, useLearning } from '@/lib/store';
import { ItemNote } from './sticky-note';

const PAGE_NAMES: Record<string, string> = {
  '/': 'Trang chủ',
  '/library': 'Thư viện',
  '/roadmaps': 'Lộ trình',
  '/bookmarks': 'Bookmark',
  '/backup': 'Sao lưu',
  '/flashcards': 'Flashcards',
  '/quiz': 'Quiz',
  '/interview': 'Luyện trả lời',
  '/practice': 'Practice',
  '/english': 'Ôn tập',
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
  // Vị trí người dùng kéo note tới khi note chưa được lưu lần đầu — áp vào ngay lúc lưu.
  const pendingPos = useRef<{ x: number; y: number } | null>(null);
  if (pathname === '/notes') return null;
  // Ở trang Lộ trình, hành động chính là bắt đầu/tiếp tục học: nút tạo note lùi thành thứ cấp.
  const secondary = pathname === '/roadmaps' || pathname.startsWith('/roadmaps/');
  const key = `page:${pathname}`;
  // Ở trang Ôn tập/Practice, note gắn với đúng tab/mục/thẻ (hoặc bài) đang xem
  // nhờ ngữ cảnh trang đó ghi vào resume; trang khác giữ nhãn theo trang.
  const ctx =
    pathname === '/english'
      ? (s.resume?.englishCtx as { label?: string; href?: string } | undefined)
      : pathname === '/practice'
        ? (s.resume?.practiceCtx as { label?: string; href?: string } | undefined)
        : undefined;
  const label = ctx?.label ?? pageLabel(pathname);
  const href = ctx?.href ?? pathname;
  const note = s.itemNotes?.[key];
  return (
    <>
      {open && (
        <ItemNote
          panel
          note={note}
          onSave={(t) => {
            const ok = saveItemNote(key, label, t, href);
            if (ok && pendingPos.current) {
              moveItemNote(key, pendingPos.current.x, pendingPos.current.y);
              pendingPos.current = null;
            }
            return ok;
          }}
          onMove={(x, y) => {
            if (note) moveItemNote(key, x, y);
            else pendingPos.current = { x, y };
          }}
          onDelete={() => {
            deleteItemNote(key);
            setOpen(false);
          }}
          onClose={() => setOpen(false)}
          createLabel="Tạo note"
          title={label}
          placeholder="Ghi nhanh điều cần nhớ ở trang này…"
        />
      )}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label="Tạo note tại trang này"
        className={`fixed bottom-5 right-4 z-50 inline-flex items-center gap-2 rounded-full text-sm motion-safe:transition sm:right-5 ${
          secondary
            ? 'border border-line bg-surface px-3.5 py-2 font-medium text-ink-2 shadow-pop hover:border-accent hover:text-ink'
            : 'border border-accent bg-accent px-4 py-2.5 font-semibold text-accent-ink shadow-[0_10px_24px_rgba(0,0,0,0.3)] transition-opacity hover:opacity-90'
        }`}
      >
        <Pencil className="size-4" aria-hidden /> Tạo note
      </button>
    </>
  );
}
