import Image from '@/components/optimized-image';
import Link from '@/components/site-link';
import { ProductBanner } from '@/components/product-showcase';
import styles from './solar-journey.module.css';

// CC0 on Wikimedia Commons. Authors are Aethonatic and Prishasolar respectively.
const roof = 'https://upload.wikimedia.org/wikipedia/commons/a/a8/Solar_panels_-_4_July_2025.jpg';
const cleaning = 'https://upload.wikimedia.org/wikipedia/commons/a/af/Solar_Panel_Cleaning_Services_for_Better_Efficiency_and_Long-Term_Performance.png';

export function SolarJourney() {
  return (
    <div className={styles.journey}>
      <div id="featured" tabIndex={-1}>
        <div className={styles.stage}>
          <ProductBanner />
        </div>
      </div>
      <section id="services" className={styles.services} aria-labelledby="roof-title">
        <div className={styles.roof}>
          <div className={styles.copy}>
            <h2 id="roof-title">Solar for your home</h2>
            <p>We check your roof and electricity bill, design a system for your home, then source, install and test the equipment.</p>
            <Link href="/solar-installation#request" className={styles.action}>Request a site assessment</Link>
          </div>
          <div className={styles.photo}>
            <Image src={roof} alt="Solar panels installed on a house roof" fill sizes="(max-width: 760px) 100vw, 54vw" />
          </div>
        </div>
      </section>
      <section className={styles.care} aria-labelledby="care-title">
        <div className={styles.photo}>
          <Image src={cleaning} alt="Solar panel cleaning" fill sizes="(max-width: 760px) 100vw, 48vw" />
        </div>
        <div className={styles.copy}>
          <h2 id="care-title">Are your panels producing less power than usual?</h2>
          <p>Dust and leaves can block sunlight. If your output has dropped even on clear days, we can clean your panels and check your system.</p>
          <Link href="/panel-cleaning#request" className={styles.action}>Request panel care</Link>
        </div>
      </section>
    </div>
  );
}
