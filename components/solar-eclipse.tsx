'use client';

import { useState } from 'react';
import Image from './optimized-image';
import styles from '../app/not-found.module.css';

export function SolarEclipse() {
  const [night, setNight] = useState(false);
  return (
    <>
      <div className={styles.scene} data-night={night} aria-hidden="true">
        <Image src="/solytes-field-home-day-v3.png" alt="" fill priority />
        <Image src="/solytes-field-home-night-v3.png" alt="" fill loading="eager" />
      </div>
      <div className={styles.number}>
        <span aria-hidden="true">4</span>
        <button
          type="button"
          className={styles.eclipse}
          onClick={() => setNight(!night)}
          aria-pressed={night}
          aria-label="Night view"
          title={night ? 'Bring back the sun' : 'Switch to night'}
        />
        <span aria-hidden="true">4</span>
      </div>
    </>
  );
}
