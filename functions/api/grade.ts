import { type Ctx, isAdmin, json, badRequest, unauthorized, tooMany } from '../_lib/auth';
import { allow } from '../_lib/ratelimit';

// POST /api/grade — admin: chấm câu trả lời phỏng vấn bằng Gemini, đối chiếu đáp án mẫu.
// Server-side, structured JSON, validate + tự suy mức (good/partial/miss) từ điểm để thống kê nhất quán.
// KHÔNG lưu kết quả ở server; client giữ trong localStorage như mọi dữ liệu luyện tập khác.

const MAX_QUESTION = 1200;
const MAX_SAMPLE = 6000; // đáp án mẫu (text thuần, client đã bỏ HTML)
const MAX_ANSWER = 4000;

const GEMINI_SCHEMA = {
  type: 'OBJECT',
  properties: {
    score: { type: 'NUMBER' },
    feedback: { type: 'STRING' },
    strengths: { type: 'ARRAY', items: { type: 'STRING' } },
    missing: { type: 'ARRAY', items: { type: 'STRING' } },
  },
  required: ['score', 'feedback', 'strengths', 'missing'],
};

function buildPrompt(question: string, sample: string, answer: string, lang: string): string {
  const fbLang = lang === 'en' ? 'tiếng Anh' : 'tiếng Việt';
  return [
    'Bạn là giám khảo phỏng vấn kỹ thuật, chấm một câu trả lời dựa trên đáp án mẫu trong tài liệu học.',
    '',
    'QUY TẮC CHẤM:',
    '- "score": điểm 0–100 theo mức độ đúng và đủ ý so với đáp án mẫu. Diễn đạt khác nhưng đúng ý vẫn cho điểm cao; đừng trừ điểm vì khác câu chữ.',
    '- Trả lời sai bản chất, lạc đề hoặc bịa ý không có trong đáp án mẫu: điểm thấp (dưới 40).',
    '- Đúng một phần, thiếu ý chính: 40–74. Đúng và đủ các ý chính: 75–100.',
    '- Nếu đáp án mẫu chứa code: chỉ yêu cầu nêu đúng ý tưởng/cú pháp cốt lõi, không cần gõ lại nguyên văn code.',
    `- "feedback": 1–3 câu ${fbLang}, nói thẳng điểm mạnh/yếu chính và gợi ý cải thiện cụ thể.`,
    `- "strengths": các ý người học đã trả lời đúng (mỗi ý một câu ngắn ${fbLang}, tối đa 5).`,
    `- "missing": các ý chính trong đáp án mẫu mà câu trả lời thiếu hoặc sai (mỗi ý một câu ngắn ${fbLang}, tối đa 5). Không có thì để mảng rỗng.`,
    '- Chỉ dựa vào câu hỏi, đáp án mẫu và câu trả lời dưới đây; không bịa thêm yêu cầu ngoài đáp án mẫu.',
    '',
    `CÂU HỎI: ${question}`,
    '',
    'ĐÁP ÁN MẪU:',
    sample,
    '',
    'CÂU TRẢ LỜI CỦA NGƯỜI HỌC:',
    answer,
  ].join('\n');
}

const strList = (v: unknown, cap: number): string[] =>
  Array.isArray(v) ? [...new Set(v.filter((t): t is string => typeof t === 'string' && t.trim() !== '').map((t) => t.trim().slice(0, 300)))].slice(0, cap) : [];

export const onRequestPost = async (ctx: Ctx): Promise<Response> => {
  if (!(await isAdmin(ctx))) return unauthorized();

  const ip = ctx.request.headers.get('CF-Connecting-IP') ?? '0';
  if (!(await allow(ctx.env, `grade:${ip}`, 30, 60_000, Date.now()))) return tooMany();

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
  const lang = body.lang === 'en' ? 'en' : 'vi';
  if (!question || !sample) return badRequest('Cần câu hỏi và đáp án mẫu để chấm.');
  if (!answer) return badRequest('Chưa có câu trả lời để chấm.');

  const model = ctx.env.GEMINI_MODEL || 'gemini-2.5-flash';
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${ctx.env.GEMINI_API_KEY}`;
  const payload = {
    contents: [{ parts: [{ text: buildPrompt(question, sample, answer, lang) }] }],
    generationConfig: { responseMimeType: 'application/json', responseSchema: GEMINI_SCHEMA, temperature: 0.2 },
  };

  let geminiText: string;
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
    geminiText = data.candidates?.[0]?.content?.parts?.[0]?.text ?? '';
  } catch {
    return json({ error: 'Gemini quá thời gian hoặc không phản hồi.' }, { status: 502 });
  }

  let parsed: Record<string, unknown>;
  try {
    parsed = JSON.parse(geminiText) as Record<string, unknown>;
  } catch {
    return json({ error: 'Không đọc được kết quả từ Gemini.' }, { status: 502 });
  }

  // ---- validate: kẹp điểm 0–100, mức suy từ điểm (không nhận mức riêng từ model) ----
  let score = typeof parsed.score === 'number' ? parsed.score : NaN;
  if (!Number.isFinite(score)) return json({ error: 'Kết quả chấm không hợp lệ.' }, { status: 502 });
  score = Math.round(Math.max(0, Math.min(100, score)));
  const verdict = score >= 75 ? 'good' : score >= 40 ? 'partial' : 'miss';
  const feedback = typeof parsed.feedback === 'string' ? parsed.feedback.trim().slice(0, 1000) : '';

  return json({ score, verdict, feedback, strengths: strList(parsed.strengths, 5), missing: strList(parsed.missing, 5), method: 'ai' });
};
