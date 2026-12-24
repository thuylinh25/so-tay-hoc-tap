import type { Metadata } from 'next';
import { Interview } from '@/components/practice/interview';

export const metadata: Metadata = { title: 'Luyện trả lời' };

export default function Page() {
  return <Interview />;
}
