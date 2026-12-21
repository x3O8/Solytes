'use client';

import { ArrowDown, ArrowUpRight, ChevronsDown, Sunrise } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import Link from '@/components/site-link';
import styles from './solar-tour.module.css';

const scenes = [
  {
    label: 'Overview', caption: 'Calicut, Kerala', title: ['Solar for', 'every home.'],
    action: 'Scroll to explore', href: '', stop: 0, frame: 0, focus: 80,
  },
  {
    label: 'Lighting', caption: 'Solar lighting', title: ['Light up', 'your space.'],
    action: 'View products', href: '/products', stop: 0.29, frame: 37, focus: 68,
  },
  {
    label: 'Installation', caption: 'Home solar installation & EPC', title: ['Power your', 'home.'],
    action: 'Explore installation', href: '/solar-installation', stop: 0.64, frame: 76, focus: 63,
  },
  {
    label: 'Cleaning', caption: 'Solar panel cleaning', title: ['Clear the', 'dust.'],
    action: 'Request cleaning', href: '/panel-cleaning', stop: 1, frame: 76, focus: 63,
  },
];

const last = scenes.length - 1;
const trigger = 8; // CSS pixels of native scrolling
const clamp = (x: number) => Math.min(1, Math.max(0, x));
const frameUrl = (n: number) => `/solar-tour/${n}.webp`;

// Hold the three resting frames and a small moving window of decoded frames.
// On a slow connection, keep showing the closest available image.
function createPlayer(photo: HTMLImageElement) {
  const cache = new Map<number, HTMLImageElement>();
  const stops = new Set(scenes.map(({ frame }) => frame));
  let target = 0;
  let shown = 0;

  function load(n: number) {
    if (n < 0 || n > scenes[last].frame || cache.has(n)) return;
    const image = new Image();
    cache.set(n, image);
    image.fetchPriority = n === target ? 'auto' : 'low';
    image.src = frameUrl(n);
    image.decode().then(() => {
      if (cache.get(n) !== image) return;
      if (Math.abs(n - target) < Math.abs(shown - target)) {
        photo.src = image.src;
        shown = n;
      }
    }).catch(() => {
      if (cache.get(n) === image) cache.delete(n);
    });
  }

  for (const stop of stops) load(stop);
  return {
    seek(frame: number) {
      const direction = frame >= target ? 1 : -1;
      target = frame;
      for (const key of cache.keys()) {
        if (!stops.has(key) && Math.abs(key - target) > 7) cache.delete(key);
      }
      load(frame);
      const ready = cache.get(frame);
      if (ready?.complete && ready.naturalWidth && shown !== frame) {
        photo.src = ready.src;
        shown = frame;
      }
      for (let i = 1; i <= 6; i++) load(frame + direction * i);
    },
    dispose() { cache.clear(); },
  };
}

