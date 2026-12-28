'use client';

import { useLayoutEffect, useRef } from 'react';
import { useLearning } from '@/lib/store';

/** Chữ thường + `code` trong backtick. */
export function InlineCode({ text }: { text: string }) {
  return (
    <>
      {text.split('`').map((part, i) =>
        i % 2 === 1 ? (
          <code key={i} className="rounded bg-bg px-1.5 py-0.5 font-mono text-[0.85em] text-accent">
            {part}
          </code>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}

/**
 * Tách đề thành [câu hỏi, câu "Kết quả …", phần còn lại]. Câu "Kết quả" kết thúc ở dấu chấm đầu tiên
 * nằm ngoài ngoặc đơn và ngoài backtick, theo sau là khoảng trắng + chữ hoa (hoặc hết chuỗi).
 */
export function splitPrompt(text: string): { question: string; result: string | null; after: string } {
  const start = text.search(/(^|\s)Kết quả[ :]/);
  if (start < 0) return { question: text, result: null, after: '' };
  const from = text[start] === 'K' ? start : start + 1;
  let depth = 0;
  let inCode = false;
  let end = text.length;
  for (let i = from; i < text.length; i++) {
    const ch = text[i];
    if (ch === '`') inCode = !inCode;
    else if (!inCode && ch === '(') depth++;
    else if (!inCode && ch === ')') depth = Math.max(0, depth - 1);
    else if (!inCode && depth === 0 && ch === '.' && (i === text.length - 1 || /^\s+\p{Lu}/u.test(text.slice(i + 1, i + 4)))) {
      end = i + 1;
      break;
    }
  }
  return {
    question: text.slice(0, from).trim(),
    result: text.slice(from + 'Kết quả'.length, end).replace(/^[\s:]+/, '').trim(),
    after: text.slice(end).trim(),
  };
}

export function PromptText({ text }: { text: string }) {
  const { question, result, after } = splitPrompt(text);
  return (
    <div className="flex flex-col gap-3 leading-relaxed text-ink-2">
      {question && (
        <p className="text-ink">
          <InlineCode text={question} />
        </p>
      )}
      {result && (
        <div className="rounded-lg border border-line bg-bg px-3.5 py-2.5 text-sm">
          <span className="eyebrow mb-1 block">Kết quả cần có</span>
          <InlineCode text={result.charAt(0).toUpperCase() + result.slice(1)} />
        </div>
      )}
      {after && (
        <p>
          <InlineCode text={after} />
        </p>
      )}
    </div>
  );
}

export function ExerciseTiles({
  exercises,
  current,
  doneIds,
  onJump,
}: {
  exercises: { id: string; title: string }[];
  current: number;
  doneIds: Set<string>;
  onJump: (i: number) => void;
}) {
  const s = useLearning();
  const skippedIds = new Set(exercises.filter((e) => !doneIds.has(e.id) && s.practice?.[e.id]?.skipped).map((e) => e.id));
  return (
    <div className="flex flex-col gap-3">
      <div className="grid grid-cols-6 gap-1.5 min-[1350px]:grid-cols-5">
        {exercises.map((ex, i) => {
          const done = doneIds.has(ex.id);
          const skipped = skippedIds.has(ex.id);
          const cur = i === current;
          return (
            <button
              key={ex.id}
              type="button"
              onClick={() => onJump(i)}
              aria-label={`Bài ${i + 1}: ${ex.title}${done ? ' (đã làm đúng)' : skipped ? ' (đã bỏ qua)' : ''}`}
              className={`flex h-9 items-center justify-center rounded-lg border text-[13px] motion-safe:transition-colors ${
                cur
                  ? 'border-accent font-bold text-accent ring-1 ring-accent'
                  : done
                    ? 'border-success/50 bg-success/10 text-success hover:border-success'
                    : skipped
                      ? 'border-warn/50 bg-warn/10 text-warn hover:border-warn'
                      : 'border-line bg-surface text-muted hover:border-ink-2 hover:text-ink'
              }`}
            >
              {i + 1}
            </button>
          );
        })}
      </div>
      <div className="flex flex-col gap-1 text-xs text-muted">
        <span className="inline-flex items-center gap-2">
          <span className="size-2 rounded-full bg-success" aria-hidden /> Đã làm đúng ({doneIds.size})
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="size-2 rounded-full bg-warn" aria-hidden /> Đã bỏ qua ({skippedIds.size})
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="size-2 rounded-full bg-line" aria-hidden /> Chưa làm ({exercises.length - doneIds.size - skippedIds.size})
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="size-2 rounded-full border-2 border-accent" aria-hidden /> Bài hiện tại
        </span>
      </div>
    </div>
  );
}

/** Bật/tắt comment (`prefix`) cho các dòng có vùng chọn trong textarea; giữ vùng chọn sau khi đổi. */
function toggleLineComment(el: HTMLTextAreaElement, prefix: string, onChange: (v: string) => void) {
  const { value, selectionStart: start, selectionEnd: end } = el;
  const from = value.lastIndexOf('\n', start - 1) + 1;
  const toBreak = value.indexOf('\n', end > start && value[end - 1] === '\n' ? end - 1 : end);
  const to = toBreak === -1 ? value.length : toBreak;
  const lines = value.slice(from, to).split('\n');
  const bare = prefix.trimEnd();
  const filled = lines.filter((l) => l.trim());
  const uncomment = filled.length > 0 && filled.every((l) => l.trimStart().startsWith(bare));
  let delta0 = 0;
  let delta = 0;
  const next = lines.map((l, i) => {
    if (!l.trim()) return l;
    const indent = l.length - l.trimStart().length;
    if (uncomment) {
      const cut = l.slice(indent).startsWith(prefix) ? prefix.length : bare.length;
      if (i === 0) delta0 = -Math.min(cut, Math.max(0, start - from - indent));
      delta -= cut;
      return l.slice(0, indent) + l.slice(indent + cut);
    }
    if (i === 0 && start - from >= indent) delta0 = prefix.length;
    delta += prefix.length;
    return l.slice(0, indent) + prefix + l.slice(indent);
  });
  onChange(value.slice(0, from) + next.join('\n') + value.slice(to));
  requestAnimationFrame(() => {
    el.selectionStart = Math.max(from, start + delta0);
    el.selectionEnd = Math.max(from, end + delta);
  });
}

/** Ô soạn code có cột số dòng (tô đỏ dòng lỗi) — Ctrl+Enter gọi onRun; Ctrl+/ bật/tắt comment khi có commentPrefix. */
export function CodeEditor({
  value,
  onChange,
  onRun,
  errLine,
  placeholder,
  label,
  rows = 3,
  commentPrefix,
}: {
  value: string;
  onChange: (v: string) => void;
  onRun?: () => void;
  errLine: number | null;
  placeholder?: string;
  label: string;
  /** Số dòng tối thiểu; ô soạn tự cao thêm theo nội dung. */
  rows?: number;
  /** Dấu comment một dòng, ví dụ '-- ' cho SQL. Có thì Ctrl+/ bật/tắt comment các dòng đang chọn. */
  commentPrefix?: string;
}) {
  const gutterRef = useRef<HTMLDivElement>(null);
  const taRef = useRef<HTMLTextAreaElement>(null);
  // Ô soạn cao vừa nội dung (không chừa khoảng trống, không thanh cuộn dọc); tính lại khi
  // đổi nội dung hoặc khi bề rộng đổi (dòng dài gói lại thành nhiều hàng hơn / ít hơn).
  useLayoutEffect(() => {
    const ta = taRef.current;
    if (!ta) return;
    const fit = () => {
      ta.style.height = 'auto';
      ta.style.height = `${ta.scrollHeight + 2}px`;
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(ta);
    return () => ro.disconnect();
  }, [value]);
  return (
    <div className="relative overflow-hidden rounded-lg border border-line bg-bg motion-safe:transition-colors focus-within:border-accent">
      <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-10 border-r border-line bg-sunk/60" />
      {/* Lớp nền cùng font/bề rộng với ô soạn: chữ trong suốt, tự xuống dòng y như textarea,
          nên số dòng đứng đúng đầu mỗi dòng code kể cả khi một dòng bị gói thành nhiều hàng. */}
      <div
        ref={gutterRef}
        aria-hidden
        className="pointer-events-none absolute inset-0 select-none overflow-hidden py-3 pl-12 pr-3.5 font-mono text-sm leading-relaxed"
      >
        {value.split('\n').map((line, i) => (
          <div key={i} className="relative whitespace-pre-wrap break-words text-transparent">
            {line || ' '}
            <span className={`absolute inset-y-0 right-full mr-2 w-10 pr-2 text-right ${errLine === i + 1 ? 'bg-danger-soft font-semibold text-danger' : 'text-muted'}`}>
              {i + 1}
            </span>
          </div>
        ))}
      </div>
      <textarea
        ref={taRef}
        value={value}
        onScroll={(e) => {
          if (gutterRef.current) gutterRef.current.scrollTop = e.currentTarget.scrollTop;
        }}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (onRun && (e.ctrlKey || e.metaKey) && e.key === 'Enter') {
            e.preventDefault();
            onRun();
          } else if (commentPrefix && (e.ctrlKey || e.metaKey) && e.key === '/') {
            e.preventDefault();
            toggleLineComment(e.currentTarget, commentPrefix, onChange);
          }
        }}
        rows={rows}
        spellCheck={false}
        placeholder={placeholder}
        className="relative block w-full resize-none overflow-hidden whitespace-pre-wrap break-words bg-transparent py-3 pl-12 pr-3.5 font-mono text-sm leading-relaxed outline-none"
        aria-label={label}
        aria-invalid={errLine != null || undefined}
      />
    </div>
  );
}
