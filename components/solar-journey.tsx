'use client';

import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import Image from '@/components/optimized-image';
import Link from '@/components/site-link';
import { ProductBanner } from '@/components/product-showcase';
import { formatPrice, products } from '@/lib/products';
import styles from './solar-journey.module.css';

const picks = [
  'solytes-multi-window-street-light-120w',
  'solytes-aluminium-flood-light-200w',
  'halo-garden-light',
  'solytes-5050-lens-street-light-300w',
  'solytes-abs-solar-flood-light-100w',
  'arc-solar-wall-light',
].map(slug => products.find(product => product.slug === slug));

function Estimate() {
  const [units, setUnits] = useState(450);
  // Match the full calculator's defaults, including 10% growth and half-kW sizing.
  const size = Math.ceil((units / 30 / 3.51) * 1.1 * 2) / 2;
  return (
    <div className={styles.tool}>
      <h3>How much solar does your home need?</h3>
      <label htmlFor="home-monthly-units">Monthly usage <b>{units} units</b></label>
      <input id="home-monthly-units" type="range" min="100" max="2000" step="50"
        value={units} onChange={event => setUnits(Number(event.target.value))} />
      <output htmlFor="home-monthly-units">Estimated system size <strong>{size} kW</strong></output>
      <small>For a two-month bill, divide the units by two. Roof angle and shade can change this estimate.</small>
      <Link href={`/calculator?units=${units}`}>Calculate savings <ArrowRight size={16} /></Link>
    </div>
  );
}

function ProductionChart() {
  const [loss, setLoss] = useState(15);
  return (
    <figure className={styles.tool}>
      <h3>Monthly production</h3>
      <label htmlFor="dust-loss">Assumed loss from dust <b>{loss}%</b></label>
      <input id="dust-loss" type="range" min="0" max="30" value={loss}
        onChange={event => setLoss(Number(event.target.value))} />
      {['Clean', 'Dusty'].map((label, i) => (
        <div className={styles.bar} key={label}>
          {label}
          <div><span style={{ width: `${100 - i * loss}%` }} /></div>
          <b>{400 - i * loss * 4} kWh</b>
        </div>
      ))}
      <figcaption>
        <output htmlFor="dust-loss">{4 * loss} kWh lost in this example</output>
        <small>Based on 400 kWh in a clean month with the same sunlight. Actual losses vary with dust and rainfall.</small>
      </figcaption>
    </figure>
  );
}

export function SolarJourney() {
  return (
    <div className={styles.journey}>
      <div id="featured" tabIndex={-1}>
        <div className={styles.stage}>
          <ProductBanner />
          <div className={styles.shop}>
            <nav className={styles.row} aria-label="Selected solar lights">
              {picks.map(item => item && (
                <Link key={item.slug} href={`/products/${item.slug}`}>
                  <Image src={item.image} width={180} height={132} alt="" />
                  <span>{item.name.replace(/^Solytes /, '')}</span>
                  <b>{formatPrice(item.price)}</b>
                </Link>
              ))}
            </nav>
            <Link href="/products" className={styles.action}>Shop now <ArrowRight size={18} /></Link>
          </div>
        </div>
      </div>
      <section id="services" className={styles.roof} aria-labelledby="roof-title">
        <div className={styles.copy}>
          <h2 id="roof-title">Solar for your home</h2>
          <p>We check your electricity use and the shade on your roof, plan the panel layout and install your system. After testing, we show you how to track its output.</p>
          <Estimate />
          <Link href="/solar-installation#request" className={styles.action}>Request a site assessment</Link>
        </div>
        <div className={styles.photo}>
          <Image src="/solar-application-home.png" alt="Rooftop solar installation on a Kerala home" fill sizes="(max-width: 760px) 100vw, 50vw" />
        </div>
      </section>
      <section className={styles.care} aria-labelledby="care-title">
        <div className={styles.photo}>
          <Image src="/solar-tour/cleaning.webp" alt="Dust and leaves on a rooftop solar panel" fill sizes="(max-width: 760px) 100vw, 50vw" />
        </div>
        <div className={styles.copy}>
          <h2 id="care-title">Are your panels producing less power?</h2>
          <p>Dust and leaves block sunlight. If your output has dropped on clear days, compare the difference below or ask us to check your panels.</p>
          <ProductionChart />
          <Link href="/panel-cleaning#request" className={styles.action}>Request panel cleaning</Link>
        </div>
      </section>
    </div>
  );
}
