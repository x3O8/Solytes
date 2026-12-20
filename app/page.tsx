'use client';

import Image from '@/components/optimized-image';
import Link from '@/components/site-link';
import {
  ArrowRight,
  ArrowUpRight,
  Calculator,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock3,
  FileCheck2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sun,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { ContactForm } from '@/components/contact-form';
import { buildWhatsAppHref } from '@/lib/contact';
import { formatPrice, products } from '@/lib/products';

const featuredBannerProducts = [
  {
    name: 'Solytes 120W Multi-Window Solar Street Light',
    category: 'Street lighting',
    description:
      '600 LEDs, 20000mAh LiFePO4 battery and 15m radar motion sensing in a weatherproof IP66 housing.',
    price: 3675,
    badge: 'Featured · 120W Multi-Window',
    image: '/banner-offer-120w-street.jpg',
    objectPosition: '68% 30%',
    href: '/products/solytes-multi-window-street-light-120w',
  },
  {
    name: 'Solytes 200W Aluminium Solar Flood Light',
    category: 'Flood lighting',
    description:
      'Die-cast aluminium body with double-layer condensing reflector cup, 222 bright 5730 LEDs and 12+ hrs backup.',
    price: 5460,
    badge: 'Featured · 200W Aluminium',
    image: '/banner-offer-200w-alu-flood.jpg',
    objectPosition: '66% 46%',
    href: '/products/solytes-aluminium-flood-light-200w',
  },
  {
    name: 'Solytes 300W Lens Solar Street Light',
    category: 'High-output street lighting',
    description:
      '244 high-efficiency 5050 lens LEDs, 5V–38W Monoperc panel and 30000mAh LiFePO4 battery for wide roads.',
    price: 5985,
    badge: 'Featured · 300W Lens',
    image: '/banner-offer-300w-lens-street.jpg',
    objectPosition: '68% 34%',
    href: '/products/solytes-5050-lens-street-light-300w',
  },
  {
    name: 'Solytes 100W Solar Flood Light',
    category: 'Flood lighting',
    description:
      '196 SMD5730 LEDs with upgraded 36W polycrystalline panel, tempered glass and IP66/IP67 weather sealing.',
    price: 3990,
    badge: 'Featured · 100W Flood',
    image: '/banner-offer-100w-abs-flood.jpg',
    objectPosition: '68% 48%',
    href: '/products/solytes-abs-solar-flood-light-100w',
  },
];

function getCardSpecs(specs: { label: string; value: string }[]) {
  const priorityLabels = [
    'Power / LEDs',
    'Power rating',
    'Battery',
    'IP rating',
    'Backup time',
    'Control',
    'Light character',
  ];
  const picked: string[] = [];
  for (const label of priorityLabels) {
    const found = specs.find((spec) => spec.label === label);
    if (found && picked.length < 2) {
      picked.push(found.value);
    }
  }
  return picked;
}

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
  const [activeOffer, setActiveOffer] = useState(0);
  const [exploreFilter, setExploreFilter] = useState<
    'All' | 'Street lighting' | 'Flood lighting' | 'Garden & architectural'
  >('All');
  const [monthlyUnits, setMonthlyUnits] = useState(450);
  const bannerTouchStartX = useRef<number | null>(null);
  const bannerRef = useRef<HTMLElement>(null);

  const visibleProducts = useMemo(() => {
    if (exploreFilter === 'All') return products;
    if (exploreFilter === 'Flood lighting') {
      return products.filter((item) =>
        item.category.toLowerCase().includes('flood'),
      );
    }
    if (exploreFilter === 'Street lighting') {
      return products.filter((item) =>
        item.category.toLowerCase().includes('street'),
      );
    }
    return products.filter(
      (item) =>
        !item.category.toLowerCase().includes('street') &&
        !item.category.toLowerCase().includes('flood'),
    );
  }, [exploreFilter]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    let visible = true;
    let timer: number | undefined;
    const update = () => {
      window.clearInterval(timer);
      if (!visible || document.hidden) return;
      timer = window.setInterval(() => {
        if (
          bannerRef.current?.contains(document.activeElement) ||
          bannerRef.current?.matches(':hover')
        )
          return;
        setActiveOffer(
          (current) => (current + 1) % featuredBannerProducts.length,
        );
      }, 5500);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    if (bannerRef.current) observer.observe(bannerRef.current);
    document.addEventListener('visibilitychange', update);
    return () => {
      window.clearInterval(timer);
      observer.disconnect();
      document.removeEventListener('visibilitychange', update);
    };
  }, []);

  const offer = featuredBannerProducts[activeOffer];
  const quickEstimate = Math.ceil((monthlyUnits / 30 / 3.51) * 1.1 * 2) / 2;
  const estMonthlySavings = Math.round((monthlyUnits * 7.2) / 100) * 100;
  const estAnnualSavings = estMonthlySavings * 12;
  const showPreviousOffer = () =>
    setActiveOffer(
      (current) =>
        (current - 1 + featuredBannerProducts.length) %
        featuredBannerProducts.length,
    );
  const showNextOffer = () =>
    setActiveOffer((current) => (current + 1) % featuredBannerProducts.length);

  return (
    <main className="home-page home-wireframe">
      <section className="home-offer-section" aria-label="Featured solar products">
        <article
          className="home-offer-banner"
          ref={bannerRef}
          aria-roledescription="carousel"
          aria-label="Featured solar lighting products"
          onTouchStart={(event) => {
            bannerTouchStartX.current = event.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(event) => {
            const startX = bannerTouchStartX.current;
            const endX = event.changedTouches[0]?.clientX;
            bannerTouchStartX.current = null;
            if (startX === null || endX === undefined) return;
            const delta = endX - startX;
            if (Math.abs(delta) < 42) return;
            if (delta < 0) showNextOffer();
            else showPreviousOffer();
          }}
        >
          {featuredBannerProducts.map((item, index) => (
            <Image
              key={item.href}
              src={item.image}
              alt={item.name}
              fill
              priority={index === 0}
              loading={index === 0 ? 'eager' : 'lazy'}
              className={`home-offer-slide ${index === activeOffer ? 'is-active' : ''}`}
              style={{ objectPosition: item.objectPosition }}
              sizes="100vw"
              aria-hidden={index !== activeOffer}
            />
          ))}
          <div className="home-offer-scrim" aria-hidden="true" />
          <div className="home-offer-inner">
            <div className="home-offer-copy" aria-live="polite">
              <span className="home-offer-badge">{offer.badge}</span>
              <h1>{offer.name}</h1>
              <p>{offer.description}</p>
              <div className="home-offer-pricing">
                <strong>{formatPrice(offer.price)}</strong>
                <span className="home-offer-unit">Per light · GST invoice</span>
              </div>
              <div className="home-offer-cta-row">
                <Link href={offer.href} className="home-offer-cta">
                  View product <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <a
                  href={buildWhatsAppHref(
                    `Hi Solytes, I'm interested in the ${offer.name}. Please share availability and pricing.`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="home-offer-wa"
                >
                  <MessageCircle size={15} aria-hidden="true" /> WhatsApp us
                </a>
              </div>
            </div>
            <div className="home-offer-arrows" aria-label="Banner controls">
              <button
                type="button"
                onClick={showPreviousOffer}
                aria-label="Show previous product"
              >
                <ChevronLeft size={18} strokeWidth={2.2} />
              </button>
              <button
                type="button"
                onClick={showNextOffer}
                aria-label="Show next product"
              >
                <ChevronRight size={18} strokeWidth={2.2} />
              </button>
            </div>
          </div>
        </article>
      </section>

      <section className="home-trust-strip" aria-label="Why choose Solytes">
        <div className="home-trust-inner">
          <div>
            <ShieldCheck size={16} aria-hidden="true" />
            <span>Established 2018 · Calicut</span>
          </div>
          <div>
            <MapPin size={16} aria-hidden="true" />
            <span>Serving 7 cities across Kerala</span>
          </div>
          <div>
            <Sun size={16} aria-hidden="true" />
            <span>{products.length} solar lighting models</span>
          </div>
          <div>
            <FileCheck2 size={16} aria-hidden="true" />
            <span>GST invoice · Free site visit</span>
          </div>
        </div>
      </section>

      <section
        id="explore-products"
        className="home-more-products shell"
        aria-labelledby="home-explore-products-title"
      >
        <header className="home-more-products-header">
          <div>
            <h2 id="home-explore-products-title">Explore products</h2>
          </div>
          <fieldset
            className="home-more-filters"
            aria-label="Filter products by category"
          >
            {(
              [
                'All',
                'Street lighting',
                'Flood lighting',
                'Garden & architectural',
              ] as const
            ).map((tab) => {
              const count =
                tab === 'All'
                  ? products.length
                  : tab === 'Flood lighting'
                    ? products.filter((item) =>
                        item.category.toLowerCase().includes('flood'),
                      ).length
                    : tab === 'Street lighting'
                      ? products.filter((item) =>
                          item.category.toLowerCase().includes('street'),
                        ).length
                      : products.filter(
                          (item) =>
                            !item.category.toLowerCase().includes('street') &&
                            !item.category.toLowerCase().includes('flood'),
                        ).length;
              return (
                <button
                  key={tab}
                  type="button"
                  className={exploreFilter === tab ? 'is-active' : undefined}
                  aria-pressed={exploreFilter === tab}
                  onClick={() => setExploreFilter(tab)}
                >
                  {tab} <span>{count}</span>
                </button>
              );
            })}
          </fieldset>
        </header>

        <div className="home-more-grid">
          {visibleProducts.slice(0, 5).map((item) => {
            const isStreetLight = item.category
              .toLowerCase()
              .includes('street');
            const cardSpecs = getCardSpecs(item.specifications);
            return (
              <article key={item.slug} className="home-more-card">
                <Link
                  href={`/products/${item.slug}`}
                  className="home-more-card-media"
                  aria-label={`View ${item.name}`}
                >
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1180px) 25vw, 20vw"
                    className={isStreetLight ? 'is-street-light' : undefined}
                  />
                </Link>
                <div className="home-more-card-body">
                  <span className="home-more-card-category">
                    {item.category}
                  </span>
                  <h3>
                    <Link href={`/products/${item.slug}`}>{item.name}</Link>
                  </h3>
                  {cardSpecs.length > 0 ? (
                    <div className="home-more-card-specs">
                      {cardSpecs.map((spec) => (
                        <span key={spec}>{spec}</span>
                      ))}
                    </div>
                  ) : (
                    <p>{item.summary}</p>
                  )}
                  <div className="home-more-card-meta">
                    <strong>{formatPrice(item.price)}</strong>
                    <div className="home-more-card-actions">
                      <a
                        href={buildWhatsAppHref(
                          `Hi Solytes, I'd like a quote for ${item.name} (${formatPrice(item.price)}).`,
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="home-more-card-wa"
                        aria-label={`Ask about ${item.name} on WhatsApp`}
                      >
                        <MessageCircle size={14} aria-hidden="true" />
                      </a>
                      <Link href={`/products/${item.slug}`}>
                        View <ArrowUpRight size={13} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="home-products-footer">
          <Link href="/products" className="button button-dark">
            View Products <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section
        id="services"
        className="service-studio shell"
        aria-labelledby="home-services-title"
      >
          <header className="service-studio-heading">
            <div>
              <span className="kicker">Services offered</span>
              <h2 id="home-services-title">Your space.<br />Powered by the sun.</h2>
            </div>
            <p>
              Generate on your rooftop. Bring a project to life. Light the way
              home. We plan every detail around the place and the people using it.
            </p>
          </header>
          <div className="service-studio-grid">
            <Link href="/calculator" className="service-feature">
                <Image
                  src="/solytes-clean-home-day.png"
                  alt="A modern home with rooftop solar panels in daylight"
                  fill
                  sizes="(max-width: 900px) 100vw, 55vw"
                />
              <span className="service-tag">For homes &amp; businesses</span>
              <div className="service-feature-copy">
                <h3>Rooftop solar</h3>
                <p>
                  Turn your roof into a source of everyday energy, with a system
                  designed around your electricity use.
                </p>
                <span className="service-action">Find your system size <ArrowUpRight size={18} aria-hidden="true" /></span>
              </div>
            </Link>
            <Link href="/projects" className="service-panel">
              <div className="service-panel-media">
                <Image
                  src="/home-process-deliver.png"
                  alt="Solar installers completing a rooftop energy project"
                  fill
                  sizes="(max-width: 600px) 40vw, (max-width: 900px) 45vw, 22vw"
                />
              </div>
              <div className="service-panel-copy">
                <span className="service-caption">From plan to handover</span>
                <h3>EPC project delivery</h3>
                <p>Engineering, procurement and installation. One team for the whole project.</p>
                <span className="service-panel-action">Explore projects <ArrowUpRight size={17} aria-hidden="true" /></span>
              </div>
            </Link>
            <Link href="/products" className="service-panel service-panel-lighting">
              <div className="service-panel-media">
                <Image
                  src="/product-street-light.png"
                  alt="Solar street lights illuminating a landscaped road at night"
                  fill
                  sizes="(max-width: 600px) 40vw, (max-width: 900px) 45vw, 22vw"
                />
              </div>
              <div className="service-panel-copy">
                <span className="service-caption">Life after sunset</span>
                <h3>Solar lighting</h3>
                <p>
                  Considered light for streets, gardens and outdoor spaces. Powered by daylight.
                </p>
                <span className="service-panel-action">Find your lighting <ArrowUpRight size={17} aria-hidden="true" /></span>
              </div>
            </Link>
          </div>
      </section>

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
            Tell us about the site, the goal and the scale. We’ll help you find
            the right next step—product, capacity estimate or complete EPC
            delivery.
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
