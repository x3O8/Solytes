'use client';

import Image from '@/components/optimized-image';
import { LocateFixed, MapPin, Minus, Plus, X } from 'lucide-react';
import { useEffect, useId, useRef, useState } from 'react';
import styles from './cleaning-location.module.css';

const TILE = 256;
const RAD = Math.PI / 180;
const KERALA = { latitude: 10.5, longitude: 76.25 };
type Point = { x: number; y: number };
type Coordinates = { latitude: number; longitude: number };

// Web Mercator normalized to [0, 1]. Keeping the centre independent of zoom
// ensures the pin stays on the same rooftop when the view changes.
function project({ latitude, longitude }: Coordinates): Point {
  const lat = Math.max(-85, Math.min(85, latitude));
  return {
    x: (longitude + 180) / 360,
    y: (1 - Math.asinh(Math.tan(lat * RAD)) / Math.PI) / 2,
  };
}

function coordinates({ x, y }: Point) {
  const lat = Math.atan(Math.sinh(Math.PI * (1 - 2 * y))) / RAD;
  return `${lat.toFixed(6)}, ${(x * 360 - 180).toFixed(6)}`;
}

function MapDialog({ initial, close, confirm }: {
  initial: Coordinates | null;
  close: () => void;
  confirm: (value: string) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const viewport = useRef<HTMLButtonElement>(null);
  const drag = useRef<Point | null>(null);
  const moved = useRef(false);
  const title = useId();
  const [size, setSize] = useState({ width: 0, height: 0 });
  const [centre, setCentre] = useState(() => project(initial ?? KERALA));
  const [zoom, setZoom] = useState(initial ? 17 : 7);
  const [changed, setChanged] = useState(Boolean(initial));
  const [locating, setLocating] = useState(false);
  const [status, setStatus] = useState('');
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const map = viewport.current;
    if (!map) return;
    dialog.current?.showModal();
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setSize({ width, height });
    });
    observer.observe(map);
    return () => observer.disconnect();
  }, []);

  function locate() {
    function unavailable() {
      setLocating(false);
      setStatus('Location unavailable. Move the map or enter your town instead.');
    }
    if (!navigator.geolocation) return unavailable();
    setLocating(true);
    setStatus('Finding your location…');
    navigator.geolocation.getCurrentPosition(({ coords }) => {
      setCentre(project(coords));
      setZoom(17);
      setChanged(true);
      setLocating(false);
      setStatus('Check the pin and adjust it if needed.');
    }, unavailable, { timeout: 10000, enableHighAccuracy: true });
  }

  const pixels = TILE * 2 ** zoom;
  function move(x: number, y: number) {
    setChanged(true);
    setCentre((prev) => ({
      x: Math.max(0, Math.min(1, prev.x + x / pixels)),
      y: Math.max(0, Math.min(1, prev.y + y / pixels)),
    }));
  }

  // Draw only the tiles currently visible inside the open dialog.
  const left = Math.round(centre.x * pixels - size.width / 2);
  const top = Math.round(centre.y * pixels - size.height / 2);
  const tiles = [];
  for (let x = Math.max(0, Math.floor(left / TILE)); x * TILE < Math.min(pixels, left + size.width); x++) {
    for (let y = Math.max(0, Math.floor(top / TILE)); y * TILE < Math.min(pixels, top + size.height); y++) {
      const key = `${zoom}/${x}/${y}`;
      tiles.push(
        <Image loading="eager" alt="" draggable={false} key={key} width={TILE} height={TILE}
          src={`https://tile.openstreetmap.org/${key}.png`}
          style={{ left: x * TILE - left, top: y * TILE - top }}
          onError={() => setFailed(true)} />,
      );
    }
  }

  return (
    <dialog ref={dialog} className={styles.dialog} aria-labelledby={title} onClose={close}>
      <div className={styles.row}>
        <h3 id={title}>Pin your cleaning site</h3>
        <button type="button" aria-label="Cancel" onClick={() => dialog.current?.close()}><X size={20} /></button>
      </div>
      <p>Tap the map or drag it under the pin. Use the arrow keys to move and + or − to zoom.</p>
      <div className={styles.frame}>
        <button type="button" ref={viewport} className={styles.map} aria-label="Move cleaning site pin"
          disabled={locating}
          onPointerDown={(event) => {
            if (!event.isPrimary || event.button !== 0) return;
            event.currentTarget.setPointerCapture(event.pointerId);
            moved.current = false;
            drag.current = { x: event.clientX, y: event.clientY };
          }}
          onPointerMove={(event) => {
            if (!drag.current || !event.isPrimary) return;
            if (!moved.current && Math.hypot(event.clientX - drag.current.x, event.clientY - drag.current.y) < 4) return;
            moved.current = true;
            move(drag.current.x - event.clientX, drag.current.y - event.clientY);
            drag.current = { x: event.clientX, y: event.clientY };
          }}
          onLostPointerCapture={() => { drag.current = null; }}
          onClick={(event) => {
            if (event.detail === 0 || moved.current) return;
            const bounds = event.currentTarget.getBoundingClientRect();
            move(event.clientX - bounds.left - bounds.width / 2, event.clientY - bounds.top - bounds.height / 2);
            if (zoom < 15) setZoom(zoom + 2);
          }}
          onKeyDown={(event) => {
            switch (event.key) {
              case 'ArrowLeft': move(-32, 0); break;
              case 'ArrowRight': move(32, 0); break;
              case 'ArrowUp': move(0, -32); break;
              case 'ArrowDown': move(0, 32); break;
              case '+': case '=': setZoom(Math.min(19, zoom + 1)); break;
              case '-': setZoom(Math.max(6, zoom - 1)); break;
              default: return;
            }
            event.preventDefault();
          }}>
          {tiles}
          <MapPin size={36} className={styles.pin} fill="#105e47" color="white" />
        </button>
        <div className={styles.zoom}>
          <button type="button" aria-label="Zoom in" disabled={zoom === 19} onClick={() => setZoom(zoom + 1)}><Plus size={18} /></button>
          <button type="button" aria-label="Zoom out" disabled={zoom === 6} onClick={() => setZoom(zoom - 1)}><Minus size={18} /></button>
        </div>
        <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">© OpenStreetMap contributors</a>
      </div>
      <output>{failed ? 'Some map tiles failed to load. You can close this map and enter your town instead.' : status || coordinates(centre)}</output>
      <div className={styles.row}>
        <button type="button" onClick={locate} disabled={locating}><LocateFixed size={16} /> Use my location</button>
        <button type="button" className={styles.confirm} disabled={!changed || locating}
          onClick={() => { confirm(coordinates(centre)); dialog.current?.close(); }}>Use pin</button>
      </div>
    </dialog>
  );
}

export function CleaningLocation({ disabled, invalid }: { disabled: boolean; invalid: boolean }) {
  const input = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [initial, setInitial] = useState<Coordinates | null>(null);

  function chooseLocation() {
    const [latitude, longitude] = (input.current?.value ?? '').split(',').map(Number);
    setInitial(Math.abs(latitude) <= 85 && Math.abs(longitude) <= 180 ? { latitude, longitude } : null);
    setOpen(true);
  }

  return (
    <div className={styles.field}>
      <label>
        Site location
        <input ref={input} name="location" required maxLength={120} disabled={disabled}
          placeholder="Town or locality" autoComplete="address-level2" aria-invalid={invalid || undefined}
          aria-describedby={invalid ? 'contact-form-error' : undefined} />
      </label>
      <button type="button" className={styles.trigger} disabled={disabled} onClick={chooseLocation}>
        <MapPin size={16} /> Choose on map
      </button>
      {open && <MapDialog initial={initial} close={() => setOpen(false)} confirm={(value) => {
        if (input.current) input.current.value = value;
      }} />}
    </div>
  );
}
