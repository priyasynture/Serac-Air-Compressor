import _machineBgImg from '../assets/hero/machine-bg.png';
import _machineForegroundImg from '../assets/hero/machine-foreground.png';
import _aboutFacilityImg from '../assets/products/about-facility.png';
import _airDryersImg from '../assets/products/air-dryers.png';
import _airStoragePipingImg from '../assets/products/air-storage-piping.png';
import _enclosedScrewImg from '../assets/products/enclosed-screw-compressor.png';
import _heatlessTwinGaugeImg from '../assets/products/heatless-dryer-twin-gauge.png';
import _pprPipelineImg from '../assets/products/ppr-pipeline-systems.png';
import _screwCompressorsImg from '../assets/products/screw-compressors.png';
import _seracScrew1Img from '../assets/products/serac-screw-compressor-1.png';
import _seracScrew2Img from '../assets/products/serac-screw-compressor-2.png';


const _url = (img) => (typeof img === 'string' ? img : img?.src || '');
const machineBgImg = _url(_machineBgImg);
const machineForegroundImg = _url(_machineForegroundImg);
const aboutFacilityImg = _url(_aboutFacilityImg);
const airDryersImg = _url(_airDryersImg);
const airStoragePipingImg = _url(_airStoragePipingImg);
const enclosedScrewImg = _url(_enclosedScrewImg);
const heatlessTwinGaugeImg = _url(_heatlessTwinGaugeImg);
const pprPipelineImg = _url(_pprPipelineImg);
const screwCompressorsImg = _url(_screwCompressorsImg);
const seracScrew1Img = _url(_seracScrew1Img);
const seracScrew2Img = _url(_seracScrew2Img);

/**
 * Rich machine-related sections for the Home page.
 * Grounded strictly in brochure specifications and general engineering facts.
 */
