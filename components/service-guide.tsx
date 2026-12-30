import Image from '@/components/optimized-image';
import styles from './solar-service.module.css';

const installation = [
  {
    title: 'Read your electricity bill',
    body: 'Find the units consumed, marked kWh, on your KSEB bill. If the bill covers two months, divide by two. For example, 600 units over two months means an average of 300 units per month.',
    detail: 'Bring a year of bills if you can. We check seasonal changes, when you use power and whether you plan to add an air conditioner or charge a vehicle at home.',
  },
  {
    title: 'Measure the usable roof',
    body: 'During the visit, we check the roof surface, its condition and the shadows cast by trees, tanks and nearby walls. We leave space for drainage, access and future cleaning.',
    detail: 'A first estimate is about 270 sq ft for 3 kW or 450 sq ft for 5 kW. The actual panel dimensions, spacing and shade determine what fits.',
  },
  {
    title: 'Review the layout and price',
    body: 'We map panel positions, the inverter location and the cable route to your distribution board. Compare the estimated annual generation with your yearly electricity use.',
    detail: 'Check the panel and inverter models, warranties, mounting, taxes and utility charges in the quote. If you need backup during a power cut, ask about a hybrid inverter and battery. Standard grid-connected solar shuts down during an outage.',
  },
  {
    title: 'Arrange approvals before work',
    body: 'Check the consumer number and account name on your bill. If you want a residential subsidy, review the current PM Surya Ghar rules and complete the required registration before installation.',
    detail: 'Agree in writing who files the KSEB application, follows up on feasibility approval and arranges the meter. Confirm which approvals must be in place before the crew starts.',
  },
  {
    title: 'Install and test the equipment',
    body: 'The crew secures the mounting structure, fits the modules and connects the inverter. They route and protect the cables, install the safety devices and check the earthing.',
    detail: 'Expect an agreed power shutdown for the connection. The installer tests the wiring and inverter. Export starts only after the required inspection, metering and utility permission.',
  },
  {
    title: 'Check your first solar bill',
    body: 'At handover, ask for a walkthrough of the monitoring app. It shows total generation. The meter shows electricity imported from the grid and surplus power exported after your home has used what it needs.',
    detail: 'Compare the import and export readings with your first bill. Keep the commissioning certificate, invoice, system drawings, serial numbers and warranty contacts together.',
  },
];

const cleaning = [
  {
    title: 'Check the change in output',
    body: 'Compare several clear days in your inverter app. Dust can cause a gradual decline. New shade and seasonal weather can also affect generation.',
    detail: 'For a sudden drop or an inverter warning, select a maintenance check when you book.',
  },
  {
    title: 'Share your panel count',
    body: 'Pin your location on the map or enter your town. Tell us how many panels you have, the roof height and whether there is a safe access route and a water supply.',
    detail: 'Use your installation records if you cannot see the panels from the ground. Stay off the roof.',
  },
  {
    title: 'Prepare for the visit',
    body: 'We confirm a suitable time, check access and agree on the scope of the visit. Please keep the access route clear and children and pets away from the work area.',
    detail: 'The crew checks conditions on arrival. A slippery roof or hot modules may mean waiting for safer conditions.',
  },
  {
    title: 'Wash and check the panels',
    body: 'The team removes loose debris and cleans the glass using water and tools suited to the module manufacturer’s instructions. They look for visible damage to the glass, mounts and cables.',
    detail: 'If an issue needs electrical testing or repairs, we discuss it with you before any additional work.',
  },
  {
    title: 'Compare the next clear days',
    body: 'Check generation against days with similar sunshine before the wash. Keep the readings so a technician can investigate if performance stays low.',
    detail: 'Rainfall, dust and surrounding trees affect how quickly panels need attention again.',
  },
];

export function ServiceGuide({ home }: { home: boolean }) {
  const steps = home ? installation : cleaning;
  return (
    <section className={styles.guide} id="process" aria-labelledby="guide-title">
      <header>
        <span className="kicker">{home ? 'Home solar' : 'One visit'}</span>
        <h2 id="guide-title">{home ? 'From your first bill to switch-on' : 'How panel cleaning works'}</h2>
        <Image src={home ? '/home-process-plan-system.png' : '/solar-tour/brush.jpg'}
          alt="" width={480} height={330} sizes="(max-width: 900px) 90vw, 35vw" />
      </header>
      <ol>
        {steps.map(({ title, body, detail }, index) => (
          <li key={title}>
            <span aria-hidden="true">0{index + 1}</span>
            <h3>{title}</h3>
            <p>{body}</p>
            <p>{detail}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
