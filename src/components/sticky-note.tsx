'use client';

import { useEffect, useRef, useState, type ReactNode, type PointerEvent as ReactPointerEvent } from 'react';
import { ImagePlus, Plus, X } from 'lucide-react';
import { NOTE_QUOTA_MESSAGE } from '@/lib/note-image';
import { NoteImageStrip, RichNoteText, useNoteImageInsert, useNoteImageStore } from './notes';
import { timeAgo } from './ui';

/** Dữ liệu tối thiểu của một tờ note vàng (dùng chung cho QaNote và ItemNote). */
export interface StickyNoteData {
  text: string;
  at: number;
  x?: number;
  y?: number;
}

interface ItemNoteProps {
  note: StickyNoteData | undefined;
  /** Trả về false khi hết dung lượng lưu trữ: tờ note giữ nguyên nội dung đang soạn và báo lỗi. */
  onSave: (text: string) => boolean | void;
  onDelete: () => void;
  /** Nhận vị trí mới mỗi khi kéo thả note xong; bỏ qua = note không kéo đi được. */
  onMove?: (x: number, y: number) => void;
  /** Nhãn nút tạo note, vd “Tạo note cho bài này”. */
  createLabel: string;
  /** Dòng ngữ cảnh trên tờ note ở chế độ xem, vd “Bài 2 — 10 bài hát dài nhất”. */
  title?: string;
  placeholder?: string;
  /** Chế độ panel (nút nổi): luôn hiện tờ note, không có nút tạo, có nút đóng. */
  panel?: boolean;
  onClose?: () => void;
}

/**
 * Tờ note vàng dùng chung cho mọi trang (Practice, English, Flashcards, Quiz, nút nổi theo trang):
 * mặc định chỉ hiện nút tạo note nhỏ gọn; bấm vào mới mở tờ note. Tờ note kéo đi được bằng thanh
 * tiêu đề tới bất cứ đâu trên màn hình, vị trí kéo được lưu qua onMove. Giao diện đồng nhất với note của QA.
 */
