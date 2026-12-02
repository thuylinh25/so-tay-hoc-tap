import { type Ctx, isAdmin, json, badRequest, unauthorized, tooMany } from '../_lib/auth';
import { allow } from '../_lib/ratelimit';

// POST /api/explain — admin: giải thích đáp án mẫu / trả lời câu hỏi hỏi thêm của người học.
// Gemini trả Markdown thuần (không JSON), server chỉ kiểm tra độ dài và chuyển tiếp.
// KHÔNG lưu ở server; client giữ trong phiên luyện như mọi dữ liệu khác.

const MAX_QUESTION = 1200;
const MAX_SAMPLE = 6000;
const MAX_ANSWER = 4000;
const MAX_ASK = 1000;
const MAX_OUT = 8000;

function buildPrompt(question: string, sample: string, answer: string, ask: string): string {
  return [
    'Bạn là gia sư, giúp một người học hiểu sâu đáp án mẫu của một câu hỏi ôn tập/phỏng vấn.',
    '',
    'QUY TẮC:',
    '- Trả lời bằng tiếng Việt, định dạng Markdown gọn: đoạn ngắn, gạch đầu dòng khi liệt kê, **bôi đậm** thuật ngữ chính. Không dùng bảng dài.',
    '- Nếu người học có câu hỏi cụ thể: trả lời thẳng câu hỏi đó trước, rồi mới bổ sung bối cảnh cần thiết.',
    '- Nếu không có câu hỏi cụ thể: giải thích toàn bộ đáp án mẫu — bóc tách từng ý chính, nói vì sao ý đó đúng/quan trọng.',
    '- Cho ví dụ cụ thể, gần với thực tế công việc liên quan (nếu tài liệu là kỹ thuật, ưu tiên ví dụ thực hành) để người học hình dung được; ví dụ chỉ để minh họa cho ý đã có trong đáp án mẫu.',
    '- Chỉ ra điểm hay gây nhầm lẫn giữa các khái niệm trong đáp án (nếu có) và cách phân biệt.',
    '- Bám vào câu hỏi và đáp án mẫu dưới đây: được diễn giải, mở rộng ví dụ cho dễ hiểu, nhưng KHÔNG thêm yêu cầu/ý chính mới trái hoặc ngoài đáp án mẫu, không phủ định đáp án mẫu.',
    '- Ngắn gọn nhưng đủ: khoảng 150–450 từ.',
    '',
    `CÂU HỎI: ${question}`,
    '',
    'ĐÁP ÁN MẪU:',
    sample,
    ...(answer ? ['', 'CÂU TRẢ LỜI NGƯỜI HỌC ĐÃ NỘP (để tham chiếu khi giải thích):', answer] : []),
    '',
    ask ? `NGƯỜI HỌC HỎI THÊM: ${ask}` : 'NGƯỜI HỌC MUỐN: giải thích toàn bộ đáp án mẫu cho dễ hiểu.',
  ].join('\n');
}

export const onRequestPost = async (ctx: Ctx): Promise<Response> => {
  if (!(await isAdmin(ctx))) return unauthorized();

  const ip = ctx.request.headers.get('CF-Connecting-IP') ?? '0';
  if (!(await allow(ctx.env, `explain:${ip}`, 30, 60_000, Date.now()))) return tooMany();

  if (!ctx.env.GEMINI_API_KEY) return json({ error: 'GEMINI_API_KEY chưa cấu hình trên server.' }, { status: 503 });

  let body: Record<string, unknown>;
  try {
    body = (await ctx.request.json()) as Record<string, unknown>;
  } catch {
    return badRequest('JSON không hợp lệ');
  }

  const question = typeof body.question === 'string' ? body.question.trim().slice(0, MAX_QUESTION) : '';
  const sample = typeof body.sample === 'string' ? body.sample.trim().slice(0, MAX_SAMPLE) : '';
  const answer = typeof body.answer === 'string' ? body.answer.trim().slice(0, MAX_ANSWER) : '';
  const ask = typeof body.ask === 'string' ? body.ask.trim().slice(0, MAX_ASK) : '';
  if (!question || !sample) return badRequest('Cần câu hỏi và đáp án mẫu để giải thích.');

  const model = ctx.env.GEMINI_MODEL || 'gemini-2.5-flash';
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${ctx.env.GEMINI_API_KEY}`;
  const payload = {
    contents: [{ parts: [{ text: buildPrompt(question, sample, answer, ask) }] }],
    generationConfig: { temperature: 0.3, maxOutputTokens: 2048 },
  };

  let text: string;
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 30_000);
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    }).finally(() => clearTimeout(timer));
    if (!res.ok) return json({ error: `Gemini trả về lỗi (HTTP ${res.status}), thử lại sau.` }, { status: 502 });
    const data = (await res.json()) as { candidates?: { content?: { parts?: { text?: string }[] } }[] };
    text = (data.candidates?.[0]?.content?.parts ?? []).map((p) => p.text ?? '').join('').trim();
  } catch {
    return json({ error: 'Gemini quá thời gian hoặc không phản hồi.' }, { status: 502 });
  }

  if (!text) return json({ error: 'Không đọc được phần giải thích từ Gemini.' }, { status: 502 });
  return json({ explanation: text.slice(0, MAX_OUT) });
};
