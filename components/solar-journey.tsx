import { ArrowUpRight } from 'lucide-react';
import Image from '@/components/optimized-image';
import Link from '@/components/site-link';
import { formatPrice, getProduct } from '@/lib/products';
import styles from './solar-journey.module.css';

const featured = [
  ['halo-garden-light', 'halo', '24%'],
  ['arc-solar-wall-light', 'arc', '72%'],
  ['nova-integrated-street-light', 'nova-v2', '65%'],
  ['focus-landscape-spotlight', 'focus', '12%'],
];

export function SolarJourney() {
  return (
    <div className={styles.journey}>
      <section id="featured" className={styles.shop} aria-labelledby="featured-title">
        <h2 id="featured-title">Explore our solar lights</h2>
        <ul className={styles.row}>
          {featured.map(([slug, photo, position]) => {
            const product = getProduct(slug);
            if (!product) return null;
            return (
              <li key={slug}>
                <Link href={`/products/${slug}`} className={styles.product}>
                  <div className={styles.frame}>
                    <Image src={`/home-product-${photo}.png`} alt="" fill
                      sizes="(max-width: 760px) 73vw, 24vw" style={{ objectPosition: position }} />
                    <ArrowUpRight size={40} aria-hidden="true" />
                  </div>
                  <h3>{product.name}</h3>
                  <span>{formatPrice(product.price)}</span>
                </Link>
              </li>
            );
          })}
        </ul>
        <Link className={styles.action} href="/products">Explore products</Link>
      </section>

      <section id="services" className={styles.roof} aria-labelledby="roof-title">
        <Image src="/solar-tour/rooftop-wide.webp" alt="" fill />
        <div className={styles.copy}>
          <h2 id="roof-title">Solar for your home</h2>
          <p>We check your roof and electricity bill, design a system for your home, then source, install and test the equipment.</p>
          <Link href="/solar-installation#request" className={styles.action}>Request a site assessment</Link>
        </div>
      </section>

      <section className={styles.care} aria-labelledby="care-title">
        <div className={styles.wash}>
          <Image src="/solar-tour/panel-care-wide.webp" alt="A brush washing a solar panel" fill
            sizes="(max-width: 760px) 100vw, 50vw" />
        </div>
        <div className={styles.copy}>
          <h2 id="care-title">Less power on sunny days?</h2>
          <p>Dust and leaves can block sunlight. Request a panel cleaning or a maintenance check and tell us what’s changed.</p>
          <Link href="/panel-cleaning#request" className={styles.action}>Request panel care</Link>
        </div>
      </section>
    </div>
  );
}
