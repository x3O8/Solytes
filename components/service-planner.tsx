'use client';

import { useState } from 'react';
import styles from './solar-service.module.css';

const inr = (value: number) => '₹' + value.toLocaleString('en-IN');
export function InstallationEstimate() {
  const [size, setSize] = useState(3);
  const [includeAid, setIncludeAid] = useState(false);
  const gross = Math.round((236000 * size / 3) / 1000) * 1000;
  const subsidy = Math.min(size, 2) * 30000 + (size >= 3 ? 18000 : 0);
  const rows = [
    [`${size} kW grid-connected installation`, inr(gross)],
    ['Utility fees and roof upgrades', 'Extra'],
    ['Possible subsidy if approved', includeAid ? '−' + inr(subsidy) : 'Excluded'],
    [includeAid ? 'After assistance, before extras' : 'Before assistance and extras', inr(gross - (includeAid ? subsidy : 0))],
  ];
  return (
    <section className={styles.costs} id="costs" aria-labelledby="cost-title">
      <div>
        <span className="kicker">Planning estimate</span>
        <h2 id="cost-title">What could solar cost?</h2>
        <label className={styles.range}>
          System size <strong>{size} kW</strong>
          <input type="range" min="1" max="10" value={size} onChange={e => setSize(e.currentTarget.valueAsNumber)} />
        </label>
        <label className={styles.choice}>
          <input type="checkbox" checked={includeAid} onChange={e => setIncludeAid(e.target.checked)} />
          Include potential subsidy
        </label>
      </div>
      <div>
        <table aria-live="polite">
          <caption>Estimated installation costs</caption>
          <tbody>{rows.map(([label, price]) => <tr key={label}><th scope="row">{label}</th><td>{price}</td></tr>)}</tbody>
        </table>
        <p>Based on a ₹2,36,000 example for 3 kW with panels, inverter, mounts, wiring, installation and taxes. Other sizes scale proportionally, rounded to ₹1,000. Actual rates vary by site and equipment. Batteries are separate.</p>
      </div>
    </section>
  );
}
