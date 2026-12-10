/** All site copy lives here. Change BRAND to rename the business site-wide. */

export const BRAND = 'MavorQ';
export const BRAND_LINE = 'Appearance Care';

export const CONTACT = {
  phone: '+91 80725 82652',
  phoneHref: 'tel:+918072582652',
  whatsapp: 'https://wa.me/918072582652',
  email: 'detailcraftchennai@gmail.com',
  city: 'Chennai, India',
};

export const TAGLINE = 'Preservation · Protection · Presentation'; // BROCH

export const VISION =
  "To become India's most trusted premium aircraft and automotive detailing company. We aim to set the benchmark for luxury aesthetics, combining flawless precision with executive-level service to redefine how assets are maintained and showcased."; // LIVE

export const MISSION =
  'To deliver premium solutions with the highest hygiene and luxury standards. We are dedicated to providing fast turnaround support, preserving the aesthetics and long-term value of your assets, and building enduring partnerships through professionalism.'; // LIVE

export const FAQ = [
  {
    q: 'How long does a detailing service take?',
    a: 'Depending on the package and the condition of the vehicle or aircraft, our services typically range from 2 to 6 hours. Ceramic coatings and extensive paint correction may require keeping the asset overnight.', // LIVE
  },
  {
    q: 'Do I need to drop off my vehicle or do you come to me?',
    a: 'Tell us the vehicle and where it is based when you request a quote, and we will confirm the options available for your booking.',
  },
  {
    q: 'What is a ceramic coating?',
    a: 'A protective layer applied to cured paint that adds a hydrophobic, easier-to-clean surface. We will advise whether it suits your vehicle and how it should be maintained.',
  },
  {
    q: 'How often should I get my vehicle or aircraft detailed?',
    a: 'It depends on use, storage and the protection already applied. We recommend a maintenance schedule after assessing the asset.',
  },
];

/* ───────────── AVIATION (BROCH, verbatim where quoted) ───────────── */

