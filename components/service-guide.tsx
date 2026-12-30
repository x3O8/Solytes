'use client';

import { useEffect, useRef, useState } from 'react';
import { ChartNoAxesCombined, MapPinned, SprayCan } from 'lucide-react';
import Image from '@/components/optimized-image';
import styles from './solar-service.module.css';

const installation = [
  {
    title: 'Understand your electricity use',
    image: '/solar-tour/bill.webp',
    body: 'Find the units marked kWh on your KSEB bill. Divide a two-month reading by two to get your monthly average.',
    detail: 'Bring a year of bills if possible. We’ll check seasonal changes and factor in new appliances or an electric vehicle.',
  },
  {
    title: 'Survey the roof',
    image: '/home-process-read-site.png',
    body: 'We measure clear roof space and check how shadows from trees, tanks and nearby buildings move through the day.',
    detail: 'The survey also covers roof condition, drainage, cable routes and safe access for cleaning.',
  },
  {
    title: 'Review your system design',
    image: '/home-process-plan-system.png',
    body: 'Compare the proposed panel layout and yearly generation with your electricity use. Check the inverter model, warranties and what the quote covers.',
    detail: 'If you need backup during outages, ask about a hybrid inverter and battery. Standard grid-connected solar shuts down during a power cut.',
  },
  {
    title: 'Arrange approvals',
    image: '/solar-tour/approvals.webp',
    body: 'Check the account name and consumer number on your bill. Agree on who will submit the KSEB application and arrange metering.',
    detail: 'If you plan to apply for a subsidy, check eligibility and complete the required registration before work begins.',
  },
  {
    title: 'Install and test the system',
    image: '/home-process-deliver.png',
    body: 'The crew secures the mounts, fits the panels and connects the inverter. They test the wiring, earthing and safety devices during an agreed shutdown.',
    detail: 'Export to the grid begins after the required inspection, metering and utility permission.',
  },
  {
    title: 'Track your first month',
    image: '/solytes-residence.png',
    body: 'At handover, we’ll show you how to read the monitoring app. It shows total generation. Your meter records imports and the surplus you send to the grid.',
    detail: 'Compare those readings with your first bill. Keep your system drawings, commissioning certificate and warranties together.',
  },
];

function InstallationGuide() {
  const [active, setActive] = useState(0);
  const steps = useRef<HTMLDivElement>(null);
  const photos = useRef<HTMLElement>(null);

  useEffect(() => {
    const list = steps.current;
    const media = photos.current;
    if (!list || !media) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const photo = media.getBoundingClientRect();
      // On phones the image sits above the text, so read below its lower edge.
      const line = photo.right <= list.getBoundingClientRect().left
        ? window.innerHeight * .5
        : Math.max(photo.bottom + 80, window.innerHeight * .58);
      let index = 0;
      for (const [i, item] of Array.from(list.children).entries()) {
        if (item.getBoundingClientRect().top > line) break;
        index = i;
      }
      setActive(index);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const resize = new ResizeObserver(schedule);
    resize.observe(list);
    resize.observe(media);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    update();
    return () => {
      resize.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section className={styles.guide} id="process" aria-labelledby="guide-title">
      <h2 id="guide-title">From your first bill to switch-on</h2>
      <div className={styles.story}>
        <figure ref={photos} className={styles.photos} aria-hidden="true">
          {installation.map(({ image }, index) => (
            <Image key={image} src={image} alt="" fill data-active={index === active}
              sizes="(max-width: 800px) 95vw, 44vw" />
          ))}
          <figcaption>Step {active + 1} / {installation.length}</figcaption>
        </figure>
        <div ref={steps}>
          {installation.map(({ title, body, detail }, index) => (
            <article key={title} className={styles.step} aria-current={active === index ? 'step' : undefined}>
              <span>Step 0{index + 1}</span>
              <h3>{title}</h3>
              <p>{body}</p>
              <p>{detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const cleaning = [
  { icon: MapPinned, title: 'Before the visit', body: 'Share your location, panel count and roof access. We’ll confirm a time and price for one visit.' },
  { icon: SprayCan, title: 'On the roof', body: 'The crew checks access, gently washes the glass and flags visible damage to panels, mounts or cables.' },
  { icon: ChartNoAxesCombined, title: 'After the wash', body: 'Compare output on similar sunny days. If production stays low or the inverter shows a fault, ask for a maintenance check.' },
];

export function ServiceGuide({ home }: { home: boolean }) {
  if (home) return <InstallationGuide />;
  return (
    <section className={styles.care} id="process" aria-labelledby="guide-title">
      <div className={styles.cleanPhoto}>
        <Image src="/solar-tour/brush.jpg" alt="Solar panel cleaning brush" fill sizes="(max-width: 800px) 95vw, 44vw" />
      </div>
      <div>
        <h2 id="guide-title">How panel cleaning works</h2>
        {cleaning.map(({ icon: Icon, title, body }) => (
          <div key={title} className={styles.phase}>
            <Icon size={25} strokeWidth={1.6} aria-hidden="true" />
            <div><h3>{title}</h3><p>{body}</p></div>
          </div>
        ))}
      </div>
    </section>
  );
}
