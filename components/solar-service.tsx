'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { ContactForm } from '@/components/contact-form';
import Image from '@/components/optimized-image';
import Link from '@/components/site-link';
import styles from './solar-service.module.css';

const services = {
  installation: {
    label: 'Residential solar · EPC',
    title: 'Rooftop solar for your home',
    intro: 'How much solar does your home need? We’ll check your electricity bill and roof space, then design, install and test a system that fits.',
    scenes: [
      '/home-process-plan-system.png',
      '/home-process-read-site.png',
      '/solar-tour/rooftop-wide.webp',
      '/home-process-plan-system.png',
      '/home-process-deliver.png',
      '/solar-tour/rooftop-wide.webp',
    ],
    image: '/solar-tour/installation.jpg',
    alt: 'Installers mounting solar panels on a pitched roof',
    action: 'Request an assessment',
    guide: 'From your first bill to generating power',
    steps: [
      ['Review your electricity use', 'Collect a year of bills and note the units used each month. Divide a two-month reading by two. Tell us about planned loads such as an EV or air conditioner. A 3 kW system is a starting point for many homes. Compare 5 kW if you charge at home or use more power.'],
      ['Survey the roof', 'We check shade, roof condition, usable area, safe access and the cable route to your distribution board. Allow roughly 270 sq ft for 3 kW or 450 sq ft for 5 kW. Water tanks, walkways and row spacing can increase the area needed.'],
      ['Compare the design and quote', 'EPC stands for engineering, procurement and construction. Review the layout, panel wattage and count, inverter rating, expected annual output and warranties. Standard grid-connected solar shuts down during an outage. Ask for a separate hybrid inverter and battery proposal if you need backup.'],
      ['Arrange approvals before work', 'Confirm the name and consumer number on your KSEB bill. If seeking a subsidy, register first, check the required approvals and select a registered vendor. Agree in writing who handles applications, payment milestones and any work needed to strengthen the roof.'],
      ['Install and test the system', 'The crew secures the mounting structure, fits the panels and connects the inverter, protection devices and earthing. The installer checks wiring, safety and output. Your utility checks the installation and arranges the required metering and permission to export.'],
      ['Check your first bill', 'Keep the commissioning certificate, invoice, equipment serial numbers and warranty documents. Learn to read the monitoring app. The generation figure includes power used directly at home. The meter records imports and exports separately. Check the credit and fixed charges on your next bill.'],
    ],
    costTitle: 'What goes into an installation quote?',
    columns: ['Cost or credit', '3 kW on-grid quote examples'],
    rows: [
      ['Project price including applicable taxes and transport', '₹2,18,000–₹2,36,000'],
      ['KSEB feasibility charge in the examples', '₹1,000 extra'],
      ['KSEB registration fee in the examples', '₹1,000 per kW plus GST, extra'],
      ['Indicative subsidy if approved', '−₹78,000'],
      ['Project cost after subsidy, before utility fees', '₹1,40,000–₹1,58,000'],
    ],
    extras: 'The sample quotes cover panels, a grid inverter, mounting, protection, cabling, earthing, installation, testing and KSEB follow-up. They show payments of 10% at order, 50% after delivery, 30% after installation and 10% after net-meter connection. Confirm current utility fees, equipment warranties and any additional site work in writing. Request a separate quote for 5 kW, batteries, EV chargers or roof upgrades.',
    relatedTitle: 'How the residential subsidy works',
    relatedCopy: 'Under the 2024 PM Surya Ghar central assistance schedule for eligible Kerala homes, the first 2 kW qualify for ₹30,000 per kW and the next 1 kW for ₹18,000. That gives ₹60,000 at 2 kW and a maximum of ₹78,000 at 3 kW. A 5 kW system reaches the same cap.',
    related: 'Estimate your system size',
    href: '/calculator',
  },
  cleaning: {
    label: 'Rooftop care',
    title: 'Panel cleaning and maintenance',
    intro: 'Seeing lower output on sunny days? Dust and debris can block sunlight. Pin your roof on the map or enter your town for a service quote.',
    scenes: [
      '/solar-tour/cleaning.webp',
      '/solar-tour/rooftop-wide.webp',
      '/home-process-plan-system.png',
      '/home-process-read-site.png',
      '/solar-tour/brush.jpg',
      '/solar-tour/panel-care-wide.webp',
    ],
    image: '/solar-tour/maintenance.jpg',
    alt: 'Technician brushing a solar array from a raised platform',
    action: 'Request panel care',
    guide: 'From an output drop to a follow-up check',
    steps: [
      ['Look for a pattern', 'Compare daily generation in your inverter app across several similarly sunny days. Check for new shade, recent rain, grid outages and fault messages. A sudden stop or repeated alarm calls for a technician to diagnose the system before scheduling a wash.'],
      ['Describe your site', 'Pin your location or enter your town. Share the number of panels, roof height, access route and nearest water source. A photo taken from a safe position helps us judge whether the crew needs extra equipment.'],
      ['Confirm the visit price', 'Ask whether the charge covers a wash alone or also includes inspection and an output check. Confirm travel, minimum call-out charges and any access equipment before booking. Arrange a time when the roof is safe and the modules are cool.'],
      ['Prepare for the crew', 'Make the agreed access route and water point available. Keep children and pets away from the work area. The team checks conditions and looks for damaged glass or exposed wiring before work begins. Unsafe conditions may require a new appointment.'],
      ['Clean and inspect', 'The crew uses water and gentle tools suited to the module manufacturer’s instructions to lift dust, leaves and bird droppings. Ask the team to flag cracks, loose mounts or visible cable damage. Electrical testing and replacement parts need a separate scope and approval.'],
      ['Review the result', 'Compare generation over the next few clear days with your earlier readings. Weather and shade affect output, so a single reading can mislead. If performance stays low, share the readings for diagnosis. Plan the next visit around actual dust buildup, nearby trees and rainfall.'],
    ],
    costTitle: 'How a cleaning visit is priced',
    columns: ['Example charge', 'Basis', 'Amount'],
    rows: [
      ['Panel cleaning', '10 × ₹80', '₹800'],
      ['Travel', 'One visit', '₹300'],
      ['Visual inspection', 'Included', '₹0'],
      ['Total for one visit', '10 panels', '₹1,100'],
    ],
    extras: 'This example includes applicable tax and assumes easy access and water on site. A minimum visit fee may apply even for a small array. Confirm charges for travel outside the service area, water delivery, lifting equipment, fault diagnosis, parts and return visits. Ask for approval before any extra work begins.',
    relatedTitle: 'Is cleaning covered by a subsidy or warranty?',
    relatedCopy: 'PM Surya Ghar supports eligible new residential installations. Routine cleaning has no separate payment under that installation subsidy. Check your original installer’s service agreement for included visits. A panel performance warranty may cover a manufacturing defect while leaving routine washing to the owner.',
    related: 'Explore home installation',
    href: '/solar-installation',
  },
};