export const AIR = {
  intro:
    'At MavorQ, we specialize in aircraft appearance management, premium detailing and protection services that preserve value, enhance presentation, and support operational excellence across business aviation and luxury vehicle fleets.',
  tag: 'Specialized aircraft detailing, meticulous cabin care, and aerospace-certified protective coatings tailored for private owners, charter operators, and flight departments.',
  overviewTitle: 'Engineering impeccable aircraft presentation',
  overview:
    'At MavorQ, we provide dedicated aircraft appearance management for business aviation and executive fleets. Detailing an aircraft requires technical precision: we use strictly aviation-certified, non-corrosive chemicals and OEM-compliant procedures that preserve sensitive composite structures, windows, and high-gloss liveries while honoring tight turnaround schedules.',
  philosophy:
    'Protecting aeronautical surfaces and cabin materials with meticulous standards that safeguard both long-term asset value and brand prestige.',
  pillars: [
    { t: 'Aviation-approved products', d: 'Every chemical, compound and sealant meets strict aerospace safety specifications for composite and alloy care.' },
    { t: 'Trained specialists', d: 'Technicians trained in static ports, pitot tubes, de-ice boots, and sensitive executive interior detailing.' },
    { t: 'Fast turnaround support', d: 'Rapid mobilization designed around charter flight plans, including prompt last-minute and overnight service.' },
    { t: 'Appearance programs', d: 'Scheduled, recurring programs that minimize surface degradation and ensure mission readiness.' },
    { t: 'Fleet care solutions', d: 'Centralized billing, standardized SOPs, and cross-fleet consistency across multi-aircraft operations.' },
    { t: 'Discreet & secure', d: 'Uncompromising confidentiality, airside access compliance, and strict adherence to client privacy protocols.' },
  ],
  serviceSections: [
    {
      id: 'exterior',
      title: 'Exterior detailing',
      short: 'Wash, polish and protect the airframe',
      intro:
        'A wash chosen for the condition of your aircraft, wet or dry, followed by polishing of leading edges and brightwork and a protective sealant that guards the finish against sun and weather.',
      for: 'scheduled upkeep, pre-delivery presentation and charter aircraft that need to look right on the ramp.',
      items: [
        ['Wet or dry wash', 'matched to the aircraft and the conditions on the ramp.'],
        ['Paint sealant & wax', 'a synthetic barrier against UV.'],
        ['Leading edge polish', 'removes oxidation and water spots.'],
        ['De-ice boot care', 'pH-neutral cleaning and conditioning.'],
        ['Gear & undercarriage', 'removes brake dust and grime.'],
      ],
    },
    {
      id: 'interior',
      title: 'Interior detailing',
      short: 'Deep clean and sanitise the cabin',
      intro:
        'A careful clean of seats, carpets and the surfaces passengers touch most, using aviation-approved products. Sanitising keeps the cabin fresh, and recurring care programmes keep it that way between trips.',
      for: 'executive cabins, charter fleets and owners who want the interior to feel new on every flight.',
      items: [
        ['Deep cabin vacuuming', 'seat rails and overhead bins.'],
        ['Leather care', 'pH-neutral cleaning and conditioning.'],
        ['Carpet & upholstery', 'fibre-safe deep extraction.'],
        ['Wood & brightwork', 'microfibre polishing.'],
        ['Galley & lavatory', 'food-safe sanitisation.'],
      ],
    },
    {
      id: 'quick-turn',
      title: 'Quick turn',
      short: 'A fast refresh between flights',
      intro:
        'A focused refresh for short ground stays (under two hours). We concentrate on the most visible areas, the nose, leading edges and windshields, then reset the cabin so the aircraft leaves looking its best.',
      for: 'charter and corporate operators with tight turnarounds, including last-minute and overnight requests.',
      items: [
        ['Nose, leading edges & windshields', 'bugs, oil and surface film removed.'],
        ['Cabin waste removal', 'rapid trash and waste handling.'],
        ['Floors', 'seat, aisle and cockpit floor vacuuming.'],
        ['Cabin reset', 'seat belt cross-fold and pillow reset.'],
        ['Galley & lavatory', 'wipe-down, sanitisation and mirror polish.'],
        ['Departure walk-through', 'a final check before release.'],
      ],
    },
  ],
  services: [
    'Aircraft Cleaning',
    'Cabin Detailing',
    'Surface Protection',
    'Helicopter Detailing',
    'Ceramic Coating',
    'Exterior Detailing',
    'Rapid Turnaround Support',
    'Training Aircraft Detailing',
  ],
  fleets: [
    { t: 'Business jets', d: 'Light, midsize, and long-range jets (Phenom, Citation, Challenger).' },
    { t: 'Turboprops', d: 'King Air, Pilatus PC-12, and TBM series utility and corporate aircraft.' },
    { t: 'Pistons & rotors', d: 'Cirrus SR22, Cessna, Beechcraft, and executive turbine helicopters.' },
  ],
  process: [
    ['Request', 'Submit inquiry via phone, email, or direct dispatch.'],
    ['Assess', 'Audit aircraft type, paint condition, and schedule.'],
    ['Scope', 'Clear quotation based on exact work requirements.'],
    ['Execute', 'Trained crews perform airside service on schedule.'],
    ['Handover', 'Quality checklist sign-off and departure release.'],
  ],
  correctionTitle: 'Specialized paint revitalization & restoration',
  correction:
    'Prolonged exposure to UV radiation, atmospheric contaminants, and de-icing fluids dulls paint surfaces and oxidizes polished brightwork. MavorQ performs technical multi-stage paint restoration and aerospace ceramic coatings that seal porous paint, reduce drag, and preserve original livery shine.',
  beforeCap: 'Weathered paint with embedded exhaust soot & oxidized clearcoat.',
  afterCap: 'Fully revived gloss, sealed against environmental erosion.',
  restorations: [
    ['Aerospace ceramic coatings', 'Extreme hydrophobic barrier resisting jet blast, oil residue, and UV oxidation. Enhances gloss depth between scheduled wash-downs.'],
    ['Window polishing & clarity', 'Specialized micro-abrasive polishing for cabin and cockpit transparencies, removing haze.'],
    ['Leather restoration & re-dye', 'Precision recoloring, scuff repair, and hydration treatments that restore softness and appearance.'],
    ['Disinfection & sanitation', 'Hospital-grade antimicrobial misting disinfection complying with international port-of-entry health requirements.'],
  ],
  ramp: {
    title: 'Local VOMM support partner for visiting operators',
    base: 'Permanently based at VOMM · Chennai Airport',
    left: ['Rapid on-ground deployment, zero positioning delays', 'Flight tracking ensures our team is ready before arrival'],
    right: ['OEM-compliant, non-corrosive products', 'Fast, discreet, schedule-driven execution'],
    badge: '24/7 Ramp Support',
    ron: {
      t: 'Overnight deep care (RON)',
      s: 'Comprehensive detailing while parked overnight',
      items: [
        'Full leather deep cleanse and conditioning',
        'Hot-water extraction on all carpet',
        'Wood veneer cleaning and buffing',
        'Cockpit gauge and windshield cleaning',
        'Ozone or enzyme odor elimination',
        'Multi-point cabin quality inspection',
      ],
    },
    commitment:
      'Every aircraft is serviced with strict confidentiality, FOD prevention protocol, and zero-compromise attention to schedule. We coordinate seamlessly with your ground handlers and FBO so your aircraft departs immaculately on time.',
  },
  categories: [
    ['Light Jets', 'Citation CJ3, Phenom 100/300, HondaJet'],
    ['Midsize Jets', 'Hawker 800/900, Citation XLS, Learjet 60'],
    ['Turboprops', 'King Air B200/350, TBM 900, Pilatus PC-12'],
    ['Pistons & Rotors', 'Cessna 172/206, Cirrus SR22, Bonanza, R66'],
  ],

  addons: [
    'Aerospace Ceramic Coating',
    'Leather Dye & Restoration',
    'Odor Elimination Treatment',
    'Brightwork Metal Compounding',
    'De-Ice Boot Refurbishment',
    'Port Disinfection Sanitization',
  ],
  helicopter: {
    t: 'Helicopter detailing · Pan-India',
    s: 'Appearance care for executive, charter and utility helicopters, wherever they are based.',
    items: ['Exterior wash and airframe care', 'Windscreen and canopy polishing', 'Cabin and interior detailing', 'Protective coatings for paint and brightwork'],
  },
  training: {
    t: 'Training aircraft detailing',
    s: 'Schedule-friendly detailing for flight schools, flying clubs and training operators, across India.',
    duration: ['4 – 8 hours', 'per aircraft'],
    scope: 'Exterior & interior detailing · Paint correction · Ceramic coating (optional)',
    fleet: [
      { name: 'DA40', kind: 'Single engine', img: '/images/trn-da40.webp' },
      { name: 'Tecnam P2010 TDI', kind: 'Single engine', img: '/images/trn-p2010.webp' },
      { name: 'Tecnam P2006T', kind: 'Multi-engine', img: '/images/trn-p2006t.webp', wide: true },
      { name: 'Cessna 172 / 152', kind: 'Single engine', img: '/images/trn-c172.webp', wide: true },
    ],
    services: [
      {
        id: 'trn-exterior',
        title: 'Exterior detailing',
        short: 'Clean, polish and protect the airframe',
        intro: 'A wash and finish matched to a busy training airframe: bugs, oil, brake dust and the film that builds up from daily sorties are removed, and the paint is left protected against sun and weather.',
        items: [
          ['Wet or dry wash', 'chosen for the aircraft and the conditions on your ramp.'],
          ['Leading edge & nose care', 'bug, oil and surface film removal.'],
          ['Windshield & canopy clarity', 'cleaned and polished for a clear view.'],
          ['Gear & undercarriage', 'brake dust and grime removed.'],
          ['Sealant or wax', 'a protective layer against UV and humidity.'],
        ],
      },
      {
        id: 'trn-interior',
        title: 'Interior detailing',
        short: 'A clean, fresh cockpit and cabin',
        intro: 'Cockpit and cabin cleaned surface by surface with aviation-approved products, so every student and instructor steps into a fresh, tidy aircraft.',
        items: [
          ['Cockpit & instrument panel', 'careful, product-safe cleaning.'],
          ['Seats & upholstery', 'vacuumed and deep cleaned.'],
          ['Carpets & floor', 'dust, sand and grit extracted.'],
          ['Windows & trim', 'streak-free glass and wiped surfaces.'],
          ['Odour control', 'a fresh cabin between training blocks.'],
        ],
      },
      {
        id: 'trn-correction',
        title: 'Paint correction',
        short: 'Restore gloss to tired paint',
        intro: 'Machine polishing to remove oxidation, fine swirl marks and dull patches, bringing the livery of a hard-working training aircraft back to life.',
        items: [
          ['Surface assessment', 'paint condition checked before any work starts.'],
          ['Decontamination', 'embedded grime lifted from the finish.'],
          ['Machine polishing', 'removes oxidation and fine scratches.'],
          ['Brightwork compounding', 'metal trim and leading edges polished.'],
          ['Final inspection', 'checked under light before release.'],
        ],
      },
      {
        id: 'trn-ceramic',
        title: 'Ceramic coating',
        short: 'Optional long-lasting protection',
        intro: 'An optional aerospace ceramic coating applied after correction. It helps the finish shed dirt and water and makes the aircraft easier to keep clean between detailing visits.',
        items: [
          ['Optional add-on', 'added to any exterior or correction package.'],
          ['Gloss & depth', 'a durable, high-gloss finish.'],
          ['UV & weather defence', 'protects against sun and monsoon.'],
          ['Easier upkeep', 'dirt and bugs release more readily.'],
        ],
      },
    ],
  },
  terms: [
    'We recommend scheduling in advance to guarantee ramp slot clearance and crew allocation.',
    'Payment is due upon completion. We accept cash, UPI, credit cards, and direct bank transfers.',
    'Cancellation: for out-of-city charter operators, no charge applies if canceled at least 2 hours prior to ETA.',
    'Exit clause: fleet agreements require 30-day or 60-day written notice by either party to terminate without cause.',
  ],
};

