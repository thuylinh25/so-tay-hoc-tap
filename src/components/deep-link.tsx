'use client';

import { Fragment, useEffect, useState, type ReactNode } from 'react';

const DEEP_LINK_EVENT = 'open-deep-link';

/**
 * Mở một đường dẫn có query khi đang đứng sẵn ở chính trang đó. Ôn tập và Practice chỉ đọc query
 * lúc dựng trang, nên đổi URL xong phải báo để trang dựng lại. Trả về false nếu đang ở trang khác.
 */
export function openOnSamePage(href: string): boolean {
  if (new URL(href, window.location.origin).pathname !== window.location.pathname) return false;
  window.history.replaceState(null, '', href);
  window.dispatchEvent(new Event(DEEP_LINK_EVENT));
  return true;
}

/** Bọc trang đọc query lúc dựng: dựng lại nội dung mỗi khi openOnSamePage() đổi query. */
export function DeepLinkPage({ children }: { children: ReactNode }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    const on = () => {
      setN((v) => v + 1);
      window.scrollTo(0, 0);
    };
    window.addEventListener(DEEP_LINK_EVENT, on);
    return () => window.removeEventListener(DEEP_LINK_EVENT, on);
  }, []);
  return <Fragment key={n}>{children}</Fragment>;
}
