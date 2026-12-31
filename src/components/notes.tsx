'use client';

import { Children, isValidElement, useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import Markdown, { defaultUrlTransform } from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { ImagePlus, Pencil, Trash2, X } from 'lucide-react';
import type { Heading } from '@/lib/content';
import { compactNoteImages, compressNoteImage, expandNoteImages, insertNoteImage, NOTE_IMAGE_MD_RE, NOTE_IMAGE_TOKEN_RE, NOTE_QUOTA_MESSAGE } from '@/lib/note-image';
import { deleteNote, saveNote, type Note } from '@/lib/store';
import { cardHover, formatDate, timeAgo } from './ui';

/** Ô soạn tự giãn chiều cao theo nội dung (không thấp hơn min-height của ô). */
function useAutoGrow(ref: React.RefObject<HTMLTextAreaElement | null>, deps: unknown[]) {
  useLayoutEffect(() => {
    const ta = ref.current;
    if (!ta) return;
    ta.style.height = 'auto';
    ta.style.height = `${ta.scrollHeight + ta.offsetHeight - ta.clientHeight}px`;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

const GRID_ROW = 4;
const GRID_GAP = 12;

function NoteGridCell({
  id,
  span,
  column,
  onSpan,
  children,
}: {
  id: string;
  span?: number;
  column: string;
  onSpan: (id: string, span: number) => void;
  children: ReactNode;
}) {
  const inner = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const el = inner.current;
    if (!el) return;
    const measure = () => onSpan(id, Math.ceil((el.offsetHeight + GRID_GAP) / GRID_ROW));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [id, onSpan]);
  return (
    <div className={`min-w-0 ${column}`} style={span ? { gridRowEnd: `span ${span}` } : undefined}>
      <div ref={inner}>{children}</div>
    </div>
  );
}

/**
 * Lưới ghi chú 2 cột: mỗi thẻ cao đúng bằng nội dung và vào cột đang ngắn hơn (bằng nhau thì cột trái),
 * nên không cột nào bị bỏ trống. Mọi thẻ chung một cha nên đổi cột hay lọc/xoá thẻ khác không làm mất nội dung đang sửa.
 */
export function NoteGrid({ children }: { children: ReactNode }) {
  const [spans, setSpans] = useState<Record<string, number>>({});
  const onSpan = useCallback((id: string, span: number) => setSpans((prev) => (prev[id] === span ? prev : { ...prev, [id]: span })), []);
  const heights = [0, 0];
  return (
    <div className="-mb-3 grid grid-flow-row-dense gap-x-3 md:grid-cols-2" style={{ gridAutoRows: GRID_ROW }}>
      {Children.toArray(children).map((child, i) => {
        const id = String((isValidElement(child) && child.key) || i);
        const col = heights[1] < heights[0] ? 1 : 0;
        heights[col] += spans[id] ?? 1;
        return (
          <NoteGridCell key={id} id={id} span={spans[id]} column={col ? 'md:col-start-2' : 'md:col-start-1'} onSpan={onSpan}>
            {child}
          </NoteGridCell>
        );
      })}
    </div>
  );
}

/** Thẻ của note dạng text thuần (câu hỏi, Practice, Ôn tập, trang) ở trang Ghi chú: xem, sửa tại chỗ, xoá. */
export function TextNoteCard({
  label,
  text,
  at,
  meta,
  link,
  onSave,
  onDelete,
}: {
  label: string;
  text: string;
  at: number;
  /** Dòng nguồn đứng trước ngày, vd "Câu hỏi · Tên tài liệu". */
  meta?: string;
  link: ReactNode;
  /** Trả về false khi hết dung lượng lưu trữ. */
  onSave: (text: string) => boolean;
  onDelete: () => void;
}) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState('');
  const [saveError, setSaveError] = useState<string | null>(null);
  const cardRef = useRef<HTMLElement>(null);
  const taRef = useRef<HTMLTextAreaElement>(null);
  const saved = useRef(false);
  const store = useNoteImageStore();
  const img = useNoteImageInsert(() => draft, setDraft, taRef, store);
  useAutoGrow(taRef, [draft, editing]);

  useEffect(() => {
    const ta = taRef.current;
    if (!editing || !ta) return;
    ta.focus({ preventScroll: true });
    ta.setSelectionRange(ta.value.length, ta.value.length);
  }, [editing]);

  // Lưu xong note lên đầu danh sách (mới sửa nhất): cuộn theo để không bị lạc.
  useEffect(() => {
    if (!saved.current) return;
    saved.current = false;
    const t = setTimeout(() => cardRef.current?.scrollIntoView({ block: 'center' }), 50);
    return () => clearTimeout(t);
  }, [at]);

  function open() {
    setDraft(store.compact(text));
    setSaveError(null);
    img.setError(null);
    setEditing(true);
  }

  function save() {
    const v = store.expand(draft).trim();
    if (!v || img.busy) return;
    if (v !== text) {
      if (!onSave(v)) {
        setSaveError(NOTE_QUOTA_MESSAGE);
        return;
      }
      saved.current = true;
    }
    setEditing(false);
  }

  return (
    <article ref={cardRef} className={`flex flex-col gap-2 rounded-xl border bg-surface p-4 ${editing ? 'border-accent' : `border-line ${cardHover}`}`}>
      <p className="break-words text-sm font-medium">{label}</p>
      {editing ? (
        <>
          <textarea
            ref={taRef}
            value={draft}
            aria-label={`Sửa ghi chú: ${label}`}
            onChange={(e) => setDraft(e.target.value)}
            onPaste={img.onPaste}
            onCopy={img.onCopy}
            onCut={img.onCut}
            onDrop={img.onDrop}
            onDragOver={img.onDragOver}
            onKeyDown={(e) => {
              if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                e.preventDefault();
                save();
              } else if (e.key === 'Escape') {
                e.preventDefault();
                setEditing(false);
              }
            }}
            className="min-h-20 w-full resize-none overflow-hidden rounded-lg border border-line bg-bg px-3 py-2 text-sm outline-none focus:border-accent"
          />
          <NoteImageStrip store={store} text={draft} className="text-muted" />
          {(img.error || saveError) && (
            <p role="alert" className="rounded-lg bg-danger-soft px-3 py-2 text-sm text-danger">
              {saveError ?? img.error}
            </p>
          )}
          <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={img.pick}
              disabled={img.busy}
              className="mr-auto inline-flex min-h-10 items-center gap-1 rounded-lg border border-line px-3 py-1.5 text-sm text-ink-2 motion-safe:transition-colors hover:border-accent hover:text-accent disabled:opacity-50"
            >
              <ImagePlus className="size-4" aria-hidden /> {img.busy ? 'Đang nén ảnh…' : 'Chèn ảnh'}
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
            <button type="button" onClick={() => setEditing(false)} title="Huỷ (Esc)" className="min-h-10 rounded-lg px-3 py-1.5 text-sm text-muted motion-safe:transition-colors hover:bg-sunk">
              Huỷ
            </button>
            <button
              type="button"
              onClick={save}
              disabled={!draft.trim() || img.busy}
              title="Lưu (Ctrl+Enter)"
              className="min-h-10 rounded-lg bg-accent px-3.5 py-1.5 text-sm font-semibold text-accent-ink motion-safe:transition hover:opacity-90 disabled:opacity-40"
            >
              Lưu
            </button>
          </div>
        </>
      ) : (
        <>
          <RichNoteText text={text} className="break-words text-sm" />
          <div className="flex items-center gap-3 pt-1 text-xs text-muted">
            <span>
              {meta ? `${meta} · ` : ''}
              {formatDate(at)}
            </span>
            {link}
            <span className="ml-auto flex shrink-0 items-center gap-1">
              <button type="button" aria-label="Sửa ghi chú này" title="Sửa ghi chú này" onClick={open} className="grid size-8 place-items-center rounded text-muted hover:bg-sunk hover:text-accent">
                <Pencil className="size-4" />
              </button>
              <button
                type="button"
                aria-label="Xoá ghi chú này"
                title="Xoá ghi chú này"
                onClick={() => {
                  if (window.confirm('Xoá ghi chú này?')) onDelete();
                }}
                className="grid size-8 place-items-center rounded text-muted hover:bg-sunk hover:text-danger"
              >
                <Trash2 className="size-4" />
              </button>
            </span>
          </div>
        </>
      )}
    </article>
  );
}

export function NoteMarkdown({ body }: { body: string }) {
  return (
    <div className="article text-[0.92rem]">
      <Markdown
        remarkPlugins={[remarkGfm]}
        // Mặc định react-markdown gỡ src dạng data: — chỉ mở đúng ảnh base64
        // đã nén trong ghi chú, mọi URL khác vẫn qua bộ lọc mặc định (chặn javascript:…).
        urlTransform={(url) => (/^data:image\/(png|jpe?g|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(url) ? url : defaultUrlTransform(url))}
        components={{
          // Ảnh trong ghi chú (data URL đã nén): vừa khung thẻ, không tràn ngang.
          img: ({ src, alt }) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={typeof src === 'string' ? src : undefined} alt={alt ?? 'ảnh trong ghi chú'} loading="lazy" className="max-h-[420px] w-auto max-w-full rounded-lg object-contain" />
          ),
        }}
      >
        {body}
      </Markdown>
    </div>
  );
}

/**
 * Render note dạng text thuần (tờ note vàng QA/Practice/Ôn tập/nút nổi):
 * giữ nguyên văn bản, chỉ tách ảnh Markdown `![ảnh](data:...)` ra thành thẻ img.
 */
export function RichNoteText({ text, className }: { text: string; className?: string }) {
  const parts: ReactNode[] = [];
  let last = 0;
  let k = 0;
  for (const m of text.matchAll(NOTE_IMAGE_MD_RE)) {
    const idx = m.index ?? 0;
    if (idx > last) parts.push(<span key={k++} className="whitespace-pre-wrap">{text.slice(last, idx)}</span>);
    parts.push(
      // eslint-disable-next-line @next/next/no-img-element
      <img key={k++} src={m[2]} alt={m[1] || 'ảnh trong ghi chú'} loading="lazy" className="my-1 block max-h-[360px] w-auto max-w-full rounded-lg object-contain" />,
    );
    last = idx + m[0].length;
  }
  if (last < text.length) parts.push(<span key={k++} className="whitespace-pre-wrap">{text.slice(last)}</span>);
  return <div className={className}>{parts}</div>;
}

/**
 * Kho ảnh của một ô soạn ghi chú: trong ô soạn mỗi ảnh chỉ là nhãn ngắn `![ảnh N]`
 * thay vì chuỗi base64 dài. compact() khi nạp nội dung vào ô soạn, expand() khi lưu / xem trước.
 */
export function useNoteImageStore() {
  const map = useRef(new Map<string, string>()).current;
  return {
    map,
    compact: (text: string) => compactNoteImages(text, map),
    expand: (text: string) => expandNoteImages(text, map),
    /** Ảnh đang có trong nội dung ô soạn (theo thứ tự xuất hiện) — để hiện ảnh thu nhỏ. */
    inText: (text: string) =>
      [...new Set([...text.matchAll(NOTE_IMAGE_TOKEN_RE)].map((m) => m[1]))].flatMap((label) => {
        const src = map.get(label);
        return src ? [{ label, src }] : [];
      }),
  };
}
export type NoteImageStore = ReturnType<typeof useNoteImageStore>;

/** Ảnh thu nhỏ của các nhãn `![ảnh N]` đang có trong ô soạn. */
export function NoteImageStrip({ store, text, className = '' }: { store: NoteImageStore; text: string; className?: string }) {
  const list = store.inText(text);
  if (!list.length) return null;
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`} aria-label="Ảnh trong ghi chú">
      {list.map(({ label, src }) => (
        <li key={label} className="flex flex-col items-center gap-0.5 text-[11px] opacity-80">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt={label} className="h-16 w-auto max-w-[120px] rounded border border-black/10 object-cover" />
          <span>{label}</span>
        </li>
      ))}
    </ul>
  );
}

/**
 * Logic chèn ảnh dùng chung cho các ô soạn ghi chú: chọn file, dán (paste),
 * kéo-thả. Ảnh được nén rồi chèn dạng nhãn `![ảnh N]` tại vị trí con trỏ.
 * Copy/cut trong ô soạn chép ảnh thật (Markdown đầy đủ) để dán sang ghi chú khác vẫn còn ảnh.
 */
export function useNoteImageInsert(
  getText: () => string,
  setText: (t: string) => void,
  taRef: React.RefObject<HTMLTextAreaElement | null>,
  store: NoteImageStore,
) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  async function insertFiles(files: FileList | File[]) {
    const images = [...files].filter((f) => f.type.startsWith('image/'));
    if (!images.length) {
      if ([...files].length) setError('File này không phải ảnh. Chỉ chèn được ảnh (PNG, JPG, WebP, GIF…).');
      return;
    }
    setBusy(true);
    setError(null);
    try {
      let text = getText();
      const ta = taRef.current;
      let start = ta?.selectionStart ?? text.length;
      let end = ta?.selectionEnd ?? text.length;
      for (const file of images) {
        const img = await compressNoteImage(file);
        const token = store.compact(`![ảnh](${img.dataUrl})`);
        const r = insertNoteImage(text, start, end, img.dataUrl, token);
        text = r.text;
        start = end = r.cursor;
      }
      setText(text);
      requestAnimationFrame(() => {
        const el = taRef.current;
        if (el) {
          el.focus();
          el.setSelectionRange(start, start);
        }
      });
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Không chèn được ảnh. Hãy thử ảnh khác.');
    } finally {
      setBusy(false);
    }
  }

  return {
    busy,
    error,
    setError,
    fileRef,
    insertFiles,
    pick: () => fileRef.current?.click(),
    onPaste: (e: React.ClipboardEvent<HTMLTextAreaElement>) => {
      const cd = e.clipboardData;
      const fromFiles = [...(cd?.files ?? [])].filter((f) => f.type.startsWith('image/'));
      const files = fromFiles.length
        ? fromFiles
        : [...(cd?.items ?? [])].filter((i) => i.kind === 'file' && i.type.startsWith('image/')).flatMap((i) => i.getAsFile() ?? []);
      if (files.length) {
        e.preventDefault();
        void insertFiles(files);
        return;
      }
      // Dán chữ có ảnh (copy từ ghi chú khác): đổi ảnh thành nhãn ngắn.
      const plain = cd?.getData('text/plain') ?? '';
      if (plain.search(NOTE_IMAGE_MD_RE) < 0) return;
      e.preventDefault();
      const ta = e.currentTarget;
      const t = getText();
      const ins = store.compact(plain);
      const at = ta.selectionStart + ins.length;
      setText(t.slice(0, ta.selectionStart) + ins + t.slice(ta.selectionEnd));
      requestAnimationFrame(() => taRef.current?.setSelectionRange(at, at));
    },
    onCopy: (e: React.ClipboardEvent<HTMLTextAreaElement>) => {
      const ta = e.currentTarget;
      const sel = ta.value.slice(ta.selectionStart, ta.selectionEnd);
      if (sel.search(NOTE_IMAGE_TOKEN_RE) < 0) return;
      e.preventDefault();
      e.clipboardData.setData('text/plain', store.expand(sel));
    },
    onCut: (e: React.ClipboardEvent<HTMLTextAreaElement>) => {
      const ta = e.currentTarget;
      const { selectionStart: a, selectionEnd: b } = ta;
      const sel = ta.value.slice(a, b);
      if (sel.search(NOTE_IMAGE_TOKEN_RE) < 0) return;
      e.preventDefault();
      e.clipboardData.setData('text/plain', store.expand(sel));
      setText(ta.value.slice(0, a) + ta.value.slice(b));
      requestAnimationFrame(() => taRef.current?.setSelectionRange(a, a));
    },
    onDrop: (e: React.DragEvent) => {
      const files = [...(e.dataTransfer?.files ?? [])];
      if (files.length) {
        e.preventDefault();
        void insertFiles(files);
      }
    },
    onDragOver: (e: React.DragEvent) => {
      if ([...(e.dataTransfer?.types ?? [])].includes('Files')) e.preventDefault();
    },
  };
}

interface EditorProps {
  /** '' = ghi chú tự do tạo ở trang Ghi chú, không gắn với bài nào. */
  docSlug: string;
  headings: Heading[];
  initial?: Note;
  defaultSection?: string | null;
  onDone: () => void;
  /** Có nút Huỷ khi tạo mới (trang Ghi chú); panel đọc bài thì không cần. */
  onCancel?: () => void;
}

export function NoteEditor({ docSlug, headings, initial, defaultSection = null, onDone, onCancel }: EditorProps) {
  const standalone = docSlug === '';
  const [section, setSection] = useState<string>(initial?.sectionId ?? defaultSection ?? '');
  const store = useNoteImageStore();
  const [body, setBody] = useState(() => store.compact(initial?.body ?? ''));
  const [tab, setTab] = useState<'write' | 'preview'>('write');
  const [saveError, setSaveError] = useState<string | null>(null);
  const idBase = initial?.id ?? 'new';
  const taRef = useRef<HTMLTextAreaElement>(null);
  const img = useNoteImageInsert(() => body, (t) => { setBody(t); setTab('write'); }, taRef, store);

  useAutoGrow(taRef, [body, tab]);

  useEffect(() => {
    if (!initial) setSection(defaultSection ?? '');
  }, [defaultSection, initial]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!body.trim() || img.busy) return;
    const h = headings.find((x) => x.id === section);
    const ok = saveNote({ id: initial?.id, docSlug, sectionId: standalone ? null : (h?.id ?? null), sectionTitle: standalone ? null : (h?.text ?? null), body: store.expand(body).trim() });
    if (!ok) {
      setSaveError(NOTE_QUOTA_MESSAGE);
      return;
    }
    setSaveError(null);
    if (!initial) setBody('');
    onDone();
  };

  return (
    <form onSubmit={submit} onDrop={img.onDrop} onDragOver={img.onDragOver} className="flex flex-col gap-2 rounded-xl border border-line bg-surface p-3.5">
      {!standalone && (
        <>
          <label htmlFor={`note-section-${idBase}`} className="sr-only">
            Mục
          </label>
          <select
            id={`note-section-${idBase}`}
            value={section}
            onChange={(e) => setSection(e.target.value)}
            className="h-10 rounded-lg border border-line bg-bg px-2.5 text-sm outline-none focus:border-accent"
          >
            <option value="">Cả bài</option>
            {headings.map((h) => (
              <option key={h.id} value={h.id}>
                {h.depth > 2 ? '  · ' : ''}
                {h.text}
              </option>
            ))}
          </select>
        </>
      )}
      <div className="flex flex-wrap items-center gap-1 text-xs" role="tablist">
        {(['write', 'preview'] as const).map((t) => (
          <button
            key={t}
            type="button"
            role="tab"
            aria-selected={tab === t}
            onClick={() => setTab(t)}
            className={`rounded px-2 py-1 ${tab === t ? 'bg-accent-soft text-accent' : 'text-muted hover:bg-sunk'}`}
          >
            {t === 'write' ? 'Viết' : 'Xem trước'}
          </button>
        ))}
        <button
          type="button"
          onClick={img.pick}
          disabled={img.busy}
          className="inline-flex min-h-8 items-center gap-1 rounded-lg border border-line px-2.5 py-1 font-medium text-ink-2 motion-safe:transition-colors hover:border-accent hover:text-accent disabled:opacity-50"
        >
          <ImagePlus className="size-3.5" aria-hidden /> {img.busy ? 'Đang nén ảnh…' : 'Chèn ảnh'}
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
        <span className="ml-auto self-center text-muted">Markdown · dán/kéo-thả ảnh vào đây</span>
      </div>
      {tab === 'write' ? (
        <textarea
          ref={taRef}
          id={`note-body-${idBase}`}
          value={body}
          onChange={(e) => setBody(e.target.value)}
          onPaste={img.onPaste}
          onCopy={img.onCopy}
          onCut={img.onCut}
          rows={6}
          autoFocus={standalone && !initial}
          placeholder={standalone ? 'Ghi chú của bạn… (**đậm**, `code`, - danh sách, chèn ảnh bằng nút trên hoặc dán ảnh vào đây)' : 'Ghi chú của bạn… (**đậm**, `code`, - danh sách)'}
          className="min-h-32 resize-none overflow-hidden rounded-lg border border-line bg-bg px-3 py-2 font-mono text-sm outline-none focus:border-accent"
          onKeyDown={(e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') submit(e);
          }}
        />
      ) : (
        <div className="min-h-32 rounded-lg border border-line bg-bg px-3 py-2">{body.trim() ? <NoteMarkdown body={store.expand(body)} /> : <span className="text-sm text-muted">Chưa có nội dung.</span>}</div>
      )}
      {tab === 'write' && <NoteImageStrip store={store} text={body} className="text-muted" />}
      {(img.error || saveError) && (
        <p role="alert" className="rounded-lg bg-danger-soft px-3 py-2 text-sm text-danger">
          {saveError ?? img.error}
        </p>
      )}
      <div className="flex justify-end gap-2">
        {(initial || onCancel) && (
          <button type="button" onClick={onCancel ?? onDone} className="min-h-10 rounded-lg px-3 py-1.5 text-sm text-muted motion-safe:transition-colors hover:bg-sunk">
            Huỷ
          </button>
        )}
        <button type="submit" disabled={!body.trim() || img.busy} className="min-h-10 rounded-lg bg-accent px-3.5 py-1.5 text-sm font-semibold text-accent-ink motion-safe:transition hover:opacity-90 disabled:opacity-40">
          {initial ? 'Lưu' : 'Thêm ghi chú'}
        </button>
      </div>
    </form>
  );
}

export function NoteCard({ note, headings, showDoc }: { note: Note; headings: Heading[]; showDoc?: React.ReactNode }) {
  const [editing, setEditing] = useState(false);
  const [confirming, setConfirming] = useState(false);
  if (editing) return <NoteEditor docSlug={note.docSlug} headings={headings} initial={note} onDone={() => setEditing(false)} />;
  return (
    <article className="flex flex-col gap-2 rounded-xl border border-line bg-surface p-3.5">
      <header className="flex items-start gap-2 text-xs text-muted">
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          {showDoc}
          <span className="break-words">{note.docSlug === '' ? 'Ghi chú tự do' : (note.sectionTitle ?? 'Cả bài')}</span>
        </div>
        <span className="shrink-0">{timeAgo(note.updatedAt)}</span>
      </header>
      <NoteMarkdown body={note.body} />
      <footer className="mt-auto flex justify-end gap-1">
        {confirming ? (
          <>
            <span className="mr-auto self-center text-xs text-danger">Xoá ghi chú này?</span>
            <button type="button" onClick={() => setConfirming(false)} className="rounded px-2 py-1 text-xs text-muted hover:bg-sunk">
              Không
            </button>
            <button type="button" onClick={() => deleteNote(note.id)} className="rounded bg-danger-soft px-2 py-1 text-xs font-medium text-danger">
              Xoá
            </button>
          </>
        ) : (
          <>
            <button type="button" onClick={() => setEditing(true)} className="grid size-7 place-items-center rounded text-muted hover:bg-sunk" aria-label="Sửa ghi chú">
              <Pencil className="size-3.5" />
            </button>
            <button type="button" onClick={() => setConfirming(true)} className="grid size-7 place-items-center rounded text-muted hover:bg-sunk hover:text-danger" aria-label="Xoá ghi chú">
              <Trash2 className="size-3.5" />
            </button>
          </>
        )}
      </footer>
    </article>
  );
}

export function NotesPanel({
  open,
  onClose,
  docSlug,
  headings,
  notes,
  activeSection,
}: {
  open: boolean;
  onClose: () => void;
  docSlug: string;
  headings: Heading[];
  notes: Note[];
  activeSection: string | null;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-40">
      <div className="absolute inset-0 bg-transparent" onClick={onClose} />
      <aside
        role="dialog"
        aria-label="Ghi chú của bài"
        className="absolute inset-y-0 right-0 flex w-[min(28rem,100vw)] flex-col border-l border-line bg-bg pt-[env(safe-area-inset-top,0px)] pb-[env(safe-area-inset-bottom,0px)] shadow-pop"
      >
        <div className="flex h-14 items-center justify-between border-b border-line px-4">
          <h2 className="font-display font-semibold">Ghi chú ({notes.length})</h2>
          <button type="button" onClick={onClose} className="grid size-10 place-items-center rounded-lg text-muted motion-safe:transition-colors hover:bg-sunk" aria-label="Đóng">
            <X className="size-5" />
          </button>
        </div>
        <div className="flex flex-1 flex-col gap-3 overflow-y-auto p-4">
          <NoteEditor docSlug={docSlug} headings={headings} defaultSection={activeSection} onDone={() => {}} />
          {notes.map((n) => (
            <NoteCard key={n.id} note={n} headings={headings} />
          ))}
        </div>
      </aside>
    </div>
  );
}
