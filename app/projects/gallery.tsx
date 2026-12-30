'use client';

import { useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import Image from '@/components/optimized-image';
import Link from '@/components/site-link';
import styles from './projects.module.css';

const concepts = [
  {
    type: 'Residential', title: 'The garden house', image: '/solytes-residence.png',
    alt: 'A modern home surrounded by trees with solar panels on its flat roof',
    brief: 'Tall trees shade parts of the roof. We map the sunniest hours and leave a clear path to the water tank before choosing a panel layout.',
    focus: 'A roof that stays accessible',
    study: 'Start with a 3 kW layout and roughly 270 sq ft of clear roof. Mark out the tank, parapet shadows and a safe walkway first. If the remaining area falls short, compare a smaller array with a different panel orientation.',
    drawings: ['Morning and afternoon shade map', 'Panel positions and walkway widths', 'Inverter location and cable route'],
    question: 'Will the family add an electric car or another air conditioner?',
    link: '/solar-installation', action: 'Plan a home installation',
  },
  {
    type: 'Commercial', title: 'The workshop', image: '/solar-application-campus.png',
    alt: 'Solar arrays along the roof of a large industrial building',
    brief: 'The workshop uses most of its power during the day. We compare the shift schedule with expected solar output and plan roof access around deliveries.',
    focus: 'Power during the working day',
    study: 'Compare a full production day with a quiet weekend. Machinery may draw most of its power before noon, while the roof produces well into the afternoon. Model both schedules before deciding how much capacity to install.',
    drawings: ['Hourly demand against projected generation', 'Structural review of roof sheets and supports', 'Lifting zones and agreed shutdown windows'],
    question: 'Which machines can pause while the electrical connection is made?',
    link: '/contact?service=epc', action: 'Discuss a commercial roof',
  },
  {
    type: 'Institutional', title: 'The hillside campus', image: '/solytes-community-dawn.png',
    alt: 'A low building among trees in the hills at sunrise',
    brief: 'Classrooms and shared facilities run on different schedules. We review each building’s meter and plan installation in phases around the academic calendar.',
    focus: 'One campus, several meters',
    study: 'Pair each roof with its electricity account and compare term time with the holidays. Start with a building that uses power year-round. Review its monitoring data before planning the next phase.',
    drawings: ['Building and meter register', 'Phased access plan around teaching hours', 'Monitoring access for the facilities team'],
    question: 'Which buildings still need power when classrooms are empty?',
    link: '/contact?service=epc', action: 'Discuss a campus project',
  },
];

export function Gallery() {
  const [index, setIndex] = useState(0);
  const current = concepts[index];
  const move = (by: number) => setIndex(i => (i + by + concepts.length) % concepts.length);
  return (
    <section aria-label="Solar project concepts" className={styles.gallery}>
      <header className={styles.heading}>
        <h1>Solar projects</h1>
        <span>Kerala, India &nbsp; / &nbsp; Design concepts</span>
      </header>
      <div className={styles.spread}>
        <figure className={styles.scene}>
          {concepts.map((item, i) => (
            <Image key={item.type} src={item.image} alt={item.alt} fill priority={i === 0}
              aria-hidden={i !== index} sizes="(max-width: 800px) 100vw, 61vw" />
          ))}
          <figcaption>Illustrative render</figcaption>
          <div className={styles.controls}>
            <button type="button" aria-label="Previous concept" onClick={() => move(-1)}><ArrowLeft /></button>
            <button type="button" aria-label="Next concept" onClick={() => move(1)}><ArrowRight /></button>
          </div>
        </figure>
        <div className={styles.panel}>
          <div aria-live="polite" aria-atomic="true">
            <span className={styles.label}>0{index + 1} / 03 &nbsp; — &nbsp; {current.type}</span>
            <h2>{current.title}</h2>
            <p>{current.brief}</p>
            <Link href={current.link}>{current.action} <ArrowUpRight size={18} /></Link>
          </div>
          <div className={styles.index}>
            {concepts.map((item, i) => (
              <button type="button" key={item.type} aria-pressed={i === index} onClick={() => setIndex(i)}>
                <Image src={item.image} alt="" width={58} height={38} />
                {item.type}
                <span>0{i + 1}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
      <article className={styles.study}>
        <div>
          <span className={styles.label}>Design brief &nbsp; / &nbsp; {current.type}</span>
          <h2>{current.focus}</h2>
          <p>{current.study}</p>
        </div>
        <div>
          <h3>What the plan should show</h3>
          <ol>
            {current.drawings.map((item, i) => <li key={item}><span>0{i + 1}</span>{item}</li>)}
          </ol>
          <p><strong>Site visit question</strong><br />{current.question}</p>
        </div>
      </article>
    </section>
  );
}