function ProcessGuide({ details }: { details: typeof services[keyof typeof services] }) {
  const list = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const steps = list.current;
    if (!steps) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const focus = window.innerHeight * 0.54;
      const next = Array.from(steps.children).findIndex(step => step.getBoundingClientRect().bottom > focus);
      setActive(next === -1 ? steps.children.length - 1 : next);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  return (
    <div className={styles.guide} id="process">
      <h2>{details.guide}</h2>
      <div className={styles.story}>
        <div className={styles.visual} aria-hidden="true">
          {details.scenes.map((src, index) => (
            <Image key={details.steps[index][0]} data-active={index === active} src={src} alt="" fill
              sizes="(max-width: 760px) 94vw, 46vw" />
          ))}
          <div className={styles.progress}>
            <span>Step {active + 1} of {details.steps.length}</span>
            <div>{details.steps.map(([title], index) => <i key={title} data-filled={index <= active} />)}</div>
          </div>
        </div>
        <ol ref={list}>
          {details.steps.map(([title, copy], index) => (
            <li key={title} data-active={index === active}>
              <h3>{title}</h3>
              <p>{copy}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

export function SolarService({ service }: { service: keyof typeof services }) {
  const details = services[service];
  return (
    <main className={`page-main contact-page ${styles.page}`}>
      <section className={`shell ${styles.intro}`}>
        <div className={styles.overview} data-service={service}>
          <Image src={details.image} alt={details.alt} fill priority sizes="(max-width: 900px) 100vw, 50vw" />
          <span className={styles.label}>{details.label}</span>
          <h1>{details.title}</h1>
          <p>{details.intro}</p>
          <div className={styles.links}>
            <a href="#process">Step-by-step guide <ArrowDown size={15} /></a>
            <a href="#costs">Costs and coverage <ArrowDown size={15} /></a>
          </div>
          <a href="#request" className={`button button-dark ${styles.jump}`}>
            {details.action} <ArrowDown size={17} aria-hidden="true" />
          </a>
        </div>
        <div id="request" className={styles.request} tabIndex={-1}>
          <ContactForm service={service} />
        </div>
      </section>
      <section className={`shell section ${styles.process}`}>
        <ProcessGuide details={details} />
        <div className={styles.costs} id="costs">
          <div>
            <h2>{details.costTitle}</h2>
            <p>{details.extras}</p>
          </div>
          <table>
            <caption>{service === 'installation' ? 'Sample project quotes. Request current pricing for your roof.' : 'Illustrative figures only. Request a Solytes quote for actual rates.'}</caption>
            <thead><tr>{details.columns.map(column => <th scope="col" key={column}>{column}</th>)}</tr></thead>
            <tbody>
              {details.rows.map(([charge, ...values]) => (
                <tr key={charge}><th scope="row">{charge}</th>{values.map((value, index) => <td key={details.columns[index + 1]}>{value}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className={styles.coverage}>
          <h3>{details.relatedTitle}</h3>
          <p>{details.relatedCopy}</p>
          {service === 'installation' ? (
            <p>Check current amounts, domestic equipment requirements and eligibility on the <a href="https://www.pmsuryaghar.gov.in/">PM Surya Ghar portal</a> before paying a deposit. After installation, submit plant details and complete the utility inspection and commissioning process. Provide the requested bank documents through the portal and track your claim. Budget for the full invoice until assistance is approved and credited.</p>
          ) : (
            <p>For an annual maintenance contract, compare the number of scheduled washes, inspection scope, breakdown visits and parts exclusions. At the example price, four separate visits would cost ₹4,400. Compare that total with the annual fee for the same work.</p>
          )}
        </div>
        <a className="button button-dark" href="#request">{details.action} <ArrowUpRight size={17} /></a>{' '}
        <Link className="button button-light" href={details.href}>
          {details.related} <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      </section>
    </main>
  );
}
