'use client';

import { useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, Check } from 'lucide-react';
import styles from './solar-service.module.css';

const installation = [
  ['Usage', 'Start with your electricity bill', 'Find the units used on your last bill. For a two-month bill, divide the units by two. A year of bills gives a better picture if you use more air conditioning in summer.', 'Tell us about any new loads, such as an electric car or a second AC.'],
  ['Roof', 'Find the sunniest roof area', 'We measure the shade from trees, tanks and nearby buildings. We also check the roof condition, safe access and the cable route to your distribution board.', 'Allow roughly 270 sq ft for 3 kW or 450 sq ft for 5 kW. Walkways and shade can increase the area needed.'],
  ['Design', 'Compare the system layout', 'Your proposal should show panel positions, inverter capacity, expected yearly generation and warranties. Check which mounting and electrical work the quote includes.', 'Need power during an outage? A standard grid-connected system shuts off. Ask about backup equipment before approving the design.'],
  ['Approvals', 'Check approvals before work', 'Match the account name and consumer number to your KSEB bill. If you plan to claim a residential subsidy, check eligibility and register through PM Surya Ghar before installation.', 'Confirm who will submit the utility paperwork, arrange metering and cover additional fees.'],
  ['Install', 'Fit and test the system', 'The crew anchors the mounts, installs the panels and connects the inverter, earthing and protective devices. They check the wiring and output before utility inspection.', 'Wait for the required metering and utility permission before exporting electricity.'],
  ['Handover', 'Read your first solar bill', 'Your monitoring app shows all the energy you generate. The meter records what you draw from the grid and what you export. Check the export credit and fixed charges on your bill.', 'Keep the commissioning certificate, invoice, equipment serial numbers and warranties together.'],
];
const cleaning = [
  ['Output', 'Compare similar sunny days', 'Check the daily generation in your inverter app. A gradual dip can follow a dusty spell. New shade or cloudy weather can also lower output.', 'If the inverter shows a fault or production stops suddenly, ask a technician to diagnose it first.'],
  ['Access', 'Show us the site', 'Share your town or pin the roof on the booking map. Include the number of panels, building height and available access so we can plan the visit.', 'A photo taken from a safe location helps us identify access equipment. Stay off the roof.'],
  ['Price', 'Agree on the visit price', 'Confirm the wash, travel, visual inspection and any minimum charge. Ask whether output testing or lifting equipment costs extra.', 'The estimator below lets you compare a single visit with several visits a year.'],
  ['Prepare', 'Prepare for the crew', 'Point out the water supply and clear the agreed access route. Keep children and pets away while the crew checks roof conditions and the array.', 'The crew may reschedule if the roof is unsafe or the modules are too hot.'],
  ['Wash', 'Clean and inspect the panels', 'The team uses water and gentle tools suited to the manufacturer’s instructions. They check for visible cracks, loose mounts and damaged cables.', 'Electrical testing, repairs and replacement parts require separate approval.'],
  ['Review', 'Check generation again', 'Compare readings over the next few clear days. If output stays low, share the readings with a technician so they can check for other issues.', 'Choose the next visit based on local dust, tree cover and rainfall.'],
];

export function ServiceGuide({ home }: { home: boolean }) {
  const steps = home ? installation : cleaning;
  const [active, setActive] = useState(0);
  const [, title, body, tip] = steps[active];
  return (
    <section className={styles.guide} id="process" aria-labelledby="guide-title">
      <h2 id="guide-title">{home ? 'Your installation, step by step' : 'Your panel cleaning visit'}</h2>
      <div className={styles.track} aria-label="Choose a step">
        {steps.map(([label, heading], i) => (
          <button key={label} type="button" onClick={() => setActive(i)}
            aria-current={active === i ? 'step' : undefined} aria-label={`Step ${i + 1}: ${heading}`}
            data-past={i < active}>
            <span>{i < active ? <Check size={18} /> : i + 1}</span>
            <small>{label}</small>
          </button>
        ))}
      </div>
      <div className={styles.slide}>
        <div aria-live="polite" aria-atomic="true">
          <span className="kicker">Step {active + 1} of {steps.length}</span>
          <h3>{title}</h3>
          <p>{body}</p>
        </div>
        <p className={styles.tip}>{tip}</p>
      </div>
      <div className={styles.controls}>
        <button type="button" disabled={active === 0} onClick={() => setActive(active - 1)}><ArrowLeft size={17} /> Back</button>
        {active < steps.length - 1
          ? <button type="button" onClick={() => setActive(active + 1)}>Next step <ArrowRight size={17} /></button>
          : <a href="#costs">Estimate costs <ArrowDown size={17} /></a>}
      </div>
    </section>
  );
}

const inr = (value: number) => '₹' + value.toLocaleString('en-IN');
export function ServiceEstimate({ home }: { home: boolean }) {
  const [size, setSize] = useState(home ? 3 : 10);
  const [visits, setVisits] = useState(1);
  const [includeAid, setIncludeAid] = useState(false);
  const gross = Math.round((236000 * size / 3) / 1000) * 1000;
  const subsidy = Math.min(size, 2) * 30000 + (size >= 3 ? 18000 : 0);
  const wash = size * 80;
  const rows = home ? [
    [`${size} kW grid-connected installation`, inr(gross)],
    ['Utility fees and roof upgrades', 'Extra'],
    ['Possible subsidy if approved', includeAid ? '−' + inr(subsidy) : 'Excluded'],
    [includeAid ? 'After assistance, before extras' : 'Before assistance and extras', inr(gross - (includeAid ? subsidy : 0))],
  ] : [
    [`${size} panels × ₹80`, inr(wash)],
    ['Travel per visit', '₹300'],
    ['Visual inspection', 'Included'],
    ['One visit', inr(wash + 300)],
    [`Annual cost for ${visits} ${visits === 1 ? 'visit' : 'visits'}`, inr((wash + 300) * visits)],
  ];
  return (
    <section className={styles.costs} id="costs" aria-labelledby="cost-title">
      <div>
        <span className="kicker">Planning estimate</span>
        <h2 id="cost-title">{home ? 'What could solar cost?' : 'What could a wash cost?'}</h2>
        <label className={styles.range}>
          {home ? 'System size' : 'Panel count'} <strong>{size}{home ? ' kW' : ' panels'}</strong>
          <input type="range" min="1" max={home ? 10 : 50} value={size} onChange={e => setSize(e.currentTarget.valueAsNumber)} />
        </label>
        {home ? (
          <label className={styles.choice}><input type="checkbox" checked={includeAid} onChange={e => setIncludeAid(e.target.checked)} /> Include potential subsidy</label>
        ) : (
          <label className={styles.range}>Visits per year <strong>{visits}</strong>
            <input type="range" min="1" max="12" value={visits} onChange={e => setVisits(e.currentTarget.valueAsNumber)} />
          </label>
        )}
      </div>
      <div>
        <table aria-live="polite">
          <caption>{home ? 'Estimated installation costs' : 'Estimated cleaning costs'}</caption>
          <tbody>{rows.map(([label, price]) => <tr key={label}><th scope="row">{label}</th><td>{price}</td></tr>)}</tbody>
        </table>
        <p>{home
          ? 'Based on a ₹2,36,000 example for 3 kW with panels, inverter, mounts, wiring, installation and taxes. Other sizes scale proportionally, rounded to ₹1,000. Actual rates vary by site and equipment. Batteries are separate.'
          : 'Assumes water on site, easy access and local travel. Ask about minimum fees, extra travel, lifting equipment and repairs before booking.'}</p>
      </div>
    </section>
  );
}
