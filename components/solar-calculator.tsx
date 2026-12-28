'use client';

import Link from '@/components/site-link';
import { useSearchParams } from 'next/navigation';
import { ArrowRight, SunMedium, Receipt, Zap, House, Gauge, Compass, RotateCcw } from 'lucide-react';
import Image from '@/components/optimized-image';
import styles from './solar-calculator.module.css';
import { useMemo, useState } from 'react';

export function SolarCalculator() {
  const query = useSearchParams();
  const suppliedUnits = Number(query.get('units'));
  const hasUnits = Number.isFinite(suppliedUnits) && suppliedUnits >= 100 && suppliedUnits <= 12000;
  const [mode, setMode] = useState<'bill' | 'units'>(hasUnits ? 'units' : 'bill');
  const [bill, setBill] = useState(1875);
  const [units, setUnits] = useState(hasUnits ? suppliedUnits : 250);
  const [tariff, setTariff] = useState(7.5);
  const [sunHours, setSunHours] = useState(5);
  const [shade, setShade] = useState(10);
  const [growth, setGrowth] = useState(10);

  const [ev, setEv] = useState(false);

  const result = useMemo(() => {
    const monthlyUnits = mode === 'bill' ? bill / Math.max(tariff, 1) : units;
    const usableSun = sunHours * 0.78 * (1 - shade / 100);
    const baseKw = monthlyUnits / 30 / Math.max(usableSun, 1);
    const demandKw = baseKw * (1 + growth / 100);
    const householdSize = ev || demandKw > 3 ? 5 : 3;
    const recommended = Math.max(householdSize, Math.ceil(demandKw * 2) / 2);
    const annualGeneration = Math.round(
      recommended * sunHours * 365 * 0.78 * (1 - shade / 100),
    );
    const offset = Math.min(
      100,
      Math.round((annualGeneration / Math.max(monthlyUnits * 12, 1)) * 100),
    );
    return {
      monthlyUnits: Math.round(monthlyUnits),
      recommended,
      annualGeneration,
      offset,
      roofArea: Math.round(recommended * 90),
    };
  }, [mode, bill, units, tariff, sunHours, shade, growth, ev]);

  const byBill = mode === 'bill';
  const amount = byBill ? bill : units;
  const setAmount = byBill ? setBill : setUnits;
  const limit = byBill ? 100000 : 12000;
  const [entered, setEntered] = useState<string | null>(null);
  const amountLabel = byBill ? 'Average monthly bill' : 'Monthly electricity use';
  const format = (value: number) => value.toLocaleString('en-IN');
  const reset = () => {
    setEv(false);
    setEntered(null);
    setBill(1875);
    setUnits(hasUnits ? suppliedUnits : 250);
    setTariff(7.5);
    setSunHours(5);
    setShade(10);
    setGrowth(10);
  };

  return (
    <div className={`shell ${styles.page}`}>
      <header className={styles.intro}>
        <span><SunMedium size={18} /> Solar calculator</span>
        <h1>How much solar do you need?</h1>
        <p>Start with a recent electricity bill. Your estimate updates as you adjust the details.</p>
      </header>
      <div className={styles.layout}>
        <section className={styles.settings} aria-labelledby="usage-title">
          <div className={styles.heading}>
            <h2 id="usage-title">Your electricity use</h2>
            <button type="button" onClick={reset}><RotateCcw size={14} /> Reset</button>
          </div>
          <div className={styles.tabs}>
            <button type="button" aria-pressed={byBill} onClick={() => setMode('bill')}>
              <Receipt size={17} /> Monthly bill
            </button>
            <button type="button" aria-pressed={!byBill} onClick={() => setMode('units')}>
              <Zap size={17} /> Units used
            </button>
          </div>
          <div className={styles.usage}>
            <label htmlFor="amount">{amountLabel}</label>
            <div className={styles.amount}>
              {byBill && '₹'}
              <input id="amount" inputMode="numeric" type="text"
                aria-label={byBill ? 'Monthly bill in rupees' : 'Monthly use in kWh'}
                value={entered ?? format(amount)}
                onFocus={event => {
                  setEntered(String(amount));
                  event.currentTarget.select();
                }}
                onChange={event => {
                  const value = event.target.value.replace(/,/g, '');
                  if (!/^\d*$/.test(value) || Number(value) > limit) return;
                  setEntered(value);
                  if (Number(value) > 0) setAmount(Number(value));
                }}
                onBlur={() => setEntered(null)}
                onKeyDown={event => {
                  if (event.key === 'Enter') event.currentTarget.blur();
                }} />
              {!byBill && 'kWh'}
            </div>
          </div>
          <input type="range" id="usage" aria-label={amountLabel} min="1" max={limit} step="1"
            value={amount} onChange={event => setAmount(Number(event.target.value))} />
          <p className={styles.hint}>Billed every two months? Divide the {byBill ? 'amount' : 'units'} by two.</p>
          {byBill && (
            <div className={styles.field}>
              <label htmlFor="tariff">Average tariff <output htmlFor="tariff">₹{tariff.toFixed(2)} / unit</output></label>
              <input id="tariff" type="range" min="3" max="15" step=".5" value={tariff}
                onChange={event => setTariff(Number(event.target.value))} />
            </div>
          )}
          <label className={styles.ev}>
            <input type="checkbox" checked={ev} onChange={event => setEv(event.target.checked)} />
            I charge or plan to charge an EV at home
          </label>
          {ev && <p className={styles.hint}>We start at 5 kW for home charging. Include charging units in your monthly use once. For example, 10 kWh three times a week adds about 130 units a month.</p>}
          <div className={styles.options}>
            <label>Daily sunshine
              <select value={sunHours} onChange={event => setSunHours(Number(event.target.value))}>
                {[4, 4.5, 5, 5.5, 6].map(hours => <option value={hours} key={hours}>{hours} hours</option>)}
              </select>
            </label>
            <label>Roof shade
              <select value={shade} onChange={event => setShade(Number(event.target.value))}>
                <option value="0">Minimal</option>
                <option value="10">Some shade</option>
                <option value="20">Moderate</option>
                <option value="30">Heavy</option>
              </select>
            </label>
          </div>
          <div className={styles.field}>
            <label htmlFor="growth">Extra capacity for future use <output htmlFor="growth">{growth}%</output></label>
            <input id="growth" type="range" min="0" max="30" step="5" value={growth}
              onChange={event => setGrowth(Number(event.target.value))} />
          </div>
        </section>
        <aside className={styles.result} aria-label="Solar estimate">
          <div className={styles.landscape}>
            <Image src="/solar-landscape-continuum.png" alt="" fill priority sizes="(max-width: 800px) 94vw, 560px" />
            <div>
              <span>Estimated system size</span>
              <strong aria-live="polite">{result.recommended} <small>kW</small></strong>
            </div>
          </div>
          <div className={styles.summary}>
            <dl>
              <div><dt><SunMedium /> Annual production</dt><dd>{format(result.annualGeneration)} kWh</dd></div>
              <div><dt><House /> Roof area</dt><dd>{format(result.roofArea)} sq ft</dd></div>
              <div><dt><Gauge /> Monthly use</dt><dd>{format(result.monthlyUnits)} kWh</dd></div>
              <div><dt><Compass /> Energy covered</dt><dd>Up to {result.offset}%</dd></div>
            </dl>
            <Link href={`/contact?service=solar&capacity=${result.recommended}`} className={styles.action}>
              Request a site assessment <ArrowRight size={18} />
            </Link>
            <p>{result.recommended > 5
                ? 'Your estimated demand exceeds 5 kW. A site survey can confirm the extra capacity and roof space needed.'
                : ev ? 'We suggest at least 5 kW for home EV charging. Actual needs depend on driving distance and charging habits.'
                : result.recommended === 3 ? '3 kW is our starting size for a household. Low-use homes may benefit from a smaller system.'
                : 'Your estimated demand exceeds 3 kW, so we suggest the 5 kW household option.'}</p>
          </div>
        </aside>
      </div>
      <details className={styles.details}>
        <summary>How we calculate your estimate</summary>
        <p>We divide your monthly bill by your average tariff or use the units you enter. We assume 30 days per month, a 78% system performance ratio before shade and about 90 sq ft of roof per kW. After adding your chosen reserve, we suggest 3 kW for demand up to 3 kW and 5 kW for higher demand or home EV charging. Above 5 kW we round up to the next 0.5 kW.</p>
        <p>Annual production assumes 365 days at your selected average sunshine. Energy covered compares production with annual use. Actual bill savings depend on when you use power, fixed charges and export credits.</p>
      </details>
    </div>
  );
}
