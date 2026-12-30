'use client';

import { ArrowUpRight, Check, LampWallUp, House, Droplets } from 'lucide-react';
import Link from '@/components/site-link';
import { useEffect, useRef, useState } from 'react';
import { ServiceSky } from './service-sky';
import styles from './solar-hero.module.css';

const links = [
  ['Products', '#featured'],
  ['Services', '#solar-options'],
  ['Projects', '/projects'],
  ['Calculator', '/calculator'],
  ['Resources', '#home-faq-title'],
];

const services = [
  {
    title: 'Solar lighting', icon: LampWallUp, action: 'Browse lights', href: '/products',
    description: 'Find outdoor lights that suit your space and the coverage you need.',
    features: ['Garden and pathway lights', 'Driveway lighting', 'Solar street lights'],
  },
  {
    title: 'Rooftop solar', icon: House, action: 'Plan installation', href: '/solar-installation',
    description: 'We size your system around your electricity use and available roof space.',
    features: ['Bill and roof assessment', 'Panel layout and quote', 'Installation and testing'],
  },
  {
    title: 'Panel care', icon: Droplets, action: 'Request cleaning', href: '/panel-cleaning',
    description: 'If output drops on sunny days, check for dust and arrange a panel wash.',
    features: ['Output troubleshooting guide', 'Site access review', 'Cleaning quote for your roof'],
  },
];

function phase(progress: number, start: number, end: number) {
  const t = Math.max(0, Math.min(1, (progress - start) / (end - start)));
  return t * t * (3 - 2 * t);
}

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
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const stage = element.lastElementChild as HTMLElement;
    let top = 0;
    let distance = 0;
    let frame = 0;
    let last = -1;
    const draw = () => {
      frame = 0;

      const progress = reduced.matches || !distance ? 0 :
        Math.min(1, Math.max(0, (window.scrollY - top) / distance));
      if (last === progress) return;
      const lastProgress = last;
      last = progress;
      // Write only phases that changed, especially while the cards turn.
      const update = (property: string, start: number, end: number, turn = false) => {
        if (lastProgress >= 0 && ((progress <= start && lastProgress <= start) ||
          (progress >= end && lastProgress >= end))) return;
        const value = phase(progress, start, end);
        element.style.setProperty(property, turn ? `${180 * value}deg` : String(value));
      };
      update('--shrink', 0, .62);
      update('--fade', .02, .32);
      update('--split', .32, .56);
      update('--heading', .49, .76);
      services.forEach((_, index) => {
        const start = .49 + index * .07;
        update(`--turn-${index}`, start, start + .3, true);
      });
      element.toggleAttribute('data-split', progress >= .32);
      element.toggleAttribute('data-turning', progress >= .49);
      element.toggleAttribute('data-ready', progress >= .83);
      element.toggleAttribute('data-settled', reduced.matches || progress >= .93);
      if (progress >= .32 && lastProgress < .32) setOpen(false);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const measure = () => {
      top = element.getBoundingClientRect().top + window.scrollY;
      distance = element.querySelector<HTMLElement>("#solar-options")!.offsetTop;
      schedule();
    };
    const size = new ResizeObserver(measure);
    size.observe(stage);
    size.observe(element);
    reduced.addEventListener('change', schedule);
    measure();
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        window.addEventListener('scroll', schedule, { passive: true });
      } else {
        window.removeEventListener('scroll', schedule);
      }
      schedule();
      setVisible(entry.isIntersecting);
      if (!entry.isIntersecting) setOpen(false);
    }, { rootMargin: '-96px 0px 0px' });
    observer.observe(element);
    return () => {
      observer.disconnect();
      size.disconnect();
      reduced.removeEventListener('change', schedule);
      window.removeEventListener('scroll', schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section ref={hero} data-solar-hero="" data-in-view={visible || undefined} className={styles.track}>
      <div id="solar-options" className={styles.target} />
      <div className={styles.stage}>
        <ServiceSky />
        <div className={styles.hero}>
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
            <Link className={styles.shop} href="/products">Shop now <ArrowUpRight size={17} aria-hidden="true" /></Link>
          </nav>
          <div className={styles.bottom}>
            <p className={styles.headline}>Your one stop for<br />everything solar.</p>
            <a href="#solar-options" className={styles.down} aria-label="Explore solar services">
              <span aria-hidden="true" />
            </a>
            <div className={styles.facts}>
              <Link href="/about"><strong>2018</strong>Founded in<br />Calicut</Link>
              <Link href="/products"><strong>{modelCount}</strong>Solar lighting<br />models</Link>
              <Link href="#kerala-heading"><strong>7</strong>Cities across<br />Kerala</Link>
            </div>
          </div>
        </div>
        <div className={styles.heading}>
          <h2 id="services-heading">Solar services for <em>your home</em></h2>
          <p>Choose outdoor lights, plan a rooftop installation or get help caring for the panels you already have.</p>
        </div>
        <nav className={styles.cards} aria-labelledby="services-heading">
          {services.map(({ title, icon: Icon, href, description, action, features }) => (
            <Link className={styles.card} key={title} href={href}>
              <div className={styles.front} aria-hidden="true" />
              <div className={styles.back}>
                <Icon className={styles.serviceIcon} strokeWidth={1.5} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{description}</p>
                <ul>
                  {features.map(feature => (
                    <li key={feature}><Check size={16} aria-hidden="true" />{feature}</li>
                  ))}
                </ul>
                <span className={styles.action}>{action}<ArrowUpRight size={17} aria-hidden="true" /></span>
              </div>
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}
