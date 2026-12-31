import _logoImg from '../assets/logo.png';
import _logoDarkImg from '../assets/logo-dark.png';
import _heroAutomationImg from '../assets/hero/hero-automation.png';
import _compressorHeroImg from '../assets/hero/compressor-hero.png';
import _machineBgImg from '../assets/hero/machine-bg.png';
import _aboutFacilityImg from '../assets/products/about-facility.png';
import _whySeracImg from '../assets/products/why-serac.png';
import _screwCompressorsImg from '../assets/products/screw-compressors.png';
import _airDryersImg from '../assets/products/air-dryers.png';
import _airStoragePipingImg from '../assets/products/air-storage-piping.png';

import _spareOilImg from '../assets/products/spare-oil.png';
import _spareAirFilterImg from '../assets/products/spare-air-filter.png';
import _spareSeparatorImg from '../assets/products/spare-separator.png';
import _spareVfdImg from '../assets/products/spare-vfd.png';
import _sparePlcImg from '../assets/products/spare-plc.png';
import _spareElementImg from '../assets/products/spare-element.png';
import _spareUnloaderImg from '../assets/products/spare-unloader.png';
import _spareMpvImg from '../assets/products/spare-mpv.png';
import _spareCoolerImg from '../assets/products/spare-cooler.png';

import _accDrainImg from '../assets/products/acc-drain.png';
import _accGaugeImg from '../assets/products/acc-gauge.png';
import _accSafetyImg from '../assets/products/acc-safety.png';
import _accOilImg from '../assets/products/acc-oil.png';

/* Real cropped images extracted from official SERAC Air India brochure (Pages 2–6) */
import _partAirFiltersImg from '../assets/products/part-air-filters.png';
import _partOilLineSeparatorsImg from '../assets/products/part-oil-line-separators.png';
import _partGasketsThermoImg from '../assets/products/part-gaskets-thermo.png';
import _partHosesImg from '../assets/products/part-hoses.png';
import _partCoolersImg from '../assets/products/part-coolers.png';
import _partControllersImg from '../assets/products/part-controllers.png';
import _partValvesKitImg from '../assets/products/part-valves-kit.png';
import _partRepairKitsImg from '../assets/products/part-repair-kits.png';
import _partReciprocatingImg from '../assets/products/part-reciprocating.png';
import _partScrewSparesImg from '../assets/products/part-screw-spares.png';
import _screwElementCutawayImg from '../assets/products/screw-element-cutaway.png';

import _brandAtlasCopcoImg from '../assets/products/brand-atlas-copco.png';
import _brandChicagoPneumaticImg from '../assets/products/brand-chicago-pneumatic.png';
import _brandCompAirImg from '../assets/products/brand-compair.png';
import _brandElgiImg from '../assets/products/brand-elgi.png';
import _brandIngersollRandImg from '../assets/products/brand-ingersoll-rand.png';
import _brandKaeserImg from '../assets/products/brand-kaeser.png';
import _brandKaeserFiltersImg from '../assets/products/brand-kaeser-filters.png';
import _brandSullairImg from '../assets/products/brand-sullair.png';
import _brandsGridImg from '../assets/products/brands-grid.png';

import _mfgFilterProductionImg from '../assets/products/mfg-filter-production.png';
import _mfgFilterTestingImg from '../assets/products/mfg-filter-testing.png';
import _mfgSeparatorAssemblyImg from '../assets/products/mfg-separator-assembly.png';

import _screwOilImg from '../assets/products/screw-oil.png';
import _screwOilLabelImg from '../assets/products/screw-oil-label.png';
import _pistonOilImg from '../assets/products/piston-oil.png';
import _pistonOilLabelImg from '../assets/products/piston-oil-label.png';

/* Individual cropped brand logos ("Parts available for") */
import _bLogoAtlas from '../assets/brands/atlas-copco.png';
import _bLogoCp from '../assets/brands/chicago-pneumatic.png';
import _bLogoElgi from '../assets/brands/elgi.png';
import _bLogoKaeser from '../assets/brands/kaeser.png';
import _bLogoIr from '../assets/brands/ingersoll-rand.png';
import _bLogoSullair from '../assets/brands/sullair.png';
import _bLogoCompair from '../assets/brands/compair.png';
import _bLogoBoge from '../assets/brands/boge.png';
import _bLogoFini from '../assets/brands/fini.png';
import _bLogoBecker from '../assets/brands/becker.png';
import _bLogoHydrovane from '../assets/brands/hydrovane.png';
import _bLogoRotair from '../assets/brands/rotair.png';
import _bLogoFilcom from '../assets/brands/filcom.png';
import _bLogoMark from '../assets/brands/mark.png';
import _bLogoBottarini from '../assets/brands/bottarini.png';
import _bLogoAlup from '../assets/brands/alup.png';
import _bLogoKirloskar from '../assets/brands/kirloskar.png';
import _bLogoWorthington from '../assets/brands/worthington.png';
import _bLogoFuSheng from '../assets/brands/fu-sheng.png';

/* Individual single-machine and single-part clean images (no collage screenshots) */
import _seracScrew1Img from '../assets/products/serac-screw-compressor-1.png';
import _seracScrew2Img from '../assets/products/serac-screw-compressor-2.png';
import _enclosedScrewImg from '../assets/products/enclosed-screw-compressor.png';
import _heatlessTwinGaugeImg from '../assets/products/heatless-dryer-twin-gauge.png';
import _pprPipelineImg from '../assets/products/ppr-pipeline-systems.png';
import _partSingleGasketImg from '../assets/products/part-single-gasket.png';
import _partSingleThermoValveImg from '../assets/products/part-single-thermo-valve.png';
import _partSingleHoseImg from '../assets/products/part-single-hose.png';
import _partSingleRepairKitImg from '../assets/products/part-single-repair-kit.png';
import _partSingleReciprocatingImg from '../assets/products/part-single-reciprocating.png';
import _partSingleLineFilterImg from '../assets/products/part-single-line-filter.png';


const _url = (img) => (typeof img === 'string' ? img : img?.src || '');
const logoImg = _url(_logoImg);
const logoDarkImg = _url(_logoDarkImg);
const heroAutomationImg = _url(_heroAutomationImg);
const compressorHeroImg = _url(_compressorHeroImg);
const machineBgImg = _url(_machineBgImg);
const aboutFacilityImg = _url(_aboutFacilityImg);
const whySeracImg = _url(_whySeracImg);
const screwCompressorsImg = _url(_screwCompressorsImg);
const airDryersImg = _url(_airDryersImg);
const airStoragePipingImg = _url(_airStoragePipingImg);
const spareOilImg = _url(_spareOilImg);
const spareAirFilterImg = _url(_spareAirFilterImg);
const spareSeparatorImg = _url(_spareSeparatorImg);
const spareVfdImg = _url(_spareVfdImg);
const sparePlcImg = _url(_sparePlcImg);
const spareElementImg = _url(_spareElementImg);
const spareUnloaderImg = _url(_spareUnloaderImg);
const spareMpvImg = _url(_spareMpvImg);
const spareCoolerImg = _url(_spareCoolerImg);
const accDrainImg = _url(_accDrainImg);
const accGaugeImg = _url(_accGaugeImg);
const accSafetyImg = _url(_accSafetyImg);
const accOilImg = _url(_accOilImg);
const partAirFiltersImg = _url(_partAirFiltersImg);
const partOilLineSeparatorsImg = _url(_partOilLineSeparatorsImg);
const partGasketsThermoImg = _url(_partGasketsThermoImg);
const partHosesImg = _url(_partHosesImg);
const partCoolersImg = _url(_partCoolersImg);
const partControllersImg = _url(_partControllersImg);
const partValvesKitImg = _url(_partValvesKitImg);
const partRepairKitsImg = _url(_partRepairKitsImg);
const partReciprocatingImg = _url(_partReciprocatingImg);
const partScrewSparesImg = _url(_partScrewSparesImg);
const screwElementCutawayImg = _url(_screwElementCutawayImg);
const brandAtlasCopcoImg = _url(_brandAtlasCopcoImg);
const brandChicagoPneumaticImg = _url(_brandChicagoPneumaticImg);
const brandCompAirImg = _url(_brandCompAirImg);
const brandElgiImg = _url(_brandElgiImg);
const brandIngersollRandImg = _url(_brandIngersollRandImg);
const brandKaeserImg = _url(_brandKaeserImg);
const brandKaeserFiltersImg = _url(_brandKaeserFiltersImg);
const brandSullairImg = _url(_brandSullairImg);
const brandsGridImg = _url(_brandsGridImg);
const mfgFilterProductionImg = _url(_mfgFilterProductionImg);
const mfgFilterTestingImg = _url(_mfgFilterTestingImg);
const mfgSeparatorAssemblyImg = _url(_mfgSeparatorAssemblyImg);
const screwOilImg = _url(_screwOilImg);
const screwOilLabelImg = _url(_screwOilLabelImg);
const pistonOilImg = _url(_pistonOilImg);
const pistonOilLabelImg = _url(_pistonOilLabelImg);

