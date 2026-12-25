'use client';

import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { Fragment } from 'react';

/** Một nấc breadcrumb: có href → link, có onClick → nút (vd. về danh sách trong cùng trang), không có → chữ thường. */
export type Crumb = { label: string; href?: string; onClick?: () => void };

/** Breadcrumb dùng chung cho mọi trang; luôn bắt đầu bằng "Trang chủ". Nấc cuối là trang hiện tại. */
export function Breadcrumb({ items, className = '' }: { items: Crumb[]; className?: string }) {
  const all: Crumb[] = [{ label: 'Trang chủ', href: '/' }, ...items];
  return (
    <nav aria-label="Breadcrumb" className={`text-sm text-muted ${className}`}>
      <ol className="flex flex-wrap items-center gap-1.5">
        {all.map((c, i) => {
          const last = i === all.length - 1;
          return (
            <Fragment key={`${i}-${c.label}`}>
              {i > 0 && (
                <li aria-hidden className="flex items-center">
                  <ChevronRight className="size-3.5 opacity-60" />
                </li>
              )}
              <li className="min-w-0">
                {last ? (
                  <span aria-current="page" className="font-medium text-ink-2">
                    {c.label}
                  </span>
                ) : c.href ? (
                  <Link href={c.href} className="hover:text-accent hover:underline underline-offset-2">
                    {c.label}
                  </Link>
                ) : c.onClick ? (
                  <button type="button" onClick={c.onClick} className="hover:text-accent hover:underline underline-offset-2">
                    {c.label}
                  </button>
                ) : (
                  <span>{c.label}</span>
                )}
              </li>
            </Fragment>
          );
        })}
      </ol>
    </nav>
  );
}
