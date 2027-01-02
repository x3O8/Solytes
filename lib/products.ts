export type Product = {
  slug: string;
  name: string;
  price: number;
  category: string;
  summary: string;
  description: string;
  image: string;
  applications: string[];
  highlights: string[];
  specifications: { label: string; value: string }[];
};

export const products: Product[] = [
  {
    slug: 'nova-integrated-street-light',
    name: 'Nova Integrated Street Light',
    price: 3499,
    category: 'Street lighting',
    summary:
      'A compact, all-in-one solar luminaire for roads, compounds and shared outdoor spaces.',
    description:
      'Nova combines the lighting engine, battery controls and solar-ready architecture in a self-contained pole-mounted format. Final selection is matched to the road width, mounting height and required operating profile.',
    image: '/catalog-product-1.jpeg',
    applications: [
      'Internal roads',
      'Residential compounds',
      'Campus paths',
      'Parking areas',
    ],
    highlights: [
      'Integrated luminaire format',
      'Automatic night operation',
      'Motion-sensing control',
      'Pole-mounted installation',
    ],
    specifications: [
      { label: 'Product type', value: 'Integrated solar street light' },
      { label: 'Control', value: 'Ambient light and motion sensing' },
      { label: 'Installation', value: 'Pole mounted' },
      { label: 'Selection', value: 'Site and lighting-plan specific' },
    ],
  },
  {
    slug: 'tribeam-integrated-street-light',
    name: 'TriBeam Integrated Street Light',
    price: 7499,
    category: 'High-output street lighting',
    summary:
      'A three-module solar street light for wider roads and larger open areas.',
    description:
      'TriBeam uses three independent reflector modules to distribute light across demanding outdoor applications. Solytes specifies the system around mounting height, spacing, road geometry and nightly usage.',
    image: '/catalog-product-2.jpeg',
    applications: [
      'Wide internal roads',
      'Industrial yards',
      'Large campuses',
      'Public approaches',
    ],
    highlights: [
      'Three-module light engine',
      'Integrated control enclosure',
      'Motion-sensing operation',
      'Project-led configuration',
    ],
    specifications: [
      { label: 'Product type', value: 'Multi-module solar street light' },
      { label: 'Light engine', value: 'Three reflector modules' },
      { label: 'Installation', value: 'Pole mounted' },
      { label: 'Selection', value: 'Lux plan and site specific' },
    ],
  },
  {
    slug: 'duobeam-integrated-street-light',
    name: 'DuoBeam Integrated Street Light',
    price: 5499,
    category: 'Street lighting',
    summary:
      'A balanced two-module luminaire for streets, campuses and perimeter routes.',
    description:
      'DuoBeam pairs a compact integrated body with two reflector modules for broader outdoor coverage. Mounting and operating profiles are planned around the actual site instead of a one-size-fits-all layout.',
    image: '/catalog-product-3.jpeg',
    applications: [
      'Campus roads',
      'Perimeter routes',
      'Parking lanes',
      'Industrial access roads',
    ],
    highlights: [
      'Dual light modules',
      'Integrated solar architecture',
      'Automatic dusk operation',
      'Motion-sensing control',
    ],
    specifications: [
      { label: 'Product type', value: 'Dual-module solar street light' },
      { label: 'Control', value: 'Ambient light and motion sensing' },
      { label: 'Installation', value: 'Pole mounted' },
      { label: 'Planning', value: 'Mounting and spacing specific' },
    ],
  },
  {
    slug: 'shield-motion-wall-light',
    name: 'Shield Motion Wall Light',
    price: 1499,
    category: 'Security lighting',
    summary:
      'A solar wall light with a broad diffuser and integrated motion sensor.',
    description:
      'Shield is designed for entrances, side passages and utility zones where dependable automatic illumination matters. Its self-contained format keeps installation straightforward and wire-free.',
    image: '/catalog-product-4.jpeg',
    applications: [
      'Entrances',
      'Side passages',
      'Compound walls',
      'Utility areas',
    ],
    highlights: [
      'Integrated motion sensor',
      'Broad diffused light',
      'Wall-mounted format',
      'Wire-free placement',
    ],
    specifications: [
      { label: 'Product type', value: 'Solar motion wall light' },
      { label: 'Control', value: 'Motion and ambient light sensing' },
      { label: 'Installation', value: 'Wall mounted' },
      { label: 'Light character', value: 'Broad diffused output' },
    ],
  },
  {
    slug: 'halo-garden-light',
    name: 'Halo Garden Light',
    price: 4499,
    category: 'Garden lighting',
    summary:
      'A contemporary solar garden fixture for paths, lawns and landscape edges.',
    description:
      'Halo delivers comfortable area light from a sculpted, low-profile form. It is suited to residential and hospitality landscapes where fixtures should look considered in daylight as well as after dark.',
    image: '/catalog-product-5.jpeg',
    applications: ['Garden paths', 'Lawns', 'Resort landscapes', 'Courtyards'],
    highlights: [
      'Wide circular light distribution',
      'Integrated motion sensing',
      'Contemporary landscape form',
      'Automatic night operation',
    ],
    specifications: [
      { label: 'Product type', value: 'Solar garden light' },
      { label: 'Control', value: 'Ambient light and motion sensing' },
      { label: 'Installation', value: 'Landscape mounted' },
      { label: 'Light character', value: 'Soft area illumination' },
    ],
  },
  {
    slug: 'solytes-solar-brick-light',
    name: 'Solytes Solar Brick Light',
    price: 1299,
    category: 'Architectural lighting',
    summary:
      'A luminous solar paver for pathways, edges and distinctive landscape details.',
    description:
      'This branded solar brick creates an unmistakable point of light within landscape and wayfinding schemes. It can be used as a repeated marker or as a focused identity detail at entrances and public spaces.',
    image: '/catalog-product-6.png',
    applications: [
      'Pathway markers',
      'Entrance features',
      'Landscape edges',
      'Wayfinding',
    ],
    highlights: [
      'Integrated solar surface',
      'High-visibility luminous face',
      'Architectural paver format',
      'Automatic night illumination',
    ],
    specifications: [
      { label: 'Product type', value: 'Solar brick light' },
      { label: 'Light character', value: 'Green illuminated marker' },
      { label: 'Installation', value: 'Surface or landscape integrated' },
      { label: 'Operation', value: 'Automatic night illumination' },
    ],
  },
  {
    slug: 'focus-landscape-spotlight',
    name: 'Focus Landscape Spotlight',
    price: 1899,
    category: 'Landscape lighting',
    summary:
      'An adjustable solar spotlight for trees, facades and garden features.',
    description:
      'Focus separates the solar panel from the aimable light head so charging and illumination can each be directed where needed. It is a flexible choice for accent lighting without underground cabling.',
    image: '/catalog-product-7.jpg',
    applications: [
      'Trees and planting',
      'Feature walls',
      'Signage',
      'Garden sculpture',
    ],
    highlights: [
      'Aimable spotlight head',
      'Adjustable solar panel',
      'Ground-spike installation',
      'Cable-free accent lighting',
    ],
    specifications: [
      { label: 'Product type', value: 'Solar landscape spotlight' },
      { label: 'Adjustment', value: 'Aimable head and panel' },
      { label: 'Installation', value: 'Ground spike' },
      { label: 'Light character', value: 'Focused accent beam' },
    ],
  },
  {
    slug: 'arc-solar-wall-light',
    name: 'Arc Solar Wall Light',
    price: 1699,
    category: 'Architectural lighting',
    summary:
      'A clean, curved wall fixture for entrances, balconies and exterior circulation.',
    description:
      'Arc brings solar charging into a compact architectural housing with a soft downward diffuser. Its restrained finish suits contemporary homes and commercial facades.',
    image: '/catalog-product-8.png',
    applications: [
      'Home entrances',
      'Balconies',
      'Exterior corridors',
      'Hospitality facades',
    ],
    highlights: [
      'Integrated solar top surface',
      'Soft downward illumination',
      'Compact wall-mounted profile',
      'Contemporary white finish',
    ],
    specifications: [
      { label: 'Product type', value: 'Solar wall light' },
      { label: 'Light character', value: 'Soft downward glow' },
      { label: 'Installation', value: 'Wall mounted' },
      { label: 'Finish', value: 'White architectural housing' },
    ],
  },

  // --- Series 1: Multi-Window Integrated Solar Street Lights ---
  {
    slug: 'solytes-multi-window-street-light-30w',
    name: 'Solytes 30W Multi-Window Solar Street Light',
    price: 1785,
    category: 'Street lighting',
    summary:
      '150-LED integrated solar street light with 5V-7.5W Monoperc panel, radar sensing and IP66 housing.',
    description:
      'Compact single-window all-in-one solar street light engineered with a high-efficiency Monoperc solar panel (22%), LiFePO4 battery, NMOS charging and 15m radar motion sensing. Includes light control and full-function remote controller.',
    image: '/street-lights/multi-window-30w.avif',
    applications: [
      'Residential lanes',
      'Compound walls',
      'Garden walkways',
      'Small parking areas',
    ],
    highlights: [
      '150 LEDs · 120° / 6500K output',
      'Monoperc solar panel (22% efficiency)',
      '15m radar motion sensor + remote',
      'IP66 weatherproof housing',
    ],
    specifications: [
      { label: 'Product type', value: 'Integrated solar street light' },
      { label: 'Power / LEDs', value: '30W / 150 LEDs' },
      { label: 'Dimensions', value: '388 × 195 × 6 mm' },
      { label: 'Solar panel', value: '5V–7.5W Monoperc (22% eff.)' },
      { label: 'Battery', value: '6000mAh 3.2V LiFePO4' },
      { label: 'Control mode', value: 'Radar sensor + light + remote' },
      { label: 'Charging time', value: '4–5 hours' },
      { label: 'Working time', value: '8–10h full / 12–15h+ 50%' },
      { label: 'Beam / CCT', value: '120° / 6500K + 15m radar' },
      { label: 'IP rating', value: 'IP66' },
      { label: 'Installation', value: 'Pole mounted' },
    ],
  },
  {
    slug: 'solytes-multi-window-street-light-60w',
    name: 'Solytes 60W Multi-Window Solar Street Light',
    price: 2415,
    category: 'Street lighting',
    summary:
      '300-LED dual-window integrated solar street light with 12000mAh LiFePO4 battery and radar control.',
    description:
      'Dual-window integrated solar street light balancing wide outdoor illumination with reliable autonomy. Powered by a 5V-12W Monoperc panel, NMOS charging circuit and intelligent radar dimming modes via included remote.',
    image: '/street-lights/multi-window-60w.avif',
    applications: [
      'Internal roads',
      'Residential compounds',
      'Campus pathways',
      'Courtyard parking',
    ],
    highlights: [
      '300 LEDs · 120° / 6500K output',
      'Monoperc solar panel (22% efficiency)',
      '15m radar motion sensor + remote',
      '8–10h full / 12–15h+ eco backup',
    ],
    specifications: [
      { label: 'Product type', value: 'Integrated solar street light' },
      { label: 'Power / LEDs', value: '60W / 300 LEDs' },
      { label: 'Dimensions', value: '485 × 220 × 6 mm' },
      { label: 'Solar panel', value: '5V–12W Monoperc (22% eff.)' },
      { label: 'Battery', value: '12000mAh 3.2V LiFePO4' },
      { label: 'Control mode', value: 'Radar sensor + light + remote' },
      { label: 'Charging time', value: '4–5 hours' },
      { label: 'Working time', value: '8–10h full / 12–15h+ 50%' },
      { label: 'Beam / CCT', value: '120° / 6500K + 15m radar' },
      { label: 'IP rating', value: 'IP66' },
      { label: 'Installation', value: 'Pole mounted' },
    ],
  },
  {
    slug: 'solytes-multi-window-street-light-90w',
    name: 'Solytes 90W Multi-Window Solar Street Light',
    price: 3150,
    category: 'Street lighting',
    summary:
      '450-LED three-window integrated solar street light with 18000mAh LiFePO4 battery for wider roads.',
    description:
      'Three-window integrated solar street light offering strong 6500K illumination across broader driveways, apartment roads and campus perimeters. Built with a 5V-17W Monoperc panel, NMOS charging and IP66 weather protection.',
    image: '/street-lights/multi-window-90w.avif',
    applications: [
      'Apartment roads',
      'Perimeter routes',
      'School campuses',
      'Commercial parking',
    ],
    highlights: [
      '450 LEDs · 120° / 6500K output',
      '5V–17W Monoperc solar panel',
      '18000mAh 3.2V LiFePO4 battery',
      'IP66 housing + remote timer modes',
    ],
    specifications: [
      { label: 'Product type', value: 'Integrated solar street light' },
      { label: 'Power / LEDs', value: '90W / 450 LEDs' },
      { label: 'Dimensions', value: '620 × 238 × 6 mm' },
      { label: 'Solar panel', value: '5V–17W Monoperc (22% eff.)' },
      { label: 'Battery', value: '18000mAh 3.2V LiFePO4' },
      { label: 'Control mode', value: 'Radar sensor + light + remote' },
      { label: 'Charging time', value: '4–5 hours' },
      { label: 'Working time', value: '8–10h full / 12–15h+ 50%' },
      { label: 'Beam / CCT', value: '120° / 6500K + 15m radar' },
      { label: 'IP rating', value: 'IP66' },
      { label: 'Installation', value: 'Pole mounted' },
    ],
  },
  {
    slug: 'solytes-multi-window-street-light-120w',
    name: 'Solytes 120W Multi-Window Solar Street Light',
    price: 3870,
    category: 'High-output street lighting',
    summary:
      '600-LED four-window integrated solar street light with 20000mAh LiFePO4 battery and 5V-20W panel.',
    description:
      'High-output four-window integrated solar street light built for demanding roads, yards and shared outdoor spaces. Features NMOS charging, 15m radar motion sensing and full remote control including 3H/5H/8H/12H modes.',
    image: '/street-lights/multi-window-120w.png',
    applications: [
      'Wide internal roads',
      'Industrial yards',
      'Large campuses',
      'Public approaches',
    ],
    highlights: [
      '600 LEDs · 120° / 6500K output',
      '5V–20W Monoperc solar panel',
      '20000mAh 3.2V LiFePO4 battery',
      '15m radar motion sensor + remote',
    ],
    specifications: [
      { label: 'Product type', value: 'Integrated solar street light' },
      { label: 'Power / LEDs', value: '120W / 600 LEDs' },
      { label: 'Dimensions', value: '720 × 240 × 6 mm' },
      { label: 'Solar panel', value: '5V–20W Monoperc (22% eff.)' },
      { label: 'Battery', value: '20000mAh 3.2V LiFePO4' },
      { label: 'Control mode', value: 'Radar sensor + light + remote' },
      { label: 'Charging time', value: '4–5 hours' },
      { label: 'Working time', value: '8–10h full / 12–15h+ 50%' },
      { label: 'Beam / CCT', value: '120° / 6500K + 15m radar' },
      { label: 'IP rating', value: 'IP66' },
      { label: 'Installation', value: 'Pole mounted' },
    ],
  },

  // --- Series 2: 5050 High-Efficiency Lens LED Solar Street Lights ---
  {
    slug: 'solytes-5050-lens-street-light-50w',
    name: 'Solytes 50W Lens Solar Street Light',
    price: 2415,
    category: 'Street lighting',
    summary:
      '66 high-efficiency 5050 lens LEDs with 150° wide beam angle, Monoperc panel and 15m radar sensing.',
    description:
      'Engineered with 5050 high-efficiency optical lens LED beads for wider 150° road distribution. Combines a 5V-11W Monoperc solar panel, 6000mAh LiFePO4 battery, NMOS charging and IP66 weather protection.',
    image: '/street-lights/5050-lens-50w.avif',
    applications: [
      'Society roads',
      'Pathways & gates',
      'Farm entrances',
      'Compact parking lots',
    ],
    highlights: [
      '66 high-efficiency 5050 lens LEDs',
      '150° wide beam angle · 6500K',
      '15m radar motion sensor + remote',
      'IP66 all-weather construction',
    ],
    specifications: [
      { label: 'Product type', value: '5050 lens solar street light' },
      { label: 'Power / LEDs', value: '50W / 66 Lens LEDs' },
      { label: 'Dimensions', value: '439 × 236 × 64 mm' },
      { label: 'Solar panel', value: '5V–11W Monoperc (22% eff.)' },
      { label: 'Battery', value: '6000mAh 3.2V LiFePO4' },
      { label: 'Control mode', value: 'Radar sensor + light + remote' },
      { label: 'Charging time', value: '4–5 hours' },
      { label: 'Working time', value: '8–10h full / 12–15h+ 50%' },
      { label: 'Beam / CCT', value: '150° / 6500K + 15m radar' },
      { label: 'IP rating', value: 'IP66' },
      { label: 'Installation', value: 'Pole mounted' },
    ],
  },
  {
    slug: 'solytes-5050-lens-street-light-200w',
    name: 'Solytes 200W Lens Solar Street Light',
    price: 3937.5,
    category: 'High-output street lighting',
    summary:
      '169 high-efficiency 5050 lens LEDs with 5V-22W Monoperc panel and 18000mAh LiFePO4 battery.',
    description:
      'High-output optical lens solar street light designed for wide-angle 150° road lighting. Features a 5V-22W Monoperc solar panel, 18000mAh LiFePO4 battery, NMOS fast charging and intelligent 15m radar control.',
    image: '/street-lights/5050-lens-200w.avif',
    applications: [
      'Main campus roads',
      'Commercial estates',
      'Industrial avenues',
      'Village crossroads',
    ],
    highlights: [
      '169 high-efficiency 5050 lens LEDs',
      '150° wide beam angle · 6500K',
      '18000mAh 3.2V LiFePO4 battery',
      '15m radar motion sensor + remote',
    ],
    specifications: [
      { label: 'Product type', value: '5050 lens solar street light' },
      { label: 'Power / LEDs', value: '200W / 169 Lens LEDs' },
      { label: 'Dimensions', value: '689 × 237 × 64 mm' },
      { label: 'Solar panel', value: '5V–22W Monoperc (22% eff.)' },
      { label: 'Battery', value: '18000mAh 3.2V LiFePO4' },
      { label: 'Control mode', value: 'Radar sensor + light + remote' },
      { label: 'Charging time', value: '4–5 hours' },
      { label: 'Working time', value: '8–10h full / 12–15h+ 50%' },
      { label: 'Beam / CCT', value: '150° / 6500K + 15m radar' },
      { label: 'IP rating', value: 'IP66' },
      { label: 'Installation', value: 'Pole mounted' },
    ],
  },
  {
    slug: 'solytes-5050-lens-street-light-300w',
    name: 'Solytes 300W Lens Solar Street Light',
    price: 5985,
    category: 'High-output street lighting',
    summary:
      'Flagship 244 lens-LED solar street light with 5V-38W Monoperc panel and 30000mAh LiFePO4 battery.',
    description:
      'Heavy-duty 300W optical lens solar street light built for highways, large yards and commercial zones. Pairs 244 high-efficiency 5050 lens LEDs with a 5V-38W Monoperc panel and a massive 30000mAh LiFePO4 battery.',
    image: '/street-lights/5050-lens-300w.avif',
    applications: [
      'Wide highways & lanes',
      'Logistics yards',
      'Large parking grounds',
      'Municipal junctions',
    ],
    highlights: [
      '244 high-efficiency 5050 lens LEDs',
      '5V–38W Monoperc solar panel',
      '30000mAh 3.2V LiFePO4 battery',
      '150° beam · 15m radar motion sensor',
    ],
    specifications: [
      { label: 'Product type', value: '5050 lens solar street light' },
      { label: 'Power / LEDs', value: '300W / 244 Lens LEDs' },
      { label: 'Dimensions', value: '713 × 342 × 82 mm' },
      { label: 'Solar panel', value: '5V–38W Monoperc (22% eff.)' },
      { label: 'Battery', value: '30000mAh 3.2V LiFePO4' },
      { label: 'Control mode', value: 'Radar sensor + light + remote' },
      { label: 'Charging time', value: '4–5 hours' },
      { label: 'Working time', value: '8–10h full / 12–15h+ 50%' },
      { label: 'Beam / CCT', value: '150° / 6500K + 15m radar' },
      { label: 'IP rating', value: 'IP66' },
      { label: 'Installation', value: 'Pole mounted' },
    ],
  },

  // --- Series 3: Multi-Array High-Output Solar Street Lights ---
  {
    slug: 'solytes-multi-array-street-light-180w',
    name: 'Solytes 180W Multi-Array Solar Street Light',
    price: 3937.5,
    category: 'High-output street lighting',
    summary:
      '480-LED multi-array solar street light with 5V-18W Monoperc panel and 15000mAh LiFePO4 battery.',
    description:
      'Deep-body multi-array solar street light engineered for high lumen density and reliable dusk-to-dawn operation. Features 480 LEDs, NMOS charging, 10m radar motion sensing and full-function remote control.',
    image: '/street-lights/multi-array-180w.avif',
    applications: [
      'Industrial parks',
      'Campus drives',
      'Resort avenues',
      'Wide perimeter roads',
    ],
    highlights: [
      '480 LEDs · 150° / 6500K output',
      '5V–18W Monoperc solar panel',
      '15000mAh 3.2V LiFePO4 battery',
      '10m radar motion sensor + remote',
    ],
    specifications: [
      { label: 'Product type', value: 'Multi-array solar street light' },
      { label: 'Power / LEDs', value: '180W / 480 LEDs' },
      { label: 'Dimensions', value: '465 × 298 × 100 mm' },
      { label: 'Solar panel', value: '5V–18W Monoperc (22% eff.)' },
      { label: 'Battery', value: '15000mAh 3.2V LiFePO4' },
      { label: 'Control mode', value: 'Radar sensor + light + remote' },
      { label: 'Charging time', value: '4–5 hours' },
      { label: 'Working time', value: '8–10h full / 12–15h+ 50%' },
      { label: 'Beam / CCT', value: '150° / 6500K + 10m radar' },
      { label: 'IP rating', value: 'IP66' },
      { label: 'Installation', value: 'Pole mounted' },
    ],
  },
  {
    slug: 'solytes-multi-array-street-light-300w',
    name: 'Solytes 300W Multi-Array Solar Street Light',
    price: 4987.5,
    category: 'High-output street lighting',
    summary:
      '800-LED multi-array high-output street light with 5V-30W Monoperc panel and 25000mAh battery.',
    description:
      'High-intensity 800-LED multi-array luminaire designed for expansive outdoor areas demanding maximum brightness. Built with a 5V-30W Monoperc solar panel, 25000mAh LiFePO4 battery, NMOS charging and IP66 protection.',
    image: '/street-lights/multi-array-300w.avif',
    applications: [
      'Sports grounds & courts',
      'Warehousing yards',
      'Large compounds',
      'Public plazas',
    ],
    highlights: [
      '800 LEDs · 150° / 6500K output',
      '5V–30W Monoperc solar panel',
      '25000mAh 3.2V LiFePO4 battery',
      '10m radar motion sensor + remote',
    ],
    specifications: [
      { label: 'Product type', value: 'Multi-array solar street light' },
      { label: 'Power / LEDs', value: '300W / 800 LEDs' },
      { label: 'Dimensions', value: '628 × 299 × 100 mm' },
      { label: 'Solar panel', value: '5V–30W Monoperc (22% eff.)' },
      { label: 'Battery', value: '25000mAh 3.2V LiFePO4' },
      { label: 'Control mode', value: 'Radar sensor + light + remote' },
      { label: 'Charging time', value: '4–5 hours' },
      { label: 'Working time', value: '8–10h full / 12–15h+ 50%' },
      { label: 'Beam / CCT', value: '150° / 6500K + 10m radar' },
      { label: 'IP rating', value: 'IP66' },
      { label: 'Installation', value: 'Pole mounted' },
    ],
  },

  // --- Series 4: ABS Solar Flood Lights (Polycrystalline Panel) ---
  {
    slug: 'solytes-abs-solar-flood-light-25w',
    name: 'Solytes 25W ABS Solar Flood Light',
    price: 2047.5,
    category: 'Flood lighting',
    summary:
      'Compact 56-LED solar flood light with ABS plastic body, tempered glass and 12W polycrystalline panel.',
    description:
      'Fully sealed IP66/IP67 solar flood light featuring tempered glass, extruded rocker arm support and durable ABS plastic housing. Automatic light control plus remote operation delivers 10–12 hours of nightly illumination.',
    image: '/catalog-flood-abs.jpg',
    applications: [
      'Gardens & lawns',
      'Balconies & porches',
      'Countryside homes',
      'Indoor/outdoor utility',
    ],
    highlights: [
      '56 PCS SMD5730 LEDs',
      '12W polycrystalline solar panel',
      '3000K–6500K · IP66/IP67 sealed',
      'Light control + remote control',
    ],
    specifications: [
      { label: 'Product type', value: 'Solar flood light (ABS)' },
      { label: 'Power / LEDs', value: '25W / 56 PCS SMD5730' },
      { label: 'Lamp size', value: '170 × 150 × 55 mm' },
      { label: 'Solar panel', value: '12W Polycrystalline' },
      { label: 'Battery', value: 'Custom LiFePO4' },
      { label: 'Body material', value: 'ABS plastic & tempered glass' },
      { label: 'Color temperature', value: '3000K–6500K' },
      { label: 'Charging time', value: '6–8 hours' },
      { label: 'Discharging time', value: '10–12 hours per day' },
      { label: 'Working mode', value: 'Light control + remote' },
      { label: 'IP rating', value: 'IP66 / IP67' },
      { label: 'Installation', value: 'Wall / bracket mounted' },
    ],
  },
  {
    slug: 'solytes-abs-solar-flood-light-40w',
    name: 'Solytes 40W ABS Solar Flood Light',
    price: 2730,
    category: 'Flood lighting',
    summary:
      '90-LED ABS solar flood light paired with a 15W polycrystalline solar panel and remote control.',
    description:
      'Versatile solar flood light built with an extruded rocker arm, tempered glass face and weather-sealed ABS body. Ideal for courtyards, gardens and small commercial signboards with 10–12h daily runtime.',
    image: '/catalog-flood-abs.jpg',
    applications: [
      'Courtyards & gardens',
      'Signboards & facades',
      'Driveway gates',
      'Rural compounds',
    ],
    highlights: [
      '90 PCS SMD5730 LEDs',
      '15W polycrystalline solar panel',
      '3000K–6500K · IP66/IP67 sealed',
      'Light control + remote control',
    ],
    specifications: [
      { label: 'Product type', value: 'Solar flood light (ABS)' },
      { label: 'Power / LEDs', value: '40W / 90 PCS SMD5730' },
      { label: 'Lamp size', value: '220 × 190 × 65 mm' },
      { label: 'Solar panel', value: '15W Polycrystalline' },
      { label: 'Battery', value: 'Custom LiFePO4' },
      { label: 'Body material', value: 'ABS plastic & tempered glass' },
      { label: 'Color temperature', value: '3000K–6500K' },
      { label: 'Charging time', value: '6–8 hours' },
      { label: 'Discharging time', value: '10–12 hours per day' },
      { label: 'Working mode', value: 'Light control + remote' },
      { label: 'IP rating', value: 'IP66 / IP67' },
      { label: 'Installation', value: 'Wall / bracket mounted' },
    ],
  },
  {
    slug: 'solytes-abs-solar-flood-light-60w',
    name: 'Solytes 60W ABS Solar Flood Light',
    price: 3675,
    category: 'Flood lighting',
    summary:
      '132-LED solar flood light with 18W polycrystalline panel, tempered glass and IP66/IP67 housing.',
    description:
      'Mid-range solar flood luminaire offering crisp illumination for outdoor squares, gardens and entrance zones. Customized LiFePO4 battery supports 10–12 hours of nightly lighting after 6–8 hours of charging.',
    image: '/catalog-flood-abs.jpg',
    applications: [
      'Residential squares',
      'Garden terraces',
      'Warehouse entrances',
      'Farm buildings',
    ],
    highlights: [
      '132 PCS SMD5730 LEDs',
      '18W polycrystalline solar panel',
      '3000K–6500K · IP66/IP67 sealed',
      'Light control + remote control',
    ],
    specifications: [
      { label: 'Product type', value: 'Solar flood light (ABS)' },
      { label: 'Power / LEDs', value: '60W / 132 PCS SMD5730' },
      { label: 'Lamp size', value: '240 × 210 × 75 mm' },
      { label: 'Solar panel', value: '18W Polycrystalline' },
      { label: 'Battery', value: 'Custom LiFePO4' },
      { label: 'Body material', value: 'ABS plastic & tempered glass' },
      { label: 'Color temperature', value: '3000K–6500K' },
      { label: 'Charging time', value: '6–8 hours' },
      { label: 'Discharging time', value: '10–12 hours per day' },
      { label: 'Working mode', value: 'Light control + remote' },
      { label: 'IP rating', value: 'IP66 / IP67' },
      { label: 'Installation', value: 'Wall / bracket mounted' },
    ],
  },
  {
    slug: 'solytes-abs-solar-flood-light-100w',
    name: 'Solytes 100W ABS Solar Flood Light',
    price: 3990,
    category: 'Flood lighting',
    summary:
      '196-LED solar flood light with upgraded 36W polycrystalline solar panel and remote control.',
    description:
      'High-output ABS solar flood light paired with a generous 36W polycrystalline solar panel for faster daily recovery. Built for open squares, compounds and exterior work areas requiring dependable illumination.',
    image: '/catalog-flood-abs.jpg',
    applications: [
      'Open squares',
      'Compound perimeters',
      'Outdoor workspaces',
      'Commercial yards',
    ],
    highlights: [
      '196 PCS SMD5730 LEDs',
      '36W polycrystalline solar panel',
      '3000K–6500K · IP66/IP67 sealed',
      'Light control + remote control',
    ],
    specifications: [
      { label: 'Product type', value: 'Solar flood light (ABS)' },
      { label: 'Power / LEDs', value: '100W / 196 PCS SMD5730' },
      { label: 'Lamp size', value: '290 × 250 × 85 mm' },
      { label: 'Solar panel', value: '36W Polycrystalline' },
      { label: 'Battery', value: 'Custom LiFePO4' },
      { label: 'Body material', value: 'ABS plastic & tempered glass' },
      { label: 'Color temperature', value: '3000K–6500K' },
      { label: 'Charging time', value: '6–8 hours' },
      { label: 'Discharging time', value: '10–12 hours per day' },
      { label: 'Working mode', value: 'Light control + remote' },
      { label: 'IP rating', value: 'IP66 / IP67' },
      { label: 'Installation', value: 'Wall / bracket mounted' },
    ],
  },
  {
    slug: 'solytes-abs-solar-flood-light-200w',
    name: 'Solytes 200W ABS Solar Flood Light',
    price: 5040,
    category: 'Flood lighting',
    summary:
      '300-LED wide-area solar flood light with 40W polycrystalline solar panel and tempered glass.',
    description:
      'Large-format ABS solar flood light delivering wide, uniform coverage for courtyards, parking zones and open rural sites. Fully sealed IP66/IP67 housing with extruded rocker arm support and remote operation.',
    image: '/catalog-flood-abs.jpg',
    applications: [
      'Parking zones',
      'Event lawns',
      'Agricultural yards',
      'Site security lighting',
    ],
    highlights: [
      '300 PCS SMD5730 LEDs',
      '40W polycrystalline solar panel',
      '3000K–6500K · IP66/IP67 sealed',
      'Light control + remote control',
    ],
    specifications: [
      { label: 'Product type', value: 'Solar flood light (ABS)' },
      { label: 'Power / LEDs', value: '200W / 300 PCS SMD5730' },
      { label: 'Lamp size', value: '365 × 295 × 95 mm' },
      { label: 'Solar panel', value: '40W Polycrystalline' },
      { label: 'Battery', value: 'Custom LiFePO4' },
      { label: 'Body material', value: 'ABS plastic & tempered glass' },
      { label: 'Color temperature', value: '3000K–6500K' },
      { label: 'Charging time', value: '6–8 hours' },
      { label: 'Discharging time', value: '10–12 hours per day' },
      { label: 'Working mode', value: 'Light control + remote' },
      { label: 'IP rating', value: 'IP66 / IP67' },
      { label: 'Installation', value: 'Wall / bracket mounted' },
    ],
  },
  {
    slug: 'solytes-abs-solar-flood-light-300w',
    name: 'Solytes 300W ABS Solar Flood Light',
    price: 6090,
    category: 'Flood lighting',
    summary:
      'Top-output 300W ABS solar flood light built for expansive outdoor squares, yards and grounds.',
    description:
      'Highest-output model in the Solytes ABS solar flood light series. Combines sealed IP66/IP67 weatherproofing, tempered glass optics, customized LiFePO4 battery storage and automatic light plus remote control.',
    image: '/catalog-flood-abs.jpg',
    applications: [
      'Large open grounds',
      'Industrial yards',
      'Community squares',
      'Commercial parking',
    ],
    highlights: [
      '300W high-output series',
      'Tempered glass & sealed ABS body',
      '3000K–6500K · IP66/IP67 rated',
      'Light control + remote control',
    ],
    specifications: [
      { label: 'Product type', value: 'Solar flood light (ABS)' },
      { label: 'Power rating', value: '300W' },
      { label: 'Body material', value: 'ABS plastic & tempered glass' },
      { label: 'Color temperature', value: '3000K–6500K' },
      { label: 'Charging time', value: '6–8 hours' },
      { label: 'Discharging time', value: '10–12 hours per day' },
      { label: 'Working mode', value: 'Light control + remote' },
      { label: 'IP rating', value: 'IP66 / IP67' },
      { label: 'Installation', value: 'Wall / bracket mounted' },
    ],
  },

  // --- Series 5: Aluminium Body Solar Flood Lights (Reflector Cup) ---
  {
    slug: 'solytes-aluminium-flood-light-100w',
    name: 'Solytes 100W Aluminium Solar Flood Light',
    price: 4410,
    category: 'Flood lighting',
    summary:
      'Die-cast aluminium flood light with double-layer condensing reflector cup, 12Ah LiFePO4 battery and 136 bright 5730 LEDs.',
    description:
      'Built around a rugged aluminium body with double-layer condensing reflector cup and tempered glass panel for superior beam throw and heat dissipation. Includes 5V/15W solar panel, 12Ah 3.2V LiFePO4 battery and remote control.',
    image: '/catalog-flood-aluminium.jpg',
    applications: [
      'Industrial exteriors',
      'Security perimeters',
      'Building facades',
      'Large residential gates',
    ],
    highlights: [
      'Aluminium body + reflector cup',
      '136 Nos 5730 bright LEDs',
      '12Ah 3.2V LiFePO4 · 12+ hrs backup',
      '5V/15W solar panel + remote',
    ],
    specifications: [
      { label: 'Product type', value: 'Aluminium solar flood light' },
      { label: 'Power / LEDs', value: '100W / 136 Nos 5730 LED' },
      { label: 'Body material', value: 'Aluminium & tempered glass' },
      { label: 'Optics', value: 'Double-layer condensing reflector' },
      { label: 'Solar panel', value: '5V / 15W' },
      { label: 'Battery', value: 'LiFePO4 12Ah 3.2V' },
      { label: 'Backup time', value: '12+ hours' },
      { label: 'Control mode', value: 'Remote + light control' },
      { label: 'Installation', value: 'Wall / bracket mounted' },
    ],
  },
  {
    slug: 'solytes-aluminium-flood-light-200w',
    name: 'Solytes 200W Aluminium Solar Flood Light',
    price: 5460,
    category: 'Flood lighting',
    summary:
      'Heavy-duty 200W aluminium flood light with 222 bright 5730 LEDs, 18Ah LiFePO4 battery and 5V/25W panel.',
    description:
      'Commercial-grade aluminium solar flood light with double-layer condensing reflector cup and tempered glass panel for high-intensity wide-area illumination. Powered by a 5V/25W solar panel and 18Ah LiFePO4 battery for 12+ hours backup.',
    image: '/catalog-flood-aluminium.jpg',
    applications: [
      'Warehouses & loading bays',
      'Sports & turf courts',
      'Commercial compounds',
      'High-security zones',
    ],
    highlights: [
      'Aluminium body + reflector cup',
      '222 Nos 5730 bright LEDs',
      '18Ah 3.2V LiFePO4 · 12+ hrs backup',
      '5V/25W solar panel + remote',
    ],
    specifications: [
      { label: 'Product type', value: 'Aluminium solar flood light' },
      { label: 'Power / LEDs', value: '200W / 222 Nos 5730 LED' },
      { label: 'Body material', value: 'Aluminium & tempered glass' },
      { label: 'Optics', value: 'Double-layer condensing reflector' },
      { label: 'Solar panel', value: '5V / 25W' },
      { label: 'Battery', value: 'LiFePO4 18Ah 3.2V' },
      { label: 'Backup time', value: '12+ hours' },
      { label: 'Control mode', value: 'Remote + light control' },
      { label: 'Installation', value: 'Wall / bracket mounted' },
    ],
  },
];

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}

