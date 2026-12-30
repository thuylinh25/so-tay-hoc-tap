import type { Metadata } from 'next';
import { BackupPage } from '@/components/pages/backup';

export const metadata: Metadata = { title: 'Sao lưu dữ liệu' };

export default function Page() {
  return <BackupPage />;
}
