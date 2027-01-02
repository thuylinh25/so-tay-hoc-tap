'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Lock, LogIn, LogOut } from 'lucide-react';
import { refreshDynamic, useDynamicState } from '@/lib/dynamic';
import { PageHeader } from '../ui';

export function AdminLogin() {
  const router = useRouter();
  const { admin, loaded } = useDynamicState();
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({ password }),
      });
      if (!res.ok) {
        setError('Sai mật khẩu.');
        return;
      }
      await refreshDynamic();
      // Đến từ lời mời đồng bộ thì quay lại đó, còn lại vào trang tạo bài.
      router.push(new URLSearchParams(window.location.search).get('next') === 'sync' ? '/backup' : '/new');
    } finally {
      setBusy(false);
    }
  }

  async function logout() {
    await fetch('/api/logout', { method: 'POST', credentials: 'same-origin' });
    await refreshDynamic();
    setPassword('');
  }

  return (
    <div className="mx-auto flex max-w-md flex-col gap-6 px-4 py-10 sm:px-8">
      <PageHeader crumbs={[{ label: 'Admin' }]} title="Đăng nhập quản trị" icon={<Lock className="size-6" />}>
        Đăng nhập để tạo/sửa/xóa bài và đồng bộ ghi chú, tiến độ học giữa các máy. Phiên được giữ bằng cookie; API được bảo vệ ở server.
      </PageHeader>

      {loaded && admin ? (
        <div className="flex flex-col gap-4 rounded-xl border border-line bg-surface p-5 shadow-pop">
          <p className="text-sm text-success">Đang đăng nhập với quyền admin.</p>
          <div className="flex gap-2">
            <button type="button" onClick={() => router.push('/new')} className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-accent-ink motion-safe:transition hover:opacity-90">
              Tạo bài viết
            </button>
            <button type="button" onClick={logout} className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-line bg-surface px-4 py-2 text-sm font-medium motion-safe:transition-colors hover:border-accent">
              <LogOut className="size-4" /> Đăng xuất
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={submit} className="flex flex-col gap-4 rounded-xl border border-line bg-surface p-5 shadow-pop">
          <label className="flex flex-col gap-1.5 text-sm">
            <span className="font-medium">Mật khẩu admin</span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              className="h-11 rounded-lg border border-line bg-surface px-3 outline-none motion-safe:transition-colors focus:border-accent"
              required
            />
          </label>
          {error && <p className="text-sm text-danger">{error}</p>}
          <button type="submit" disabled={busy} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-accent-ink motion-safe:transition hover:opacity-90 disabled:opacity-60">
            <LogIn className="size-4" /> {busy ? 'Đang đăng nhập…' : 'Đăng nhập'}
          </button>
        </form>
      )}
    </div>
  );
}
