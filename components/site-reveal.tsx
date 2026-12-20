'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

const REVEAL_TARGETS = [
  'main .hero-content > *',
  'main .page-hero h1',
  'main .page-hero p',
  'main .about-hero h1',
  'main .about-hero p',
  'main .project-hero h1',
  'main .project-hero p',
  'main .contact-copy h1',
  'main .contact-copy p',
  'main section h2',
  'main section .kicker',
  'main .home-kerala-label',
  'main .home-faq-label',
  'main .home-kerala-copy > p',
  'main .service-studio-heading > p',
  'main .home-planning-copy > p',
  'main .home-faq-content > header p',
  'main .home-contact-copy > p',
  'main .home-product-carousel',
  'main .home-products-footer',
  'main .home-more-card',
  'main .kerala-map',
  'main .service-feature',
  'main .service-panel',
  'main .home-planning-visual',
  'main .home-faq-card',
  'main .home-faq-list details',
  'main .home-contact .contact-form',
  'main .values-grid article',
  'main .project-type-grid article',
  'main .epc-stages article',
  'main .calculator-explain article',
  'main .gallery-grid figure',
  'main .about-image',
  'main .product-detail-image',
].join(', ');

export function SiteReveal() {
  const pathname = usePathname();

  useEffect(() => {
    let cancelled = false;
    let observer: IntersectionObserver | undefined;
    let raf1 = 0;
    let raf2 = 0;

    // Defer DOM attribute mutations until React completes full page hydration.
    const startTimer = window.setTimeout(() => {
      if (cancelled) return;
      const prefersReduced = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches;
      const nodes = Array.from(
        document.querySelectorAll<HTMLElement>(REVEAL_TARGETS),
      ).filter((node) => !node.dataset.revealReady);

      if (nodes.length === 0) return;

      if (prefersReduced || !('IntersectionObserver' in window)) {
        for (const node of nodes) {
          node.dataset.revealReady = 'true';
          node.dataset.revealState = 'visible';
        }
        return;
      }

      const viewportH = window.innerHeight || 800;
      observer = new IntersectionObserver(
        (entries) => {
          let staggerIndex = 0;
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            const target = entry.target as HTMLElement;
            const delay = Math.min(staggerIndex * 60, 240);
            target.style.transitionDelay = `${delay}ms`;
            target.dataset.revealState = 'visible';
            staggerIndex += 1;
            observer?.unobserve(target);
          }
        },
        { threshold: 0.08, rootMargin: '0px 0px -36px 0px' },
      );

      const immediateQueue: HTMLElement[] = [];

      for (const node of nodes) {
        node.dataset.revealReady = 'true';
        const isMediaOrCard =
          node.matches(
            'figure, .service-feature, .service-panel, .home-planning-visual, .home-faq-card, .home-product-carousel, .home-more-card, .contact-form, article, .about-image, .product-detail-image',
          );
        node.dataset.revealKind = isMediaOrCard ? 'media' : 'text';

        const rect = node.getBoundingClientRect();
        if (rect.top < viewportH * 0.94 && rect.bottom > 0) {
          node.dataset.revealState = 'pending';
          immediateQueue.push(node);
        } else {
          node.dataset.revealState = 'pending';
          observer.observe(node);
        }
      }

      if (immediateQueue.length > 0) {
        raf1 = window.requestAnimationFrame(() => {
          raf2 = window.requestAnimationFrame(() => {
            immediateQueue.forEach((node, index) => {
              node.style.transitionDelay = `${Math.min(index * 65, 260)}ms`;
              node.dataset.revealState = 'visible';
            });
          });
        });
      }
    }, 60);

    return () => {
      cancelled = true;
      window.clearTimeout(startTimer);
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
      observer?.disconnect();
    };
  }, [pathname]);

  return null;
}
