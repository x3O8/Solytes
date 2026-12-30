import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { ContactForm } from '@/components/contact-form';
import Image from '@/components/optimized-image';
import Link from '@/components/site-link';
import { ServiceGuide } from './service-guide';
import styles from './solar-service.module.css';

export function SolarService({ service }: { service: 'installation' | 'cleaning' }) {
  const home = service === 'installation';
  return (
    <main className={`page-main contact-page ${styles.page}`}>
      <section className={`shell ${styles.intro}`}>
        <div className={styles.overview}>
          <span className="kicker">{home ? 'Residential solar' : 'Rooftop care'}</span>
          <h1>{home ? 'Rooftop solar for your home' : 'Panel cleaning and maintenance'}</h1>
          <p>{home
            ? 'Use your electricity bill to plan a system that fits your roof. Follow the six steps below or arrange a visit with our team.'
            : 'Seeing lower output on sunny days? See when cleaning can help and book a single visit for your roof.'}</p>
          <a href="#request" className={styles.visit}>{home ? 'Request a visit' : 'Book a wash'} <ArrowDown size={15} /></a>
          <a className={styles.costLink} href="#process">How it works</a>
        </div>
        <div className={styles.image}>
          <Image src={home ? '/solar-tour/installation.jpg' : '/solar-tour/maintenance.jpg'}
            alt={home ? 'Installers mounting solar panels' : 'Technician brushing a solar array'} fill priority sizes="(max-width: 900px) 100vw, 48vw" />
        </div>
      </section>
      <div className={`shell ${styles.process}`}>
        <ServiceGuide home={home} />
        {home && (
          <section className={styles.coverage} id="subsidy">
            <h2>Applying for a subsidy?</h2>
            <p>Check current eligibility, equipment rules and registration on the <a href="https://www.pmsuryaghar.gov.in/">PM Surya Ghar portal</a> before paying a deposit. Keep your application reference handy for inspection and commissioning.</p>
          </section>
        )}
        <section className={styles.finalStep}>
          <div>
            <h2>{home ? 'Plan a roof visit' : 'Schedule panel care'}</h2>
            <p>{home ? 'Have your latest bill handy when we call. It helps us understand your monthly use and discuss roof space.' : 'Share your location, panel count and roof access so we can confirm the visit price.'}</p>
            <Link className={styles.visit} href={home ? '/calculator' : '/solar-installation'}>
              {home ? 'Estimate your system size' : 'Explore home installation'} <ArrowUpRight size={16} />
            </Link>
          </div>
          <div id="request" className={styles.request} tabIndex={-1}>
            <ContactForm service={service} />
          </div>
        </section>
      </div>
    </main>
  );
}
