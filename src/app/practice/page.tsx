import type { Metadata } from 'next';
import { SqlPractice } from '@/components/practice/sql-practice';

export const metadata: Metadata = { title: 'Practice SQL' };

export default function Page() {
  return <SqlPractice />;
}
