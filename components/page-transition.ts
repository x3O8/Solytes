'use client';

import { usePathname } from 'next/navigation';
import { useLayoutEffect } from 'react';

let finishNavigation: (() => void) | undefined;

// The app router's push() returns before the next route is painted.
export function usePageTransitionCommit() {
  const pathname = usePathname();
  useLayoutEffect(() => {
    finishNavigation?.();
  }, [pathname]);
}

export function startPageTransition(href: string, navigate: () => void) {
  if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return false;
  }
  const destination = new URL(href, location.href);
  if (destination.origin !== location.origin || destination.pathname === location.pathname) {
    return false;
  }

  finishNavigation?.();
  const transition = document.startViewTransition(() => new Promise<void>((resolve) => {
    const finish = () => {
      clearTimeout(timer);
      if (finishNavigation === finish) finishNavigation = undefined;
      resolve();
    };
    // Release the snapshot on slow, cancelled or failed navigations.
    const timer = window.setTimeout(() => {
      transition.skipTransition();
      finish();
    }, 1200);
    finishNavigation = finish;
    navigate();
  }));
  return true;
}
