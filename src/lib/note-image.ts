'use client';

/**
 * Ảnh chèn vào ghi chú: nén ngay trên trình duyệt rồi nhúng dạng data URL vào
 * nội dung note (Markdown `![ảnh](data:...)`), vì ghi chú lưu ở localStorage
 * (~5MB cho toàn bộ dữ liệu) và không có máy chủ lưu ảnh.
 * Mục tiêu mỗi ảnh ≤ ~300KB sau nén: cạnh dài tối đa 1280px, WebP/JPEG q≈0.8,
 * giảm dần chất lượng/kích thước nếu vẫn vượt.
 */

export const NOTE_IMAGE_MAX_ORIGINAL = 20 * 1024 * 1024; // 20MB
const MAX_DIM = 1280;
const TARGET_DATA_URL_LEN = 400_000; // ~300KB nhị phân sau base64

/** Regex khớp ảnh data URL trong nội dung note (dùng để render note dạng text thuần). */
export const NOTE_IMAGE_MD_RE = /!\[([^\]]*)\]\((data:image\/(?:png|jpe?g|webp|gif);base64,[A-Za-z0-9+/=]+)\)/g;

/** Bỏ chuỗi base64 khỏi nội dung trước khi tìm kiếm, tránh khớp ngẫu nhiên và tốn bộ nhớ. */
export function stripNoteImages(text: string): string {
  return text.replace(NOTE_IMAGE_MD_RE, ' ảnh ');
}

function readAsDataUrl(file: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result));
    r.onerror = () => reject(new Error('Không đọc được file ảnh.'));
    r.readAsDataURL(file);
  });
}

async function loadBitmap(file: File): Promise<{ width: number; height: number; draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void; close?: () => void }> {
  if (typeof createImageBitmap === 'function') {
    try {
      const bmp = await createImageBitmap(file);
      return { width: bmp.width, height: bmp.height, draw: (ctx, w, h) => ctx.drawImage(bmp, 0, 0, w, h), close: () => bmp.close() };
    } catch {
      // Một số trình duyệt không giải mã được vài định dạng qua createImageBitmap:
      // rơi xuống đường thẻ Image bên dưới.
    }
  }
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () =>
      resolve({
        width: img.naturalWidth,
        height: img.naturalHeight,
        draw: (ctx, w, h) => ctx.drawImage(img, 0, 0, w, h),
        close: () => URL.revokeObjectURL(url),
      });
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Không đọc được file ảnh này. Hãy thử ảnh PNG hoặc JPG khác.'));
    };
    img.src = url;
  });
}

export interface CompressedNoteImage {
  dataUrl: string;
  /** Dung lượng nhị phân ước tính sau nén (byte). */
  bytes: number;
  width: number;
  height: number;
}

/**
 * Nén một file ảnh để chèn vào ghi chú. Ném Error với thông điệp tiếng Việt
 * khi file không phải ảnh, quá lớn hoặc không đọc được.
 */
