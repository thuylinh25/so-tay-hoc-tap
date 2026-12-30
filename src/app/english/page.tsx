import type { Metadata } from 'next';
import { DeepLinkPage } from '@/components/deep-link';
import { EnglishPhrases } from '@/components/practice/english';

export const metadata: Metadata = { title: 'Ôn tập' };

export default function Page() {
  return (
    <DeepLinkPage>
      <EnglishPhrases />
    </DeepLinkPage>
  );
}
