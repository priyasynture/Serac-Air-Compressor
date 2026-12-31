import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import bcrypt from 'bcryptjs';
import { db, getSetting, IS_SERVERLESS, UPLOADS_DIR, setSetting } from './db.js';

const ASSETS_DIR = path.join(process.cwd(), 'src', 'assets');

function copyAsset(relPath, targetName) {
  // On read-only serverless hosts (Vercel), leave empty so the frontend uses
  // its bundled static image imports directly without broken /uploads/ URLs.
  if (IS_SERVERLESS) return '';
  try {
    const src = path.join(ASSETS_DIR, relPath);
    const dst = path.join(UPLOADS_DIR, targetName);
    if (fs.existsSync(src) && !fs.existsSync(dst)) {
      fs.copyFileSync(src, dst);
    }
    return fs.existsSync(dst) ? `/uploads/${targetName}` : '';
  } catch {
    return '';
  }
}

export function seedDatabase() {
  const userCount = db.prepare('SELECT COUNT(*) AS count FROM users').get().count;
  if (userCount === 0) {
    const email = (process.env.ADMIN_EMAIL || 'admin@seracairindia.com').trim().toLowerCase();
    const password = process.env.ADMIN_PASSWORD || 'SeracAdmin@2026';
    const hash = bcrypt.hashSync(password, 10);
    db.prepare('INSERT INTO users (email, password_hash, name, role) VALUES (?, ?, ?, ?)').run(
      email,
      hash,
      'SERAC Administrator',
      'admin'
    );
  }

  const heroImg = copyAsset('hero/compressor-hero.png', 'hero-compressors.png');
  const m1Img = copyAsset('products/serac-screw-compressor-1.png', 'serac-screw-compressor-1.png');
  const m2Img = copyAsset('products/serac-screw-compressor-2.png', 'serac-screw-compressor-2.png');

  const spAirFilter = copyAsset('products/spare-air-filter.png', 'air-filters.png');
  const spOilFilter = copyAsset('products/spare-oil.png', 'oil-filters.png');
  const spLineFilter = copyAsset('products/part-single-line-filter.png', 'line-filters.png');
  const spSeparator = copyAsset('products/spare-separator.png', 'separators.png');
  const spGasket = copyAsset('products/part-single-gasket.png', 'gaskets.png');
  const spThermo = copyAsset('products/part-single-thermo-valve.png', 'thermostatic-valve-kit.png');
  const spHose = copyAsset('products/part-single-hose.png', 'hoses.png');
  const spCooler = copyAsset('products/spare-cooler.png', 'compressor-coolers.png');
  const spController = copyAsset('products/spare-plc.png', 'compressor-controllers.png');
  const spDrain = copyAsset('products/acc-drain.png', 'drain-valve.png');
  const spCheck = copyAsset('products/spare-mpv.png', 'check-valve-kit.png');
  const spUnloader = copyAsset('products/spare-unloader.png', 'unloader-intake-valve.png');
  const spRepair = copyAsset('products/part-single-repair-kit.png', 'repair-kits.png');
  const spRecip = copyAsset('products/part-single-reciprocating.png', 'reciprocating-parts.png');

  const screwOilImg = copyAsset('products/screw-oil.png', 'screw-oil.png');
  const screwOilLabelImg = copyAsset('products/screw-oil-label.png', 'screw-oil-label.png');
  const pistonOilImg = copyAsset('products/piston-oil.png', 'piston-oil.png');
  const pistonOilLabelImg = copyAsset('products/piston-oil-label.png', 'piston-oil-label.png');

  const mfgLineImg = copyAsset('products/mfg-filter-production.png', 'filter-production-line.png');
  const mfgTestImg = copyAsset('products/mfg-filter-testing.png', 'filter-testing.png');
  const mfgSepImg = copyAsset('products/mfg-separator-assembly.png', 'separator-assembly.png');

  const brandAtlas = copyAsset('products/brand-atlas-copco.png', 'brand-atlas-copco.png');
  const brandCp = copyAsset('products/brand-chicago-pneumatic.png', 'brand-chicago-pneumatic.png');
  const brandElgi = copyAsset('products/brand-elgi.png', 'brand-elgi.png');
  const brandKaeser = copyAsset('products/brand-kaeser.png', 'brand-kaeser.png');
  const brandIr = copyAsset('products/brand-ingersoll-rand.png', 'brand-ingersoll-rand.png');
  const brandSullair = copyAsset('products/brand-sullair.png', 'brand-sullair.png');
  const brandCompair = copyAsset('products/brand-compair.png', 'brand-compair.png');

  if (db.prepare('SELECT COUNT(*) AS count FROM settings').get().count === 0) {
    setSetting('hero', {
      eyebrow: '26 YEARS · SERVICE · QUALITY · VALUE',
      headlineLine1: 'SERAC AIR INDIA PVT. LTD.',
      headlineLine2: 'Advanced Compressed Air Solutions',
      subtext:
        "With over 26 years of industry expertise, we take pride in being one of India's leading manufacturers and solution providers — Screw Air Compressors and Piston Air Compressor Parts Manufacturing.",
      primaryCtaLabel: 'Explore Products',
      primaryCtaHref: '/products',
      secondaryCtaLabel: 'Enquire Now',
      secondaryCtaHref: '/contact',
      taglinePrefix: 'ENGINEERED FOR',
      taglineHighlight: 'PERFORMANCE',
      foregroundImage: heroImg,
    });
    setSetting('stats', [
      { id: 'stat-exp', target: 26, prefix: '', suffix: '', label: 'Years of Experience' },
      { id: 'stat-cats', target: 3, prefix: '', suffix: '', label: 'Product Categories' },
      { id: 'stat-hp', target: 200, prefix: '5HP – ', suffix: 'HP', label: 'Compressor Range' },
      { id: 'stat-cfm', target: 5000, prefix: '5 – ', suffix: ' CFM', label: 'Dryer Range' },
    ]);
    setSetting('company', {
      name: 'SERAC Air India Pvt. Ltd.',
      shortName: 'SERAC Air India',
      shortTagline: 'Your trusted partner in Advanced Compressed Air Solutions',
      intro:
        "With over 26 years of industry expertise, we take pride in being one of India's leading manufacturers and solution providers in the field of compressed air technology.",
    });
    setSetting('contact', {
      address:
        'Unit No. 3/4, Ground Floor, Rukmini Bldg., Mhatre Industrial Complex, MIDC Phase 2, Near Durvankur Hall, Sonar Pada, Dombivli (E) 421201.',
      phones: [
        { display: '92222 14555', href: 'tel:+919222214555' },
        { display: '89752 40111', href: 'tel:+918975240111' },
      ],
      email: 'seracairindia@gmail.com',
      whatsappNumber: '919222214555',
      whatsappLabel: 'Chat on WhatsApp',
      website: 'www.seracairindia.com',
      mapLabel: 'MIDC Phase 2, Sonar Pada, Dombivli (E) 421201',
      mapUrl: 'https://maps.google.com/?q=Mhatre+Industrial+Complex+MIDC+Phase+2+Dombivli+East+421201',
    });
    setSetting('footer', {
      about:
        "With over 26 years of industry expertise, we take pride in being one of India's leading manufacturers and solution providers in the field of compressed air technology.",
      copyrightText: 'SERAC Air India Pvt. Ltd. All rights reserved.',
    });
    setSetting('social', { facebook: '', instagram: '', linkedin: '', youtube: '' });
    setSetting('seo', {
      home: {
        title: 'SERAC Air India Pvt. Ltd. | Advanced Compressed Air Solutions',
        description:
          'SERAC Air India Pvt. Ltd. — Your trusted partner in Advanced Compressed Air Solutions. Over 26 years of expertise.',
      },
      about: { title: 'About Us | SERAC Air India Pvt. Ltd.', description: 'Manufacturers and solution providers in compressed air technology.' },
      products: { title: 'Products Catalog | SERAC Air India Pvt. Ltd.', description: 'Browse machines, spare parts, compressor oils, and manufacturing systems.' },
      'spare-parts': { title: 'Spare Parts | SERAC Air India Pvt. Ltd.', description: 'Screw and reciprocating compressor spare parts.' },
      industries: { title: 'Industries | SERAC Air India Pvt. Ltd.', description: 'Compressed air solutions across industrial sectors.' },
      clientele: { title: 'Parts Available For | SERAC Air India Pvt. Ltd.', description: 'Parts available for 19 leading compressor brands.' },
      blogs: { title: 'Technical Guides | SERAC Air India Pvt. Ltd.', description: 'Compressed air system guides and maintenance notes.' },
      gallery: { title: 'Gallery | SERAC Air India Pvt. Ltd.', description: 'Equipment and spares gallery.' },
      contact: { title: 'Contact & Enquire | SERAC Air India Pvt. Ltd.', description: 'Contact SERAC Air India Pvt. Ltd. in Dombivli (E) 421201.' },
    });
  }

  if (db.prepare('SELECT COUNT(*) AS count FROM machines').get().count === 0) {
    const stmt = db.prepare(
      `INSERT INTO machines (id, code, category_id, category_label, title, description, image, image_alt, specs_json, levels_json, enquiry_product, details_href, sort_order, visible)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)`
    );
    stmt.run(
      'mach-serac-plc', '01', 'screw-compressors', 'Screw Air Compressor',
      'SERAC Screw Air Compressor — Touchscreen PLC',
      'Enclosed blue rotary screw air compressor fitted with an integrated digital touchscreen PLC panel and emergency stop.',
      m1Img, 'SERAC blue enclosed rotary screw air compressor with touchscreen PLC panel',
      JSON.stringify([
        { label: 'Power', value: '5HP to 200HP [placeholder — confirm model]' },
        { label: 'Pressure', value: '[placeholder — e.g. 7–12 bar]' },
        { label: 'Capacity (CFM)', value: '[placeholder — confirm per HP]' },
        { label: 'Cooling', value: '[placeholder — Air / Oil cooled]' },
        { label: 'Control Panel', value: 'Touchscreen PLC' },
        { label: 'Drive Type', value: 'VFD / Fixed Speed [confirm model]' },
      ]),
      JSON.stringify([
        { id: 'lvl-overview', label: 'Overview', summary: 'Compact enclosed screw compressor package designed for industrial compressed air generation.', points: ['Enclosed steel cabinet in SERAC blue and charcoal finish', 'Front-mounted touchscreen PLC control interface', 'Compatible with air dryers, receiver tanks, and PPR air pipe line'] },
        { id: 'lvl-specs', label: 'Technical Specs', isSpecTab: true },
        { id: 'lvl-support', label: 'Parts & Service', summary: 'Supported with stocked spare parts and SERAC screw air compressor oil.', points: ['Uses Screw Air Compressor Oil (Part No. 5151168, 20 Ltr)', 'In-house filter production, testing, and separator assembly', 'Do not mix with other oils during service intervals'] },
      ]),
      'SERAC Screw Air Compressor — Touchscreen PLC', '/products', 1
    );
    stmt.run(
      'mach-serac-digital', '02', 'screw-compressors', 'Screw Air Compressor',
      'SERAC Screw Air Compressor — Digital Panel',
      'Industrial blue and charcoal rotary screw air compressor with keyed emergency stop, digital controller, and side ventilation louvers.',
      m2Img, 'SERAC blue and charcoal rotary screw air compressor with digital control panel',
      JSON.stringify([
        { label: 'Power', value: '5HP to 200HP [placeholder — confirm model]' },
        { label: 'Pressure', value: '[placeholder — e.g. 7–12 bar]' },
        { label: 'Capacity (CFM)', value: '[placeholder — confirm per HP]' },
        { label: 'Cooling', value: '[placeholder — Air / Oil cooled]' },
        { label: 'Control Panel', value: 'Digital Controller with E-Stop' },
        { label: 'Drive Type', value: 'VFD / Fixed Speed [confirm model]' },
      ]),
      JSON.stringify([
        { id: 'lvl-overview', label: 'Overview', summary: 'Rugged enclosed rotary screw compressor configured for steady industrial compressed air delivery.', points: ['Heavy-duty louvered side panel for intake ventilation', 'Digital display with key-switch emergency stop', 'Pairs with vertical air receiver tanks and inline filtration'] },
        { id: 'lvl-specs', label: 'Technical Specs', isSpecTab: true },
        { id: 'lvl-support', label: 'Parts & Service', summary: 'Backed by SERAC Air India Pvt. Ltd. spare parts stock across filters, separators, valves, and controllers.', points: ['Compatible with Screw Air Compressor Oil (Part No. 5151168)', 'Full range of drain valves, check valve kits, and coolers', 'Support backed by 26 years of industry expertise'] },
      ]),
      'SERAC Screw Air Compressor — Digital Panel', '/products', 2
    );
  }

  if (db.prepare('SELECT COUNT(*) AS count FROM spare_parts').get().count === 0) {
    const spares = [
      ['sp-air-filters', 'Air Filters', 'Filtration', '', '', 'Traps intake dust before the compression chamber.', spAirFilter],
      ['sp-oil-filters', 'Oil Filters', 'Filtration', '', '', 'Keeps circulating compressor oil clean.', spOilFilter],
      ['sp-line-filters', 'Line Filters', 'Filtration', '', '', 'Inline compressed air line filtration elements.', spLineFilter],
      ['sp-separators', 'Separators', 'Filtration', '', '', 'Separates oil mist from compressed air.', spSeparator],
      ['sp-gaskets', 'Gaskets', 'Sealing', '', '', 'Flange and sealing gaskets for leak-free joints.', spGasket],
      ['sp-thermostatic-valve-kit', 'Thermostatic Valve Kit', 'Valves', '', '', 'Regulates oil temperature across the cooling loop.', spThermo],
      ['sp-hoses', 'Hoses', 'Piping', '', '', 'High-pressure braided and flexible compressor hoses.', spHose],
      ['sp-compressor-coolers', 'Compressor Coolers', 'Cooling', '', '', 'Cools compressed discharge air and oil.', spCooler],
      ['sp-compressor-controllers', 'Compressor Controllers', 'Controls', '', '', 'Digital PLC interface for monitoring and protection.', spController],
      ['sp-drain-valve', 'Drain Valve', 'Valves', '', '', 'Automatic condensate discharge for dryers and tanks.', spDrain],
      ['sp-check-valve-kit', 'Check Valve Kit', 'Valves', '', '', 'Prevents compressed air backflow.', spCheck],
      ['sp-unloader-intake-valve', 'Unloader/Intake Valve', 'Valves', '', '', 'Controls suction opening between load cycles.', spUnloader],
      ['sp-repair-kits', 'Repair Kits', 'Overhaul', '', '', 'Service valve, spring, and seal repair kits.', spRepair],
      ['sp-reciprocating-parts', 'Reciprocating Compressor Parts', 'Piston Parts', '', '', 'Pistons, rings, connecting rods, and cylinder parts.', spRecip],
    ];
    const stmt = db.prepare(
      `INSERT INTO spare_parts (id, name, category, brand, part_number, description, image, sort_order, visible)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1)`
    );
    spares.forEach((s, i) => stmt.run(s[0], s[1], s[2], s[3], s[4], s[5], s[6], i + 1));
  }

  if (db.prepare('SELECT COUNT(*) AS count FROM oils').get().count === 0) {
    const stmt = db.prepare(
      `INSERT INTO oils (id, tab_label, name, subtitle, part_no, pack_size, mrp, working_life, warning, image, label_image, features_json, enquiry_product, sort_order, visible)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)`
    );
    stmt.run(
      'oil-screw', 'Screw Air Compressor Oil', 'Screw Air Compressor Oil',
      'Long-Life Rotary Screw Lubricant', '5151168', '20 Ltr', '₹19,000',
      '4000 hrs (Long Life) / 6000 hrs (Extended Life)', 'Do not mix with other oils.',
      screwOilImg, screwOilLabelImg,
      JSON.stringify([
        'High performance level', 'Very good viscosity-temperature behavior',
        'Excellent corrosion protection', 'Neutrality of sealing materials',
        'Long-life lubricant for screw air compressors',
        'Long life: 4000 working hours', 'Extended life: 6000 working hours',
      ]),
      'Screw Air Compressor Oil (20 Ltr - Part No. 5151168)', 1
    );
    stmt.run(
      'oil-piston', 'Piston Oil (SC 300)', 'Piston Air Compressor Oil (SC 300)',
      'High Performance Lubricant for Small Reciprocating Compressors', '2121220', '5 Ltr', '₹1,050',
      'Reciprocating Compressor Duty', '',
      pistonOilImg, pistonOilLabelImg,
      JSON.stringify([
        'High performance lubricant for small reciprocating compressors',
        'Grade: SC 300', 'Net volume: 5 Ltr', 'Part No.: 2121220',
      ]),
      'Piston Air Compressor Oil (SC 300, 5 Ltr - Part No. 2121220)', 2
    );
  }

  if (db.prepare('SELECT COUNT(*) AS count FROM brands').get().count === 0) {
    const logoMap = {
      'Atlas Copco': brandAtlas, 'Chicago Pneumatic': brandCp, ELGI: brandElgi,
      Kaeser: brandKaeser, 'Ingersoll Rand': brandIr, Sullair: brandSullair, CompAir: brandCompair,
    };
    const names = [
      'Atlas Copco', 'Chicago Pneumatic', 'ELGI', 'Kaeser', 'Ingersoll Rand',
      'Sullair', 'CompAir', 'BOGE', 'Fini', 'Becker', 'Hydrovane', 'Rotair',
      'Filcom', 'Mark', 'Bottarini', 'Alup', 'Kirloskar', 'Worthington', 'Fu Sheng',
    ];
    const stmt = db.prepare('INSERT INTO brands (id, name, logo, sort_order, visible) VALUES (?, ?, ?, ?, 1)');
    names.forEach((name, i) => stmt.run(`brand-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`, name, logoMap[name] || '', i + 1));
  }

  if (db.prepare('SELECT COUNT(*) AS count FROM manufacturing').get().count === 0) {
    const stmt = db.prepare('INSERT INTO manufacturing (id, caption, tag, image, alt, sort_order, visible) VALUES (?, ?, ?, ?, ?, ?, 1)');
    stmt.run('mfg-1', 'Filter production line', 'Production', mfgLineImg, 'SERAC Air India filter production line', 1);
    stmt.run('mfg-2', 'Filter testing', 'Quality Testing', mfgTestImg, 'SERAC Air India filter testing machine', 2);
    stmt.run('mfg-3', 'Separator assembly', 'Assembly', mfgSepImg, 'SERAC Air India separator assembly', 3);
  }

  // Idempotently seed additional dynamic sections without overwriting existing admin edits
  if (!getSetting('about')) {
    setSetting('about', {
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
    });
  }

  if (!getSetting('faqs')) {
    setSetting('faqs', {
      eyebrow: 'FREQUENTLY ASKED QUESTIONS',
      heading: 'Compressed Air System FAQs',
      subheading: 'Clear answers on sizing, drive type, moisture control, servicing, and spare parts.',
      items: [
        {
          id: 'faq-hp',
          question: 'How do I choose the right compressor HP for my facility?',
          answer:
            'Compressor HP depends on total plant air demand (CFM), required operating pressure, and simultaneous equipment usage. SERAC Air India Pvt. Ltd. offers VFD and Fixed Speed screw compressors from 5HP to 200HP and Oil-Free models from 3HP to 60HP.',
        },
        {
          id: 'faq-vfd',
          question: 'What is the difference between Fixed Speed and VFD screw compressors?',
          answer:
            'A Fixed Speed screw compressor runs at a constant motor speed for steady demand. A VFD screw compressor varies motor speed to match fluctuating demand, helping minimize wasted energy.',
        },
        {
          id: 'faq-dryer',
          question: 'Why should I use an air dryer with my screw compressor?',
          answer:
            'Using a Refrigerated Air Dryer (5 to 5000 CFM) or Heatless Air Dryer (5 to 1000 CFM) removes moisture before it reaches pneumatic tools, valves, or finished products.',
        },
        {
          id: 'faq-spares',
          question: 'Do you supply replacement spare parts and accessories?',
          answer:
            'Yes. We stock air filters, oil filters, line filters, separators, gaskets, thermostatic valve kits, hoses, coolers, controllers, drain valves, check valve kits, unloader/intake valves, repair kits, reciprocating parts, and compressor oils.',
        },
      ],
    });
  }

  if (!getSetting('industries')) {
    setSetting('industries', {
      eyebrow: 'APPLICATIONS',
      heading: 'Industries We Serve',
      subheading: 'Engineered compressed air, drying, and distribution systems catering to diverse industrial needs.',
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
    });
  }

  if (!getSetting('whyChooseUs')) {
    setSetting('whyChooseUs', {
      eyebrow: 'WHY SERAC',
      heading: 'Why Choose Us?',
      items: [
        {
          id: 'in-house',
          title: 'In-house Manufacturing Expertise',
          description: 'Dedicated technical teams design and assemble compressed air units with direct in-house manufacturing control.',
        },
        {
          id: 'end-to-end',
          title: 'End-to-End Air Solution Provider',
          description: 'Complete system coverage spanning compressors, air dryers, receiver tanks, PPR pipelines, and accessories.',
        },
        {
          id: 'customization',
          title: 'Customization Available for Special Requirements',
          description: 'Flexible configurations adapted to match specialized industrial capacity and plant layout requirements.',
        },
        {
          id: 'timely',
          title: 'Proven Record of Timely Deliveries',
          description: 'Consistent execution focused on dependable dispatch timelines for industrial installations.',
        },
        {
          id: 'support',
          title: 'Long-Term Support & Spare Parts Availability',
          description: 'Ongoing post-installation backing with stocked compressor spare parts and service support.',
        },
      ],
    });
  }

  if (!getSetting('accessories')) {
    setSetting('accessories', {
      eyebrow: 'ACCESSORIES',
      heading: 'Accessories',
      subheading: 'Essential valves, monitoring gauges, and compressor oil supporting compressed air systems.',
      items: [
        { id: 'acc-drain', name: 'Auto-Drain Valve', image: spDrain },
        { id: 'acc-gauge', name: 'Gauge Meter', image: copyAsset('products/acc-gauge.png', 'acc-gauge.png') },
        { id: 'acc-safety', name: 'Safety Valve Screw', image: copyAsset('products/acc-safety.png', 'acc-safety.png') },
        { id: 'acc-oil', name: 'Compressor Oil', image: screwOilImg },
      ],
    });
  }

  if (!getSetting('blogs')) {
    setSetting('blogs', {
      eyebrow: 'TECHNICAL INSIGHTS & ENGINEERING NOTES',
      heading: 'Compressed Air System Guides & Articles',
      subheading: 'Technical guides on screw compressors, air dryers, storage piping, and OEM spare parts.',
      articles: [
        {
          id: 'blog-vfd-fixed',
          tag: 'Compressors',
          categoryId: 'compressors',
          readTime: '3 min read',
          title: 'Choosing Between VFD & Fixed Speed Screw Compressors (5HP to 200HP)',
          summary:
            'Match Variable Frequency Drive compressors to fluctuating multi-shift loads or deploy Fixed Speed units where plant demand stays steady.',
          body: 'SERAC Air India Pvt. Ltd. offers both VFD and Fixed Speed rotary screw air compressors from 5HP to 200HP. When demand fluctuates, a VFD drive adjusts motor RPM continuously to match plant usage.',
        },
        {
          id: 'blog-dryers',
          tag: 'Air Dryers',
          categoryId: 'dryers',
          readTime: '4 min read',
          title: 'Refrigerated (5–5000 CFM) vs. Heatless (5–1000 CFM) Air Dryers',
          summary:
            'Control moisture condensation inside pipelines by matching cooling-based or twin-tower desiccant drying to your plant process.',
          body: 'Refrigerated Type Air Dryers (5 to 5000 CFM) chill incoming compressed air so moisture discharges cleanly. Heatless twin-tower desiccant dryers (5 to 1000 CFM) deliver very low moisture levels.',
        },
        {
          id: 'blog-spares',
          tag: 'Maintenance',
          categoryId: 'maintenance',
          readTime: '4 min read',
          title: 'Essential Screw Compressor Spare Parts & Thermal Health',
          summary:
            'Timely replacement of oil filters, air filters, separators, coolers, and control valves prevents unscheduled downtime.',
          body: 'Keep intake air filters, oil filters, separators, thermostatic valves, hoses, coolers, and controllers maintained on schedule using genuine spare parts and dedicated SERAC compressor oils.',
        },
      ],
    });
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  seedDatabase();
  console.log('[seed] Next.js SQLite database seeded.');
}