const rupees = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

const rupeesWithPaise = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' });

export function formatPrice(price: number) {
  return (Number.isInteger(price) ? rupees : rupeesWithPaise).format(price);
}

export const collections = [
  'All products',
  'Street lighting',
  'Flood lighting',
  'Wall & security',
  'Garden & landscape',
  'Architectural',
] as const;
export type Collection = (typeof collections)[number];

export function getCollection(product: Product): Collection {
  const text = `${product.name} ${product.category}`.toLowerCase();
  if (text.includes('street')) return 'Street lighting';
  if (text.includes('flood')) return 'Flood lighting';
  if (text.includes('wall') || text.includes('security'))
    return 'Wall & security';
  if (text.includes('garden') || text.includes('landscape'))
    return 'Garden & landscape';
  return 'Architectural';
}

export function recommendedProducts(product: Product) {
  const group = getCollection(product);
  const uses = new Set(product.applications.map(use => use.toLowerCase()));
  return products
    .filter(item => item.slug !== product.slug)
    .map(item => ({
      item,
      sameGroup: getCollection(item) === group,
      sameCategory: item.category === product.category,
      sharedUses: item.applications.filter(use => uses.has(use.toLowerCase())).length,
      distance: Math.abs(product.price - item.price),
    }))
    .sort((a, b) =>
      Number(b.sameGroup) - Number(a.sameGroup) ||
      b.sharedUses - a.sharedUses ||
      Number(b.sameCategory) - Number(a.sameCategory) ||
      a.distance - b.distance
    )
    .slice(0, 3)
    .map(match => match.item);
}

export function matchesProductSearch(product: Product, query: string) {
  const normalize = (value: string) => value.toLowerCase()
    .replace(/(\d)[\s-]*(leds?|w)\b/g, '$1$2');
  const text = normalize([
    product.name,
    product.category,
    product.summary,
    ...product.applications,
    ...product.highlights,
    ...product.specifications.map(spec => spec.value),
  ].join(' '));

  return normalize(query.trim()).split(/\s+/).every(term => text.includes(term));
}
