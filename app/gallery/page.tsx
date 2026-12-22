import type { Metadata } from 'next';
import Link from '@/components/site-link';
import { ArrowRight } from 'lucide-react';
import { ApplicationGallery } from '@/components/application-gallery';
import { InteriorReveal } from '@/components/interior-reveal';
import styles from '@/components/interior-pages.module.css';
export const metadata: Metadata = {
  title: 'Applications Gallery',
  description:
    'Explore solar application illustrations for rooftops, landscapes, entrances and campus spaces.',
};
export default function GalleryPage() {
  return (
    <main className="page-main">
      <InteriorReveal>
        <section className={`shell ${styles.intro}`}>
          <h1>Solar ideas for your property.</h1>
          <p>
            Explore illustrated examples of solar lighting and rooftop layouts for homes, gardens and shared spaces.
          </p>
        </section>
        <ApplicationGallery />
        <section className={`shell ${styles.closeSection}`} data-reveal>
          <div>
            <h2>See an idea you like?</h2>
            <p>
              Tell us which example caught your eye and we’ll suggest options for your property.
            </p>
          </div>
          <Link href="/contact" className="button button-dark">
            Plan your space <ArrowRight size={17} />
          </Link>
        </section>
      </InteriorReveal>
    </main>
  );
}
