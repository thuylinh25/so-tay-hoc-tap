// Hằng số của trang Practice, tách riêng để thanh bên (có mặt ở mọi trang) không kéo theo toàn bộ ngân hàng bài tập.
export type PracticeMode = 'sql' | 'automation';

/** Sự kiện để nơi khác (thanh bên) chuyển phần SQL / Automation khi trang Practice đang mở. */
export const PRACTICE_MODE_EVENT = 'practice-mode';

export const PRACTICE_MODES: { id: PracticeMode; label: string }[] = [
  { id: 'sql', label: 'SQL' },
  { id: 'automation', label: 'Lộ trình Automation Tester' },
];
