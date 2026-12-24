import type { Metadata } from 'next';
import { EnglishPhrases } from '@/components/practice/english';

export const metadata: Metadata = { title: 'Ôn tập' };

export default function Page() {
  return <EnglishPhrases />;
}
