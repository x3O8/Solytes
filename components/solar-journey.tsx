'use client';

import { useEffect, useRef } from 'react';
import Image from '@/components/optimized-image';
import Link from '@/components/site-link';
import styles from './solar-journey.module.css';

const services = [
  {
    title: 'Solar lighting',
    image: '/solar-tour/lighting-wide.webp',
    copy: 'Light your garden, driveway or street without running extra wiring.',
    action: 'Shop now',
    href: '/products',
  },
  {
    title: 'Solar installation',
    image: '/solar-tour/rooftop-wide.webp',
    copy: 'Our EPC team designs and installs a rooftop system to match your energy use.',
    action: 'Plan my installation',
    href: '/solar-installation',
  },
  {
    title: 'Solar panel cleaning',
    image: '/solar-tour/panel-care-wide.webp',
    copy: 'Panels producing less power than usual? We remove dust and grime that block sunlight.',
    action: 'Request cleaning',
    href: '/panel-cleaning#request',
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
          <h2 id="journey-title">Everything solar, in one place.</h2>
          <div className={styles.deck}>
            {services.map(({ image, title, action, href, copy }) => (
              <Link key={href} href={href} className={styles.card}>
                <span aria-hidden="true" className={styles.front} />
                <span className={styles.back}>
                  <span className={styles.photo}>
                    <Image src={image} alt="" fill sizes="(max-width: 480px) 78vw, 410px" />
                  </span>
                  <span className={styles.content}>
                    <strong>{title}</strong>
                    <span>{copy}</span>
                    <span className={`cinematic-enquire ${styles.action}`}>{action}</span>
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
