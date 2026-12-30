'use client';

import Link, { useLinkStatus } from 'next/link';
import { useRouter } from 'next/navigation';
import { startPageTransition } from './page-transition';
import { createPortal } from 'react-dom';
import type { ComponentProps } from 'react';
import { PageLoading } from './page-loading';

function NavigationFeedback() {
  const { pending } = useLinkStatus();
  return pending
    ? createPortal(
        <div className="navigation-loading">
          <PageLoading />
        </div>,
        document.body,
      )
    : null;
}

export default function SiteLink({
  children,
  ...props
}: ComponentProps<typeof Link>) {
  const router = useRouter();
  const { href, replace, scroll } = props;
  return (
    <Link
      {...props}
      onNavigate={props.onNavigate ?? ((event) => {
        if (typeof href !== 'string' || props.as) return;
        const started = startPageTransition(href, () => {
          if (replace) router.replace(href, { scroll });
          else router.push(href, { scroll });
        });
        if (started) event.preventDefault();
      })}
    >
      {children}
      <NavigationFeedback />
    </Link>
  );
}
