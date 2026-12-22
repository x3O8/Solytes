'use client';

import {
  ArrowDown,
  ArrowUpRight,
  Plus,
  Sun,
  House,
  Droplets,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import Link from '@/components/site-link';
import styles from './solar-tour.module.css';

const scenes = [
  {
    label: 'Solar lighting',
    title: ['Light up your', 'outdoors.'],
    text: 'Solar lights for garden paths, walls, streets and open spaces.',
    action: 'Explore solar lights',
    href: '/products',
    icon: Sun,
    photo: 'lighting',
    detail: 'Halo Garden Light',
    detailHref: '/products/halo-garden-light',
  },
  {
    label: 'Installation & EPC',
    title: ['Put your roof', 'to work.'],
    text: 'Rooftop solar for homes and businesses across Kerala, from design to installation.',
    action: 'Plan my installation',
    href: '/solar-installation',
    icon: House,
    photo: 'rooftop',
    detail: 'Explore EPC projects',
    detailHref: '/projects',
  },
  {
    label: 'Panel cleaning',
    title: ['Clear the way', 'for sunlight.'],
    text: 'Remove dust, leaves and grime from your panels with a professional clean.',
    action: 'Request cleaning',
    href: '/panel-cleaning#request',
    icon: Droplets,
    photo: 'panel-care',
    detail: 'How cleaning works',
    detailHref: '/panel-cleaning',
  },
];

export function SolarTour() {
  const track = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const photos = useRef<(HTMLImageElement | null)[]>([]);
  const [visible, setVisible] = useState(0);
  const scene = scenes[current];
  const Icon = scene.icon;

  useEffect(() => {
    const image = photos.current[current];
    if (!image) return;
    let cancelled = false;
    const reveal = () => {
      if (!cancelled && image.naturalWidth > 0) setVisible(current);
    };
    image.decode().then(reveal, reveal);
    image.addEventListener('load', reveal);
    return () => {
      cancelled = true;
      image.removeEventListener('load', reveal);
    };
  }, [current]);

  useEffect(() => {
    const tour = track.current;
    const panel = stage.current;
    if (!tour || !panel) return;
    // Let the browser handle scrolling, momentum and restoration. Only update
    // the content at a checkpoint, never swap an image mid-frame.
    const sync = () => {
      const { top, bottom } = tour.getBoundingClientRect();
      const distance = tour.offsetHeight - panel.offsetHeight;
      const progress = distance > 0 ? -top / distance : 0;
      const next = progress < 0.08 ? 0 : progress < 0.55 ? 1 : 2;
      setCurrent(next);
      tour.toggleAttribute('data-in-view', bottom > 100);
    };
    const observer = new ResizeObserver(sync);
    observer.observe(tour);
    observer.observe(panel);
    sync();
    window.addEventListener('scroll', sync, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', sync);
    };
  }, []);

  function select(index: number) {
    const tour = track.current;
    const panel = stage.current;
    if (!tour || !panel) return;
    const offset =
      [0, 0.29, 0.72][index] * (tour.offsetHeight - panel.offsetHeight);
    const top = window.scrollY + tour.getBoundingClientRect().top + offset;
    window.scrollTo({ top, behavior: 'instant' });
    setCurrent(index);
  }

  return (
    <section
      className={styles.tour}
      ref={track}
      data-solar-tour=""
      data-in-view=""
      aria-label="Solytes solar services"
    >
      <div className={styles.stage} ref={stage} data-scene={current}>
        <a href="#featured" className={styles.skip}>
          Skip to featured products
        </a>
        <div className={styles.art} aria-hidden="true">
          {scenes.map(({ photo }, i) => (
            <picture key={photo}>
              <source
                media="(max-width: 539px), (max-width: 760px) and (min-height: 561px)"
                srcSet={`/solar-tour/${photo}-mobile.webp`}
              />
              <img
                ref={(node) => {
                  photos.current[i] = node;
                }}
                src={`/solar-tour/${photo}-wide.webp`}
                alt=""
                fetchPriority={i === 0 ? 'high' : 'low'}
                decoding="async"
                className={styles.photo}
                data-visible={i === visible}
              />
            </picture>
          ))}
        </div>
        <div className={styles.copy} aria-live="polite" aria-atomic="true">
          <div key={scene.label} className={styles.words}>
            <div className={styles.eyebrow}>
              <Icon size={19} aria-hidden="true" />
              {scene.label}
            </div>
            <h1>
              {scene.title[0]}
              <br />
              {scene.title[1]}
            </h1>
            <p>{scene.text}</p>
          </div>
          <Link href={scene.href} className={styles.cta}>
            {scene.action}
            <ArrowUpRight size={19} strokeWidth={2} aria-hidden="true" />
          </Link>
        </div>
        <Link className={styles.detail} href={scene.detailHref}>
          <span className={styles.spot}>
            <Plus size={18} aria-hidden="true" />
          </span>
          <span className={styles.tag}>{scene.detail}</span>
        </Link>
        <div className={styles.bottom}>
          <nav className={styles.chapters} aria-label="Solar services">
            {scenes.map(({ label }, index) => (
              <button
                key={label}
                type="button"
                aria-current={current === index ? 'step' : undefined}
                onClick={() => select(index)}
              >
                <span aria-hidden="true">0{index + 1}</span>
                {label}
              </button>
            ))}
          </nav>
          {current < 2 ? (
            <button
              type="button"
              className={styles.next}
              aria-label="Next solar service"
              onClick={() => select(current + 1)}
            >
              <span>Scroll to explore</span>
              <ArrowDown size={18} aria-hidden="true" />
            </button>
          ) : (
            <a
              className={styles.next}
              href="#featured"
              aria-label="Featured lights"
            >
              <span>Featured lights</span>
              <ArrowDown size={18} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
