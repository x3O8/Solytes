import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { ContactForm } from '@/components/contact-form';
import Image from '@/components/optimized-image';
import Link from '@/components/site-link';
import styles from './solar-service.module.css';

const services = {
  installation: {
    label: 'Residential solar · EPC',
    title: 'Rooftop solar for your home',
    intro: 'How much solar does your home need? We’ll check your electricity bill and roof space, then design, install and test a system that fits.',
    image: '/solar-tour/installation.jpg',
    alt: 'Installers mounting solar panels on a pitched roof',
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
    title: 'Panel cleaning and maintenance',
    intro: 'Seeing lower output on sunny days? Dust and debris can block sunlight. Pin your roof on the map or enter your town for a service quote.',
    image: '/solar-tour/maintenance.jpg',
    alt: 'Technician brushing a solar array from a raised platform',
    action: 'Request panel care',
    steps: [
      ['Share your location', 'Choose your site on the map or type your locality. If you know how many panels you have, add that to your request.'],
      ['Talk through roof access', 'We’ll call to check how our team can reach the panels and whether there’s a water supply nearby.'],
      ['Choose a visit time', 'We’ll confirm the price with you before booking a visit that suits your schedule.'],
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