const bLogoAtlas = _url(_bLogoAtlas);
const bLogoCp = _url(_bLogoCp);
const bLogoElgi = _url(_bLogoElgi);
const bLogoKaeser = _url(_bLogoKaeser);
const bLogoIr = _url(_bLogoIr);
const bLogoSullair = _url(_bLogoSullair);
const bLogoCompair = _url(_bLogoCompair);
const bLogoBoge = _url(_bLogoBoge);
const bLogoFini = _url(_bLogoFini);
const bLogoBecker = _url(_bLogoBecker);
const bLogoHydrovane = _url(_bLogoHydrovane);
const bLogoRotair = _url(_bLogoRotair);
const bLogoFilcom = _url(_bLogoFilcom);
const bLogoMark = _url(_bLogoMark);
const bLogoBottarini = _url(_bLogoBottarini);
const bLogoAlup = _url(_bLogoAlup);
const bLogoKirloskar = _url(_bLogoKirloskar);
const bLogoWorthington = _url(_bLogoWorthington);
const bLogoFuSheng = _url(_bLogoFuSheng);
const seracScrew1Img = _url(_seracScrew1Img);
const seracScrew2Img = _url(_seracScrew2Img);
const enclosedScrewImg = _url(_enclosedScrewImg);
const heatlessTwinGaugeImg = _url(_heatlessTwinGaugeImg);
const pprPipelineImg = _url(_pprPipelineImg);
const partSingleGasketImg = _url(_partSingleGasketImg);
const partSingleThermoValveImg = _url(_partSingleThermoValveImg);
const partSingleHoseImg = _url(_partSingleHoseImg);
const partSingleRepairKitImg = _url(_partSingleRepairKitImg);
const partSingleReciprocatingImg = _url(_partSingleReciprocatingImg);
const partSingleLineFilterImg = _url(_partSingleLineFilterImg);

/**
 * Single source of truth for SERAC AIR INDIA PVT. LTD.
 * Strictly sourced from the official company brochure.
 */
