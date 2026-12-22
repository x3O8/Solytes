'use client';

import Image from '@/components/optimized-image';
import Link from '@/components/site-link';
import {
  ArrowRight,
  Calculator,
  ChevronDown,
  Clock3,
  Mail,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { useState } from 'react';
import { SolarHero } from '@/components/solar-hero';
import { ContactForm } from '@/components/contact-form';
import { buildWhatsAppHref } from '@/lib/contact';
import { formatPrice, products } from '@/lib/products';
import { SolarJourney } from '@/components/solar-journey';
const frequentlyAskedQuestions = [
  {
    question: 'Is solar a good fit for my home or site?',
    answer:
      'A useful first check looks at your electricity use, available roof or ground area, shade, access and how you want the system to perform. A site conversation helps turn those details into a practical recommendation.',
  },
  {
    question: 'How do you estimate the right system size?',
    answer:
      'We start with recent electricity bills and typical monthly units, then consider usable area and site conditions. The calculator gives an early range; a site assessment confirms what is realistic.',
  },
  {
    question: 'Can Solytes handle planning and installation?',
    answer:
      'Yes. Solytes brings rooftop planning, product selection and project execution together so the same practical team can carry the work from assessment through delivery.',
  },
  {
    question: 'Will installation disrupt daily use?',
    answer:
      'The amount of disruption depends on the site and system. Access, working hours and any temporary interruptions are discussed before work begins so installation can be planned around the people using the space.',
  },
  {
    question: 'What maintenance does a solar system need?',
    answer:
      'Most systems benefit from periodic cleaning, visual checks and monitoring of output. The exact routine depends on dust, trees, weather exposure and the equipment installed.',
  },
  {
    question: 'Can lighting and rooftop solar be planned together?',
    answer:
      'They can. Looking at energy generation and outdoor lighting as one site plan helps align capacity, placement, daily use and the character of the property.',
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
              sizes="(max-width: 780px) calc(100vw - 32px), 54vw"
              className="kerala-map-image"
            />
          </figure>
          <div className="home-kerala-copy">
            <span className="home-kerala-label">Who are we?</span>
            <h2 id="kerala-heading">Solar expertise, rooted across Kerala.</h2>
            <p>
              Established in Calicut in 2018, Solytes Energy Solution is an
              engineering-led team serving major cities across Kerala. We plan
              rooftop systems, solar lighting and EPC projects with close
              attention to the details that matter on site: performance,
              installation quality and long-term value.
            </p>
          </div>
        </div>
      </section>

      <section className="home-planning shell">
        <div className="home-planning-copy">
          <span className="kicker">
            <Calculator size={14} /> Estimate your system size
          </span>
          <h2>Start with a clearer picture of your solar requirement.</h2>
          <p>
            Use your monthly electricity use to get an early capacity range,
            then bring the result into a practical site conversation.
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
            <h3 id="quick-calc-title">Start with your monthly usage.</h3>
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
              <span>Early system estimate</span>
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
                <h3>Ready to make a start?</h3>
                <p>Tell us what you want to power, light or improve.</p>
                <Link href="/contact" className="home-faq-card-link">
                  Book a free site visit <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </aside>

          <div className="home-faq-content">
            <header>
              <h2 id="home-faq-title">Start with clarity</h2>
              <p>
                A few clear answers can make the next decision feel much easier.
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

      <section id="contact" className="home-contact shell">
        <div className="home-contact-copy">
          <span className="kicker">Start a conversation</span>
          <h2>Get in touch with our team</h2>
          <p>
            Tell us where you need lighting, what you want to power or which panels need cleaning.
          </p>
          <div className="contact-details">
            <div>
              <Mail />
              <span>
                <small>Email</small>
                <a href="mailto:info@solytes.com">info@solytes.com</a>
              </span>
            </div>
            <div>
              <Phone />
              <span>
                <small>Call us</small>
                <a href="tel:+917561028248">+91 7561028248</a>
              </span>
            </div>
            <div>
              <Clock3 />
              <span>
                <small>Response window</small>
                <strong>Within one working day</strong>
              </span>
            </div>
          </div>
        </div>
        <ContactForm landing />
      </section>
    </main>
  );
}
