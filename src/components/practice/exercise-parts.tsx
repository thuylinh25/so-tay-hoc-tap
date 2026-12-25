'use client';

import { useRef } from 'react';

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
  return (
    <div className="flex flex-col gap-3">
      <div className="grid grid-cols-6 gap-1.5 min-[1350px]:grid-cols-5">
        {exercises.map((ex, i) => {
          const done = doneIds.has(ex.id);
          const cur = i === current;
          return (
            <button
              key={ex.id}
              type="button"
              onClick={() => onJump(i)}
              aria-label={`Bài ${i + 1}: ${ex.title}`}
              className={`flex h-9 items-center justify-center rounded-lg border text-[13px] motion-safe:transition-colors ${
                cur
                  ? 'border-accent font-bold text-accent ring-1 ring-accent'
                  : done
                    ? 'border-success/50 bg-success/10 text-success hover:border-success'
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
          <span className="size-2 rounded-full bg-line" aria-hidden /> Chưa làm ({exercises.length - doneIds.size})
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="size-2 rounded-full border-2 border-accent" aria-hidden /> Bài hiện tại
        </span>
      </div>
    </div>
  );
}

/** Ô soạn code có cột số dòng (tô đỏ dòng lỗi) — Ctrl+Enter gọi onRun. */
export function CodeEditor({
  value,
  onChange,
  onRun,
  errLine,
  placeholder,
  label,
  rows = 8,
}: {
  value: string;
  onChange: (v: string) => void;
  onRun?: () => void;
  errLine: number | null;
  placeholder?: string;
  label: string;
  rows?: number;
}) {
  const gutterRef = useRef<HTMLDivElement>(null);
  return (
    <div className="relative overflow-hidden rounded-lg border border-line bg-bg motion-safe:transition-colors focus-within:border-accent">
      <div
        ref={gutterRef}
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 w-10 select-none overflow-hidden border-r border-line bg-sunk/60 py-3 text-right font-mono text-sm leading-relaxed text-muted"
      >
        {value.split('\n').map((_, i) => (
          <div key={i} className={`pr-2 ${errLine === i + 1 ? 'bg-danger-soft font-semibold text-danger' : ''}`}>
            {i + 1}
          </div>
        ))}
      </div>
      <textarea
        value={value}
        onScroll={(e) => {
          if (gutterRef.current) gutterRef.current.scrollTop = e.currentTarget.scrollTop;
        }}
        wrap="off"
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (onRun && (e.ctrlKey || e.metaKey) && e.key === 'Enter') {
            e.preventDefault();
            onRun();
          }
        }}
        rows={rows}
        spellCheck={false}
        placeholder={placeholder}
        className="block w-full resize-y bg-transparent py-3 pl-12 pr-3.5 font-mono text-sm leading-relaxed outline-none"
        aria-label={label}
        aria-invalid={errLine != null || undefined}
      />
    </div>
  );
}
