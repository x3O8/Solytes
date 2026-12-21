import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { ContactForm } from '@/components/contact-form';
import Image from '@/components/optimized-image';
import Link from '@/components/site-link';
import styles from './solar-service.module.css';

const services = {
  installation: {
    label: 'Residential solar · EPC',
    title: 'Home solar installation',
    intro: 'We design your rooftop system around your electricity use, roof space and shade. One team handles engineering, procurement and construction (EPC) through to handover.',
    image: '/solar-application-home.png',
    alt: 'A home in Kerala with solar panels on the roof',
    action: 'Request an assessment',
    steps: [
      ['Site assessment', 'Share your location and a recent electricity bill. We’ll check usable roof space, shade and access with you.'],
      ['System design', 'We’ll recommend a capacity, panel layout and inverter, then review the proposed equipment and costs with you.'],
      ['Installation and handover', 'Once you approve the plan, we coordinate installation, test the system and show you how to monitor its output.'],
    ],
    related: 'Estimate your system size',
    href: '/calculator',
  },
  cleaning: {
    label: 'Rooftop care',
    title: 'Solar panel cleaning',
    intro: 'Dust, leaves and bird droppings can block sunlight from reaching your panels. Request a cleaning visit and we’ll call to confirm availability and pricing for your location.',
    image: '/solar-tour/cleaning.webp',
    alt: 'A close view of dust and dry leaves on a rooftop solar panel',
    action: 'Request cleaning',
    steps: [
      ['Tell us about the site', 'Start with your town or locality. If you know the panel count or system capacity, include it with your request.'],
      ['Discuss access', 'Let us know how the roof is reached and whether there’s a water supply nearby. We’ll discuss any access requirements on the call.'],
      ['Confirm a visit', 'We’ll agree on the scope, cost and appointment with you. Your preferred callback time is for the phone call only.'],
    ],
    related: 'Explore home installation',
    href: '/solar-installation',
  },
};

export function SolarService({ service }: { service: keyof typeof services }) {
  const details = services[service];
  return (
    <main className={`page-main contact-page ${styles.page}`}>
      <section className={`shell ${styles.intro}`}>
        <div className={styles.overview}>
          <span className="kicker">{details.label}</span>
          <h1>{details.title}</h1>
          <p>{details.intro}</p>
          <a href="#request" className={`button button-dark ${styles.jump}`}>
            {details.action} <ArrowDown size={17} aria-hidden="true" />
          </a>
          <div className={styles.image}>
            <Image src={details.image} alt={details.alt} fill priority sizes="(max-width: 900px) 100vw, 48vw" />
          </div>
        </div>
        <div id="request" className={styles.request} tabIndex={-1}>
          <ContactForm service={service} />
        </div>
      </section>
      <section className={`shell section ${styles.process}`}>
        <h2>What happens next?</h2>
        <ol>
          {details.steps.map(([title, copy]) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{copy}</p>
            </li>
          ))}
        </ol>
        <Link className="button button-light" href={details.href}>
          {details.related} <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      </section>
    </main>
  );
}