export const machineSections = {
  statsStrip: [
    {
      id: 'stat-exp',
      target: 26,
      prefix: '',
      suffix: '',
      label: 'Years of Experience',
    },
    {
      id: 'stat-cats',
      target: 3,
      prefix: '',
      suffix: '',
      label: 'Product Categories',
    },
    {
      id: 'stat-hp',
      target: 200,
      prefix: '5HP – ',
      suffix: 'HP',
      label: 'Compressor Range',
    },
    {
      id: 'stat-cfm',
      target: 5000,
      prefix: '5 – ',
      suffix: ' CFM',
      label: 'Dryer Range',
    },
  ],

  systemMarquee: {
    label: 'Core Compressed Air Systems & Components',
    items: [
      { id: 'mq-vfd', name: 'VFD Screw Compressors', spec: '5HP – 200HP' },
      { id: 'mq-fixed', name: 'Fixed Speed Compressors', spec: '5HP – 200HP' },
      { id: 'mq-oilfree', name: 'Oil-Free Screw Compressors', spec: '3HP – 60HP' },
      { id: 'mq-ref', name: 'Refrigerated Air Dryers', spec: '5 – 5000 CFM' },
      { id: 'mq-heatless', name: 'Heatless Air Dryers', spec: '5 – 1000 CFM' },
      { id: 'mq-tanks', name: 'Vertical Receiver Tanks', spec: 'MS & SS' },
      { id: 'mq-ppr', name: 'PPR Air Pipeline Systems', spec: 'Complete Piping' },
      { id: 'mq-controls', name: 'PLC & VFD Control Panels', spec: 'OEM Electronics' },
      { id: 'mq-spares', name: 'Genuine OEM Spare Parts', spec: 'Ready Stock' },
    ],
  },

  processSteps: {
    eyebrow: 'OPERATING PRINCIPLE',
    heading: 'How a Screw Compressor Works',
    subheading:
      'Four continuous stages convert ambient plant air into clean, reliable compressed air.',
    steps: [
      {
        id: 'step-intake',
        number: '01',
        title: 'Air Intake',
        description:
          'Ambient air passes through the intake air filter and unloader valve into the compression chamber.',
      },
      {
        id: 'step-compression',
        number: '02',
        title: 'Compression',
        description:
          'Precision helical screw rotors compress the trapped air smoothly while lubricating oil seals and cools.',
      },
      {
        id: 'step-separation',
        number: '03',
        title: 'Oil Separation',
        description:
          'The air-oil separator removes suspended oil from the compressed discharge air for clean output.',
      },
      {
        id: 'step-cooling',
        number: '04',
        title: 'Cooling and Delivery',
        description:
          'A combi-cooler lowers air and oil temperatures before dry, regulated air enters the plant line.',
      },
    ],
  },

  comparisonTable: {
    eyebrow: 'SYSTEM SELECTION',
    heading: 'Fixed Speed vs VFD Screw Compressor',
    subheading:
      'Select the compressor drive architecture that matches your facility air consumption profile.',
    headers: ['Parameter', 'Fixed Speed Screw Compressor', 'VFD Screw Compressor'],
    rows: [
      {
        id: 'cmp-range',
        parameter: 'Capacity Range',
        fixed: '5HP to 200HP',
        vfd: '5HP to 200HP',
      },
      {
        id: 'cmp-load',
        parameter: 'Load Pattern',
        fixed: 'Suited for steady, continuous air demand',
        vfd: 'Built for varying and fluctuating plant demand',
      },
      {
        id: 'cmp-drive',
        parameter: 'Motor Control',
        fixed: 'Runs at constant rated speed during load cycles',
        vfd: 'Variable Frequency Drive adjusts RPM to match output',
      },
      {
        id: 'cmp-energy',
        parameter: 'Energy Usage',
        fixed: 'Optimal when operating near full rated flow',
        vfd: 'Reduces unnecessary power draw during partial load',
      },
      {
        id: 'cmp-best',
        parameter: 'Best For',
        fixed: 'Single-purpose lines with predictable air usage',
        vfd: 'Multi-shift factories with changing equipment loads',
      },
    ],
  },

  industriesGrid: {
    eyebrow: 'APPLICATIONS',
    heading: 'Industries We Serve',
    subheading:
      'Engineered compressed air, drying, and distribution systems catering to diverse industrial needs.',
    items: [
      { id: 'ind-mfg', iconId: 'manufacturing', name: 'Manufacturing' },
      { id: 'ind-pharma', iconId: 'pharmaceutical', name: 'Pharmaceutical' },
      { id: 'ind-food', iconId: 'food', name: 'Food and Beverage' },
      { id: 'ind-textile', iconId: 'textile', name: 'Textile' },
      { id: 'ind-pack', iconId: 'packaging', name: 'Packaging' },
      { id: 'ind-auto', iconId: 'automotive', name: 'Automotive' },
      { id: 'ind-plastics', iconId: 'plastics', name: 'Plastics' },
      { id: 'ind-eng', iconId: 'engineering', name: 'Engineering' },
    ],
  },

  productSpotlight: {
    eyebrow: 'PRODUCT SPOTLIGHT',
    tag: '5HP to 200HP',
    title: 'VFD Screw Air Compressor',
    description:
      'Our Variable Frequency Drive screw air compressor adjusts motor speed automatically to match real-time air demand across industrial shifts.',
    image: {
      src: screwCompressorsImg,
      alt: 'SERAC AIR INDIA VFD Screw Air Compressor lineup',
      width: 1344,
      height: 756,
    },
    benefits: [
      'Available across 5HP to 200HP capacities for diverse plant loads',
      'Integrated VFD Drive and PLC Controller for regulated pressure',
      'Pairs with Refrigerated (5–5000 CFM) & Heatless (5–1000 CFM) Air Dryers',
      'Compatible with MS & SS Vertical Receiver Tanks and PPR air pipelines',
      'Backed by ready OEM spare parts and compressor oil availability',
    ],
    primaryLabel: 'Enquire Now',
    primaryHref: '/contact',
    secondaryLabel: 'Explore Products',
    secondaryHref: '/products/screw-compressors',
  },

  faqAccordion: {
    eyebrow: 'FREQUENTLY ASKED QUESTIONS',
    heading: 'Compressed Air System FAQs',
    subheading:
      'Clear answers on sizing, drive type, moisture control, servicing, and spare parts.',
    items: [
      {
        id: 'faq-hp',
        question: 'How do I choose the right compressor HP for my facility?',
        answer:
          'Compressor HP depends on total plant air demand (CFM), required operating pressure, and simultaneous equipment usage. SERAC Air India Pvt. Ltd. is one of India\'s leading manufacturers offering VFD and Fixed Speed screw compressors from 5HP to 200HP and Oil-Free models from 3HP to 60HP to match your exact load.',
      },
      {
        id: 'faq-vfd',
        question: 'What is the difference between Fixed Speed and VFD screw compressors?',
        answer:
          'A Fixed Speed screw compressor runs at a constant motor speed and is ideal when air demand stays steady. A VFD (Variable Frequency Drive) screw compressor varies motor speed to match fluctuating demand, helping minimize wasted energy during partial loads.',
      },
      {
        id: 'faq-dryer',
        question: 'Why should I use an air dryer with my screw compressor?',
        answer:
          'Compressing ambient air concentrates water vapor, which condenses as air cools inside pipelines. Using a Refrigerated Air Dryer (5 to 5000 CFM) or Heatless Air Dryer (5 to 1000 CFM) removes moisture before it reaches pneumatic tools, valves, or finished products.',
      },
      {
        id: 'faq-service',
        question: 'How often should a screw air compressor be serviced?',
        answer:
          'Routine inspection intervals depend on operating hours and ambient plant dust, typically requiring regular checks on air filters, oil filters, air-oil separators, condensate auto-drain valves, and compressor oil levels to protect the screw element and combi-cooler.',
      },
      {
        id: 'faq-spares',
        question: 'Do you supply replacement spare parts and accessories?',
        answer:
          'Yes. We maintain availability of genuine screw compressor spare parts including oil filters, air filters, air-oil separators, VFD drives, PLC controllers, screw elements, unloader valves, MPV valves, combi-coolers, auto-drain valves, gauges, safety valves, and compressor oil.',
      },
    ],
  },

  machineCatalog: {
    eyebrow: 'MACHINES, USES & PERFORMANCE LEVELS',
    heading: 'Interactive Machine Range & Technical Levels',
    subheading:
      'Switch technical levels to inspect specifications for both SERAC rotary screw air compressor models.',
    primaryCtaLabel: 'Get Quote',
    secondaryCtaLabel: 'View Details',
    items: [
      {
        id: 'mach-serac-plc',
        categoryId: 'screw-compressors',
        categoryLabel: 'Screw Air Compressor',
        code: '01',
        title: 'SERAC Screw Air Compressor — Touchscreen PLC',
        description:
          'Enclosed blue rotary screw air compressor fitted with an integrated digital touchscreen PLC panel and emergency stop.',
        image: {
          src: seracScrew1Img,
          alt: 'SERAC blue enclosed rotary screw air compressor with touchscreen PLC panel',
          width: 224,
          height: 240,
        },
        /* Placeholder specs clearly marked where exact model values are not listed in the brochure */
        specs: [
          { label: 'Power', value: '5HP to 200HP [placeholder — confirm model]' },
          { label: 'Pressure', value: '[placeholder — e.g. 7–12 bar]' },
          { label: 'Capacity (CFM)', value: '[placeholder — confirm per HP]' },
          { label: 'Cooling', value: '[placeholder — Air / Oil cooled]' },
          { label: 'Control Panel', value: 'Touchscreen PLC' },
          { label: 'Drive Type', value: 'VFD / Fixed Speed [confirm model]' },
        ],
        levels: [
          {
            id: 'lvl-overview',
            label: 'Overview',
            summary:
              'Compact enclosed screw compressor package designed for industrial compressed air generation with direct front-panel monitoring.',
            points: [
              'Enclosed steel cabinet in SERAC blue and charcoal finish',
              'Front-mounted touchscreen PLC control interface',
              'Compatible with air dryers, receiver tanks, and PPR air pipe line',
            ],
          },
          {
            id: 'lvl-specs',
            label: 'Technical Specs',
            isSpecTab: true,
          },
          {
            id: 'lvl-support',
            label: 'Parts & Service',
            summary:
              'Supported with stocked spare parts, filter kits, and dedicated SERAC screw air compressor oil.',
            points: [
              'Uses Screw Air Compressor Oil (Part No. 5151168, 20 Ltr)',
              'In-house filter production, testing, and separator assembly',
              'Do not mix with other oils during service intervals',
            ],
          },
        ],
        enquiryProduct: 'SERAC Screw Air Compressor — Touchscreen PLC',
        detailsHref: '/products',
      },
      {
        id: 'mach-serac-digital',
        categoryId: 'screw-compressors',
        categoryLabel: 'Screw Air Compressor',
        code: '02',
        title: 'SERAC Screw Air Compressor — Digital Panel',
        description:
          'Industrial blue and charcoal rotary screw air compressor with keyed emergency stop, digital controller, and side ventilation louvers.',
        image: {
          src: seracScrew2Img,
          alt: 'SERAC blue and charcoal rotary screw air compressor with digital control panel',
          width: 252,
          height: 260,
        },
        /* Placeholder specs clearly marked where exact model values are not listed in the brochure */
        specs: [
          { label: 'Power', value: '5HP to 200HP [placeholder — confirm model]' },
          { label: 'Pressure', value: '[placeholder — e.g. 7–12 bar]' },
          { label: 'Capacity (CFM)', value: '[placeholder — confirm per HP]' },
          { label: 'Cooling', value: '[placeholder — Air / Oil cooled]' },
          { label: 'Control Panel', value: 'Digital Controller with E-Stop' },
          { label: 'Drive Type', value: 'VFD / Fixed Speed [confirm model]' },
        ],
        levels: [
          {
            id: 'lvl-overview',
            label: 'Overview',
            summary:
              'Rugged enclosed rotary screw compressor configured for steady industrial compressed air delivery.',
            points: [
              'Heavy-duty louvered side panel for intake ventilation',
              'Digital display with key-switch emergency stop',
              'Pairs with vertical air receiver tanks and inline filtration',
            ],
          },
          {
            id: 'lvl-specs',
            label: 'Technical Specs',
            isSpecTab: true,
          },
          {
            id: 'lvl-support',
            label: 'Parts & Service',
            summary:
              'Backed by SERAC Air India Pvt. Ltd. spare parts stock across air/oil filters, separators, valves, and controllers.',
            points: [
              'Compatible with Screw Air Compressor Oil (Part No. 5151168)',
              'Full range of drain valves, check valve kits, and coolers',
              'Support backed by 26 years of industry expertise',
            ],
          },
        ],
        enquiryProduct: 'SERAC Screw Air Compressor — Digital Panel',
        detailsHref: '/products',
      },
    ],
  },

  purchaseValueSection: {
    eyebrow: 'WHY BUY FROM THE MANUFACTURER',
    heading: 'Why Purchase SERAC Machines & Spare Parts',
    tabs: [
      {
        id: 'machines',
        label: 'Why Buy SERAC Machines',
        cards: [
          {
            id: 'val-m-1',
            title: 'Strict In-House Quality Control',
            description:
              'Engineered and factory-tested by SERAC technical teams for dependable operation.',
          },
          {
            id: 'val-m-2',
            title: 'Matched VFD & Fixed Speed Load',
            description:
              'Right-sized 5HP–200HP compressors and 5–5000 CFM dryers prevent wasted energy.',
          },
          {
            id: 'val-m-3',
            title: 'Compressor-to-PPR Compatibility',
            description:
              'Dryers, MS/SS receiver tanks, and PPR piping integrated as one air network.',
          },
          {
            id: 'val-m-4',
            title: 'Custom Builds & Timely Delivery',
            description:
              'Custom industrial builds delivered on schedule with competitive direct pricing.',
          },
        ],
      },
      {
        id: 'spares',
        label: 'Why Buy Genuine Spare Parts',
        cards: [
          {
            id: 'val-s-1',
            title: 'Protects Screw Element & Bearings',
            description:
              'Genuine filters and compressor oil stop plant dust from wearing helical rotors.',
          },
          {
            id: 'val-s-2',
            title: 'Exact-Fit Valves & Electronics',
            description:
              'Factory-matched unloader valves, MPV valves, VFD drives, and PLC controllers.',
          },
          {
            id: 'val-s-3',
            title: 'Stops Oil Carryover & Overheating',
            description:
              'OEM air-oil separators and combi-coolers stabilize multi-shift operating heat.',
          },
          {
            id: 'val-s-4',
            title: 'Direct Manufacturer Availability',
            description:
              'Single-source access to consumables and assemblies from SERAC AIR INDIA.',
          },
        ],
      },
    ],
    synergyTitle: 'How SERAC Spare Parts Protect Each Machine Stage',
    synergySubtitle:
      'Direct pairing between core compressor assemblies and OEM replacement components.',
    synergyPairs: [
      {
        id: 'syn-intake',
        stage: 'Air Intake Stage',
        parts: 'Air Filters + Unloader Valve',
        benefit: 'Regulates suction load and keeps airborne plant dust out of the rotors.',
      },
      {
        id: 'syn-comp',
        stage: 'Compression Core',
        parts: 'Screw Element + Oil + Oil Filter',
        benefit: 'Maintains rotor sealing, lubrication film, and clean oil circulation.',
      },
      {
        id: 'syn-sep',
        stage: 'Separation & Cooling',
        parts: 'Air-Oil Separator + MPV Valve + Combi-cooler',
        benefit: 'Separates oil mist, holds minimum loop pressure, and stabilizes heat.',
      },
      {
        id: 'syn-ctrl',
        stage: 'Smart Controls & Safety',
        parts: 'VFD Drive + PLC Controllers + Auto-Drain & Safety Valves',
        benefit: 'Matches motor RPM to demand while automating condensate & overpressure safety.',
      },
    ],
    ctaLabel: 'Enquire for Machines or Spare Parts',
    ctaHref: '/contact',
  },

  requirementSelector: {
    eyebrow: 'QUICK SYSTEM SELECTOR',
    heading: 'Configure Your Compressed Air Package',
    demandOptions: [
      {
        id: 'req-vfd',
        label: 'Fluctuating Load',
        hint: 'Multi-shift VFD duty',
        recommendedCompressor: 'VFD Screw Air Compressor',
        capacity: '5HP to 200HP',
        enquiryProduct: 'VFD Screw Air Compressor (5HP to 200HP)',
        videoId: 'vid-vfd-showcase',
      },
      {
        id: 'req-fixed',
        label: 'Steady Base Load',
        hint: 'Continuous line output',
        recommendedCompressor: 'Fixed Speed Screw Air Compressor',
        capacity: '5HP to 200HP',
        enquiryProduct: 'Fixed Speed Screw Air Compressor (5HP to 200HP)',
        videoId: 'vid-vfd-showcase',
      },
      {
        id: 'req-oilfree',
        label: 'Clean Oil-Free Air',
        hint: 'Contamination-free line',
        recommendedCompressor: 'Oil-Free Screw Air Compressors',
        capacity: '3HP to 60HP',
        enquiryProduct: 'Oil-Free Screw Air Compressors (3HP to 60HP)',
        videoId: 'vid-plant-tour',
      },
    ],
    dryerOptions: [
      {
        id: 'dry-ref',
        label: 'Refrigerated Air Dryer',
        capacity: '5 CFM to 5000 CFM',
      },
      {
        id: 'dry-heatless',
        label: 'Heatless Air Dryer',
        capacity: '5 CFM to 1000 CFM',
      },
    ],
    distributionOptions: [
      {
        id: 'dist-ms-ppr',
        label: 'MS Receiver Tank + PPR',
        capacity: 'Mild Steel + Piping',
      },
      {
        id: 'dist-ss-ppr',
        label: 'SS Receiver Tank + PPR',
        capacity: 'Stainless Steel + Piping',
      },
    ],
    sparesSummary: 'Filters, Separator, Valves & Oil',
  },

  plantAirSystemGuide: {
    eyebrow: 'PLANT ARCHITECTURE & CARE',
    heading: 'Turnkey Plant Air Layout & OEM Maintenance',
    subheading:
      'From compressor room generation to point-of-use drops, every SERAC component works together to keep air clean, dry, and steady.',
    tabs: [
      { id: 'layout', label: 'Turnkey Plant Air Layout' },
      { id: 'maintenance', label: 'Preventive OEM Spares Care' },
    ],
    layoutChain: [
      {
        id: 'lay-1',
        title: 'Air Generation',
        equipment: 'VFD, Fixed Speed & Oil-Free Screw',
        role: 'Generates steady plant air matched to load demand.',
      },
      {
        id: 'lay-2',
        title: 'Buffer Storage & Safety',
        equipment: 'Vertical Receiver Tank (MS & SS)',
        role: 'Holds reserve air with gauge meter & safety valve.',
      },
      {
        id: 'lay-3',
        title: 'Moisture Removal',
        equipment: 'Refrigerated & Heatless Air Dryer',
        role: 'Removes water vapor before air enters factory lines.',
      },
      {
        id: 'lay-4',
        title: 'Filtration & Auto Drain',
        equipment: 'Air Filters & Auto-Drain Valve',
        role: 'Traps oil mist and purges condensate automatically.',
      },
      {
        id: 'lay-5',
        title: 'Plant Distribution',
        equipment: 'PPR Air Pipeline Systems',
        role: 'Delivers low-drop, leak-free air to workstations.',
      },
    ],
    maintenanceChecklist: [
      {
        id: 'mnt-1',
        partGroup: 'Air Filters & Unloader Valve',
        focus: 'Intake Protection',
        summary:
          'Keep suction air clean from factory dust to protect twin-rotor tolerances and prevent pressure drop across the unloader valve.',
      },
      {
        id: 'mnt-2',
        partGroup: 'Compressor Oil & Oil Filter',
        focus: 'Lubrication & Rotor Sealing',
        summary:
          'Use genuine SERAC compressor oil and oil filters to carry away compression heat and protect bearings under multi-shift loads.',
      },
      {
        id: 'mnt-3',
        partGroup: 'Air-Oil Separator & MPV Valve',
        focus: 'Clean Air Discharge',
        summary:
          'Maintains internal oil separation efficiency and steady loop back-pressure so oil stays out of your air dryer and tools.',
      },
      {
        id: 'mnt-4',
        partGroup: 'Combi-Cooler, VFD & PLC',
        focus: 'Thermal & Drive Health',
        summary:
          'Keep combi-cooler fins clear of dust and verify PLC fault logs, VFD cooling airflow, gauge meters, and safety valves.',
      },
    ],
  },

  videoShowcase: {
    eyebrow: 'PLANT & MACHINE REELS',
    heading: 'Explore SERAC Equipment in Motion',
    subheading:
      'Inspect screw compressor engineering, drying assemblies, and turnkey piping systems.',
    videos: [
      {
        id: 'vid-plant-tour',
        title: 'SERAC Manufacturing & Complete Compressed Air Solutions',
        category: 'Facility & System Tour',
        duration: '01:30 Reel',
        poster: aboutFacilityImg,
        videoUrl: '',
        enquiryProduct: 'VFD Screw Air Compressor (5HP to 200HP)',
        summary:
          'A complete overview of SERAC AIR INDIA consulting, in-house manufacturing, quality inspection, and ready OEM spare parts dispatch from MIDC Phase 2, Dombivli (E).',
        chapters: [
          '26 years of industry expertise',
          'Strict quality control across screw compressors & dryers',
          'Custom plant builds & timely delivery support',
        ],
      },
      {
        id: 'vid-vfd-showcase',
        title: 'VFD & Fixed Speed Screw Compressors + Enclosure Controls',
        category: 'Air Generation',
        duration: '01:10 Reel',
        poster: screwCompressorsImg,
        videoUrl: '',
        enquiryProduct: 'VFD Screw Air Compressor (5HP to 200HP)',
        summary:
          'Walkthrough of rotary screw compressor packages (5HP to 200HP), Oil-Free units (3HP to 60HP), PLC digital interfaces, VFD drives, and combi-cooler heat dissipation.',
        chapters: [
          'Variable Frequency Drive load modulation',
          'Low-vibration helical screw element & unloader valve',
          'Digital PLC protection & service status interface',
        ],
      },
      {
        id: 'vid-dryers-piping',
        title: 'Air Dryers, MS/SS Receiver Tanks & PPR Pipeline Systems',
        category: 'Treatment & Distribution',
        duration: '01:15 Reel',
        poster: airDryersImg,
        videoUrl: '',
        enquiryProduct: 'Refrigerated Type Air Dryer (5 CFM to 5000 CFM)',
        summary:
          'See how Refrigerated (5–5000 CFM) and Heatless (5–1000 CFM) dryers integrate with Vertical Receiver Tanks (MS & SS), PPR pipelines, and Auto-Drain valves.',
        chapters: [
          'Refrigerated & twin-tower heatless moisture removal',
          'Mild Steel & Stainless Steel vertical air receivers',
          'Clean PPR header & drop-line installation',
        ],
      },
      {
        id: 'vid-spares-overview',
        title: 'Screw Compressor Core & OEM Spare Parts Protection',
        category: 'Spares & Accessories',
        duration: '01:00 Reel',
        poster: machineBgImg,
        videoUrl: '',
        enquiryProduct: 'Screw Compressor Spare Parts',
        summary:
          'Visual guide to SERAC OEM screw elements, air-oil separators, air/oil filters, MPV & safety valves, gauge meters, and dedicated compressor oil.',
        chapters: [
          'Intake filtration & unloader regulation',
          'Minimum pressure check & thermal cooling stability',
          'Ready-stock OEM maintenance components',
        ],
      },
    ],
  },
};
