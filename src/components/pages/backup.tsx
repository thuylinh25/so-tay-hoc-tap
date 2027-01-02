'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, DatabaseBackup, Download, FileUp, RefreshCw, Undo2 } from 'lucide-react';
import { backupFileName, mergeStates, parseBackup, serializeBackup, summarize, type Backup } from '@/lib/backup';
import { useDynamicState } from '@/lib/dynamic';
import { syncNow, useSyncStatus } from '@/lib/sync';
import { hashesOf, merge3, type Hashes } from '@/lib/sync-merge';
import { readLearning, update, useLearning, type LearningState } from '@/lib/store';
import { Btn } from '../practice/common';
import { PageHeader, timeAgo } from '../ui';

const LAST_KEY = 'so-tay-last-backup';
const MAX_BYTES = 30 * 1024 * 1024;

/** Phần dữ liệu học, không gồm lựa chọn riêng của máy (ngôn ngữ, chỗ đang xem). */
const learned = ({ progress, bookmarks, notes, days, qa, sessions, draft, sessionLog, qaNotes, itemNotes, practice }: LearningState) => ({
  progress, bookmarks, notes, days, qa, sessions, draft, sessionLog, qaNotes, itemNotes, practice,
});

export function BackupPage() {
  const s = useLearning();
  const { admin, loaded } = useDynamicState();
  const sync = useSyncStatus();
  const [last, setLast] = useState<number | null>(null);
  const [picked, setPicked] = useState<{ name: string; backup: Backup } | null>(null);
  const [confirmReplace, setConfirmReplace] = useState(false);
  const [error, setError] = useState('');
  // Dữ liệu ngay trước khi khôi phục, giữ trong phiên để hoàn tác được.
  const [before, setBefore] = useState<{ state: LearningState; after: Hashes; message: string } | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try {
      setLast(Number(localStorage.getItem(LAST_KEY)) || null);
    } catch {}
  }, []);

  function download() {
    const url = URL.createObjectURL(new Blob([serializeBackup(readLearning())], { type: 'application/json' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = backupFileName();
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 10_000);
    const now = Date.now();
    setLast(now);
    try {
      localStorage.setItem(LAST_KEY, String(now));
    } catch {}
  }

  async function pick(file: File) {
    setError('');
    setPicked(null);
    setConfirmReplace(false);
    try {
      if (file.size > MAX_BYTES) throw new Error('File quá lớn, không phải file sao lưu của Sổ tay học tập.');
      setPicked({ name: file.name, backup: parseBackup(await file.text()) });
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Không đọc được file này.');
    }
  }

  function restore(mode: 'merge' | 'replace') {
    if (!picked) return;
    const prev = readLearning();
    const { data } = picked.backup;
    if (!update((cur) => (mode === 'merge' ? mergeStates(cur, data) : data))) {
      setError('Trình duyệt hết chỗ lưu nên chưa khôi phục được; dữ liệu hiện tại vẫn giữ nguyên. Thử xoá bớt ghi chú có ảnh rồi làm lại.');
      return;
    }
    setBefore({ state: prev, after: hashesOf(readLearning()), message: mode === 'merge' ? 'Đã gộp bản sao lưu vào dữ liệu đang có.' : 'Đã thay toàn bộ dữ liệu bằng bản sao lưu.' });
    setPicked(null);
    setConfirmReplace(false);
    setError('');
  }

  function undo() {
    if (!before) return;
    // Chỉ đảo lại phần việc khôi phục đã đổi: dữ liệu vừa đồng bộ về từ máy khác trong lúc đó phải được giữ.
    const { state, after } = before;
    if (update((cur) => merge3(after, { ...state, ...learned(cur) }, state))) setBefore(null);
    else setError('Trình duyệt hết chỗ lưu nên chưa hoàn tác được.');
  }

  const mine = summarize(s);
  const theirs = picked ? summarize(picked.backup.data) : null;
  const card = 'flex flex-col gap-4 rounded-2xl border border-line bg-surface p-5 sm:p-6';

  return (
    <div className="mx-auto flex w-full max-w-[860px] flex-col gap-6 px-4 py-8 sm:px-8">
      <PageHeader crumbs={[{ label: 'Sao lưu' }]} title="Sao lưu dữ liệu" icon={<DatabaseBackup className="size-6" />}>
        Đăng nhập để tiến độ, ghi chú và lịch ôn tự khớp giữa các máy. Không đăng nhập thì dữ liệu chỉ nằm trong trình duyệt này; hãy tải file sao lưu để không bị mất.
      </PageHeader>

      {before && (
        <div role="status" className="flex flex-wrap items-center gap-3 rounded-xl border border-success/40 bg-success-soft px-4 py-3 text-sm">
          <CheckCircle2 className="size-5 shrink-0 text-success" aria-hidden />
          <span className="min-w-0 flex-1">{before.message} Hoàn tác được cho tới khi bạn rời trang này.</span>
          <Btn onClick={undo}>
            <Undo2 className="size-4" aria-hidden /> Hoàn tác
          </Btn>
        </div>
      )}

      <section className={card}>
        <h2 className="font-display text-lg font-semibold">Đồng bộ giữa các máy</h2>
        {admin ? (
          <>
            <div className="flex flex-wrap items-center gap-3">
              <Btn onClick={() => void syncNow()} disabled={sync.phase === 'syncing'}>
                <RefreshCw className={`size-4 ${sync.phase === 'syncing' ? 'motion-safe:animate-spin' : ''}`} aria-hidden /> Đồng bộ ngay
              </Btn>
              <span role="status" className="text-sm text-muted">
                {sync.phase === 'syncing' ? 'Đang đồng bộ…' : sync.at ? `Đồng bộ gần nhất: ${timeAgo(sync.at)}` : 'Chưa đồng bộ trong lần mở này.'}
              </span>
            </div>
            {sync.phase === 'error' && (
              <p role="alert" className="rounded-lg bg-danger-soft px-3 py-2 text-sm text-danger">
                {sync.error}
              </p>
            )}
            <p className="text-xs text-muted">Tự chạy khi mở trang, khi quay lại trang và ít giây sau mỗi thay đổi. Mục bạn xoá trên một máy cũng được xoá trên các máy khác.</p>
          </>
        ) : (
          loaded && (
            <p className="text-sm">
              Máy này chưa đăng nhập nên chưa đồng bộ.{' '}
              <Link href="/admin?next=sync" className="text-accent underline">
                Đăng nhập để đồng bộ
              </Link>
            </p>
          )
        )}
      </section>

      <section className={card}>
        <h2 className="font-display text-lg font-semibold">Tải bản sao lưu</h2>
        <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {mine.map((x) => (
            <div key={x.label} className="flex flex-col-reverse rounded-xl border border-line bg-sunk px-4 py-3">
              <dt className="text-xs text-muted">{x.label}</dt>
              <dd className="tabular font-display text-xl font-bold">{x.value}</dd>
            </div>
          ))}
        </dl>
        <div className="flex flex-wrap items-center gap-3">
          <Btn tone="primary" onClick={download}>
            <Download className="size-4" aria-hidden /> Tải file sao lưu
          </Btn>
          <span className="text-sm text-muted">{last ? `Lần tải gần nhất: ${timeAgo(last)}` : 'Chưa sao lưu lần nào trên trình duyệt này.'}</span>
        </div>
        <p className="text-xs text-muted">File chứa toàn bộ ghi chú của bạn, kể cả ảnh, và không được mã hoá. Hãy cất ở nơi riêng tư.</p>
      </section>

      <section className={card}>
        <h2 className="font-display text-lg font-semibold">Khôi phục từ file</h2>
        <input
          ref={fileRef}
          type="file"
          accept=".json,application/json"
          className="hidden"
          aria-label="Chọn file sao lưu"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) void pick(f);
            e.target.value = '';
          }}
        />
        <Btn onClick={() => fileRef.current?.click()} className="self-start">
          <FileUp className="size-4" aria-hidden /> Chọn file sao lưu
        </Btn>
        {error && (
          <p role="alert" className="rounded-lg bg-danger-soft px-3 py-2 text-sm text-danger">
            {error}
          </p>
        )}
        {picked && theirs && (
          <div className="flex flex-col gap-4 border-t border-line pt-4">
            <p className="text-sm">
              <span className="font-medium break-all">{picked.name}</span>
              {picked.backup.exportedAt && <span className="text-muted"> · tạo lúc {new Date(picked.backup.exportedAt).toLocaleString('vi-VN')}</span>}
            </p>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-line text-left text-muted">
                  <th className="py-2 font-medium">Dữ liệu</th>
                  <th className="py-2 text-right font-medium">Đang có</th>
                  <th className="py-2 text-right font-medium">Trong file</th>
                </tr>
              </thead>
              <tbody>
                {theirs.map((x, i) => (
                  <tr key={x.label} className="border-b border-line last:border-0">
                    <td className="py-2">{x.label}</td>
                    <td className="tabular py-2 text-right">{mine[i].value}</td>
                    <td className="tabular py-2 text-right">{x.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {confirmReplace ? (
              <div className="flex flex-col gap-3 rounded-xl border border-danger/40 bg-danger-soft p-4 text-sm">
                <p>Thay toàn bộ sẽ xoá dữ liệu đang có trên trình duyệt này và chỉ giữ dữ liệu trong file.{admin && ' Vì đang đồng bộ, các máy khác cũng sẽ bị thay theo.'}</p>
                <div className="flex flex-wrap gap-2">
                  <Btn onClick={() => restore('replace')} className="text-danger">
                    Xoá và thay toàn bộ
                  </Btn>
                  <Btn onClick={() => setConfirmReplace(false)}>Không</Btn>
                </div>
              </div>
            ) : (
              <>
                <div className="flex flex-wrap gap-2">
                  <Btn tone="primary" onClick={() => restore('merge')}>
                    Gộp vào dữ liệu đang có
                  </Btn>
                  <Btn onClick={() => setConfirmReplace(true)}>Thay toàn bộ…</Btn>
                </div>
                <p className="text-xs text-muted">Gộp: không xoá gì, mục trùng nhau lấy bản mới hơn. Mục bạn đã xoá sau khi sao lưu sẽ xuất hiện lại.</p>
              </>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
