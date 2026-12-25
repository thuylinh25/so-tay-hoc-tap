'use client';

import { useEffect, useState } from 'react';
import { readLearning, saveResume } from '@/lib/store';
import { AutomationPractice } from './automation-practice';
import { SqlPractice } from './sql-practice';

export type PracticeMode = 'sql' | 'automation';
type Mode = PracticeMode;

/** Sự kiện để nơi khác (thanh bên) chuyển phần SQL / Automation khi trang Practice đang mở. */
export const PRACTICE_MODE_EVENT = 'practice-mode';

export const PRACTICE_MODES: { id: Mode; label: string }[] = [
  { id: 'sql', label: 'SQL' },
  { id: 'automation', label: 'Lộ trình Automation Tester' },
];

/** Trang Practice: hai phần SQL và lộ trình Automation; nhớ phần đang mở. */
export function PracticeHome() {
  // null = chưa biết (đang đọc ?ex / vị trí cũ) — chưa vẽ gì để không nháy sai phần.
  const [mode, setMode] = useState<Mode | null>(null);

  useEffect(() => {
    const ex = new URLSearchParams(window.location.search).get('ex');
    if (ex) setMode(ex.startsWith('at-') ? 'automation' : 'sql');
    else setMode((readLearning().resume?.practiceMode as Mode | undefined) === 'automation' ? 'automation' : 'sql');
  }, []);
  useEffect(() => {
    if (mode) saveResume('practiceMode', mode);
  }, [mode]);
  useEffect(() => {
    const onPick = (e: Event) => {
      const next = (e as CustomEvent<Mode>).detail;
      if (next !== 'sql' && next !== 'automation') return;
      if (window.location.search) window.history.replaceState(null, '', window.location.pathname);
      setMode(next);
    };
    window.addEventListener(PRACTICE_MODE_EVENT, onPick);
    return () => window.removeEventListener(PRACTICE_MODE_EVENT, onPick);
  }, []);

  if (!mode) return null;

  const modeSwitch = (
    <div className="flex w-fit max-w-full flex-wrap gap-1 rounded-xl border border-line bg-sunk/60 p-1" role="tablist" aria-label="Chọn phần luyện tập">
      {PRACTICE_MODES.map((m) => (
        <button
          key={m.id}
          type="button"
          role="tab"
          aria-selected={mode === m.id}
          onClick={() => {
            // Bỏ ?ex= khỏi URL để phần vừa chọn không mở lại bài cũ khi được dựng lại.
            if (window.location.search) window.history.replaceState(null, '', window.location.pathname);
            setMode(m.id);
          }}
          className={`min-h-10 rounded-lg px-4 py-2 text-sm font-medium motion-safe:transition-colors ${mode === m.id ? 'bg-surface text-ink shadow-pop' : 'text-muted hover:text-ink'}`}
        >
          {m.label}
        </button>
      ))}
    </div>
  );

  return mode === 'sql' ? <SqlPractice modeSwitch={modeSwitch} /> : <AutomationPractice modeSwitch={modeSwitch} />;
}
