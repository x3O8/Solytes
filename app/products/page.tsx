import { ProductShowcase } from '@/components/product-showcase';
import type { Metadata } from 'next';
import Link from '@/components/site-link';
import { ArrowRight, Lightbulb } from 'lucide-react';
import { ProductCatalog } from '@/components/product-catalog';
import { products } from '@/lib/products';
import styles from './products.module.css';
import { ApplicationExplorer } from '@/components/application-explorer';
import { InteriorReveal } from '@/components/interior-reveal';

export const metadata: Metadata = {
  title: 'Shop Solar Lighting',
  description:
    'Shop Solytes solar street, wall, garden and landscape lights. Compare applications, choose quantities and request a tailored quote.',
};

export default function ProductsPage() {
  return (
    <main className={`page-main ${styles.page}`}>
      <ProductShowcase />
      <ProductCatalog products={products} />
      <InteriorReveal>
        <ApplicationExplorer kind="lighting" />
      </InteriorReveal>
      <section
        className={`shell ${styles.support}`}
        aria-labelledby="shop-support-title"
      >
        <div className={styles.supportIcon}>
          <Lightbulb size={26} strokeWidth={1.5} aria-hidden="true" />
        </div>
        <div>
          <h2 id="shop-support-title">Which light fits your space?</h2>
          <p>
            Tell us where you need light and how long it should stay on each night.
          </p>
        </div>
        <Link href="/contact" className="button button-dark">
          Get a recommendation <ArrowRight size={16} />
        </Link>
      </section>
    </main>
  );
}
