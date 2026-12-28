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
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motion.matches || !('IntersectionObserver' in window)) return;

    // Animate on entry without hiding content while a route is hydrating.
    const observer = new IntersectionObserver(entries => {
      let index = 0;
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        if (motion.matches || target.closest('[data-solar-hero], [data-reveal]')) continue;
        const media = target.matches('figure, .home-faq-card, .product-detail-image');
        target.animate([
          { opacity: 0.2, translate: '0 24px', scale: media ? .96 : 1 },
          { opacity: 1, translate: '0 0', scale: 1 },
        ], {
          duration: 680,
          delay: Math.min(index++ * 60, 180),
          easing: 'cubic-bezier(.2,.75,.2,1)',
          fill: 'backwards',
        });
      }
    }, { rootMargin: '0px 0px -24px' });

    document.querySelectorAll(REVEAL_TARGETS).forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
