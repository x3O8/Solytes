'use client';

import { useEffect, useRef } from 'react';
import { ArrowUpRight, LampDesk, PanelsTopLeft, Sparkles } from 'lucide-react';
import Link from '@/components/site-link';
import styles from './solar-journey.module.css';

const services = [
  {
    icon: LampDesk, title: 'Solar lighting', action: 'Shop lights', href: '/products',
    copy: 'Find solar lights for your garden, driveway, streets and outdoor spaces.',
  },
  {
    icon: PanelsTopLeft, title: 'Solar installation & EPC', action: 'Plan my installation', href: '/solar-installation',
    copy: 'From rooftop design to commissioning, we manage your home or business solar project.',
  },
  {
    icon: Sparkles, title: 'Solar panel cleaning', action: 'Request a cleaning', href: '/panel-cleaning#request',
    copy: 'Are your panels producing less power than before? A professional cleaning can help if dust is blocking sunlight.',
  },
];

export function SolarJourney() {
  const track = useRef<HTMLElement>(null);
  const start = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = track.current;
    const marker = start.current;
    if (!section || !marker) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const compact = matchMedia('(max-width: 1279px)');
    const cards = section.querySelectorAll<HTMLAnchorElement>('a');
    let frame = 0;
    let touch = 0;
    let takingOff = false;
    let timer = 0;

    function draw() {
      frame = 0;
      const offset = -marker!.getBoundingClientRect().top;
      const height = section!.clientHeight / 3;
      const progress = offset / height;
      section!.dataset.phase = progress >= .68 ? 'flip' : progress >= .19 ? 'split' : 'joined';
      const index = Math.min(2, Math.max(0, Math.floor((progress + .13) / .68)));
      cards.forEach((card, i) => {
        const travel = Math.max(0, Math.min(1, (i * .68 - progress) / .48));
        card.style.setProperty('--travel', String(travel));
        card.style.pointerEvents = compact.matches && i !== index && !reduced.matches ? 'none' : '';
      });
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(draw);
    }
    function reveal() {
      takingOff = true;
      window.scrollBy({top: marker!.getBoundingClientRect().top, behavior: 'smooth'});
      timer = window.setTimeout(() => { takingOff = false; }, 780);
    }
    function wheel(event: WheelEvent) {
      if (reduced.matches || event.ctrlKey || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
      if (event.deltaY <= 0) { takingOff = false; return; }
      if (!takingOff && window.scrollY > 1) return;
      event.preventDefault();
      if (!takingOff) reveal();
    }
    function begin(event: TouchEvent) {
      touch = window.scrollY <= 1 && event.touches.length === 1 ? event.touches[0].clientY : 0;
    }
    function finish(event: TouchEvent) {
      if (touch && !reduced.matches && touch - event.changedTouches[0].clientY > 10 &&
          marker!.getBoundingClientRect().top > 0) reveal();
      touch = 0;
    }
    draw();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    window.addEventListener('wheel', wheel, { passive: false });
    window.addEventListener('touchstart', begin, { passive: true });
    window.addEventListener('touchend', finish);
    reduced.addEventListener('change', schedule);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      window.removeEventListener('wheel', wheel);
      window.removeEventListener('touchstart', begin);
      window.removeEventListener('touchend', finish);
      reduced.removeEventListener('change', schedule);
    };
  }, []);

  return (
    <>
      <div id="services" ref={start} />
      <section ref={track} className={styles.track} aria-labelledby="journey-title">
        <div className={styles.stage}>
          <h2 id="journey-title"><em>Where</em> are you in your solar journey?</h2>
          <div className={styles.deck}>
            {services.map(({icon: Icon, title, action, href, copy}) => (
              <Link key={href} href={href} className={styles.card}>
                <span aria-hidden="true" className={styles.front} />
                <span className={styles.back}>
                  <Icon size={28} strokeWidth={1.4} aria-hidden="true" />
                  <strong>{title}</strong>
                  <span>{copy}</span>
                  <b>{action} <ArrowUpRight size={17} aria-hidden="true" /></b>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
