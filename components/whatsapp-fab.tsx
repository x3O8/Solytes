'use client';

import Link from '@/components/site-link';
import { usePathname } from 'next/navigation';
import { MessageCircle, Phone } from 'lucide-react';

import { PHONE_NUMBER, buildWhatsAppHref } from '@/lib/contact';

export function WhatsAppFab() {
  const pathname = usePathname();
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
        <a href={`tel:${PHONE_NUMBER}`} className="mobile-action-call">
          <Phone size={17} aria-hidden="true" />
          <span>Call</span>
        </a>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="mobile-action-wa"
        >
          <MessageCircle size={17} aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
        <Link href={service ? '#request' : '/contact'} className="mobile-action-quote">
          <span>Get quote</span>
        </Link>
      </nav>
    </>
  );
}
