import type { Metadata } from 'next';
import Image from '@/components/optimized-image';
import Link from '@/components/site-link';
import { ArrowRight } from 'lucide-react';
import { Gallery } from './gallery';
import styles from './projects.module.css';

export const metadata: Metadata = {
  title: 'Solar EPC Projects',
  description:
    'Explore residential, commercial and institutional solar planning with Solytes, from site study to commissioning.',
};
const stages = [
  {
    image: '/home-process-read-site.png',
    title: 'Survey the site',
    text: 'We start with consumption, roof condition, shade and access. The aim is to understand what the site can support before deciding capacity.',
  },
  {
    image: '/home-process-plan-system.png',
    title: 'Plan the system',
    text: 'Module layout, inverter selection, mounting and electrical design come together in a proposal with clear assumptions and scope.',
  },
  {
    image: '/home-process-deliver.png',
    title: 'Install the equipment',
    text: 'We coordinate delivery and installation around your working hours and access to the site.',
  },
  {
    image: '/solytes-residence.png',
    title: 'Test and hand over',
    text: 'We test your system, show you how to track its output and give you the project documents.',
  },
];
export default function ProjectsPage() {
  return (
    <main className={styles.page}>
      <Gallery />
      <section className={styles.process}>
        <div>
          <span className={styles.label}>Project delivery</span>
          <h2>From survey to switch-on</h2>
        </div>
        <ol>
          {stages.map((stage, index) => (
            <li key={stage.title}>
              <span>0{index + 1}</span>
              <div>
                <h3>{stage.title}</h3>
                <p>{stage.text}</p>
              </div>
              <Image src={stage.image} alt="" width={136} height={104} />
            </li>
          ))}
        </ol>
      </section>
      <section className={styles.quote}>
        <h2>Tell us about your roof</h2>
        <p>Share your location, a recent electricity bill and a few roof photos. Let us know when you use the most power and what might change in the next few years.</p>
        <Link href="/contact?service=epc" className="button button-dark">Discuss your project <ArrowRight size={17} /></Link>
        <Link href="/calculator" className="button button-light">Estimate capacity <ArrowRight size={17} /></Link>
      </section>
    </main>
  );
}