export async function compressNoteImage(file: File): Promise<CompressedNoteImage> {
  if (!file.type.startsWith('image/')) {
    throw new Error('File này không phải ảnh. Chỉ chèn được ảnh (PNG, JPG, WebP, GIF…).');
  }
  if (file.size > NOTE_IMAGE_MAX_ORIGINAL) {
    throw new Error(`Ảnh gốc quá lớn (${(file.size / 1024 / 1024).toFixed(1)}MB, tối đa 20MB). Hãy chọn ảnh nhỏ hơn.`);
  }
  const bmp = await loadBitmap(file).catch(() => {
    throw new Error('Không đọc được file ảnh này. Hãy thử ảnh PNG hoặc JPG khác.');
  });
  try {
    const { width, height } = bmp;
    if (!width || !height) throw new Error('Không đọc được kích thước ảnh. Hãy thử ảnh khác.');
    // PNG/GIF đã nhỏ sẵn: giữ nguyên file gốc (giữ trong suốt / ảnh động).
    if ((file.type === 'image/png' || file.type === 'image/gif') && file.size <= 300_000 && Math.max(width, height) <= MAX_DIM) {
      const dataUrl = await readAsDataUrl(file);
      return { dataUrl, bytes: file.size, width, height };
    }
    let dim = MAX_DIM;
    for (;;) {
      const scale = Math.min(1, dim / Math.max(width, height));
      const w = Math.max(1, Math.round(width * scale));
      const h = Math.max(1, Math.round(height * scale));
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Trình duyệt không hỗ trợ nén ảnh. Hãy thử trình duyệt khác.');
      // Nền trắng để ảnh trong suốt không bị đen khi xuất JPEG.
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, w, h);
      bmp.draw(ctx, w, h);
      let quality = 0.82;
      let dataUrl = canvas.toDataURL('image/webp', quality);
      if (!dataUrl.startsWith('data:image/webp')) dataUrl = canvas.toDataURL('image/jpeg', quality);
      while (dataUrl.length > TARGET_DATA_URL_LEN && quality > 0.45) {
        quality -= 0.12;
        dataUrl = canvas.toDataURL(dataUrl.startsWith('data:image/webp') ? 'image/webp' : 'image/jpeg', quality);
      }
      if (dataUrl.length <= TARGET_DATA_URL_LEN || dim <= 480) {
        return { dataUrl, bytes: Math.round((dataUrl.length * 3) / 4), width: w, height: h };
      }
      dim = Math.round(dim * 0.75);
    }
  } finally {
    bmp.close?.();
  }
}

/**
 * Ô soạn ghi chú không hiện chuỗi base64 dài: mỗi ảnh hiện thành nhãn ngắn `![ảnh N]`,
 * map nhãn → data URL giữ riêng; khi lưu/xem trước/copy thì đổi nhãn lại thành ảnh thật.
 */
export const NOTE_IMAGE_TOKEN_RE = /!\[(ảnh \d+)\](?!\()/g;

/** Đổi mọi `![…](data:image…)` trong text thành nhãn `![ảnh N]`, ghi data URL vào map. */
export function compactNoteImages(text: string, map: Map<string, string>): string {
  let n = Math.max(0, ...[...map.keys()].map((k) => Number(k.slice(4)) || 0));
  return text.replace(NOTE_IMAGE_MD_RE, (_m, _alt: string, url: string) => {
    for (const [label, v] of map) if (v === url) return `![${label}]`;
    const label = `ảnh ${++n}`;
    map.set(label, url);
    return `![${label}]`;
  });
}

/** Đổi nhãn `![ảnh N]` có trong map lại thành Markdown ảnh đầy đủ. Nhãn lạ giữ nguyên. */
export function expandNoteImages(text: string, map: Map<string, string>): string {
  return text.replace(NOTE_IMAGE_TOKEN_RE, (m, label: string) => {
    const url = map.get(label);
    return url ? `![ảnh](${url})` : m;
  });
}

/** Chèn Markdown ảnh (hoặc nhãn `token` thay cho nó) vào vị trí con trỏ, trả về nội dung mới + vị trí con trỏ sau ảnh. */
export function insertNoteImage(text: string, start: number, end: number, dataUrl: string, token?: string): { text: string; cursor: number } {
  const before = text.slice(0, start);
  const after = text.slice(end);
  const lead = before && !before.endsWith('\n') ? '\n' : '';
  const tail = after && !after.startsWith('\n') ? '\n' : '';
  const snippet = `${lead}${token ?? `![ảnh](${dataUrl})`}${tail}`;
  return { text: before + snippet + after, cursor: before.length + snippet.length };
}

export const NOTE_QUOTA_MESSAGE =
  'Không lưu được: bộ nhớ ghi chú trên trình duyệt đã đầy (ảnh trong ghi chú chiếm nhiều dung lượng). Nội dung bạn đang soạn vẫn còn nguyên — hãy xoá bớt ghi chú/ảnh cũ rồi lưu lại.';
