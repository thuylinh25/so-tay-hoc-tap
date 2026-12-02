'use client';

// Giải thích đáp án / hỏi thêm: chỉ có đường AI (POST /api/explain, cần đăng nhập admin).
// Không có bản dự phòng trên máy — giải thích bịa theo từ khóa sẽ sai lệch, nên lỗi thì báo rõ.

import { htmlToText } from './grade';
import type { QaItem } from './qa';

/** ask rỗng = giải thích toàn bộ đáp án mẫu. Ném Error với thông điệp tiếng Việt để giao diện hiện thẳng. */
export async function explainAnswer(item: QaItem, ask: string, userAnswer: string): Promise<string> {
  let res: Response;
  try {
    res = await fetch('/api/explain', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'same-origin',
      body: JSON.stringify({ question: item.q, sample: htmlToText(item.aHtml).slice(0, 6000), answer: userAnswer, ask }),
    });
  } catch {
    throw new Error('Không gọi được dịch vụ giải thích. Kiểm tra mạng rồi thử lại.');
  }
  if (res.status === 401) throw new Error('Cần đăng nhập Admin để dùng giải thích bằng AI (mục Admin ở thanh bên).');
  if (!res.ok) {
    const d = (await res.json().catch(() => ({}))) as { error?: string };
    throw new Error(d.error ?? 'Giải thích không thành công, thử lại sau.');
  }
  const r = (await res.json()) as { explanation?: string };
  if (!r.explanation) throw new Error('Không nhận được phần giải thích, thử lại.');
  return r.explanation;
}
