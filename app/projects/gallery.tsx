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
    link: '/solar-installation', action: 'Plan a home installation',
  },
  {
    type: 'Commercial', title: 'The workshop', image: '/solar-application-campus.png',
    alt: 'Solar arrays along the roof of a large industrial building',
    brief: 'The workshop uses most of its power during the day. We compare the shift schedule with expected solar output and plan roof access around deliveries.',
    link: '/contact?service=epc', action: 'Discuss a commercial roof',
  },
  {
    type: 'Institutional', title: 'The hillside campus', image: '/solytes-community-dawn.png',
    alt: 'A low building among trees in the hills at sunrise',
    brief: 'Classrooms and shared facilities run on different schedules. We review each building’s meter and plan installation in phases around the academic calendar.',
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
    </section>
  );
}
