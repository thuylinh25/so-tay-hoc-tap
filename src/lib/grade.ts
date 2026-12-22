'use client';

// Chấm câu trả lời phỏng vấn: ưu tiên AI (POST /api/grade, cần đăng nhập admin + GEMINI_API_KEY).
// Không dùng được AI (chưa đăng nhập, server chưa cấu hình key, lỗi mạng…) thì chấm dự phòng
// ngay trên máy theo độ phủ từ khóa của đáp án mẫu — chỉ là ước lượng, giao diện ghi rõ điều đó.

import type { QaItem } from './qa';

export type Verdict = 'good' | 'partial' | 'miss';

export interface GradeResult {
  score: number; // 0–100
  verdict: Verdict;
  feedback: string;
  strengths: string[];
  missing: string[];
  method: 'ai' | 'local';
  /** Lý do phải chấm trên máy thay vì AI (để giao diện giải thích), chỉ có khi method = 'local' do lỗi. */
  note?: string;
}

export const verdictOf = (score: number): Verdict => (score >= 75 ? 'good' : score >= 40 ? 'partial' : 'miss');

/** Bỏ thẻ HTML của đáp án mẫu, lấy text thuần để gửi đi chấm và để so từ khóa. */
export function htmlToText(html: string): string {
  return html
    .replace(/<(script|style)[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

// ---------- chấm dự phòng trên máy ----------

const STOPWORDS = new Set(
  (
    'la cua va cac duoc cho trong mot voi khong co thi se da dang khi nay do de tu den nhu la gi nao sau truoc tren duoi giua hay hoac neu ma rat rat nhieu it hon nua roi vi nen cung chi can phai biet cach lam the nao la gi a an the this that with from have has are was were will would can could should there their then than into your you for and the with cua minh ban chung ta hay nhe nua thoi duoc roi se da dang bi boi vi nen neu khi ma thi la o tren duoi trong ngoai sau truoc giua quanh day do kia nay ay no chung toi ban minh ho anh chi em ong ba ai dau sao luc khi nao bao nhieu the nao lam sao tai sao vi sao nhu the nao'
  )
    .split(/\s+/)
    .filter(Boolean),
);

/** Chuẩn hoá để so khớp: thường, bỏ dấu tiếng Việt, chỉ giữ chữ/số. */
function normalize(s: string): string {
  return s
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function contentWords(text: string): string[] {
  return normalize(text)
    .split(/\s+/)
    .filter((w) => w.length >= 3 && !STOPWORDS.has(w) && !/^\d+$/.test(w));
}

export function localGrade(item: QaItem, answer: string, note?: string): GradeResult {
  const sampleText = htmlToText(item.aHtml);
  const keywords = [...new Set(contentWords(sampleText))];
  const answerWords = new Set(contentWords(answer));
  const covered = keywords.filter((w) => answerWords.has(w));
  const missing = keywords.filter((w) => !answerWords.has(w));

  // Độ phủ từ khóa là tín hiệu chính; câu quá ngắn so với đáp án mẫu bị trừ thêm.
  const coverage = keywords.length ? covered.length / keywords.length : 0;
  const ratio = Math.min(1, answer.trim().length / Math.max(80, sampleText.length * 0.5));
  const score = Math.round(100 * coverage * (0.7 + 0.3 * ratio));
  const verdict = verdictOf(score);

  return {
    score,
    verdict,
    feedback:
      verdict === 'good'
        ? 'Câu trả lời nhắc tới hầu hết từ khóa chính trong đáp án mẫu. Hãy đối chiếu thêm với đáp án mẫu bên dưới để chắc chắn đúng ý, không chỉ đúng từ khóa.'
        : verdict === 'partial'
          ? 'Câu trả lời đã chạm được một phần ý chính nhưng còn thiếu khá nhiều từ khóa quan trọng trong đáp án mẫu. Xem phần “chưa nhắc tới” và đáp án mẫu bên dưới.'
          : 'Câu trả lời còn thiếu hầu hết ý chính trong đáp án mẫu, hoặc quá ngắn. Xem đáp án mẫu bên dưới rồi thử trả lời lại bằng lời của bạn.',
    strengths: covered.slice(0, 8),
    missing: missing.slice(0, 8),
    method: 'local',
    note,
  };
}

// ---------- gọi AI, hỏng thì dự phòng ----------

export async function gradeAnswer(item: QaItem, answer: string, lang: 'vi' | 'en' = 'vi'): Promise<GradeResult> {
  try {
    const res = await fetch('/api/grade', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'same-origin',
      body: JSON.stringify({ question: item.q, sample: htmlToText(item.aHtml).slice(0, 6000), answer, lang }),
    });
    if (res.status === 401) return localGrade(item, answer, 'Chưa đăng nhập Admin nên chưa chấm bằng AI được — đây là điểm ước lượng trên máy. Đăng nhập ở mục Admin rồi nộp lại để AI chấm theo ý.');
    if (!res.ok) {
      const d = (await res.json().catch(() => ({}))) as { error?: string };
      return localGrade(item, answer, `${d.error ?? 'AI chấm không thành công'} — đây là điểm ước lượng trên máy.`);
    }
    const r = (await res.json()) as Omit<GradeResult, 'method'>;
    const score = Math.round(Math.max(0, Math.min(100, Number(r.score) || 0)));
    return {
      score,
      verdict: verdictOf(score),
      feedback: typeof r.feedback === 'string' ? r.feedback : '',
      strengths: Array.isArray(r.strengths) ? r.strengths : [],
      missing: Array.isArray(r.missing) ? r.missing : [],
      method: 'ai',
    };
  } catch {
    return localGrade(item, answer, 'Không gọi được dịch vụ chấm AI — đây là điểm ước lượng trên máy.');
  }
}
