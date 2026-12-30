import _heroMachineryImg from '../assets/hero/hero-machinery.png';
import _machineForegroundImg from '../assets/hero/machine-foreground.png';
import _accDrainImg from '../assets/products/acc-drain.png';
import _airDryersImg from '../assets/products/air-dryers.png';
import _airStoragePipingImg from '../assets/products/air-storage-piping.png';
import _screwCompressorsImg from '../assets/products/screw-compressors.png';
import _spareCoolerImg from '../assets/products/spare-cooler.png';


const _url = (img) => (typeof img === 'string' ? img : img?.src || '');
const heroMachineryImg = _url(_heroMachineryImg);
const machineForegroundImg = _url(_machineForegroundImg);
const accDrainImg = _url(_accDrainImg);
const airDryersImg = _url(_airDryersImg);
const airStoragePipingImg = _url(_airStoragePipingImg);
const screwCompressorsImg = _url(_screwCompressorsImg);
const spareCoolerImg = _url(_spareCoolerImg);

/**
 * Rich editorial data for Technical Insights (/blogs & Home BlogsPreviewSection).
 * Grounded strictly in SERAC AIR INDIA PVT. LTD. brochure specifications and engineering basics.
 */
export const blogsData = {
  eyebrow: 'TECHNICAL INSIGHTS & ENGINEERING NOTES',
  heading: 'Compressed Air System Guides & Articles',
  subheading:
    'Technical guides on screw compressors, air dryers, storage piping, and OEM spare parts.',
  bannerImage: {
    src: heroMachineryImg,
    alt: 'SERAC AIR INDIA rotary screw compressor machinery',
    width: 1248,
    height: 832,
  },
  homeHeading: 'Latest Technical Guides & Field Notes',
  homeSubheading:
    'Explore practical engineering articles built around real factory compressed air systems, selection trade-offs, and preventive spare-part care.',
  viewAllLabel: 'Explore All Guides',
  viewAllHref: '/blogs',
  categories: [
    { id: 'all', label: 'All Guides' },
    { id: 'compressors', label: 'Compressors' },
    { id: 'dryers', label: 'Air Dryers' },
    { id: 'distribution', label: 'Storage & Piping' },
    { id: 'maintenance', label: 'Spares & Maintenance' },
  ],
  articles: [
    {
      id: 'blog-vfd-fixed',
      featured: true,
      code: '01',
      categoryId: 'compressors',
      tag: 'Compressors',
      readTime: '3 min read',
      title: 'Choosing Between VFD & Fixed Speed Screw Compressors (5HP to 200HP)',
      summary:
        'Match Variable Frequency Drive compressors to fluctuating multi-shift loads or deploy Fixed Speed units where plant demand stays steady.',
      image: {
        src: screwCompressorsImg,
        alt: 'SERAC AIR INDIA VFD and Fixed Speed Screw Air Compressors',
        width: 1344,
        height: 756,
      },
      paragraphs: [
        'Selecting between a VFD (Variable Frequency Drive) screw compressor and a Fixed Speed screw compressor starts with auditing how air consumption behaves across an operating shift. Many manufacturing plants experience peaks during CNC clamping or pneumatic pressing and low demand between changeovers.',
        'SERAC Air India Pvt. Ltd. offers both VFD and Fixed Speed rotary screw air compressors from 5HP to 200HP. When demand fluctuates, a VFD drive adjusts motor RPM continuously so compressor output tracks plant usage instead of cycling between loaded and unloaded idle draw.',
        'Conversely, facilities running near full rated flow on steady continuous lines benefit from Fixed Speed screw compressors paired with properly sized vertical air receiver tanks.',
      ],
      takeaways: [
        'Audit full-shift demand variation before locking compressor HP (5HP to 200HP).',
        'Use VFD Screw Air Compressors when air demand fluctuates across tools and shifts.',
        'Pair base-load continuous lines with Fixed Speed units for reliable constant duty.',
        'Integrate PLC Controllers to monitor pressure bands, load hours, and maintenance alerts.',
      ],
      recommendedProducts: [
        'VFD Screw Air Compressor (5HP to 200HP)',
        'Fixed Speed Screw Air Compressor (5HP to 200HP)',
      ],
      enquiryProduct: 'VFD Screw Air Compressor (5HP to 200HP)',
    },
    {
      id: 'blog-oil-free',
      featured: false,
      code: '02',
      categoryId: 'compressors',
      tag: 'Clean Air',
      readTime: '3 min read',
      title: 'Where Oil-Free Screw Compressors (3HP to 60HP) Protect Product Purity',
      summary:
        'Why pharmaceutical, food, and precision finishing plants specify oil-free compression stages over standard lubricated air lines.',
      image: {
        src: machineForegroundImg,
        alt: 'SERAC AIR INDIA Oil-Free Screw Air Compressor system',
        width: 1280,
        height: 960,
      },
      paragraphs: [
        'In hygiene-sensitive operations and precision pneumatic instrumentation, even trace amounts of oil aerosol inside compressed air pipelines can contaminate batches, spoil surface coatings, or foul delicate control valves.',
        'SERAC AIR INDIA produces Oil-Free Screw Air Compressors ranging from 3HP to 60HP specifically for applications demanding clean, oil-free compressed air delivery without sacrificing steady industrial pressure.',
        'Combining an oil-free compression unit with stainless steel (SS) vertical receiver tanks and clean PPR pipelines helps preserve downstream purity across the entire plant loop.',
      ],
      takeaways: [
        'Available from 3HP to 60HP for compact cleanrooms and process lines.',
        'Eliminates oil carryover risk in pharmaceutical, food, and beverage operations.',
        'Pairs cleanly with Stainless Steel (SS) vertical receiver tanks and PPR piping.',
      ],
      recommendedProducts: [
        'Oil-Free Screw Air Compressors (3HP to 60HP)',
        'Vertical Receiver Tanks (MS & SS)',
      ],
      enquiryProduct: 'Oil-Free Screw Air Compressors (3HP to 60HP)',
    },
    {
      id: 'blog-dryers',
      featured: false,
      code: '03',
      categoryId: 'dryers',
      tag: 'Air Dryers',
      readTime: '4 min read',
      title: 'Refrigerated (5–5000 CFM) vs. Heatless (5–1000 CFM) Air Dryers',
      summary:
        'Control moisture condensation inside pipelines by matching cooling-based or twin-tower desiccant drying to your plant process.',
      image: {
        src: airDryersImg,
        alt: 'SERAC AIR INDIA Refrigerated Type and Heatless Type Air Dryers',
        width: 1344,
        height: 756,
      },
      paragraphs: [
        'Ambient plant air carries water vapor. Once compressed and cooled inside distribution pipes, moisture condenses into liquid water that corrodes actuators, washes out pneumatic cylinder lubrication, and disrupts precision instruments.',
        'Refrigerated Type Air Dryers (5 CFM to 5000 CFM) chill incoming compressed air so moisture condenses inside the dryer and discharges cleanly through automatic drain valves, making them ideal for general manufacturing plants.',
        'When processes or exposed lines require very low moisture levels, Heatless Type twin-tower desiccant dryers (5 CFM to 1000 CFM) adsorb residual water vapor reliably.',
      ],
      takeaways: [
        'Use Refrigerated Dryers (5 to 5000 CFM) for standard plant-wide moisture control.',
        'Choose Heatless Desiccant Dryers (5 to 1000 CFM) for moisture-critical utilities.',
        'Check dryer CFM capacity alongside intake air temperature and working pressure.',
      ],
      recommendedProducts: [
        'Refrigerated Type Air Dryer (5 CFM to 5000 CFM)',
        'Heatless Type Air Dryer (5 CFM to 1000 CFM)',
      ],
      enquiryProduct: 'Refrigerated Type Air Dryer (5 CFM to 5000 CFM)',
    },
    {
      id: 'blog-storage',
      featured: false,
      code: '04',
      categoryId: 'distribution',
      tag: 'Storage & Piping',
      readTime: '3 min read',
      title: 'Vertical Receiver Tanks (MS & SS) & PPR Air Pipe Line Layout',
      summary:
        'Buffer peak factory air demand and cut header pressure drops using matched MS/SS receivers and leak-free PPR pipelines.',
      image: {
        src: airStoragePipingImg,
        alt: 'SERAC AIR INDIA Vertical Air Receiver Tanks and PPR Air Pipeline Systems',
        width: 1152,
        height: 864,
      },
      paragraphs: [
        'An undersized air storage receiver forces compressors into frequent load/unload cycling, raising power consumption and thermal wear. A properly matched vertical air receiver tank absorbs brief demand surges and lets warm moisture condense before reaching dryers.',
        'SERAC AIR INDIA supplies Vertical Receiver Tanks in both Mild Steel (MS) and Stainless Steel (SS), fitted with pressure gauge meters, safety valves, and auto-drain valves.',
        'Pairing receivers with PPR Air Pipeline Systems creates smooth internal bores that resist corrosion and minimize pressure drop between the compressor room and distant workstations.',
      ],
      takeaways: [
        'Vertical MS & SS tanks save compressor room floor space while buffering surges.',
        'Corrosion-free PPR piping preserves air quality and lowers header pressure loss.',
        'Install an Auto-Drain Valve at the tank bottom to purge accumulated condensate.',
      ],
      recommendedProducts: [
        'Vertical Receiver Tanks (MS & SS)',
        'PPR Air Pipeline Systems',
      ],
      enquiryProduct: 'Vertical Receiver Tanks (MS & SS)',
    },
    {
      id: 'blog-spares',
      featured: false,
      code: '05',
      categoryId: 'maintenance',
      tag: 'Maintenance',
      readTime: '4 min read',
      title: 'Essential Screw Compressor Spare Parts & Thermal Health',
      summary:
        'How timely replacement of oil, air filters, air-oil separators, combi-coolers, and control valves prevents unscheduled downtime.',
      image: {
        src: spareCoolerImg,
        alt: 'SERAC AIR INDIA Screw Compressor Combi-cooler heat exchanger',
        width: 800,
        height: 600,
      },
      paragraphs: [
        'Rotary screw compressors run reliably for long industrial shifts when lubrication, intake air filtration, and cooling circuits stay clean. A clogged air filter chokes suction pressure, while saturated air-oil separators increase internal differential pressure and oil carryover.',
        'Inspecting key assemblies—such as the Combi-cooler fins, Unloader Valve, MPV Valve, VFD Drive cooling fans, and PLC controller sensors—helps catch heat or pressure drift early.',
        'Keeping genuine SERAC spare parts and dedicated compressor oil on hand ensures exact OEM compatibility and preserves the core helical screw element.',
      ],
      takeaways: [
        'Inspect Air Filters, Oil Filters, and Air-Oil Separators on schedule.',
        'Keep Combi-cooler heat exchanger cores clean to avoid high-temperature trips.',
        'Check Unloader Valve and MPV Valve action for smooth load/unload transitions.',
        'Use genuine OEM spare parts and dedicated compressor oil to protect screw rotors.',
      ],
      recommendedProducts: [
        'Screw Compressor Spare Parts',
        'Accessories & Compressor Oil',
      ],
      enquiryProduct: 'Screw Compressor Spare Parts',
    },
    {
      id: 'blog-condensate-safety',
      featured: false,
      code: '06',
      categoryId: 'maintenance',
      tag: 'Accessories',
      readTime: '2 min read',
      title: 'Auto-Drain Valves, Gauges & Safety Valves: Small Parts, Big Protection',
      summary:
        'Why reliable condensate draining, accurate pressure indication, and relief valve checks are mandatory for every plant air system.',
      image: {
        src: accDrainImg,
        alt: 'SERAC AIR INDIA Auto-Drain Valve accessory',
        width: 800,
        height: 600,
      },
      paragraphs: [
        'Supporting accessories often get overlooked until condensed water backs up into air tools or a receiver pressure reading drifts. Manually draining receiver tanks every shift is easy to miss during busy production runs.',
        'Fitting a dedicated Auto-Drain Valve discharges condensate automatically without wasting compressed air, keeping dryers and receivers working at rated capacity.',
        'Routine visual checks on Gauge Meters and Safety Valve Screws also ensure operators read accurate header pressure and that overpressure relief remains dependable.',
      ],
      takeaways: [
        'Automate condensate removal on receiver tanks and dryers with Auto-Drain Valves.',
        'Verify Gauge Meters regularly for accurate line pressure visibility.',
        'Maintain properly rated Safety Valve Screws across all air storage vessels.',
      ],
      recommendedProducts: ['Accessories & Compressor Oil'],
      enquiryProduct: 'Accessories & Compressor Oil',
    },
  ],
};