function mountTour(
  track: HTMLElement,
  panel: HTMLElement,
  photo: HTMLImageElement,
  setScene: (index: number) => void,
) {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let player: ReturnType<typeof createPlayer> | undefined;
  let distance = 0;
  let active = 0;
  let displayed = -1;
  let camera = 0;
  let frame = -1;
  let raf = 0;
  let timer = 0;
  let touching = false;
  let outside = false;
  let lastWheel = -Infinity;
  let tail = false;

  const topFor = (index: number) => Math.round(distance * scenes[index].stop);

  function paint(progress: number) {
    camera = progress;
    let i = 0;
    while (i < last - 1 && progress > scenes[i + 1].stop) i++;
    const a = scenes[i];
    const b = scenes[i + 1];
    const t = clamp((progress - a.stop) / (b.stop - a.stop));
    const nextFrame = Math.round(a.frame + (b.frame - a.frame) * t);
    if (frame !== nextFrame) {
      player?.seek(nextFrame);
      frame = nextFrame;
    }
    panel.style.setProperty('--focus', `${a.focus + (b.focus - a.focus) * t}%`);
    panel.style.setProperty('--close-up', String(i === last - 1 ? t : 0));
    const scene = t < 0.5 ? i : i + 1;
    if (scene !== displayed) {
      displayed = scene;
      setScene(scene);
    }
  }

  function cancel() {
    window.clearTimeout(timer);
    cancelAnimationFrame(raf);
    timer = raf = 0;
  }

  function select(index: number) {
    cancel();
    active = index;
    tail = false;
    if (reduced.matches || !distance) {
      photo.src = frameUrl(scenes[index].frame);
      setScene(index);
      return;
    }
    const from = window.scrollY;
    const startView = camera;
    const endView = scenes[index].stop;
    const to = topFor(index);
    const started = performance.now();
    const duration = Math.min(1200, 730 + Math.abs(endView - startView) * 400);

    function tick(now: number) {
      const t = clamp((now - started) / duration);
      const ease = t * t * (3 - 2 * t);
      const y = Math.round(from + (to - from) * ease);
      // Drive the document and camera from one clock, including on 120 Hz screens.
      window.scrollTo({ top: y, behavior: 'instant' });
      paint(startView + (endView - startView) * ease);
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        raf = 0;
        tail = now - lastWheel < 140;
      }
    }

    if (Math.abs(from - to) <= 1 && Math.abs(startView - endView) < 0.001) {
      paint(scenes[index].stop);
    } else {
      raf = requestAnimationFrame(tick);
    }
  }

  // Observe momentum without cancelling wheel events or capturing page input.
  function onWheel() {
    const now = performance.now();
    if (now - lastWheel >= 140) tail = false;
    lastWheel = now;
  }

  function onScroll() {
    if (reduced.matches || !distance) return;
    const y = window.scrollY;
    const trailingWheel = performance.now() - lastWheel < 100;
    if (raf && active === last && trailingWheel && y > distance && y < distance + 120) return;
    if (!outside && tail && trailingWheel && Math.abs(y - topFor(active)) < 120) {
      if (Math.abs(y - topFor(active)) > 1) {
        window.scrollTo({ top: topFor(active), behavior: 'instant' });
      }
      return;
    }
    // Release the document below Cleaning. Skip links and anchor jumps win.
    if (y > distance + 1) {
      if (!outside) {
        cancel();
        outside = true;
        active = last;
        paint(1);
      }
      return;
    }
    if (outside) {
      if (touching) return;
      outside = false;
      if (y <= 1) {
        active = 0;
        paint(0);
        return;
      }
      active = last;
      select(last);
      return;
    }
    if (raf || touching || y < 0) return;
    const delta = y - topFor(active);
    if (Math.abs(delta) <= 1) return;
    if (timer) return;
    timer = window.setTimeout(() => {
      timer = 0;
      const movement = window.scrollY - topFor(active);
      if (Math.abs(movement) < trigger) return;
      const next = active + Math.sign(movement);
      if (next >= 0 && next <= last) select(next);
    }, 55);
  }

  function touchStart() {
    touching = true;
    tail = false;
    if (timer) {
      window.clearTimeout(timer);
      timer = 0;
    }
  }

  function touchEnd(event: TouchEvent) {
    if (event.touches.length) return;
    touching = false;
    onScroll();
  }

  function resize() {
    const previous = distance;
    distance = Math.max(0, track.offsetHeight - panel.offsetHeight);
    if (!distance || reduced.matches || distance === previous) return;
    if (previous && !outside && window.scrollY <= previous + 1) {
      cancel();
      window.scrollTo({ top: topFor(active), behavior: 'instant' });
      paint(scenes[active].stop);
    } else {
      outside = window.scrollY > distance + 1;
      const progress = clamp(window.scrollY / distance);
      paint(progress);
      active = displayed;
    }
  }

  function reset() {
    cancel();
    player?.dispose();
    player = undefined;
    active = distance = 0;
    tail = false;
    lastWheel = -Infinity;
    displayed = frame = -1;
    outside = touching = false;
    photo.src = frameUrl(0);
    panel.style.removeProperty('--focus');
    panel.style.removeProperty('--close-up');
    if (reduced.matches) {
      setScene(0);
    } else {
      player = createPlayer(photo);
      resize();
    }
  }

  reset();
  reduced.addEventListener('change', reset);
  window.addEventListener('resize', resize);
  window.addEventListener('wheel', onWheel, { passive: true });
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('touchstart', touchStart, { passive: true });
  window.addEventListener('touchend', touchEnd, { passive: true });
  window.addEventListener('touchcancel', touchEnd, { passive: true });

  return {
    select,
    cancel,
    dispose() {
      cancel();
      player?.dispose();
      reduced.removeEventListener('change', reset);
      window.removeEventListener('resize', resize);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('touchstart', touchStart);
      window.removeEventListener('touchend', touchEnd);
      window.removeEventListener('touchcancel', touchEnd);
    },
  };
}

export function SolarTour() {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const photo = useRef<HTMLImageElement>(null);
  const controller = useRef<ReturnType<typeof mountTour> | null>(null);
  const [current, setCurrent] = useState(0);
  const scene = scenes[current];

  useEffect(() => {
    if (!section.current || !stage.current || !photo.current) return;
    const tour = mountTour(section.current, stage.current, photo.current, setCurrent);
    controller.current = tour;
    return () => {
      controller.current = null;
      tour.dispose();
    };
  }, []);

  return (
    <section className={styles.tour} ref={section} aria-label="Explore Solytes services">
      <div className={styles.stage} ref={stage} data-scene={current}>
        <img ref={photo} className={styles.photo} src={frameUrl(0)} fetchPriority="high" alt="" />
        <img className={styles.dust} src="/solar-tour/cleaning.webp" fetchPriority="low" alt="" />
        <a
          className={styles.skip}
          href="#featured"
          onClick={(event) => {
            const featured = document.getElementById('featured');
            if (!featured) return;
            event.preventDefault();
            controller.current?.cancel();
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
            <button className="button button-dark" type="button" onClick={() => controller.current?.select(1)}>
              <span className={styles.scrollLabel}>{scene.action}</span>
              <span className={styles.staticLabel}>Explore lighting</span>
              <ArrowDown size={17} aria-hidden="true" />
            </button>
          )}
        </div>
        <nav className={styles.chapters} aria-label="Tour scenes">
          {scenes.map(({ label }, index) => (
            <button
              key={label}
              type="button"
              aria-current={current === index ? 'step' : undefined}
              onClick={() => controller.current?.select(index)}
            >
              <span aria-hidden="true">0{index + 1}</span>{label}
            </button>
          ))}
        </nav>
      </div>
    </section>
  );
}
