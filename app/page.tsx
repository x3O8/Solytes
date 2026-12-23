'use client';

import Image from '@/components/optimized-image';
import Link from '@/components/site-link';
import {
  ArrowRight,
  Calculator,
  ChevronDown,
  MessageCircle,
} from 'lucide-react';
import { useState } from 'react';
import { SolarHero } from '@/components/solar-hero';
import { ContactSection } from '@/components/contact-form';
import { buildWhatsAppHref } from '@/lib/contact';
import { formatPrice, products } from '@/lib/products';
import { SolarJourney } from '@/components/solar-journey';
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
  const [monthlyUnits, setMonthlyUnits] = useState(450);
  const quickEstimate = Math.ceil((monthlyUnits / 30 / 3.51) * 1.1 * 2) / 2;
  const estMonthlySavings = Math.round((monthlyUnits * 7.2) / 100) * 100;
  const estAnnualSavings = estMonthlySavings * 12;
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
              sizes="(max-width: 780px) 160vw, 74vw"
              style={{ width: '166%', left: '-36%' }}
              className="kerala-map-image"
            />
          </figure>
          <div className="home-kerala-copy">
            <span className="home-kerala-label">Based in Calicut since 2018</span>
            <h2 id="kerala-heading">Your local solar team in Kerala.</h2>
            <p>
              From Kasaragod to Thiruvananthapuram, we help homeowners and businesses choose outdoor lighting, plan rooftop systems and keep their panels clean.
            </p>
          </div>
        </div>
      </section>

      <section className="home-planning shell">
        <div className="home-planning-copy">
          <span className="kicker">
            <Calculator size={14} /> Estimate your system size
          </span>
          <h2>How much solar does your home need?</h2>
          <p>
            Find the units on your electricity bill. If you’re billed every two months, divide that number by two to get your monthly average.
          </p>
        </div>
        <div className="home-planning-visual">
          <Image
            src="/solar-landscape-continuum.png"
            alt="Solar panels across an open green landscape"
            fill
            sizes="(max-width: 760px) 100vw, 52vw"
          />
          <aside
            className="home-quick-calculator"
            aria-labelledby="quick-calc-title"
          >
            <span className="home-quick-label">Quick solar estimate</span>
            <h3 id="quick-calc-title">How much power do you use?</h3>
            <label htmlFor="home-monthly-units">
              Electricity use <b>{monthlyUnits} units / month</b>
            </label>
            <input
              id="home-monthly-units"
              type="range"
              min="100"
              max="2000"
              step="50"
              value={monthlyUnits}
              onChange={(event) => setMonthlyUnits(Number(event.target.value))}
            />
            <output htmlFor="home-monthly-units" aria-live="polite">
              <span>Estimated system size</span>
              <strong>{quickEstimate} kW</strong>
              <div className="quick-calc-savings">
                <div>
                  <small>Est. monthly saving</small>
                  <b>{formatPrice(estMonthlySavings)}</b>
                </div>
                <div>
                  <small>Est. yearly saving</small>
                  <b>{formatPrice(estAnnualSavings)}</b>
                </div>
              </div>
              <small>
                Indicative estimate based on typical Kerala sun and residential
                tariff. Actual results depend on site and usage.
              </small>
            </output>
            <div className="quick-calc-actions">
              <Link
                href={`/calculator?units=${monthlyUnits}`}
                className="button"
              >
                Get my detailed estimate <ArrowRight size={17} />
              </Link>
              <a
                href={buildWhatsAppHref(
                  `Hi Solytes, my monthly usage is ~${monthlyUnits} units (calculator suggested ${quickEstimate} kW). Can you share a rooftop solar quote?`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="quick-calc-wa"
              >
                <MessageCircle size={15} aria-hidden="true" /> Send on WhatsApp
              </a>
            </div>
          </aside>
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
