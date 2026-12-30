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
    text: 'Bring a year of electricity bills and mark any planned changes in demand. We measure usable roof area, check shade and identify where equipment can be lifted safely.',
  },
  {
    image: '/home-process-plan-system.png',
    title: 'Plan the system',
    text: 'Review the panel layout and inverter size alongside the generation forecast. Ask for separate figures for equipment, roof work and utility charges so you can compare proposals.',
  },
  {
    image: '/home-process-deliver.png',
    title: 'Install the equipment',
    text: 'Agree on delivery access and electrical shutdowns before the crew arrives. The team secures mounts, installs panels and connects the inverter, earthing and protection devices.',
  },
  {
    image: '/solytes-residence.png',
    title: 'Test and hand over',
    text: 'After electrical testing and the required utility checks, walk through the monitoring app with the installer. Record the first generation reading so you have a reference for future checks.',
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
      <section className={styles.handover}>
        <div className={styles.detailPhoto}>
          <Image src="/solar-tour/installation.jpg" fill sizes="(max-width: 800px) 92vw, 48vw" alt="Technicians fitting a rooftop panel array" />
        </div>
        <div>
          <span className={styles.label}>Owner’s checklist</span>
          <h2>Before you sign off</h2>
          <p>Keep these records together so the next person servicing your system can see exactly what was installed.</p>
          <dl>
            <dt>System drawings</dt>
            <dd>The final panel layout, wiring diagram and location of the isolation switches.</dd>
            <dt>Approvals and warranties</dt>
            <dd>Commissioning records, meter paperwork, invoices and the serial numbers for panels and inverters.</dd>
            <dt>Monitoring and maintenance</dt>
            <dd>Your own monitoring login, the service contact and a written list of included maintenance visits.</dd>
          </dl>
          <Link href="/panel-cleaning">Plan panel care <ArrowRight size={17} /></Link>
        </div>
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
