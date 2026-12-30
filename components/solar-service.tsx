import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { ContactForm } from '@/components/contact-form';
import Image from '@/components/optimized-image';
import Link from '@/components/site-link';
import { ServiceEstimate, ServiceGuide } from './service-planner';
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
            : 'Seeing lower output on sunny days? Check when a wash can help, estimate the cost and book a visit.'}</p>
          <a href="#request" className={styles.visit}>{home ? 'Request a visit' : 'Book a wash'} <ArrowDown size={15} /></a>
          <a className={styles.costLink} href="#costs">Estimate cost</a>
        </div>
        <div className={styles.image}>
          <Image src={home ? '/solar-tour/installation.jpg' : '/solar-tour/maintenance.jpg'}
            alt={home ? 'Installers mounting solar panels' : 'Technician brushing a solar array'} fill priority sizes="(max-width: 900px) 100vw, 48vw" />
        </div>
      </section>
      <div className={`shell ${styles.process}`}>
        <ServiceGuide home={home} key={service} />
        <ServiceEstimate home={home} key={service + '-cost'} />
        <section className={styles.coverage} id="subsidy">
          <h2>{home ? 'How the subsidy works' : 'What your service plan covers'}</h2>
          {home ? (
            <>
              <p>The 2024 PM Surya Ghar schedule for eligible Kerala homes allows ₹30,000 per kW for the first 2 kW and ₹18,000 for the third. For a 3 kW system, the full ₹78,000 would bring the example above to ₹1,58,000 before utility fees.</p>
              <p>Check current eligibility, equipment rules and registration on the <a href="https://www.pmsuryaghar.gov.in/">PM Surya Ghar portal</a> before paying a deposit. Budget for the full invoice until inspection, commissioning and subsidy payment are complete.</p>
            </>
          ) : (
            <p>Check your installer’s agreement for included washes. A panel warranty usually covers manufacturing defects. Compare any annual plan with the same number of individual visits, including travel, inspection, breakdown callouts and parts. Routine cleaning is outside the installation subsidy.</p>
          )}
        </section>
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