export function ItemNote({ note, onSave, onDelete, onMove, createLabel, title, placeholder, panel, onClose }: ItemNoteProps) {
  const [editing, setEditing] = useState(() => Boolean(panel && !note));
  const [text, setText] = useState('');
  const [saveError, setSaveError] = useState<string | null>(null);
  const taRef = useRef<HTMLTextAreaElement>(null);
  const store = useNoteImageStore();
  const img = useNoteImageInsert(() => text, setText, taRef, store);
  const sheetRef = useRef<HTMLDivElement>(null);
  const stored = note?.x != null && note?.y != null ? { x: note.x, y: note.y } : null;
  const [drag, setDrag] = useState<{ x: number; y: number } | null>(null);
  const [dropped, setDropped] = useState<{ x: number; y: number } | null>(null);
  const dragOff = useRef<{ dx: number; dy: number } | null>(null);
  // Lần nhấn chuột đang chờ trên thanh tiêu đề: chỉ thành kéo thật khi di chuột quá
  // ngưỡng — một cú bấm thường (hay quệt chuột vô tình) không được dời note đi.
  const pendingDrag = useRef<{ dx: number; dy: number; sx: number; sy: number } | null>(null);
  const pos = drag ?? dropped ?? stored;
  // Note thường: kéo được ở chế độ xem. Note panel (nút nổi): kéo được cả khi đang soạn,
  // kể cả note chưa lưu — cha (NoteFab) giữ tạm vị trí và áp vào ngay khi lưu.
  const canDrag = Boolean(onMove && (panel || (note && !editing)));

  // Đổi sang note khác (vd nút nổi khi chuyển trang) thì bỏ vị trí thả tạm,
  // dùng vị trí đã lưu của note mới.
  useEffect(() => {
    setDropped(null);
  }, [note?.at]);

  function handleDown(e: ReactPointerEvent<HTMLDivElement>) {
    if (!canDrag) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if ((e.target as HTMLElement).closest('button')) return;
    const el = sheetRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    pendingDrag.current = { dx: e.clientX - r.left, dy: e.clientY - r.top, sx: e.clientX, sy: e.clientY };
    e.currentTarget.setPointerCapture(e.pointerId);
  }

  function handleMove(e: ReactPointerEvent<HTMLDivElement>) {
    const d = dragOff.current;
    if (!d) {
      // Chưa qua ngưỡng 6px thì chưa coi là kéo — note đứng yên.
      const p = pendingDrag.current;
      if (!p || Math.hypot(e.clientX - p.sx, e.clientY - p.sy) < 6) return;
      dragOff.current = { dx: p.dx, dy: p.dy };
      pendingDrag.current = null;
    }
    const off = dragOff.current!;
    const w = sheetRef.current?.offsetWidth ?? 300;
    setDrag({
      x: Math.min(Math.max(e.clientX - off.dx, -w + 90), window.innerWidth - 70),
      y: Math.min(Math.max(e.clientY - off.dy, 0), window.innerHeight - 44),
    });
  }

  function handleUp() {
    if (dragOff.current && drag) {
      const p = { x: Math.round(drag.x), y: Math.round(drag.y) };
      setDropped(p);
      onMove?.(p.x, p.y);
    }
    dragOff.current = null;
    pendingDrag.current = null;
    setDrag(null);
  }

  // Ô nhập tự giãn chiều cao theo nội dung đang gõ.
  useEffect(() => {
    const ta = taRef.current;
    if (ta) {
      ta.style.height = 'auto';
      ta.style.height = `${ta.scrollHeight}px`;
    }
  }, [text, editing]);

  // Mở soạn thì đặt con trỏ ở cuối nội dung để gõ tiếp ngay.
  useEffect(() => {
    const ta = taRef.current;
    if (editing && ta) {
      ta.focus();
      ta.setSelectionRange(ta.value.length, ta.value.length);
    }
  }, [editing]);

  function cancel() {
    setEditing(false);
    setSaveError(null);
    if (panel && !note) onClose?.();
  }

  function openEditor() {
    setText(store.compact(note?.text ?? ''));
    setEditing(true);
  }

  function save() {
    const v = store.expand(text).trim();
    if (v) {
      if (onSave(v) === false) {
        setSaveError(NOTE_QUOTA_MESSAGE);
        return;
      }
    } else if (note) onDelete();
    setSaveError(null);
    setEditing(false);
  }

  function remove() {
    if (window.confirm('Xoá note này?')) {
      onDelete();
      onClose?.();
    }
  }

  const ghostBtn =
    'rounded-lg border-[1.5px] border-[#c2b34a] px-4 py-2 text-sm font-semibold text-[#8a7a1e] transition-colors hover:bg-[#45400d]/5';
  const darkBtn =
    'rounded-lg bg-[#45400d] px-4 py-2 text-sm font-bold text-[#faf3a1] transition-opacity hover:opacity-90 disabled:opacity-40';

  let content: ReactNode;
  if (panel || editing || note) {
    content = (
      <div ref={sheetRef} className="relative max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-[10px] bg-gradient-to-b from-[#faf3a1] via-[#f7ef97] to-[#f3ea8a] px-6 pb-5 pt-8 text-[#45400d] shadow-[0_18px_40px_rgba(0,0,0,0.45)]">
        <span
          aria-hidden
          className="absolute right-0 top-0"
          style={{ width: 0, height: 0, borderStyle: 'solid', borderWidth: '0 28px 28px 0', borderColor: 'transparent var(--bg) transparent transparent' }}
        />
        <span
          aria-hidden
          className="absolute right-0 top-0"
          style={{
            width: 0,
            height: 0,
            borderStyle: 'solid',
            borderWidth: '28px 0 0 28px',
            borderColor: 'transparent transparent transparent #e9df74',
            filter: 'drop-shadow(-2px 2px 2px rgba(0,0,0,0.18))',
          }}
        />
        <span aria-hidden className="absolute -top-3 left-5 -rotate-12 text-[20px]" style={{ filter: 'drop-shadow(2px 3px 2px rgba(0,0,0,0.3))' }}>
          📌
        </span>
        <div
          className={`mb-3 flex items-center justify-between gap-2 pl-8 text-xs font-bold tracking-wide text-[#8a7a1e] ${canDrag ? 'cursor-grab touch-none select-none active:cursor-grabbing' : ''}`}
          title={canDrag ? 'Kéo để di chuyển note' : undefined}
          onPointerDown={handleDown}
          onPointerMove={handleMove}
          onPointerUp={handleUp}
          onPointerCancel={handleUp}
        >
          <span className="min-w-0 truncate">{editing ? (note ? 'SỬA GHI CHÚ' : 'GHI CHÚ MỚI') : (title ?? 'GHI CHÚ CỦA BẠN')}</span>
          <span className="flex shrink-0 items-center gap-2">
            {note && !editing && <span>{timeAgo(note.at)}</span>}
            {onClose && (
              <button type="button" onClick={onClose} aria-label="Đóng note" className="grid size-6 place-items-center rounded-full hover:bg-[#45400d]/10">
                <X className="size-4" aria-hidden />
              </button>
            )}
          </span>
        </div>
        {editing ? (
          <>
            <textarea
              ref={taRef}
              value={text}
              onChange={(e) => setText(e.target.value)}
              onPaste={img.onPaste}
              onCopy={img.onCopy}
              onCut={img.onCut}
              onDrop={img.onDrop}
              onDragOver={img.onDragOver}
              onKeyDown={(e) => {
                if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                  e.preventDefault();
                  if (text.trim() || note) save();
                } else if (e.key === 'Escape') {
                  e.preventDefault();
                  cancel();
                }
              }}
              rows={2}
              placeholder={placeholder ?? 'Ghi lại kiến thức cần nhớ…'}
              className="min-h-16 w-full resize-none overflow-hidden bg-transparent text-[15px] leading-[1.65] outline-none placeholder:text-[#a08c2e]"
            />
            <NoteImageStrip store={store} text={text} className="mt-3" />
            {(img.error || saveError) && (
              <p role="alert" className="mt-3 rounded-lg bg-[#45400d]/10 px-3 py-2 text-[13px] font-medium">
                {saveError ?? img.error}
              </p>
            )}
            <div className="mt-4 flex flex-wrap justify-end gap-2">
              <button type="button" onClick={img.pick} disabled={img.busy} className={`${ghostBtn} mr-auto inline-flex items-center gap-1.5 disabled:opacity-50`}>
                <ImagePlus className="size-4" aria-hidden /> {img.busy ? 'Đang nén…' : 'Chèn ảnh'}
              </button>
              <input
                ref={img.fileRef}
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                aria-label="Chọn ảnh để chèn vào ghi chú"
                onChange={(e) => {
                  if (e.target.files?.length) void img.insertFiles(e.target.files);
                  e.target.value = '';
                }}
              />
              <button type="button" onClick={cancel} className={ghostBtn} title="Huỷ (Esc)">
                Huỷ
              </button>
              <button type="button" onClick={save} disabled={(!text.trim() && !note) || img.busy} className={darkBtn} title="Lưu (Ctrl+Enter)">
                Lưu note
              </button>
            </div>
          </>
        ) : (
          <>
            {/* Bấm thẳng vào nội dung là sửa ngay tại chỗ. */}
            <div
              role="button"
              tabIndex={0}
              title="Bấm để sửa ghi chú"
              onClick={openEditor}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  openEditor();
                }
              }}
              className="-mx-2 cursor-text rounded-md px-2 py-1 transition-colors hover:bg-[#45400d]/5 focus-visible:bg-[#45400d]/5 focus-visible:outline-none"
            >
              <RichNoteText text={note!.text} className="text-[15px] leading-[1.65]" />
            </div>
            <div className="mt-4 flex justify-end gap-2">
              <button type="button" onClick={remove} className={ghostBtn}>
                Xoá
              </button>
              <button type="button" onClick={openEditor} className={darkBtn}>
                Sửa note
              </button>
            </div>
          </>
        )}
      </div>
    );
  } else {
    content = (
      <button
        type="button"
        onClick={openEditor}
        className="inline-flex min-h-10 items-center gap-1.5 self-start rounded-lg border border-line bg-surface px-3.5 py-2 text-sm font-medium motion-safe:transition-colors hover:border-accent hover:text-accent"
      >
        <Plus className="size-4" aria-hidden /> {createLabel}
      </button>
    );
  }

  if (panel) {
    // Panel của nút nổi tự định vị: mặc định neo góc phải dưới (trên nút Tạo note);
    // đã kéo đi thì nổi tự do tại vị trí thả, kẹp trong màn hình để khung to
    // không tràn ra ngoài (vị trí lưu từ khung nhỏ cũ vẫn dùng được).
    return (
      <div
        className="fixed z-50 w-[min(24rem,92vw)]"
        style={
          pos
            ? { left: `min(${pos.x}px, calc(100vw - min(24rem, 92vw) - 8px))`, top: `max(8px, min(${pos.y}px, calc(100dvh - 26rem)))` }
            : { right: '1rem', bottom: '6rem' }
        }
      >
        {content}
      </div>
    );
  }
  // Note đã được kéo đi: nổi tự do tại vị trí đã lưu, kẹp trong màn hình.
  if (pos) {
    return (
      <div
        className="fixed z-50 w-[min(24rem,92vw)]"
        style={{ left: `min(${pos.x}px, calc(100vw - min(24rem, 92vw) - 8px))`, top: `max(8px, min(${pos.y}px, calc(100dvh - 26rem)))` }}
      >
        {content}
      </div>
    );
  }
  return content;
}
