// Bản tiếng Việt của 152 câu mock interview (ghép theo id với MOCK_ITEMS trong english-mock.ts),
// gồm câu hỏi, trả lời mẫu, bản 30 giây và câu hỏi đào sâu nếu có.
import { MOCK_VI_1 } from './english-mock-vi-1';
import { MOCK_VI_2 } from './english-mock-vi-2';
import { MOCK_VI_3 } from './english-mock-vi-3';
import { MOCK_VI_4 } from './english-mock-vi-4';
import { MOCK_VI_5 } from './english-mock-vi-5';
import { MOCK_VI_6 } from './english-mock-vi-6';
import { MOCK_VI_7 } from './english-mock-vi-7';

export const MOCK_VI: Record<string, { q: string; a: string; short: string; followUps?: { question: string; answer: string }[] }> = {
  ...MOCK_VI_1,
  ...MOCK_VI_2,
  ...MOCK_VI_3,
  ...MOCK_VI_4,
  ...MOCK_VI_5,
  ...MOCK_VI_6,
  ...MOCK_VI_7,
};
