import type { Metadata } from 'next';
import Image from '@/components/optimized-image';
import Link from '@/components/site-link';
import { ArrowRight } from 'lucide-react';
import { InteriorReveal } from '@/components/interior-reveal';
import { ApplicationExplorer } from '@/components/application-explorer';
import styles from '@/components/interior-pages.module.css';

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
    <main className="page-main">
      <InteriorReveal>
        <section className={`shell ${styles.intro}`}>
          <h1>Rooftop solar for homes and businesses.</h1>
          <p>
            Our team designs, sources and installs solar systems for homes, workplaces and campuses across Kerala.
          </p>
        </section>
        <figure className={styles.heroMedia}>
          <Image
            src="/solar-application-home.png"
            alt="Illustrative Kerala home with rooftop solar panels"
            fill
            priority
            sizes="100vw"
          />
          <figcaption>Residential solar · Application illustration</figcaption>
        </figure>
        <ApplicationExplorer kind="projects" />
        <section className={styles.journey}>
          <div className={`shell ${styles.journeyGrid}`}>
            <div className={styles.journeyIntro}>
              <h2>From site survey to switch-on.</h2>
              <p>
                Here’s what happens at each stage of your solar project.
              </p>
              <Link href="/contact?service=epc" className="button button-dark">
                Discuss your project <ArrowRight size={17} />
              </Link>
            </div>
            <div className={styles.journeySteps}>
              {stages.map((stage) => (
                <article key={stage.title} data-reveal>
                  <div className={styles.journeyPicture}>
                    <Image
                      src={stage.image}
                      alt={`${stage.title} application illustration`}
                      fill
                      sizes="160px"
                    />
                  </div>
                  <div>
                    <h3>{stage.title}</h3>
                    <p>{stage.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className={`shell ${styles.story}`} data-reveal>
          <h2>What do we need for a quote?</h2>
          <div>
            <p>
              Share a recent electricity bill, the site location and a few roof
              photographs. Tell us how the property is used and whether your
              energy needs are likely to change.
            </p>
            <p>
              We will review usable roof area, connection details, shading and
              equipment requirements before confirming an engineered proposal.
            </p>
            <Link href="/calculator" className="button button-dark">
              Estimate solar capacity <ArrowRight size={17} />
            </Link>
          </div>
        </section>
      </InteriorReveal>
    </main>
  );
}
