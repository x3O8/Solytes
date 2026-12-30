'use client';

import { useEffect, useState } from 'react';
import Link from '@/components/site-link';
import { usePathname } from 'next/navigation';
import { FileText, MessageCircle, Phone } from 'lucide-react';

import { PHONE_NUMBER, buildWhatsAppHref } from '@/lib/contact';

export function WhatsAppFab() {
  const pathname = usePathname();
  const [footerVisible, setFooterVisible] = useState(false);
  useEffect(() => {
    const bar = document.querySelector('.footer-meta');
    if (!bar) return;
    const observer = new IntersectionObserver(([entry]) => setFooterVisible(entry.isIntersecting));
    observer.observe(bar);
    return () => observer.disconnect();
  }, []);
  if (footerVisible) return null;

  const isProduct = pathname.startsWith('/products/') && pathname !== '/products';
  const slugLabel = isProduct
    ? pathname.replace('/products/', '').replaceAll('-', ' ')
    : '';
  const service = pathname === '/panel-cleaning'
    ? 'solar panel cleaning'
    : pathname === '/solar-installation'
      ? 'home solar installation'
      : '';
  const message = isProduct
    ? `Hi Solytes, I'm interested in ${slugLabel}. Please share details and pricing.`
    : service
      ? `Hi Solytes, I'm interested in ${service}. Please contact me.`
      : "Hi Solytes, I'm interested in solar lighting or rooftop solar. Please help me choose.";
  const href = buildWhatsAppHref(message);

  return (
    <>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="wa-fab"
        aria-label="Chat with Solytes on WhatsApp"
      >
        <MessageCircle size={22} strokeWidth={2} aria-hidden="true" />
        <span>WhatsApp</span>
      </a>

      <nav className="mobile-action-bar" aria-label="Quick contact actions">
        <a href={`tel:${PHONE_NUMBER}`} aria-label="Call">
          <Phone size={21} strokeWidth={1.7} aria-hidden="true" />
        </a>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M3 21l1.3-4.6a9 9 0 1 1 3.3 3.3L3 21Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
            <path fill="currentColor" d="M9 7.3c.4 0 .6.1.8.6l.9 2c.2.4-.1.7-.8 1.5.8 1.5 1.9 2.4 3.4 3l1-1.2c.2-.2.4-.2.7-.1l2 .9c.5.2.3 1.2-.1 1.8-.6.8-1.8 1.2-3.1.8-3.5-1.1-6.6-4.6-6.6-7 0-1.1.9-2.3 1.8-2.3Z" />
          </svg>
        </a>
        <Link href={service ? '#request' : '/contact'} aria-label="Get quote">
          <FileText size={22} strokeWidth={1.7} aria-hidden="true" />
        </Link>
      </nav>
    </>
  );
}
