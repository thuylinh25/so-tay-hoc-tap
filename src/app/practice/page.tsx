import type { Metadata } from 'next';
import { DeepLinkPage } from '@/components/deep-link';
import { PracticeHome } from '@/components/practice/practice-home';

export const metadata: Metadata = { title: 'Practice' };

export default function Page() {
  return (
    <DeepLinkPage>
      <PracticeHome />
    </DeepLinkPage>
  );
}