export const siteConfig = {
  company: {
    name: 'SERAC Air India Pvt. Ltd.',
    shortName: 'SERAC Air India',
    shortTagline: 'Your trusted partner in Advanced Compressed Air Solutions',
    footerAbout:
      "With over 26 years of industry expertise, we take pride in being one of India's leading manufacturers and solution providers in the field of compressed air technology.",
    logo: {
      src: logoImg,
      darkSrc: logoDarkImg,
      alt: 'SERAC Air Compressor logo',
      width: 362,
      height: 183,
      href: '/',
    },
  },

  navigation: [
    {
      id: 'home',
      label: 'Home',
      href: '/',
    },
    {
      id: 'about',
      label: 'About',
      href: '/about',
      pageId: 'about',
      children: [
        {
          id: 'about-overview',
          label: 'About Us',
          href: '/about',
          pageId: 'about',
        },
        {
          id: 'about-quality',
          label: 'Quality',
          href: '/about/quality',
          pageId: 'about',
          sectionId: 'about-quality',
        },
      ],
    },
    {
      id: 'products',
      label: 'Products',
      href: '/products',
      pageId: 'products',
      children: [
        {
          id: 'products-screw',
          label: 'Screw Air Compressors',
          href: '/products/screw-compressors',
          pageId: 'products',
          productCategoryId: 'screw-compressors',
        },
        {
          id: 'products-dryers',
          label: 'Air Dryers',
          href: '/products/air-dryers',
          pageId: 'products',
          productCategoryId: 'air-dryers',
        },
        {
          id: 'products-storage',
          label: 'Air Storage & Distribution',
          href: '/products/storage-distribution',
          pageId: 'products',
          productCategoryId: 'storage-distribution',
        },
        {
          id: 'products-spares',
          label: 'Spare Parts Solutions',
          href: '/spare-parts',
          pageId: 'spare-parts',
        },
        {
          id: 'products-accessories',
          label: 'Accessories',
          href: '/products/accessories',
          pageId: 'products',
          productCategoryId: 'accessories',
        },
      ],
    },
    {
      id: 'industries',
      label: 'Industries',
      href: '/industries',
      pageId: 'industries',
    },
    {
      id: 'clientele',
      label: 'Clientele',
      href: '/clientele',
      pageId: 'clientele',
    },
    {
      id: 'blogs',
      label: 'Blogs',
      href: '/blogs',
      pageId: 'blogs',
    },
    {
      id: 'gallery',
      label: 'Gallery',
      href: '/gallery',
      pageId: 'gallery',
    },
    {
      id: 'contact',
      label: 'Contact',
      href: '/contact',
      pageId: 'contact',
    },
  ],

  navCta: {
    label: 'Enquire Now',
    href: '/contact',
    ariaLabel: 'Enquire now with SERAC AIR INDIA PVT. LTD.',
  },

  brochure: {
    label: 'Brochure',
    href: '/serac-brother-brochure.pdf',
    downloadName: 'SERAC-AIR-INDIA-Brochure.pdf',
    ariaLabel: 'Download SERAC AIR INDIA product brochure',
  },

  hero: {
    autoPlayIntervalMs: 0,
    foregroundImage: {
      src: compressorHeroImg,
      alt: 'SERAC AIR INDIA screw air compressors',
      width: 1344,
      height: 756,
    },
    slides: [
      {
        id: 'compressed-air-solutions',
        eyebrow: '26 YEARS · SERVICE · QUALITY · VALUE',
        headlineLine1: 'SERAC AIR INDIA PVT. LTD.',
        headlineLine2: 'Advanced Compressed Air Solutions',
        subtext:
          "With over 26 years of industry expertise, we take pride in being one of India's leading manufacturers and solution providers — Screw Air Compressors and Piston Air Compressor Parts Manufacturing.",
        primaryCta: {
          label: 'Explore Products',
          href: '/products',
        },
        secondaryCta: {
          label: 'Enquire Now',
          href: '/contact',
        },
        tagline: {
          prefix: 'ENGINEERED FOR',
          highlight: 'PERFORMANCE',
        },
      },
    ],
  },

  about: {
    eyebrow: 'ABOUT US',
    heading: 'Manufacturing & Engineering Compressed Air Systems',
    description:
      "With over 26 years of industry expertise, we take pride in being one of India's leading manufacturers and solution providers in the field of compressed air technology.",
    highlights: [
      'Screw Air Compressors and Piston Air Compressor Parts Manufacturing',
      'Screw Air Compressor Spare Parts',
      'Compressor Oils',
      'Refrigerated & Heatless Air Dryers, Filters & PPR Air Pipe Line',
    ],
    ctaLabel: 'Know More',
    ctaHref: '/about',
    image: {
      src: aboutFacilityImg,
      alt: 'SERAC Air India Pvt. Ltd. manufacturing facility and compressed air systems',
      width: 1344,
      height: 756,
    },
    stats: [
      { id: 'exp', value: '26 Years', label: 'Industry Experience' },
      { id: 'hp', value: '3HP – 200HP', label: 'Screw Air Compressors' },
      { id: 'cfm', value: '5 – 5000 CFM', label: 'Air Dryers Capacity' },
    ],
  },

  aboutPage: {
    eyebrow: 'ABOUT SERAC Air India Pvt. Ltd.',
    heading: 'Your trusted partner in Advanced Compressed Air Solutions',
    lead:
      "With over 26 years of industry expertise, we take pride in being one of India's leading manufacturers and solution providers in the field of compressed air technology.",
    paragraphs: [
      [
        { text: 'We, ' },
        { text: 'SERAC Air India Pvt. Ltd.', highlight: true },
        {
          text: ', offer Screw Air Compressors and Piston Air Compressor Parts Manufacturing, Screw Air Compressor Spare Parts, and Compressor Oils.',
        },
      ],
      [
        { text: 'With ' },
        { text: 'over 26 years of industry expertise', highlight: true },
        {
          text: ", we take pride in being one of India's leading manufacturers and solution providers in the field of compressed air technology.",
        },
      ],
      [
        {
          text: 'Your trusted partner in Advanced Compressed Air Solutions — compatible with VFD screw, fixed speed screw, oil-free scroll, oil-lubricated piston compressors, refrigerant and heatless air dryers, filters, receiver tanks, automatic drain valves, and PPR air pipe line.',
        },
      ],
    ],
    manufacturedTitle: 'Our Offering',
    manufacturedItems: [
      'Screw Air Compressors and Piston Air Compressor Parts Manufacturing',
      'Screw Air Compressor Spare Parts',
      'Compressor Oils (Screw Air Compressor Oil & Piston Air Compressor Oil SC 300)',
      'Refrigerated & Heatless Air Dryers',
      'Vertical Air Receiver Tanks & PPR Air Pipe Line',
    ],
    pillarsTitle: 'Engineering & Quality Commitment',
    pillars: [
      {
        id: 'pillar-consulting',
        title: 'Consulting & Engineering Expertise',
        description:
          'Deep expertise in compressed air systems catering to diverse industrial applications.',
      },
      {
        id: 'pillar-qc',
        title: 'Strong Quality Control System',
        description:
          'Experienced technical teams manufacture and inspect units to satisfy customer standards.',
      },
      {
        id: 'pillar-delivery',
        title: 'Timely Delivery & Competitive Pricing',
        description:
          'Committed to reliable delivery schedules, competitive pricing, and customer satisfaction.',
      },
    ],
    ctaLabel: 'Explore Products',
    ctaHref: '/products',
    secondaryCtaLabel: 'Enquire Now',
    secondaryCtaHref: '/contact',
  },

  productRange: {
    eyebrow: 'OUR PRODUCT RANGE',
    heading: 'Compressed Air Equipment, Dryers & Storage Systems',
    subheading:
      'Complete range engineered for industrial compressed air generation, moisture removal, and distribution.',
    categories: [
      {
        id: 'screw-compressors',
        code: '01',
        tag: 'Air Generation',
        title: 'Screw Air Compressors',
        image: {
          src: screwCompressorsImg,
          alt: 'SERAC AIR INDIA VFD, Fixed Speed, and Oil-Free Screw Air Compressors',
          width: 1344,
          height: 756,
        },
        specs: [
          {
            id: 'vfd-screw',
            name: 'VFD (Variable Frequency Drive) Screw Air Compressor',
            range: '5HP to 200HP',
          },
          {
            id: 'fixed-screw',
            name: 'Fixed Speed Screw Air Compressor',
            range: '5HP to 200HP',
          },
          {
            id: 'oil-free-screw',
            name: 'Oil-Free Screw Air Compressors',
            range: '3HP to 60HP',
          },
        ],
        ctaLabel: 'View Details',
        ctaHref: '/products/screw-compressors',
        packageSummary: {
          overview:
            'Engineered for continuous industrial compressed air generation with integrated PLC monitoring, screw element assembly, and high-efficiency cooling.',
          recommendedPairing: [
            'Refrigerated (5–5000 CFM) or Heatless (5–1000 CFM) Air Dryer',
            'Vertical Air Receiver Tank (MS or SS)',
            'OEM Air Filter, Oil Filter, Air-Oil Separator & Compressor Oil',
          ],
          enquiryProduct: 'VFD Screw Air Compressor (5HP to 200HP)',
        },
      },
      {
        id: 'air-dryers',
        code: '02',
        tag: 'Air Treatment',
        title: 'Air Dryers',
        image: {
          src: airDryersImg,
          alt: 'SERAC AIR INDIA Refrigerated Type and Heatless Type Air Dryers',
          width: 1344,
          height: 756,
        },
        specs: [
          {
            id: 'refrigerated-dryer',
            name: 'Refrigerated Type',
            range: '5 CFM to 5000 CFM',
          },
          {
            id: 'heatless-dryer',
            name: 'Heatless Type',
            range: '5 CFM to 1000 CFM',
          },
        ],
        ctaLabel: 'View Details',
        ctaHref: '/products/air-dryers',
        packageSummary: {
          overview:
            'Removes condensed water vapor from compressed air before it enters plant pipelines, pneumatic actuators, and precision manufacturing tools.',
          recommendedPairing: [
            'Pre-filter & After-filter inline filtration elements',
            'Automatic Drain Valve for timed condensate discharge',
            'Pressure Gauge Meter & Safety Valve Screw monitoring',
          ],
          enquiryProduct: 'Refrigerated Type Air Dryer (5 CFM to 5000 CFM)',
        },
      },
      {
        id: 'storage-distribution',
        code: '03',
        tag: 'Storage & Piping',
        title: 'Air Storage & Distribution',
        image: {
          src: airStoragePipingImg,
          alt: 'SERAC AIR INDIA Vertical Receiver Tanks and PPR Air Pipeline Systems',
          width: 1152,
          height: 864,
        },
        specs: [
          {
            id: 'receiver-tanks',
            name: 'Vertical Receiver Tanks',
            range: 'Mild Steel & Stainless Steel',
          },
          {
            id: 'ppr-pipeline',
            name: 'PPR Air Pipeline Systems',
            range: 'Complete Piping',
          },
        ],
        ctaLabel: 'View Details',
        ctaHref: '/products/storage-distribution',
        packageSummary: {
          overview:
            'Stabilizes compressor load/unload pressure cycles and distributes dry compressed air through leak-resistant, corrosion-free piping.',
          recommendedPairing: [
            'Safety Valve Screw & calibrated Gauge Meter on receiver vessel',
            'Auto-Drain Valve at receiver tank bottom port',
            'Clean PPR pipeline headers and drops to plant machinery',
          ],
          enquiryProduct: 'Vertical Receiver Tanks (MS & SS)',
        },
      },
    ],
  },

  /* Clean one-by-one categorized Product Page catalog (individual machine & part photos only) */
  productCatalog: {
    eyebrow: 'OUR PRODUCT CATALOG',
    heading: 'Compressed Air Machines, Spare Parts & Oils',
    subheading:
      'Browse individual machines, spare parts, compressor oils, and manufacturing systems by category.',
    categories: [
      {
        id: 'screw-compressors',
        title: 'Screw Air Compressors',
        description: 'Rotary screw compressors engineered for continuous industrial air supply.',
        items: [
          {
            id: 'cat-serac-plc',
            name: 'SERAC Screw Air Compressor (Touchscreen PLC)',
            info: 'Blue enclosed cabinet with digital touchscreen control panel.',
            image: seracScrew1Img,
            width: 224,
            height: 240,
            enquiryProduct: 'VFD Screw Air Compressor (5HP to 200HP)',
          },
          {
            id: 'cat-serac-digital',
            name: 'SERAC Screw Air Compressor (Digital Panel)',
            info: 'Industrial blue & charcoal unit with emergency stop and panel.',
            image: seracScrew2Img,
            width: 252,
            height: 260,
            enquiryProduct: 'Fixed Speed Screw Air Compressor (5HP to 200HP)',
          },
          {
            id: 'cat-vfd-range',
            name: 'VFD & Fixed Speed Compressor Range',
            info: 'Available in 5HP to 200HP for variable and steady loads.',
            image: screwCompressorsImg,
            width: 1344,
            height: 756,
            enquiryProduct: 'VFD Screw Air Compressor (5HP to 200HP)',
          },
          {
            id: 'cat-enclosed-screw',
            name: 'Enclosed Screw Air Compressor',
            info: 'Compact cabinet build with top-mounted controller.',
            image: enclosedScrewImg,
            width: 715,
            height: 1000,
            enquiryProduct: 'Fixed Speed Screw Air Compressor (5HP to 200HP)',
          },
          {
            id: 'cat-screw-cutaway',
            name: 'Screw Element Assembly',
            info: 'Precision twin-rotor helical compression core.',
            image: screwElementCutawayImg,
            width: 194,
            height: 191,
            enquiryProduct: 'Screw Air Compressor Spare Parts',
          },
        ],
      },
      {
        id: 'air-dryers',
        title: 'Air Dryers',
        description: 'Moisture-removal dryers built for clean, dry factory air lines.',
        items: [
          {
            id: 'cat-ref-dryer',
            name: 'Refrigerated Type Air Dryer',
            info: 'Cooling-based drying from 5 CFM to 5000 CFM.',
            image: airDryersImg,
            width: 1344,
            height: 756,
            enquiryProduct: 'Refrigerated Type Air Dryer (5 CFM to 5000 CFM)',
          },
          {
            id: 'cat-heatless-dryer',
            name: 'Heatless Type Air Dryer',
            info: 'Twin-tower desiccant drying from 5 CFM to 1000 CFM.',
            image: heatlessTwinGaugeImg,
            width: 1024,
            height: 1024,
            enquiryProduct: 'Heatless Type Air Dryer (5 CFM to 1000 CFM)',
          },
        ],
      },
      {
        id: 'storage-distribution',
        title: 'Storage & Piping',
        description: 'Air receiver vessels and corrosion-free pipeline distribution.',
        items: [
          {
            id: 'cat-receiver-tank',
            name: 'Vertical Air Receiver Tank',
            info: 'Available in Mild Steel (MS) and Stainless Steel (SS).',
            image: airStoragePipingImg,
            width: 1152,
            height: 864,
            enquiryProduct: 'Vertical Receiver Tanks (MS & SS)',
          },
          {
            id: 'cat-ppr-pipe',
            name: 'PPR Air Pipe Line',
            info: 'Leak-resistant pipes, elbows, tees, and brass fittings.',
            image: pprPipelineImg,
            width: 1024,
            height: 1024,
            enquiryProduct: 'PPR Air Pipeline Systems',
          },
        ],
      },
      {
        id: 'spare-parts',
        title: 'Spare Parts',
        description: 'Individual spare parts for screw and reciprocating air compressors.',
        items: [
          {
            id: 'cat-sp-air-filter',
            name: 'Air Filters',
            info: 'Traps intake dust before the compression chamber.',
            image: spareAirFilterImg,
            width: 1024,
            height: 1024,
            enquiryProduct: 'Screw Air Compressor Spare Parts',
          },
          {
            id: 'cat-sp-oil-filter',
            name: 'Oil Filters',
            info: 'Keeps circulating compressor oil clean and filtered.',
            image: spareOilImg,
            width: 1024,
            height: 1024,
            enquiryProduct: 'Screw Air Compressor Spare Parts',
          },
          {
            id: 'cat-sp-line-filter',
            name: 'Line Filters',
            info: 'Inline filtration elements for clean plant air lines.',
            image: partSingleLineFilterImg,
            width: 44,
            height: 41,
            enquiryProduct: 'Screw Air Compressor Spare Parts',
          },
          {
            id: 'cat-sp-separator',
            name: 'Separators',
            info: 'Separates oil mist from compressed discharge air.',
            image: spareSeparatorImg,
            width: 1024,
            height: 1024,
            enquiryProduct: 'Screw Air Compressor Spare Parts',
          },
          {
            id: 'cat-sp-gaskets',
            name: 'Gaskets',
            info: 'Precision flange and sealing gaskets for leak-free joints.',
            image: partSingleGasketImg,
            width: 101,
            height: 53,
            enquiryProduct: 'Screw Air Compressor Spare Parts',
          },
          {
            id: 'cat-sp-thermo-valve',
            name: 'Thermostatic Valve Kit',
            info: 'Regulates oil temperature across the cooling circuit.',
            image: partSingleThermoValveImg,
            width: 85,
            height: 55,
            enquiryProduct: 'Screw Air Compressor Spare Parts',
          },
          {
            id: 'cat-sp-hoses',
            name: 'Hoses',
            info: 'High-pressure braided and flexible compressor hoses.',
            image: partSingleHoseImg,
            width: 91,
            height: 71,
            enquiryProduct: 'Screw Air Compressor Spare Parts',
          },
          {
            id: 'cat-sp-cooler',
            name: 'Compressor Coolers',
            info: 'Cools compressed discharge air and lubricating oil.',
            image: spareCoolerImg,
            width: 1024,
            height: 1024,
            enquiryProduct: 'Screw Air Compressor Spare Parts',
          },
          {
            id: 'cat-sp-controller',
            name: 'Compressor Controllers',
            info: 'Digital PLC interface for monitoring and protection.',
            image: sparePlcImg,
            width: 1024,
            height: 1024,
            enquiryProduct: 'Screw Air Compressor Spare Parts',
          },
          {
            id: 'cat-sp-drain-valve',
            name: 'Drain Valve',
            info: 'Automatic condensate discharge for dryers and tanks.',
            image: accDrainImg,
            width: 1024,
            height: 1024,
            enquiryProduct: 'Screw Air Compressor Spare Parts',
          },
          {
            id: 'cat-sp-check-valve',
            name: 'Check Valve Kit',
            info: 'Prevents compressed air backflow and holds pressure.',
            image: spareMpvImg,
            width: 1024,
            height: 1024,
            enquiryProduct: 'Screw Air Compressor Spare Parts',
          },
          {
            id: 'cat-sp-unloader',
            name: 'Unloader/Intake Valve',
            info: 'Controls suction opening between load and unload cycles.',
            image: spareUnloaderImg,
            width: 1024,
            height: 1024,
            enquiryProduct: 'Screw Air Compressor Spare Parts',
          },
          {
            id: 'cat-sp-repair-kit',
            name: 'Repair Kits',
            info: 'Service valve, spring, and seal overhaul kits.',
            image: partSingleRepairKitImg,
            width: 68,
            height: 67,
            enquiryProduct: 'Screw Air Compressor Spare Parts',
          },
          {
            id: 'cat-sp-reciprocating',
            name: 'Reciprocating Compressor Parts',
            info: 'Pistons, rings, connecting rods, and cylinder parts.',
            image: partSingleReciprocatingImg,
            width: 89,
            height: 55,
            enquiryProduct: 'Piston Air Compressor Parts',
          },
          {
            id: 'cat-sp-vfd',
            name: 'VFD Drive',
            info: 'Variable speed drive matching motor RPM to demand.',
            image: spareVfdImg,
            width: 1024,
            height: 1024,
            enquiryProduct: 'Screw Air Compressor Spare Parts',
          },
          {
            id: 'cat-sp-element',
            name: 'Helical Screw Element',
            info: 'Core twin-rotor airend for rotary screw compressors.',
            image: spareElementImg,
            width: 1024,
            height: 1024,
            enquiryProduct: 'Screw Air Compressor Spare Parts',
          },
        ],
      },
      {
        id: 'compressor-oils',
        title: 'Compressor Oils',
        description: 'Formulated lubricants for screw and reciprocating compressors.',
        items: [
          {
            id: 'cat-oil-screw',
            name: 'Screw Air Compressor Oil (20 Ltr)',
            info: 'Part No. 5151168 · MRP ₹19,000 · 4000 / 6000 working hrs.',
            image: screwOilImg,
            width: 251,
            height: 247,
            enquiryProduct: 'Screw Air Compressor Oil (20 Ltr - Part No. 5151168)',
          },
          {
            id: 'cat-oil-piston',
            name: 'Piston Air Compressor Oil SC 300 (5 Ltr)',
            info: 'Part No. 2121220 · MRP ₹1,050 · For small reciprocating units.',
            image: pistonOilImg,
            width: 248,
            height: 249,
            enquiryProduct: 'Piston Air Compressor Oil (SC 300, 5 Ltr - Part No. 2121220)',
          },
        ],
      },
      {
        id: 'manufacturing',
        title: 'Manufacturing',
        description: 'In-house filter production, testing, and separator assembly.',
        items: [
          {
            id: 'cat-mfg-line',
            name: 'Filter production line',
            info: 'In-house manufacturing line for air and oil filter elements.',
            image: mfgFilterProductionImg,
            width: 194,
            height: 191,
            enquiryProduct: 'Screw Air Compressor Spare Parts',
          },
          {
            id: 'cat-mfg-test',
            name: 'Filter testing',
            info: 'Quality testing machine verifying filter performance.',
            image: mfgFilterTestingImg,
            width: 195,
            height: 190,
            enquiryProduct: 'Screw Air Compressor Spare Parts',
          },
          {
            id: 'cat-mfg-sep',
            name: 'Separator assembly',
            info: 'Precision assembly of air-oil separator vessels.',
            image: mfgSeparatorAssemblyImg,
            width: 195,
            height: 193,
            enquiryProduct: 'Screw Air Compressor Spare Parts',
          },
        ],
      },
      {
        id: 'accessories',
        title: 'Accessories',
        description: 'Essential valves and gauges supporting compressed air networks.',
        items: [
          {
            id: 'cat-acc-drain',
            name: 'Auto-Drain Valve',
            info: 'Timed condensate discharge for receivers and dryers.',
            image: accDrainImg,
            width: 1024,
            height: 1024,
            enquiryProduct: 'Screw Air Compressor Spare Parts',
          },
          {
            id: 'cat-acc-gauge',
            name: 'Gauge Meter',
            info: 'Accurate line and tank pressure indication.',
            image: accGaugeImg,
            width: 1024,
            height: 1024,
            enquiryProduct: 'Screw Air Compressor Spare Parts',
          },
          {
            id: 'cat-acc-safety',
            name: 'Safety Valve Screw',
            info: 'Overpressure relief protection for receiver tanks.',
            image: accSafetyImg,
            width: 1024,
            height: 1024,
            enquiryProduct: 'Screw Air Compressor Spare Parts',
          },
        ],
      },
    ],
  },

  screwCompressorSpares: {
    eyebrow: 'SCREW COMPRESSOR SPARE PARTS SOLUTIONS',
    heading: 'Spare Parts Categories',
    subheading: 'Parts available for rotary screw and reciprocating air compressors.',
    items: [
      {
        id: 'sp-air-filters',
        name: 'Air Filters',
        image: partAirFiltersImg,
        width: 209,
        height: 213,
      },
      {
        id: 'sp-oil-filters',
        name: 'Oil Filters',
        image: partOilLineSeparatorsImg,
        width: 215,
        height: 222,
      },
      {
        id: 'sp-line-filters',
        name: 'Line Filters',
        image: partOilLineSeparatorsImg,
        width: 215,
        height: 222,
      },
      {
        id: 'sp-separators',
        name: 'Separators',
        image: partOilLineSeparatorsImg,
        width: 215,
        height: 222,
      },
      {
        id: 'sp-gaskets',
        name: 'Gaskets',
        image: partGasketsThermoImg,
        width: 208,
        height: 213,
      },
      {
        id: 'sp-thermostatic-valve-kit',
        name: 'Thermostatic Valve Kit',
        image: partGasketsThermoImg,
        width: 208,
        height: 213,
      },
      {
        id: 'sp-hoses',
        name: 'Hoses',
        image: partHosesImg,
        width: 209,
        height: 214,
      },
      {
        id: 'sp-compressor-coolers',
        name: 'Compressor Coolers',
        image: partCoolersImg,
        width: 209,
        height: 223,
      },
      {
        id: 'sp-compressor-controllers',
        name: 'Compressor Controllers',
        image: partControllersImg,
        width: 214,
        height: 215,
      },
      {
        id: 'sp-drain-valve',
        name: 'Drain Valve',
        image: partValvesKitImg,
        width: 214,
        height: 217,
      },
      {
        id: 'sp-check-valve-kit',
        name: 'Check Valve Kit',
        image: partValvesKitImg,
        width: 214,
        height: 217,
      },
      {
        id: 'sp-unloader-intake-valve',
        name: 'Unloader/Intake Valve',
        image: partValvesKitImg,
        width: 214,
        height: 217,
      },
      {
        id: 'sp-repair-kits',
        name: 'Repair Kits',
        image: partRepairKitsImg,
        width: 214,
        height: 216,
      },
      {
        id: 'sp-reciprocating-parts',
        name: 'Reciprocating Compressor Parts',
        image: partReciprocatingImg,
        width: 214,
        height: 216,
      },
      {
        id: 'sp-screw-range',
        name: 'Screw Air Compressor Spare Parts',
        image: partScrewSparesImg,
        width: 214,
        height: 216,
      },
      {
        id: 'sp-screw-element',
        name: 'Screw Element Assembly',
        image: screwElementCutawayImg,
        width: 194,
        height: 191,
      },
    ],
  },

  brandParts: {
    eyebrow: 'PARTS AVAILABLE FOR',
    heading: 'Brands We Supply Parts For',
    subheading:
      'Replacement spare parts and filter kits available for leading screw and reciprocating compressor brands (not affiliated partners).',
    gridImage: {
      src: brandsGridImg,
      alt: 'Parts available for Atlas Copco, Chicago Pneumatic, ELGI, Kaeser, Ingersoll Rand, Sullair, CompAir, BOGE, Fini, Becker, Hydrovane, Rotair, Filcom, Mark, Bottarini, Alup, Kirloskar, Worthington, and Fu Sheng',
      width: 192,
      height: 198,
    },
    brandLogos: [
      { id: 'brand-atlas-copco', name: 'Atlas Copco', logo: bLogoAtlas },
      { id: 'brand-chicago-pneumatic', name: 'Chicago Pneumatic', logo: bLogoCp },
      { id: 'brand-elgi', name: 'ELGI', logo: bLogoElgi },
      { id: 'brand-kaeser', name: 'Kaeser', logo: bLogoKaeser },
      { id: 'brand-ingersoll-rand', name: 'Ingersoll Rand', logo: bLogoIr },
      { id: 'brand-sullair', name: 'Sullair', logo: bLogoSullair },
      { id: 'brand-compair', name: 'CompAir', logo: bLogoCompair },
      { id: 'brand-boge', name: 'BOGE', logo: bLogoBoge },
      { id: 'brand-fini', name: 'Fini', logo: bLogoFini },
      { id: 'brand-becker', name: 'Becker', logo: bLogoBecker },
      { id: 'brand-hydrovane', name: 'Hydrovane', logo: bLogoHydrovane },
      { id: 'brand-rotair', name: 'Rotair', logo: bLogoRotair },
      { id: 'brand-filcom', name: 'Filcom', logo: bLogoFilcom },
      { id: 'brand-mark', name: 'Mark', logo: bLogoMark },
      { id: 'brand-bottarini', name: 'Bottarini', logo: bLogoBottarini },
      { id: 'brand-alup', name: 'Alup', logo: bLogoAlup },
      { id: 'brand-kirloskar', name: 'Kirloskar', logo: bLogoKirloskar },
      { id: 'brand-worthington', name: 'Worthington', logo: bLogoWorthington },
      { id: 'brand-fu-sheng', name: 'Fu Sheng', logo: bLogoFuSheng },
    ],
    allBrands: [
      'Atlas Copco',
      'Chicago Pneumatic',
      'ELGI',
      'Kaeser',
      'Ingersoll Rand',
      'Sullair',
      'CompAir',
      'BOGE',
      'Fini',
      'Becker',
      'Hydrovane',
      'Rotair',
      'Filcom',
      'Mark',
      'Bottarini',
      'Alup',
      'Kirloskar',
      'Worthington',
      'Fu Sheng',
    ],
    featuredKits: [
      {
        id: 'kit-atlas',
        brand: 'Atlas Copco',
        label: 'Parts available for Atlas Copco',
        image: brandAtlasCopcoImg,
        width: 216,
        height: 218,
      },
      {
        id: 'kit-cp',
        brand: 'Chicago Pneumatic',
        label: 'Parts available for Chicago Pneumatic',
        image: brandChicagoPneumaticImg,
        width: 215,
        height: 219,
      },
      {
        id: 'kit-compair',
        brand: 'CompAir',
        label: 'Parts available for CompAir',
        image: brandCompAirImg,
        width: 214,
        height: 216,
      },
      {
        id: 'kit-sullair',
        brand: 'Sullair',
        label: 'Parts available for Sullair',
        image: brandSullairImg,
        width: 214,
        height: 216,
      },
      {
        id: 'kit-kaeser',
        brand: 'Kaeser',
        label: 'Parts available for Kaeser',
        image: brandKaeserImg,
        width: 209,
        height: 213,
      },
      {
        id: 'kit-kaeser-filters',
        brand: 'Kaeser Filters',
        label: 'Filter elements available for Kaeser',
        image: brandKaeserFiltersImg,
        width: 215,
        height: 216,
      },
      {
        id: 'kit-ir',
        brand: 'Ingersoll Rand',
        label: 'Parts available for Ingersoll Rand',
        image: brandIngersollRandImg,
        width: 216,
        height: 223,
      },
      {
        id: 'kit-elgi',
        brand: 'ELGI',
        label: 'Parts available for ELGI',
        image: brandElgiImg,
        width: 209,
        height: 224,
      },
    ],
  },

  compressorOils: {
    eyebrow: 'COMPRESSOR OILS',
    heading: 'All Types of Screw & Piston Air Compressor Oil',
    subheading:
      'Formulated compressor lubricants engineered for reliable thermal control, corrosion protection, and extended working hours.',
    items: [
      {
        id: 'oil-screw',
        tabLabel: 'Screw Air Compressor Oil',
        title: 'Screw Air Compressor Oil',
        subtitle: 'Long-Life Rotary Screw Lubricant',
        volume: '20 Ltr',
        partNo: '5151168',
        mrp: '₹19,000',
        workingLife: '4000 hrs (Long Life) / 6000 hrs (Extended Life)',
        warning: 'Do not mix with other oils.',
        photo: {
          src: screwOilImg,
          alt: 'SERAC Screw Air Compressor Oil 20 Ltr container',
          width: 251,
          height: 247,
        },
        labelImage: {
          src: screwOilLabelImg,
          alt: 'SERAC Screw Air Compressor Oil specification label Part No. 5151168',
          width: 251,
          height: 248,
        },
        features: [
          'High performance level',
          'Very good viscosity-temperature behavior',
          'Excellent corrosion protection',
          'Neutrality of sealing materials',
          'Long-life lubricant for screw air compressors',
          'Long life: 4000 working hours',
          'Extended life: 6000 working hours',
        ],
        enquiryProduct: 'Screw Air Compressor Oil (20 Ltr - Part No. 5151168)',
      },
      {
        id: 'oil-piston',
        tabLabel: 'Piston Oil (SC 300)',
        title: 'Piston Air Compressor Oil (SC 300)',
        subtitle: 'High Performance Lubricant for Small Reciprocating Compressors',
        volume: '5 Ltr',
        partNo: '2121220',
        mrp: '₹1,050',
        workingLife: 'Reciprocating Compressor Duty',
        warning: '',
        photo: {
          src: pistonOilImg,
          alt: 'SERAC Piston Air Compressor Oil SC 300 5 Ltr bottle',
          width: 248,
          height: 249,
        },
        labelImage: {
          src: pistonOilLabelImg,
          alt: 'SERAC Piston Air Compressor Oil SC 300 label Part No. 2121220',
          width: 251,
          height: 250,
        },
        features: [
          'High performance lubricant for small reciprocating compressors',
          'Grade: SC 300',
          'Net volume: 5 Ltr',
          'Part No.: 2121220',
        ],
        enquiryProduct: 'Piston Air Compressor Oil (SC 300, 5 Ltr - Part No. 2121220)',
      },
    ],
    compatibleWith: [
      'VFD screw',
      'Fixed speed screw',
      'Oil-free scroll',
      'Oil-lubricated piston compressors',
      'Refrigerant and heatless air dryers',
      'Filters',
      'Receiver tanks',
      'Automatic drain valves',
      'PPR air pipe line',
    ],
  },

  manufacturingGallery: {
    eyebrow: 'IN-HOUSE MANUFACTURING & TESTING',
    heading: 'Manufacturing & Quality Testing Facility',
    subheading:
      'Filter production, dedicated performance testing, and separator assembly under strict quality checks.',
    items: [
      {
        id: 'mfg-1',
        caption: 'Filter production line',
        tag: 'Production',
        image: mfgFilterProductionImg,
        alt: 'SERAC Air India filter production line',
        width: 194,
        height: 191,
      },
      {
        id: 'mfg-2',
        caption: 'Filter testing',
        tag: 'Quality Testing',
        image: mfgFilterTestingImg,
        alt: 'SERAC Air India filter testing machine',
        width: 195,
        height: 190,
      },
      {
        id: 'mfg-3',
        caption: 'Separator assembly',
        tag: 'Assembly',
        image: mfgSeparatorAssemblyImg,
        alt: 'SERAC Air India separator assembly',
        width: 195,
        height: 193,
      },
    ],
  },

  accessoriesSection: {
    eyebrow: 'ACCESSORIES',
    heading: 'Accessories',
    subheading:
      'Essential valves, monitoring gauges, and compressor oil supporting compressed air systems.',
    items: [
      { id: 'acc-drain', name: 'Auto-Drain Valve', image: accDrainImg, width: 1024, height: 1024 },
      { id: 'acc-gauge', name: 'Gauge Meter', image: accGaugeImg, width: 1024, height: 1024 },
      { id: 'acc-safety', name: 'Safety Valve Screw', image: accSafetyImg, width: 1024, height: 1024 },
      { id: 'acc-oil', name: 'Compressor Oil', image: screwOilImg, width: 251, height: 247 },
    ],
  },

  whyChooseUs: {
    eyebrow: 'WHY SERAC',
    heading: 'Why Choose Us?',
    image: {
      src: whySeracImg,
      alt: 'SERAC AIR INDIA rotary screw air compressor range',
      width: 1344,
      height: 756,
    },
    items: [
      {
        id: 'in-house',
        title: 'In-house Manufacturing Expertise',
        description:
          'Dedicated technical teams design and assemble compressed air units with direct in-house manufacturing control.',
      },
      {
        id: 'end-to-end',
        title: 'End-to-End Air Solution Provider',
        description:
          'Complete system coverage spanning compressors, air dryers, receiver tanks, PPR pipelines, and accessories.',
      },
      {
        id: 'customization',
        title: 'Customization Available for Special Requirements',
        description:
          'Flexible configurations adapted to match specialized industrial capacity and plant layout requirements.',
      },
      {
        id: 'timely',
        title: 'Proven Record of Timely Deliveries',
        description:
          'Consistent execution focused on dependable dispatch timelines for industrial installations.',
      },
      {
        id: 'support',
        title: 'Long-Term Support & Spare Parts Availability',
        description:
          'Ongoing post-installation backing with stocked compressor spare parts and service support.',
      },
    ],
  },

  enquiryCta: {
    message:
      'We look forward to your inquiries and the opportunity to support your compressed air system needs.',
    primaryLabel: 'Enquire Now',
    primaryHref: '/contact',
    secondaryLabel: 'Call Now',
    secondaryHref: 'tel:+919222214555',
    backgroundImage: aboutFacilityImg,
  },

  contact: {
    eyebrow: 'GET IN TOUCH',
    heading: 'Contact SERAC Air India Pvt. Ltd.',
    intro:
      'Reach our technical team for Screw Air Compressors, Piston Air Compressor Parts, Spare Parts, and Compressor Oils.',
    bannerImage: {
      src: aboutFacilityImg,
      alt: 'SERAC Air India Pvt. Ltd. compressed air equipment installation',
      width: 1248,
      height: 832,
    },
    email: 'seracairindia@gmail.com',
    phones: [
      { display: '92222 14555', href: 'tel:+919222214555' },
      { display: '89752 40111', href: 'tel:+918975240111' },
    ],
    website: 'www.seracairindia.com',
    address:
      'Unit No. 3/4, Ground Floor, Rukmini Bldg., Mhatre Industrial Complex, MIDC Phase 2, Near Durvankur Hall, Sonar Pada, Dombivli (E) 421201.',
    whatsappHref: 'https://wa.me/919222214555',
    whatsappLabel: 'Chat on WhatsApp',
    productOptions: [
      'Screw Air Compressors',
      'Piston Air Compressor Parts',
      'Screw Air Compressor Spare Parts',
      'Screw Air Compressor Oil (20 Ltr - Part No. 5151168)',
      'Piston Air Compressor Oil (SC 300, 5 Ltr - Part No. 2121220)',
      'VFD Screw Air Compressor (5HP to 200HP)',
      'Fixed Speed Screw Air Compressor (5HP to 200HP)',
      'Oil-Free Screw Air Compressors (3HP to 60HP)',
      'Refrigerated Type Air Dryer (5 CFM to 5000 CFM)',
      'Heatless Type Air Dryer (5 CFM to 1000 CFM)',
      'Vertical Receiver Tanks (MS & SS)',
      'PPR Air Pipeline Systems',
    ],
    mapLabel: 'MIDC Phase 2, Sonar Pada, Dombivli (E) 421201',
    mapUrl: 'https://maps.google.com/?q=Mhatre+Industrial+Complex+MIDC+Phase+2+Dombivli+East+421201',
  },

  infoPages: {
    industries: {
      crumb: 'Industries',
      eyebrow: 'DIVERSE INDUSTRIAL NEEDS',
      heading: 'Compressed Air Solutions Across Industrial Operations',
      intro:
        'Comprehensive compressed air systems engineered across diverse industrial plant demands.',
      bannerImage: {
        src: heroAutomationImg,
        alt: 'Automated industrial production line powered by compressed air',
        width: 1344,
        height: 756,
      },
      ctaLabel: 'Explore Product Range',
      ctaHref: '/products',
      cards: [
        {
          id: 'ind-vfd',
          tag: '5HP to 200HP',
          title: 'Variable Air Demand Facilities',
          description:
            'VFD (Variable Frequency Drive) Screw Air Compressors adapt output to fluctuating factory air consumption.',
        },
        {
          id: 'ind-fixed',
          tag: '5HP to 200HP',
          title: 'Continuous Production Plants',
          description:
            'Fixed Speed Screw Air Compressors engineered for steady baseline industrial air requirements.',
        },
        {
          id: 'ind-oil-free',
          tag: '3HP to 60HP',
          title: 'Clean & Oil-Free Processes',
          description:
            'Oil-Free Screw Air Compressors designed for applications requiring oil-free compressed air delivery.',
        },
        {
          id: 'ind-dry',
          tag: '5 to 5000 CFM',
          title: 'Moisture-Sensitive Air Networks',
          description:
            'Refrigerated (5 to 5000 CFM) and Heatless (5 to 1000 CFM) air dryers paired with MS & SS vertical receiver tanks and PPR pipelines.',
        },
      ],
    },
    clientele: {
      crumb: 'Clientele',
      eyebrow: 'CUSTOMER SATISFACTION & SUPPORT',
      heading: 'Committed to Long-Term Industrial Partnerships',
      intro:
        'Our technical team is dedicated to customer satisfaction, backed by consulting expertise, strong quality control, timely delivery, and ongoing spare parts availability.',
      bannerImage: {
        src: whySeracImg,
        alt: 'SERAC AIR INDIA rotary screw compressor solutions for industrial clientele',
        width: 1344,
        height: 756,
      },
      logosSection: {
        eyebrow: 'PARTS AVAILABLE FOR',
        heading: 'Parts Available For',
        subheading:
          'Atlas Copco, Chicago Pneumatic, ELGI, Kaeser, Ingersoll Rand, Sullair, CompAir, BOGE, Fini, Becker, Hydrovane, Rotair, Filcom, Mark, Bottarini, Alup, Kirloskar, Worthington, Fu Sheng.',
      },
      /* Add real client .png logos here once ready (e.g. from /src/assets/clients/):
         { id: 'c1', name: 'Company Name', sector: 'Pharmaceutical', location: 'Dombivli / Mumbai', logoSrc: clientImg, width: 320, height: 180, systemSupplied: 'Oil-Free Screw + Heatless Dryer' } */
      clientLogos: [],
      sectorDeployments: [
        {
          id: 'dep-pharma',
          iconId: 'pharmaceutical',
          sector: 'Pharmaceutical',
          filterGroup: 'Clean & Oil-Free Air',
          systemTitle: 'Oil-Free Screw + Heatless Air Dryer + SS Receiver',
          summary:
            'Contamination-free compressed air and low-dew-point drying engineered for formulation, filling, and packaging utilities.',
          enquiryProduct: 'Oil-Free Screw Air Compressors (3HP to 60HP)',
        },
        {
          id: 'dep-food',
          iconId: 'food',
          sector: 'Food & Beverage',
          filterGroup: 'Clean & Oil-Free Air',
          systemTitle: 'Oil-Free / VFD Screw + Refrigerated Dryer + Filtration',
          summary:
            'Moisture-controlled, filtered plant air supporting hygienic processing, PET bottling, and automated packaging lines.',
          enquiryProduct: 'Refrigerated Air Dryer (5 CFM to 5000 CFM)',
        },
        {
          id: 'dep-textile',
          iconId: 'textile',
          sector: 'Textile & Garment',
          filterGroup: 'Variable Load VFD',
          systemTitle: 'VFD Screw Compressor + Refrigerated Dryer + PPR Piping',
          summary:
            'Steady air pressure across multi-shift loom and finishing operations with low-drop PPR header distribution.',
          enquiryProduct: 'VFD Screw Air Compressor (5HP to 200HP)',
        },
        {
          id: 'dep-auto',
          iconId: 'automotive',
          sector: 'Automotive & Engineering',
          filterGroup: 'Variable Load VFD',
          systemTitle: 'VFD / Fixed Speed Screw + Vertical MS Receiver + Air Filters',
          summary:
            'Dependable compressed air capacity for CNC machining cells, pneumatic assembly tools, and paint shops.',
          enquiryProduct: 'VFD Screw Air Compressor (5HP to 200HP)',
        },
        {
          id: 'dep-pack',
          iconId: 'packaging',
          sector: 'Packaging & Printing',
          filterGroup: 'Turnkey Piping & Drying',
          systemTitle: 'Fixed Speed Screw + Refrigerated Dryer + Auto-Drain Valve',
          summary:
            'Consistent dry air preventing moisture carryover in high-speed pneumatic actuators, sealing, and printing stations.',
          enquiryProduct: 'Fixed Speed Screw Air Compressor (5HP to 200HP)',
        },
        {
          id: 'dep-plastics',
          iconId: 'plastics',
          sector: 'Plastics & Molding',
          filterGroup: 'Turnkey Piping & Drying',
          systemTitle: 'VFD Screw Compressor + Vertical Air Receiver + PPR Network',
          summary:
            'Buffered compressed air storage and corrosion-free PPR distribution supporting continuous molding cycles.',
          enquiryProduct: 'Vertical Receiver Tanks & PPR Piping',
        },
      ],
      commitmentsHeading: 'What Every SERAC Client Relies On',
      ctaLabel: 'Why Choose Us',
      ctaHref: '/why-choose-us',
      cards: [
        {
          id: 'cli-consulting',
          tag: '26 Years',
          title: 'Consulting & Engineering Support',
          description:
            'Premier consulting and engineering organization with deep expertise in industrial compressed air systems.',
        },
        {
          id: 'cli-custom',
          tag: 'Tailored Builds',
          title: 'Customization for Special Requirements',
          description:
            'Custom compressed air configurations engineered around specific facility capacity and piping needs.',
        },
        {
          id: 'cli-delivery',
          tag: 'Reliability',
          title: 'Timely Delivery & Competitive Pricing',
          description:
            'Proven record of timely deliveries backed by a strong quality control system and competitive pricing.',
        },
        {
          id: 'cli-spares',
          tag: 'After-Sales',
          title: 'Long-Term Support & Spare Parts',
          description:
            'Dedicated availability of oil, air filters, air-oil separators, VFD drives, PLC controllers, screw elements, valves, and compressor oil.',
        },
      ],
    },
    blogs: {
      crumb: 'Blogs',
      eyebrow: 'TECHNICAL INSIGHTS',
      heading: 'Compressed Air System Guides & Notes',
      intro:
        'Practical system selection and maintenance notes covering screw air compressors, dryers, storage, and spare parts.',
      ctaLabel: 'View Spare Parts',
      ctaHref: '/spare-parts',
      cards: [
        {
          id: 'blog-vfd-fixed',
          tag: 'Compressors',
          title: 'VFD vs. Fixed Speed Screw Air Compressors (5HP to 200HP)',
          description:
            'Match VFD screw compressors to varying demand profiles or select fixed speed units for steady base-load industrial air.',
        },
        {
          id: 'blog-dryers',
          tag: 'Air Dryers',
          title: 'Refrigerated (5–5000 CFM) vs. Heatless (5–1000 CFM) Dryers',
          description:
            'Combine refrigerated and heatless desiccant drying technologies with air filters to protect downstream plant equipment.',
        },
        {
          id: 'blog-storage',
          tag: 'Distribution',
          title: 'Vertical Receiver Tanks (MS & SS) & PPR Air Pipe Line',
          description:
            'Pair vertical Mild Steel or Stainless Steel air receivers with PPR air pipelines and automatic drain valves for clean distribution.',
        },
        {
          id: 'blog-spares',
          tag: 'Maintenance',
          title: 'Essential Screw Compressor Spare Parts & Accessories',
          description:
            'Maintain rated system performance using genuine oil & air filters, air-oil separators, unloader and MPV valves, combi-coolers, and compressor oil.',
        },
      ],
    },
  },

  galleryPage: {
    eyebrow: 'EQUIPMENT & SPARES GALLERY',
    heading: 'Compressed Air Machinery, Spares & Accessories',
    intro:
      'Visual showcase of SERAC AIR INDIA screw compressors, air dryers, tanks, piping, and spares.',
    bannerImage: {
      src: machineBgImg,
      alt: 'Industrial compressed air machinery production floor',
      width: 1344,
      height: 756,
    },
    extraItems: [
      {
        id: 'gal-ext-enclosed',
        group: 'equipment',
        title: 'Enclosed Screw Air Compressor',
        tag: 'Screw Air Compressor',
        src: enclosedScrewImg,
        alt: 'Enclosed Screw Air Compressor with digital controller',
        width: 715,
        height: 1000,
      },
      {
        id: 'gal-ext-heatless',
        group: 'equipment',
        title: 'Twin-Tower Heatless Air Dryer',
        tag: 'Air Dryer',
        src: heatlessTwinGaugeImg,
        alt: 'Twin-Tower Heatless Desiccant Air Dryer with gauge',
        width: 1024,
        height: 1024,
      },
      {
        id: 'gal-ext-ppr',
        group: 'equipment',
        title: 'PPR Air Pipeline Systems',
        tag: 'Piping',
        src: pprPipelineImg,
        alt: 'PPR compressed air pipes, elbows, tees and fittings',
        width: 1024,
        height: 1024,
      },
      {
        id: 'gal-ext-cutaway',
        group: 'equipment',
        title: 'Screw Element Cutaway',
        tag: 'Core Assembly',
        src: screwElementCutawayImg,
        alt: 'Helical screw element cutaway view',
        width: 194,
        height: 191,
      },
      {
        id: 'gal-ext-vfd',
        group: 'spares',
        title: 'VFD Drive Unit',
        tag: 'Spare Part',
        src: spareVfdImg,
        alt: 'Variable Frequency Drive unit for screw compressors',
        width: 1024,
        height: 1024,
      },
      {
        id: 'gal-ext-element',
        group: 'spares',
        title: 'Helical Screw Element',
        tag: 'Spare Part',
        src: spareElementImg,
        alt: 'Precision twin-rotor helical screw element',
        width: 1024,
        height: 1024,
      },
      {
        id: 'gal-ext-screw-oil-label',
        group: 'spares',
        title: 'Screw Oil Spec Label (5151168)',
        tag: 'Compressor Oil',
        src: screwOilLabelImg,
        alt: 'SERAC Screw Air Compressor Oil specification label Part No. 5151168',
        width: 251,
        height: 248,
      },
      {
        id: 'gal-ext-piston-oil-label',
        group: 'spares',
        title: 'Piston Oil SC 300 Label (2121220)',
        tag: 'Compressor Oil',
        src: pistonOilLabelImg,
        alt: 'SERAC Piston Air Compressor Oil SC 300 label Part No. 2121220',
        width: 251,
        height: 250,
      },
    ],
  },
};
