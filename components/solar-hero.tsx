'use client';

import Link from '@/components/site-link';
import { useEffect, useRef, useState } from 'react';
import styles from './solar-hero.module.css';

const links = [
  ['Solutions', '#services'],
  ['Projects', '/projects'],
  ['Calculator', '/calculator'],
  ['About', '/about'],
  ['Resources', '#home-faq-title'],
];

export function SolarHero({ modelCount }: { modelCount: number }) {
  const menu = useRef<HTMLButtonElement>(null);
  const hero = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(true);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menu.current?.focus();
      }
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);

  useEffect(() => {
    const element = hero.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting);
      if (!entry.isIntersecting) setOpen(false);
    }, { rootMargin: '-70px 0px 0px' });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={hero} data-solar-hero="" data-in-view={visible || undefined} className={styles.hero}>
      <h1 aria-label="Solytes">
        <svg className={styles.scene} aria-hidden="true" width="100%" height="100%">
          <defs>
            <image id="field" href="/solytes-field.webp" width="1559" height="1009" />
            {/* Trace the blades and tower in the background's native coordinates. */}
            <clipPath id="turbine">
              <path d="M285 465 L465 455 468 451 478 451 483 424 544 295 547 297 486 452 488 459 486 462 514 489 592 600 589 601 501 497 481 470 484 788 462 788 469 473 460 470 460 465 436 472 285 469Z" />
            </clipPath>
          </defs>
          <g className={styles.field}><svg viewBox="0 0 1559 1009" preserveAspectRatio="none">
            <use href="#field" />
          </svg></g>
          <g className={styles.name}><svg viewBox="0 0 1559 1009" preserveAspectRatio="xMidYMid meet">
            <text x="12" y="604" textLength="1510" lengthAdjust="spacingAndGlyphs"
              fontFamily="Helvetica Neue, Arial, sans-serif" fontSize="533" letterSpacing="-19" fill="white">Solytes</text>
          </svg></g>
          <g className={styles.field}><svg viewBox="0 0 1559 1009" preserveAspectRatio="none">
            <use href="#field" clipPath="url(#turbine)" />
          </svg></g>
        </svg>
      </h1>
      <nav aria-label="Homepage" className={styles.nav}>
        <button ref={menu} type="button" aria-controls="hero-links" aria-expanded={open}
          onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
        <div id="hero-links" className={styles.links} data-open={open}>
          {links.map(([title, href]) => (
            <Link key={title} href={href} onClick={() => setOpen(false)}>{title}</Link>
          ))}
        </div>
        <Link className={styles.quote} href="/solar-installation#request">Get a solar quote</Link>
      </nav>
      <div className={styles.bottom}>
        <p className={styles.headline}>Power your home with the sun<br />not rising utility bills</p>
        <p className={styles.copy}>Premium solar systems designed to lower energy costs, increase property value, and provide decades of reliable clean power.</p>
        <div className={styles.facts}>
          <Link href="/about"><strong>2018</strong>Founded in<br />Calicut</Link>
          <Link href="/products"><strong>{modelCount}</strong>Solar lighting<br />models</Link>
          <Link href="#kerala-heading"><strong>7</strong>Cities across<br />Kerala</Link>
        </div>
      </div>
    </section>
  );
}