export const INQUIRY_OPTIONS = [
  'Automotive — Full Detail',
  'Automotive — Exterior only',
  'Automotive — Interior only',
  'Automotive — Ceramic coating / protection',
  'Aviation — Aircraft appearance management',
  'Aviation — Training aircraft',
  'Aviation — Helicopter',
  'Aviation — Fleet programme',
  'Something else',
];

/* ───────────── Automotive (single-page, prose) ───────────── */

export const AUTO_WHY =
  'MavorQ is a private preservation facility where every vehicle is handled through technical, multi-stage processes by trained specialists using OEM-compliant, non-corrosive products. The aim is to protect value, presentation and long-term finish, with strict client confidentiality and rapid turnaround built around your schedule, including last-minute and overnight service.';

export const AUTO_PROSE = [
  {
    name: 'Exterior detailing',
    text: 'From a maintenance refresh to a full finish restoration, every exterior is cleaned, refined and protected by hand. A multi-step wash of pressure wash, wheel and tyre degreasing, underbody lance cleaning and a pH-neutral foam bath is followed by clay bar or chemical decontamination of iron particles, tar, tree sap and road grime. Machine polishing removes fine swirl marks, light scratches and oxidation, and wax, sealants, ceramic or graphene coatings lock in gloss against UV and humidity, with bumper restoration, window polishing and tyre dressing to finish.',
  },
  {
    name: 'Interior detailing',
    text: 'The cabin is cleaned surface by surface, from a light maintenance clean through to deep shampoo and remediation. Vacuuming, wiping all surfaces, minor stain removal, windows and mirrors, door jambs, floor mats and the trunk are all covered, so the interior feels as fresh as the exterior looks.',
  },
  {
    name: 'Ceramic coating',
    text: 'A durable protective layer for cured paint, applied as an exterior-only service or alongside a full detail. It creates a hydrophobic, easier-to-clean surface, and comes with care and maintenance advice to keep it performing.',
  },
  {
    name: 'PPF & paint correction',
    text: 'Extensive correction refines the surface before it is protected, and paint protection film is planned around how the vehicle is driven and stored. Depending on condition, the vehicle may be kept overnight.',
  },
];

export const AIR_RISK = [
  'Risk management is part of every clean. The products we use on aircraft are OEM verified, so they are safe on cabin materials and avionics-adjacent surfaces.',
  'Our approved, non-corrosive formulations reduce the risk of flammability in the air, keeping residues and fire hazards out of the cabin before you fly.',
];
