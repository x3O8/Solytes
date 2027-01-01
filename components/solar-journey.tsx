'use client';

import { ArrowRight, ArrowUpRight, Calculator, SunMedium, Droplets } from 'lucide-react';
import { useState } from 'react';
import Image from '@/components/optimized-image';
import Link from '@/components/site-link';
import { ProductShowcase } from '@/components/product-showcase';
import { PMSuryaGhar } from './pm-surya-ghar';
import styles from './solar-journey.module.css';

// An illustrative clear day sampled every 15 minutes, from 06:00 to 18:00.
const samples = Array.from({ length: 49 }, (_, i) => {
  const clean = 4 * Math.sin(Math.PI * i / 48) ** 1.65;
  return { clean, dusty: clean * 0.85 };
});
const x = (index: number) => 28 + index * 8;
const y = (kw: number) => 138 - kw * 31;
const line = (series: 'clean' | 'dusty') =>
  samples.map((sample, i) => `${x(i)},${y(sample[series]).toFixed(2)}`).join(' ');
const cleanLine = line('clean');
const dustyLine = line('dusty');

function ProductionChart() {
  const [index, setIndex] = useState(24);
  const sample = samples[index];
  const time = `${String(6 + Math.floor(index / 4)).padStart(2, '0')}:${String(index % 4 * 15).padStart(2, '0')}`;

  return (
    <figure className={styles.chart}>
      <div className={styles.chartHeader}>
        <strong>Solar output</strong>
        <span>{time}</span>
      </div>
      <div className={styles.legend}>
        <div><span>Clean panels</span><strong>{sample.clean.toFixed(2)} <small>kW</small></strong></div>
        <div><span>Dusty panels</span><strong>{sample.dusty.toFixed(2)} <small>kW</small></strong></div>
      </div>
      <div className={styles.plot}>
        <svg role="img" viewBox="0 0 438 172" aria-labelledby="production-graph-title">
          <title id="production-graph-title">Example solar output from 6 am to 6 pm. At noon clean panels produce 4 kW and dusty panels produce 3.4 kW.</title>
          <defs>
            <linearGradient id="output-fill" x1="0" y1="0" x2="0" y2="1">
              <stop stopColor="#f5c400" stopOpacity=".19" />
              <stop offset="1" stopColor="#f5c400" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[0, 1, 2, 3, 4].map(kw => (
            <g key={kw}>
              <line x1="28" x2="412" y1={y(kw)} y2={y(kw)} stroke="#e6e6e6" strokeDasharray={kw ? '3 4' : undefined} />
              <text x="10" y={y(kw) + 4}>{kw}</text>
            </g>
          ))}
          {['6 am', '9 am', 'Noon', '3 pm', '6 pm'].map((label, i) =>
            <text key={label} x={x(i * 12)} y="163" textAnchor="middle">{label}</text>
          )}
          <polygon points={cleanLine} fill="url(#output-fill)" />
          <polyline points={cleanLine} stroke="var(--clean)" />
          <polyline points={dustyLine} stroke="var(--dusty)" strokeDasharray="6 5" />
          <line x1={x(index)} x2={x(index)} y1="10" y2="138" stroke="#696969" strokeWidth="1.4" strokeDasharray="3 4" />
          <circle cx={x(index)} cy={y(sample.clean)} r="6" fill="var(--clean)" />
          <circle cx={x(index)} cy={y(sample.dusty)} r="6" fill="var(--dusty)" />
        </svg>
        <input type="range" aria-label="Compare output by time of day" min="0" max="48"
          value={index} aria-valuetext={`${time}, clean ${sample.clean.toFixed(2)} kW, dusty ${sample.dusty.toFixed(2)} kW`}
          onChange={event => setIndex(Number(event.target.value))}
          onPointerMove={event => {
            if (event.pointerType !== 'mouse') return;
            const bounds = event.currentTarget.getBoundingClientRect();
            setIndex(Math.max(0, Math.min(48, Math.round(48 * (event.clientX - bounds.left) / bounds.width))));
          }} />
      </div>
      <figcaption>This example assumes dust reduces output by 15%. Actual losses vary.</figcaption>
    </figure>
  );
}

export function SolarJourney() {
  return (
    <div className={styles.journey}>
      <ProductShowcase home />
      <div className={`shell ${styles.services}`}>
        <PMSuryaGhar />
        <section id="services" className={styles.service} aria-labelledby="roof-title">
          <div className={styles.copy}>
            <span className={styles.label}><SunMedium size={18} /> Rooftop installation</span>
            <h2 id="roof-title">Solar for <br />your home</h2>
            <p>Start with a recent electricity bill. We use your monthly power consumption to estimate the size of your system and how much roof space it needs.</p>
            <p>On a site visit, we check shade, roof access and wiring routes. You can then compare the panel layout, expected output and installation costs before you decide.</p>
            <div className={styles.actions}>
              <Link href="/calculator" className={styles.action}><Calculator size={18} /> Size my system</Link>
              <Link href="/solar-installation#request" className={styles.secondary}>Book a site visit <ArrowUpRight size={17} /></Link>
              <Link href="/solar-installation#process" className={styles.secondary}>Installation guide <ArrowUpRight size={17} /></Link>
            </div>
          </div>
          <div className={styles.photo}>
            <Image src="/solar-tour/installation.jpg" alt="Installers mounting solar panels on a pitched roof" fill sizes="(max-width: 800px) 94vw, 48vw" />
          </div>
        </section>
        <section className={styles.service} aria-labelledby="care-title">
          <div className={styles.photo}>
            <Image src="/solar-tour/maintenance.jpg" alt="Technician brushing a solar array from a raised platform" fill sizes="(max-width: 800px) 94vw, 48vw" />
          </div>
          <div className={styles.copy}>
            <span className={styles.label}><Droplets size={17} /> Maintenance</span>
            <h2 id="care-title">Keep your panels working efficiently</h2>
            <p>Compare output on days with similar sunshine. A gradual drop can point to dust or new shade. A sudden drop or an inverter alert calls for a technician.</p>
            <ProductionChart />
            <div className={styles.actions}>
              <Link href="/panel-cleaning#request" className={styles.action}>Request panel cleaning <ArrowRight size={17} /></Link>
              <Link href="/panel-cleaning#process" className={styles.secondary}>How cleaning works <ArrowUpRight size={17} /></Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
