import { FooterNewsletter } from './footer-newsletter';
import styles from './site-footer.module.css';
import Image from '@/components/optimized-image';
import Link from '@/components/site-link';
import { ArrowUp, Camera, Mail, MessageCircle, Phone } from 'lucide-react';
import { buildWhatsAppHref } from '@/lib/contact';

export function SiteFooter() {
  return (
    <footer className={`site-footer ${styles.footer}`}>
      <div className="footer-surface footer-field-card">
        <div className={`footer-landscape ${styles.landscape}`} aria-hidden="true">
          <Image
            className="footer-field-art"
            src="/solytes-footer-solar-field-user.png"
            alt=""
            fill
            sizes="(max-width: 920px) 920px, 100vw"
          />
          <div className="footer-sky">
            <svg viewBox="0 0 1000 330" focusable="false">
              <text x="500" y="260" textAnchor="middle" textLength="975" lengthAdjust="spacingAndGlyphs"
                fontFamily="Helvetica Neue, Arial, sans-serif" fontSize="328" letterSpacing="-16">
                Solytes
              </text>
            </svg>
          </div>
        </div>
        <div className={`shell footer-columns ${styles.columns}`}>
          <div className="footer-brand">
            <FooterNewsletter />
          </div>
          <nav aria-label="Explore Solytes">
            <span>Explore</span>
            <Link href="/products">Products</Link>
            <Link href="/solar-installation">Home installation</Link>
            <Link href="/panel-cleaning">Panel cleaning</Link>
            <Link href="/projects">EPC projects</Link>
            <Link href="/calculator">Solar calculator</Link>
            <Link href="/gallery">Gallery</Link>
          </nav>
          <nav aria-label="Company">
            <span>Company</span>
            <Link href="/about">About us</Link>
            <a href="/photo-credits.txt" target="_blank" rel="noopener noreferrer">Photo credits</a>
            <Link href="/#home-faq-title">FAQ</Link>
            <Link href="/contact">Contact</Link>
          </nav>
          <nav aria-label="Connect with Solytes">
            <span>Connect</span>
            <a
              href={buildWhatsAppHref(
                "Hi Solytes, I'd like help with solar lighting or rooftop solar.",
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp us
            </a>
            <a href="mailto:info@solytes.com">info@solytes.com</a>
            <a href="tel:+917561028248">+91 7561028248</a>
            <a href="tel:+918547368348">+91 85473 68348</a>
          </nav>
        </div>
        <div className={`footer-meta ${styles.meta}`}>
          <span>© 2026 Solytes. All rights reserved.</span>
          <div className="footer-socials" aria-label="Solytes contact links">
            <a
              href={buildWhatsAppHref(
                "Hi Solytes, I'm reaching out from your website.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp Solytes"
              title="WhatsApp"
            >
              <MessageCircle size={15} aria-hidden="true" />
            </a>
            <a
              href="https://instagram.com/solytes"
              target="_blank"
              rel="noreferrer"
              aria-label="Solytes on Instagram"
              title="Instagram"
            >
              <Camera size={15} aria-hidden="true" />
            </a>
            <a
              href="mailto:info@solytes.com"
              aria-label="Email Solytes"
              title="Email Solytes"
            >
              <Mail size={15} aria-hidden="true" />
            </a>
            <a
              href="tel:+917561028248"
              aria-label="Call Solytes"
              title="Call Solytes"
            >
              <Phone size={15} aria-hidden="true" />
            </a>
            <a href="#main-content" aria-label="Back to top" title="Back to top">
              <ArrowUp size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
