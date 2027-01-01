'use client';

import { useState } from 'react';
import { ArrowUpRight, ClipboardList, House, Landmark, SunMedium } from 'lucide-react';
import Link from '@/components/site-link';
import styles from './pm-surya-ghar.module.css';

const tiers = [
  { size: '1 kW', amount: 30000, calculation: '₹30,000 for the first kW.' },
  { size: '2 kW', amount: 60000, calculation: '₹30,000 per kW for the first 2 kW.' },
  { size: '3 kW+', amount: 78000, calculation: '₹60,000 for the first 2 kW plus ₹18,000 for the third. The subsidy stops increasing at 3 kW.' },
];

const steps = [
  { Icon: ClipboardList, title: 'Register your home', copy: 'On the national portal, select Kerala and your electricity provider. Enter the consumer number from your bill.' },
  { Icon: House, title: 'Select Solytes', copy: 'Choose Solytes as your registered vendor on the portal. After approval, our team installs and tests your rooftop system.' },
  { Icon: Landmark, title: 'Claim the subsidy', copy: 'Complete metering, inspection and commissioning with your provider. Verify your bank or loan details on the portal and submit your claim.' },
];

export function PMSuryaGhar() {
  const [selected, setSelected] = useState(2);
  const tier = tiers[selected];

  return (
    <section className={styles.scheme} id="pm-surya-ghar" aria-labelledby="scheme-title">
      <div className={styles.overview}>
        <div className={styles.intro}>
          <span className={styles.label}><SunMedium size={19} aria-hidden="true" /> Residential solar subsidy</span>
          <h2 id="scheme-title">PM Surya Ghar<br />Muft Bijli Yojana</h2>
          <p>Eligible households in Kerala can get <strong>up to ₹78,000</strong> in central support for a new grid-connected rooftop solar system.</p>
          <p>Solytes is a registered vendor under PM Surya Ghar. We’ll assess your roof, review your electricity bill and recommend a system size for your home.</p>
          <div className={styles.actions}>
            <Link className={styles.apply} href="/solar-installation#request">
              Book a site visit with Solytes
            </Link>
            <a className={styles.portal} href="https://pmsuryaghar.gov.in/#/" target="_blank" rel="noopener noreferrer">
              Apply on the official portal <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
        <figure className={styles.chart}>
          <figcaption>Subsidy by system size</figcaption>
          <p>Choose a capacity to see the breakdown.</p>
          <div className={styles.bars}>
            {tiers.map(({ size, amount }, index) => (
              <button key={size} type="button" aria-pressed={selected === index}
                onClick={() => setSelected(index)}>
                <strong>₹{amount.toLocaleString('en-IN')}</strong>
                <span className={styles.column} style={{ height: (amount / 78000) * 68 + '%' }} />
                <span className={styles.size}>{size}</span>
              </button>
            ))}
          </div>
          <div className={styles.breakdown} aria-live="polite" aria-atomic="true">
            <b>{tier.size} · ₹{tier.amount.toLocaleString('en-IN')}</b>
            <span>{tier.calculation}</span>
          </div>
        </figure>
      </div>
      <ol className={styles.steps} aria-label="How to apply">
        {steps.map(({ Icon, title, copy }, index) => (
          <li key={title}>
            <div><Icon size={21} aria-hidden="true" /><span>Step {index + 1}</span></div>
            <h3>{title}</h3>
            <p>{copy}</p>
          </li>
        ))}
      </ol>
      <footer className={styles.sources}>
        <span>Illustrative amounts for individual homes in Kerala. Final support depends on eligibility and approval.</span>
        <a href="https://mnre.gov.in/static/uploads/2025/07/fa89c9df8a171d9bfb30e3c7124fd12e.pdf#page=5" target="_blank" rel="noopener noreferrer">MNRE guidelines (PDF)</a>
        <a href="https://ekiran.kseb.in/public/" target="_blank" rel="noopener noreferrer">KSEB rooftop portal</a>
      </footer>
    </section>
  );
}
