import type { Metadata } from 'next';
import { PracticeHome } from '@/components/practice/practice-home';

export const metadata: Metadata = { title: 'Practice' };

export default function Page() {
  return <PracticeHome />;
}
