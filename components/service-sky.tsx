'use client';

import { useEffect, useRef } from 'react';
import styles from './solar-hero.module.css';

// Cloud lobes in a 1264 × 720 sky, with the brightest edges facing up and right.
const banks = [
  [40, 566, 174], [125, 433, 108], [215, 332, 113], [294, 373, 128],
  [344, 456, 152], [455, 495, 137], [530, 468, 77], [485, 638, 183],
  [244, 673, 253], [756, 710, 107], [844, 670, 96], [919, 743, 98],
  [1015, 526, 61], [1096, 516, 46], [1171, 509, 62], [1272, 556, 114],
  [1240, 212, 70], [1325, 185, 98],
];

function noise(x: number, y: number) {
  const i = Math.floor(x);
  const j = Math.floor(y);
  const u = x - i;
  const v = y - j;
  const hash = (a: number, b: number) => {
    let n = Math.imul(a, 374761393) + Math.imul(b, 668265263);
    n = Math.imul(n ^ (n >>> 13), 1274126177);
    return n / 2147483648;
  };
  return (1 - v) * ((1 - u) * hash(i, j) + u * hash(i + 1, j)) +
    v * ((1 - u) * hash(i, j + 1) + u * hash(i + 1, j + 1));
}

const bayer = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

function* paint(canvas: HTMLCanvasElement) {
  const context = canvas.getContext('2d');
  if (!context) return;
  const width = Math.min(960, Math.ceil(canvas.clientWidth / 2));
  const tiled = canvas.parentElement?.hasAttribute('data-backdrop');
  const tileHeight = tiled ? canvas.clientHeight / 3 : canvas.clientHeight;
  const height = Math.min(640, Math.ceil(tileHeight / 2));
  if (!width || !height) return;
  canvas.width = width;
  canvas.height = tiled ? height * 3 : height;
  const pixels = context.createImageData(width, height);
  const scale = 720 / height;
  for (let row = 0; row < height; row++) {
    yield;
    const y = row * scale;
    for (let col = 0; col < width; col++) {
      const x = col * 1264 / width;
      let edge = -Infinity;
      let highlight = -Infinity;
      for (const [cx, cy, r] of banks) {
        const dx = x - cx;
        const dy = y - cy;
        if (Math.abs(dx) > r + 60 || Math.abs(dy) > r + 60) continue;
        const depth = r - Math.sqrt(dx * dx + dy * dy);
        edge = Math.max(edge, depth);
        highlight = Math.max(highlight, depth + (dy - dx) * .25);
      }
      if (edge < -60) continue;
      const detail = noise(x / 32, y / 32) + .55 * noise(x / 14, y / 14)
        + .28 * noise(x / 6, y / 6) + .16 * noise(x / 2, y / 2);
      const density = edge + 26 * detail;
      const light = Math.max(-1, Math.min(1, (edge - highlight) / 24));
      const tone = Math.min(.52 + .45 * light + .31 * detail + .24 * noise(x / 74, y / 74),
        .55 + density / (x > 960 ? 48 : 12));
      if (tone > (bayer[(row % 4) * 4 + col % 4] + .5) / 16) {
        const offset = (row * width + col) * 4;
        pixels.data.fill(255, offset, offset + 4);
      }
    }
  }
  context.putImageData(pixels, 0, 0);
  if (tiled) {
    // Mirror the middle tile so both seams match as the sky wraps.
    context.putImageData(pixels, 0, height * 2);
    context.setTransform(1, 0, 0, -1, 0, height * 2);
    context.drawImage(canvas, 0, 0, width, height, 0, 0, width, height);
  }
}

export function ServiceSky({ backdrop = false }: { backdrop?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || !backdrop) return;

    const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
    const moveClouds = () => {
      const cycle = canvas.clientHeight * 2 / 3;
      if (!cycle) return;
      const offset = (Math.max(0, window.scrollY) * 0.32) % cycle;
      canvas.style.translate = `0 -${offset}px`;
    };
    const resize = new ResizeObserver(moveClouds);
    const syncMotion = () => {
      if (motion.matches) {
        resize.observe(canvas);
        window.addEventListener('scroll', moveClouds, { passive: true });
        moveClouds();
      } else {
        resize.disconnect();
        window.removeEventListener('scroll', moveClouds);
        canvas.style.translate = '';
      }
    };
    syncMotion();
    motion.addEventListener('change', syncMotion);
    return () => {
      motion.removeEventListener('change', syncMotion);
      window.removeEventListener('scroll', moveClouds);
      resize.disconnect();
    };
  }, [backdrop]);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    // Spread the one-time rasterization across frames to keep scrolling responsive.
    let frame = 0;
    const resize = new ResizeObserver(() => {
      cancelAnimationFrame(frame);
      const rows = paint(canvas);
      const draw = () => {
        const deadline = performance.now() + 4;
        do {
          if (rows.next().done) return;
        } while (performance.now() < deadline);
        frame = requestAnimationFrame(draw);
      };
      frame = requestAnimationFrame(draw);
    });
    resize.observe(canvas);
    return () => {
      resize.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);
  return <div className={styles.sky} data-backdrop={backdrop || undefined} aria-hidden="true"><canvas ref={ref} /></div>;
}
