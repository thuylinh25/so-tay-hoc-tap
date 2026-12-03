import type { Metadata } from 'next';
import { EnglishPhrases } from '@/components/practice/english';

export const metadata: Metadata = { title: 'Tiếng Anh IT · QA' };

export default function Page() {
  return <EnglishPhrases />;
}
