'use client';

// Đồng bộ dữ liệu học giữa các máy qua /api/sync khi đã đăng nhập admin.
// localStorage vẫn là bản chính của từng máy: mất mạng vẫn học được, có mạng lại thì gộp.
import { useSyncExternalStore } from 'react';
import { parseBackup } from './backup';
import { refreshDynamic } from './dynamic';
import { KEY, onLearningChange, reloadLearning, update } from './store';
import { hashesOf, merge3, outgoing, sameHashes, type Hashes } from './sync-merge';

const BASE_KEY = 'so-tay-sync-base';
const PUSH_DELAY = 8_000;

export interface SyncStatus {
  phase: 'idle' | 'syncing' | 'error';
  /** Lần đồng bộ xong gần nhất trên máy này. */
  at: number | null;
  error: string;
}

let status: SyncStatus = { phase: 'idle', at: null, error: '' };
const INITIAL = status;
const listeners = new Set<() => void>();
function setStatus(next: SyncStatus) {
  status = next;
  listeners.forEach((l) => l());
}

export function useSyncStatus(): SyncStatus {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => status,
    () => INITIAL,
  );
}

interface Base {
  version: number;
  hashes: Hashes;
  at: number | null;
}
const NO_BASE: Base = { version: 0, hashes: {}, at: null };

function readBase(): Base {
  // Dữ liệu học đã bị xoá khỏi trình duyệt thì mốc cũ vô nghĩa: coi như máy mới, tránh hiểu nhầm là người học xoá hết.
  if (!localStorage.getItem(KEY)) return NO_BASE;
  try {
    const b = JSON.parse(localStorage.getItem(BASE_KEY) ?? '') as Base;
    return typeof b.version === 'number' && b.hashes ? b : NO_BASE;
  } catch {
    return NO_BASE;
  }
}
function saveBase(version: number, hashes: Hashes): Base {
  const base = { version, hashes, at: Date.now() };
  localStorage.setItem(BASE_KEY, JSON.stringify(base));
  return base;
}

class SyncError extends Error {}
class SignedOut extends Error {}

async function call(url: string, init?: RequestInit): Promise<Response> {
  const res = await fetch(url, { credentials: 'same-origin', cache: 'no-store', ...init });
  if (res.status === 401) throw new SignedOut();
  if (res.status === 413) throw new SyncError('Dữ liệu quá lớn để đồng bộ. Hãy xoá bớt ảnh trong ghi chú.');
  if (!res.ok && res.status !== 409) throw new SyncError('Máy chủ đang lỗi, chưa đồng bộ được. Dữ liệu trên máy này vẫn còn nguyên.');
  return res;
}

async function syncOnce() {
  for (let attempt = 0; attempt < 5; attempt++) {
    let base = readBase();
    const got = (await (await call(`/api/sync?have=${base.version}`)).json()) as { version: number; unchanged?: boolean; data?: string | null };

    if (!got.unchanged) {
      // Đọc lại mốc và dữ liệu sau khi chờ mạng; từ đây tới saveBase là đồng bộ nên không xen thay đổi nào vào giữa.
      base = readBase();
      reloadLearning();
      if (!got.data || got.version < base.version) base = NO_BASE; // server trống hoặc vừa được tạo lại
      if (got.data) {
        const remote = parseBackup(got.data).data;
        const { hashes } = base;
        if (!update((cur) => merge3(hashes, cur, remote))) throw new SyncError('Trình duyệt hết chỗ lưu nên chưa nhận được dữ liệu từ máy khác.');
        base = saveBase(got.version, hashesOf(remote));
      } else {
        base = { ...NO_BASE, version: got.version };
      }
    }

    const out = outgoing(reloadLearning());
    if (sameHashes(base.hashes, out.hashes)) {
      saveBase(base.version, base.hashes);
      return;
    }
    const put = await call(`/api/sync?version=${base.version}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: out.body });
    if (put.status === 409) continue; // máy khác vừa ghi: tải về gộp lại
    saveBase(((await put.json()) as { version: number }).version, out.hashes);
    return;
  }
  throw new SyncError('Máy khác đang ghi liên tục, sẽ thử lại sau.');
}

let running: Promise<void> | null = null;
let again = false;

/** Đồng bộ ngay. Gọi khi đang chạy thì chạy thêm một lượt sau đó, để không sót thay đổi mới. */
export function syncNow(): Promise<void> {
  if (running) {
    again = true;
    return running;
  }
  running = (async () => {
    setStatus({ ...status, phase: 'syncing' });
    try {
      do {
        again = false;
        // Khoá giữa các tab: hai tab không cùng gộp một lúc.
        if (navigator.locks) await navigator.locks.request('so-tay-sync', syncOnce);
        else await syncOnce();
      } while (again);
      setStatus({ phase: 'idle', at: readBase().at ?? Date.now(), error: '' });
    } catch (e) {
      if (e instanceof SignedOut) {
        setStatus({ ...status, phase: 'idle', error: '' });
        void refreshDynamic();
      } else {
        setStatus({ ...status, phase: 'error', error: e instanceof SyncError ? e.message : 'Chưa kết nối được máy chủ. Sẽ tự thử lại khi bạn mở lại trang.' });
      }
    } finally {
      running = null;
      again = false;
    }
  })();
  return running;
}

/** Bật tự đồng bộ: lúc mở trang, khi quay lại trang, khi có mạng lại và ít giây sau mỗi thay đổi. */
export function startAutoSync(): () => void {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const flush = () => {
    clearTimeout(timer);
    timer = undefined;
    void syncNow();
  };
  const onChange = () => {
    // Cũng được gọi khi dữ liệu thực ra không đổi; lượt đồng bộ thừa đó chỉ hỏi số phiên bản nên rất nhẹ.
    clearTimeout(timer);
    timer = setTimeout(flush, PUSH_DELAY);
  };
  const stop = onLearningChange(onChange);
  const onVisible = () => {
    if (document.visibilityState === 'visible' || timer) flush();
  };
  document.addEventListener('visibilitychange', onVisible);
  window.addEventListener('online', flush);
  flush();
  return () => {
    clearTimeout(timer);
    stop();
    document.removeEventListener('visibilitychange', onVisible);
    window.removeEventListener('online', flush);
  };
}
