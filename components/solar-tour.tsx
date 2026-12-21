'use client';

import { ArrowDown, ArrowUpRight, ChevronsDown, Sunrise } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import Link from '@/components/site-link';
import styles from './solar-tour.module.css';

const scenes = [
  {
    label: 'Overview', caption: 'Calicut, Kerala', title: ['Solar for', 'every home.'],
    action: 'Scroll to explore', href: '', stop: 0, frame: 0,
  },
  {
    label: 'Lighting', caption: 'Solar lighting', title: ['Light up', 'your street.'],
    action: 'View products', href: '/products', stop: 0.29, frame: 37,
  },
  {
    label: 'Installation', caption: 'Home solar installation & EPC', title: ['Power your', 'home.'],
    action: 'Explore installation', href: '/solar-installation', stop: 0.64, frame: 76,
  },
  {
    label: 'Cleaning', caption: 'Solar panel cleaning', title: ['Clear the', 'dust.'],
    action: 'Request cleaning', href: '/panel-cleaning', stop: 0.94, frame: 76,
  },
];

const frameUrl = (number: number) => `/solar-tour/${number}.webp`;
const clamp = (value: number) => Math.min(1, Math.max(0, value));

// Hold each destination while the visitor reads. Only the camera moves between stops.
function timeline(progress: number) {
  const light = clamp(progress / 0.23);
  const roof = clamp((progress - 0.37) / 0.21);
  const closeUp = clamp((progress - 0.74) / 0.12);
  return {
    frame: Math.round(37 * light + 39 * roof),
    scene: closeUp >= 0.5 ? 3 : roof >= 0.64 ? 2 : light >= 0.62 ? 1 : 0,
    focus: 80 - 12 * light - 5 * roof,
    closeUp,
  };
}

// Keep a small window of decoded frames. Slow downloads must never rewind the shot.
function createPlayer(screen: HTMLImageElement) {
  const cache = new Map<number, HTMLImageElement>();
  let target = 0;
  let shown = 0;
  let active = true;

  function load(index: number) {
    if (index < 0 || index > 76 || cache.has(index)) return;
    const image = new Image();
    cache.set(index, image);
    image.fetchPriority = index === target ? 'auto' : 'low';
    image.src = frameUrl(index);
    image.decode().then(() => {
      if (!active || cache.get(index) !== image) return;
      if (Math.abs(index - target) < Math.abs(shown - target)) {
        screen.src = image.src;
        shown = index;
      }
    }).catch(() => {
      if (cache.get(index) === image) cache.delete(index);
    });
  }

  function seek(index: number) {
    const direction = index >= target ? 1 : -1;
    target = index;
    for (const key of cache.keys()) {
      if (Math.abs(index - key) > 5) cache.delete(key);
    }
    load(index);
    const ready = cache.get(index);
    if (ready?.complete && ready.naturalWidth && shown !== index) {
      screen.src = ready.src;
      shown = index;
    }
    for (let step = 1; step <= 4; step++) load(index + direction * step);
  }

  return {
    seek,
    dispose() {
      active = false;
      cache.clear();
    },
  };
}

export function SolarTour() {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const photo = useRef<HTMLImageElement>(null);
  const [current, setCurrent] = useState(0);
  const scene = scenes[current];

  useEffect(() => {
    const track = section.current;
    const panel = stage.current;
    const screen = photo.current;
    if (!track || !panel || !screen) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let player: ReturnType<typeof createPlayer> | undefined;
    let raf = 0;
    let position = 0;
    let target = 0;
    let previous = -1;

    const render = () => {
      raf = 0;
      position += (target - position) * 0.2;
      if (Math.abs(target - position) < 0.0005) position = target;
      const { frame, scene, closeUp, focus } = timeline(position);
      if (previous !== frame) player?.seek(frame);
      previous = frame;
      panel.style.setProperty('--focus', `${focus}%`);
      panel.style.setProperty('--close-up', String(closeUp));
      setCurrent(scene);
      if (position !== target) raf = requestAnimationFrame(render);
    };

    const update = () => {
      const distance = track.offsetHeight - panel.offsetHeight;
      if (reduced.matches || !distance) return;
      const next = clamp(window.scrollY / distance);
      if (next === target && previous !== -1) return;
      // Skipping past the tour or restoring a deep link should not fetch every frame.
      if (window.scrollY > distance + panel.offsetHeight / 2) position = next;
      target = next;
      if (previous === -1) position = target;
      if (!raf) raf = requestAnimationFrame(render);
    };

    const reset = () => {
      cancelAnimationFrame(raf);
      raf = 0;
      previous = -1;
      player?.dispose();
      if (screen.getAttribute('src') !== frameUrl(0)) screen.src = frameUrl(0);
      if (reduced.matches) {
        panel.style.removeProperty('--focus');
        panel.style.removeProperty('--close-up');
        setCurrent(0);
      } else {
        player = createPlayer(screen);
        update();
      }
    };
    reset();
    reduced.addEventListener('change', reset);
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      cancelAnimationFrame(raf);
      player?.dispose();
      reduced.removeEventListener('change', reset);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  function select(index: number) {
    const track = section.current;
    const panel = stage.current;
    if (!track || !panel || !photo.current) return;
    const distance = track.offsetHeight - panel.offsetHeight;
    if (!distance || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      photo.current.src = frameUrl(scenes[index].frame);
      setCurrent(index);
      return;
    }
    window.scrollTo({ top: scenes[index].stop * distance, behavior: 'smooth' });
  }

  return (
    <section className={styles.tour} ref={section} aria-label="Explore Solytes services">
      <div className={styles.stage} ref={stage} data-scene={current}>
        {/* Frame swaps are managed by the player after hydration. */}
        <img ref={photo} className={styles.photo} src={frameUrl(0)} fetchPriority="high" alt="" />
        <img className={styles.dust} src="/solar-tour/cleaning.webp" fetchPriority="low" alt="" />
        <a
          className={styles.skip}
          href="#featured"
          onClick={(event) => {
            const featured = document.getElementById('featured');
            if (!featured) return;
            event.preventDefault();
            featured.focus({ preventScroll: true });
            featured.scrollIntoView({ behavior: 'instant' });
          }}
        >
          Skip tour <ChevronsDown size={16} aria-hidden="true" />
        </a>
        <div className={styles.copy} aria-live="polite" aria-atomic="true">
          <div key={scene.label} className={styles.words}>
            <span className={styles.caption}>
              <Sunrise size={20} aria-hidden="true" /> {scene.caption}
            </span>
            <h1>{scene.title[0]}<br />{scene.title[1]}</h1>
          </div>
          {scene.href ? (
            <Link className="button button-dark" href={scene.href}>
              {scene.action} <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          ) : (
            <button className="button button-dark" type="button" onClick={() => select(1)}>
              <span className={styles.scrollLabel}>{scene.action}</span>
              <span className={styles.staticLabel}>Explore lighting</span>
              <ArrowDown size={17} aria-hidden="true" />
            </button>
          )}
        </div>
        <nav className={styles.chapters} aria-label="Tour scenes">
          {scenes.map(({ label }, index) => (
            <button key={label} type="button" aria-current={current === index ? 'step' : undefined}
              onClick={() => select(index)}>
              <span aria-hidden="true">0{index + 1}</span>{label}
            </button>
          ))}
        </nav>
      </div>
    </section>
  );
}
