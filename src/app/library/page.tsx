import type { Metadata } from 'next';
import { Suspense } from 'react';
import { Library } from '@/components/pages/library';

export const metadata: Metadata = { title: 'Thư viện' };

export default function LibraryPage() {
  // Library đọc ?topic= qua useSearchParams — cần Suspense để build static export.
  return (
    <Suspense>
      <Library />
    </Suspense>
  );
}
