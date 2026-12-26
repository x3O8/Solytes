'use client';

import Image from '@/components/optimized-image';
import Link from '@/components/site-link';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { SolarHero } from '@/components/solar-hero';
import { ContactSection } from '@/components/contact-form';
import { products } from '@/lib/products';
import { SolarJourney } from '@/components/solar-journey';

// In the same order as the numbered images in public/company-logos.
const companies = [
  'Panasonic', 'Premier Energies', 'Adani Solar', 'ReNew Power', 'Waaree',
  'Vikram Solar', 'ABB', 'REC', 'Delta', 'Growatt',
  'Kirloskar Solar', '', 'Deye', 'Gautam Solar', 'Rayzon Solar',
];

const frequentlyAskedQuestions = [
  {
    question: 'Is solar a good fit for my home or site?',
    answer:
      'Start with your electricity bill and a photo of your roof. We’ll check how much unshaded space you have and whether it can accommodate a system that meets your needs.',
  },
  {
    question: 'How do you estimate the right system size?',
    answer:
      'Our calculator estimates capacity from your monthly electricity use. We check the roof layout and shade during a site visit before recommending a system size.',
  },
  {
    question: 'Can Solytes handle planning and installation?',
    answer:
      'Yes. Our team surveys the site, designs the layout, selects the equipment and installs the system. We also test it and show you how to monitor output.',
  },
  {
    question: 'Will installation disrupt daily use?',
    answer:
      'Some work may require a brief power interruption. We’ll agree on working hours, access and any planned outages with you before installation.',
  },
  {
    question: 'What maintenance does a solar system need?',
    answer:
      'Most systems benefit from periodic cleaning, visual checks and monitoring of output. The exact routine depends on dust, trees, weather exposure and the equipment installed.',
  },
  {
    question: 'Can lighting and rooftop solar be planned together?',
    answer:
      'Yes. During the same visit, we can assess your roof and identify where lights would help most along paths, entrances and driveways.',
  },
];

export default function Home() {
  return (
    <main className="home-page home-wireframe">
      <SolarHero modelCount={products.length} />
      <SolarJourney />
      <section className="home-kerala" aria-labelledby="kerala-heading">
        <div className="shell home-kerala-inner">
          <figure
            className="kerala-map"
            aria-label="Kerala map marking Kasaragod, Kannur, Calicut, Thrissur, Kochi, Kottayam and Thiruvananthapuram"
          >
            <Image
              src="/solytes-kerala-dotted-cities-accurate-v2.png"
              alt="Dotted map of Kerala with markers for Kasaragod, Kannur, Calicut, Thrissur, Kochi, Kottayam and Thiruvananthapuram"
              fill
              sizes="(max-width: 780px) 160vw, 86vw"
              style={{ width: '180%', maxWidth: 'none', left: '-49.5%' }}
              className="kerala-map-image"
            />
          </figure>
          <div className="home-kerala-copy">
            <span className="home-kerala-label">About Solytes · Calicut, Kerala</span>
            <h2 id="kerala-heading">Your local solar team in Kerala.</h2>
            <p>
              Since 2018, our Calicut team has helped homeowners and businesses across Kerala choose solar lighting and rooftop systems that fit their space.
            </p>
            <p>
              For a courtyard or driveway, we look at where you need light and how far it needs to reach. For a rooftop, we start with your electricity bill, measure usable space and check where shade falls.
            </p>
            <p>
              We source the equipment, install and test it, then show you how to track production. If output drops, you can come back to the same team for cleaning and maintenance.
            </p>
          </div>
        </div>
        <div className="company-belt">
          {[0, 1].map(copy => (
            <ul key={copy} aria-label="Company logos" aria-hidden={copy === 1}>
              {companies.map((name, i) => (
                <li key={name}>
                  <Image src={`/company-logos/${i + 1}.png`} alt={name} width={140} height={68} loading="eager" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </section>

      <section className="home-faq" aria-labelledby="home-faq-title">
        <div className="shell home-faq-inner">
          <aside className="home-faq-aside">
            <span className="home-faq-label">Frequently asked questions</span>
            <div className="home-faq-card">
              <div className="home-faq-card-image">
                <Image
                  src="/home-process-read-site.png"
                  alt="A solar specialist assessing a Kerala home before planning a rooftop system"
                  fill
                  sizes="(max-width: 780px) 40vw, 340px"
                  style={{ objectPosition: '28% center' }}
                />
              </div>
              <div>
                <h3>Is your roof ready for solar?</h3>
                <p>We’ll check the available space, shade and access.</p>
                <Link href="/contact" className="home-faq-card-link">
                  Book a free site visit <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </aside>

          <div className="home-faq-content">
            <header>
              <h2 id="home-faq-title">Questions about going solar?</h2>
              <p>
                Get answers about system size, installation and upkeep.
              </p>
            </header>
            <div className="home-faq-list">
              {frequentlyAskedQuestions.map((item) => (
                <details key={item.question}>
                  <summary>
                    <span>{item.question}</span>
                    <i aria-hidden="true">
                      <ChevronDown size={16} />
                    </i>
                  </summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ContactSection landing />
    </main>
  );
}
