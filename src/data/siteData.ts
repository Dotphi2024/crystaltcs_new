export interface HeroSlide {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  image: string;
  href: string;
}

export interface ProductFamily {
  id: string;
  name: string;
  shortDesc: string;
  image: string;
  href: string;
  items: { name: string; slug: string; desc: string }[];
}

export interface CapabilityItem {
  id: string;
  title: string;
  description: string;
  image: string;
  href: string;
  highlights: string[];
}

export interface IndustryItem {
  name: string;
  slug: string;
  summary: string;
}

export interface ClientLogo {
  name: string;
  image: string;
}

export interface BlogArticle {
  title: string;
  category: string;
  image: string;
  href: string;
  excerpt: string;
}

export interface TimelineStep {
  year: string;
  title: string;
  description: string;
}

export const COMPANY_INFO = {
  name: "Crystal TCS Pvt. Ltd.",
  shortName: "Crystal TCS",
  tagline: "A Beacon of Excellence in Industrial Solutions",
  description:
    "We Crystal TCS, are one of the leading suppliers of Ejector Systems, Ejector Technology & Spray Nozzles. Our products cater to multiple applications across various sectors in the industrial world.",
  extendedDescription:
    "At Crystal TCS, we don't just provide products; we deliver tailored solutions backed by a team of experts dedicated to ensuring optimal performance and customer satisfaction. Our journey is defined by a relentless pursuit of excellence, driving us to continually refine and enhance our offerings to meet the evolving needs of the industrial landscape.",
  quote:
    "A brand for a company is like a reputation for a person. You earn reputation by trying to do hard things well.",
  phone: "(+91) 253 2941600",
  phoneHref: "tel:+912532941600",
  email: "info@crystaltcs.com",
  emailHref: "mailto:info@crystaltcs.com",
  officeHours: "Monday - Saturday: 09:00 AM - 9:00 PM",
  address:
    "3752/Q5, K-Villa, Takli Road, Agra Road Corner, Nashik - 422011, Maharashtra, India",
  social: {
    facebook: "https://www.facebook.com/crystaltcspvtltd/",
    linkedin: "https://www.linkedin.com/company/crystal-tcs-pvt-ltd/about/",
  },
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "shipbuilding",
    badge: "Marine & Shipbuilding",
    title: "Eductors for the Shipbuilding Industry",
    subtitle:
      "High-reliability ballast and bilge eductors engineered for stripping, priming, and continuous marine operations.",
    image: "/assets/images/banner/main-banner-2.jpg",
    href: "/products#ejectors",
  },
  {
    id: "wastewater",
    badge: "Water & Effluent Treatment",
    title: "Ejector Solutions for Waste Water Treatment",
    subtitle:
      "Precision liquid-jet gas compressors and aeration ejectors for ozonation, chlorination, and effluent treatment plants.",
    image: "/assets/images/banner/main-banner-3.jpg",
    href: "/products#ejectors",
  },
  {
    id: "flare-gas",
    badge: "Oil, Gas & Petrochemical",
    title: "Gas Ejectors for Flare Gas Recovery",
    subtitle:
      "Zero-moving-part flare recovery ejectors designed to capture waste gases and boost process efficiency safely.",
    image: "/assets/images/banner/main-banner-4.jpg",
    href: "/products#ejectors",
  },
  {
    id: "jet-mixers",
    badge: "Tank Agitation & Blending",
    title: "Jet Mixers for Tank Mixing & Agitation",
    subtitle:
      "Maintenance-free tank mixing nozzles engineered for homogeneous blending of crude oil, chemicals, and process fluids.",
    image: "/assets/images/banner/main-banner-5.jpg",
    href: "/products#jet-mixers",
  },
  {
    id: "loop-reactors",
    badge: "Chemical Process Engineering",
    title: "Loop Reactors for Gas-Liquid Reactions",
    subtitle:
      "Venturi loop reactors delivering superior mass transfer rates for hydrogenation, oxidation, and chlorination.",
    image: "/assets/images/banner/main-banner-6.jpg",
    href: "/products#loop-reactors",
  },
  {
    id: "priming",
    badge: "Pump Systems",
    title: "Priming Solutions for Centrifugal Pumps",
    subtitle:
      "Fast, reliable priming ejectors for centrifugal, ballast, dewatering, and MBR pumps across demanding plants.",
    image: "/assets/images/banner/main-banner-7.jpg",
    href: "/products#ejectors",
  },
  {
    id: "spray-nozzles",
    badge: "Precision Spray Technology",
    title: "Spray Nozzles for Diverse Industrial Applications",
    subtitle:
      "Full cone and straight jet spray nozzles manufactured with strict internal geometry control for uniform performance.",
    image: "/assets/images/banner/Spray-Nozzles-for-Diverse-Industrial-Applications.png",
    href: "/products#spray-nozzles",
  },
];

export const IMPACT_STATS = [
  { value: "5", label: "Continents", sub: "Global Operational Footprint" },
  { value: "20+", label: "Countries", sub: "Active Installations" },
  { value: "60+", label: "Regular Clients", sub: "Industrial Partners" },
  { value: "500+", label: "Ejectors", sub: "Operating Satisfactorily" },
];

export const JOURNEY_TIMELINE: TimelineStep[] = [
  {
    year: "2012",
    title: "Foundation & Global Representation",
    description:
      "Incorporated in 2012 as an Engineering Design & Marketing consultancy in the Capital Equipment Industry, representing esteemed German & Italian manufacturers across India, the Middle East, and Eastern Europe.",
  },
  {
    year: "2014",
    title: "Foray into Ejector Technology",
    description:
      "Began dedicated R&D and first-principles engineering development of Ejector Technology and custom Ejector Systems.",
  },
  {
    year: "2016",
    title: "Commercial Ejector Operations",
    description:
      "Launched full-scale commercial operations supplying Ejectors and Ejector Systems to process industries worldwide.",
  },
  {
    year: "2019",
    title: "Spray Nozzle Engineering",
    description:
      "Expanded R&D into Spray Nozzles technology, developing precision internal geometries for industrial spray systems.",
  },
  {
    year: "2021",
    title: "Commercial Spray Nozzles",
    description:
      "Commenced commercial supply of Full Cone and Straight Jet Spray Nozzles, establishing Crystal TCS as a complete fluid-handling partner.",
  },
];

export const PRODUCT_FAMILIES: ProductFamily[] = [
  {
    id: "ejectors",
    name: "Ejectors",
    shortDesc:
      "Custom-engineered vacuum, gas, liquid, slurry, and dosing ejectors built from first principles for zero-maintenance reliability.",
    image: "/assets/images/Ejectors.jpg",
    href: "/products#ejectors",
    items: [
      { name: "Air Ejector", slug: "air-ejector", desc: "For gas, vapour & fumes venting and process vacuum." },
      { name: "Atmospheric Air Ejector / Liquid Ring Pump Ejector", slug: "atmospheric-air-ejector", desc: "Boosts liquid ring vacuum pump capacity and condenser vacuum." },
      { name: "Ballast / Bilge Eductor", slug: "ballast-eductor", desc: "Stripping ballast tanks, crude oil tanks, and bilge areas." },
      { name: "Dilution Ejectors", slug: "dilution-ejector", desc: "Inline chemical dilution with uniform mixing." },
      { name: "Dosing Ejectors", slug: "dosing-ejectors", desc: "Accurate chemical dosing without mechanical dosing pumps." },
      { name: "Flare Recovery Ejectors", slug: "flare-recovery-ejectors", desc: "Recovers flare gas to reduce emissions and energy loss." },
      { name: "Gas Ejector", slug: "gas-ejectors", desc: "Gas compression, vapor recovery, and flare gas handling." },
      { name: "Hopper Ejector", slug: "hopper-ejectors", desc: "Powder & activated carbon (PAC) conveying and dosing." },
      { name: "Liquid Eductor", slug: "liquid-eductors", desc: "Process vacuum, reactor evacuation, and condenser evacuation." },
      { name: "Liquid Jet Gas Compressor", slug: "liquid-jet-compressor", desc: "Aeration, ozonation, chlorination, and gas micro-bubbling." },
      { name: "Liquid Jet Vacuum Ejector", slug: "liquid-jet-vacuum-ejector", desc: "Liquid degassing and deep process vacuum generation." },
      { name: "Priming Ejectors", slug: "pump-priming-ejectors", desc: "Rapid priming of centrifugal, ballast, MBR, and dewatering pumps." },
      { name: "Sampling Ejectors", slug: "sampling-ejector", desc: "Safe liquid reactor and gas stream sampling." },
      { name: "Sludge Ejector", slug: "sludge-ejectors", desc: "Heavy-duty pumping of mud, oil sludge, and wastewater sludge." },
      { name: "Slurry Ejector", slug: "slurry-ejectors", desc: "Abrasion-resistant transport of lime, sand, and coal ash slurries." },
    ],
  },
  {
    id: "jet-mixers",
    name: "Jet Mixers / Tank Mixing Nozzles",
    shortDesc:
      "High-momentum eductor mixing nozzles that agitate and homogenize large storage tanks without moving parts inside the vessel.",
    image: "/assets/images/Jet-Mixers-h.jpg",
    href: "/products#jet-mixers",
    items: [
      {
        name: "Jet Mixers / Tank Mixing Nozzles",
        slug: "jet-mixers",
        desc: "Ideal for mixing & agitation of crude oil storage tanks, chemical blending, and preventing sludge settling.",
      },
    ],
  },
  {
    id: "loop-reactors",
    name: "Loop Reactors",
    shortDesc:
      "Venturi-based gas-liquid reactors engineered for intense mass transfer, rapid reaction kinetics, and safe exothermic control.",
    image: "/assets/images/Loop-Reactors.jpg",
    href: "/products#loop-reactors",
    items: [
      {
        name: "Venturi Loop Reactors",
        slug: "venturi-loop-reactors",
        desc: "High-efficiency gas-liquid contactors for hydrogenation, oxidation, chlorination, and amination.",
      },
    ],
  },
  {
    id: "spray-nozzles",
    name: "Spray Nozzles",
    shortDesc:
      "Precision-machined spray nozzles designed for controlled droplet size, uniform coverage, and long service life.",
    image: "/assets/images/Spray-Nozzles.jpg",
    href: "/products#spray-nozzles",
    items: [
      {
        name: "Full Cone Spray Nozzle",
        slug: "full-cone-spray",
        desc: "Uniform circular spray distribution for gas scrubbing, cooling, and chemical washing.",
      },
      {
        name: "Straight Jet Nozzle",
        slug: "straight-jet-nozzle",
        desc: "Concentrated high-impact solid stream for heavy-duty cleaning and descaling.",
      },
    ],
  },
  {
    id: "venturi-meters",
    name: "Venturi-Meters",
    shortDesc:
      "Low-pressure-loss differential flow measurement devices engineered to international standards for demanding process lines.",
    image: "/assets/images/Venturi-Meters-h.jpg",
    href: "/products#venturi-meters",
    items: [
      {
        name: "Venturi-Meters",
        slug: "venturi-meters",
        desc: "Accurate flow measurement for liquids, gases, and steam with minimal permanent pressure drop.",
      },
    ],
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    id: "technology",
    title: "Technology",
    description:
      "Technology is the core of our Ejector and Spray Nozzles portfolio. We, at Crystal TCS have adopted an approach to develop technology from the basic first principles.",
    image: "/assets/images/Loop-Reactors-tham.jpg",
    href: "/capabilities#technology",
    highlights: [
      "First-principles fluid dynamics & thermodynamic modeling",
      "Custom sizing for exact process pressure, flow & vacuum curves",
      "CFD-informed internal nozzle & diffuser geometry",
    ],
  },
  {
    id: "manufacturing",
    title: "Manufacturing",
    description:
      "Ejector Technology and Spray Technology rely on the internal construction and geometry for its performance. All Ejector & Spray internals are manufactured in-house to keep strict control over functional performance.",
    image: "/assets/images/nozzles.jpg",
    href: "/capabilities#manufacturing",
    highlights: [
      "In-house precision machining of all critical internals",
      "Balanced vendor network adhering to global manufacturing policies",
      "Dedicated assembly & dimensional inspection facilities",
    ],
  },
  {
    id: "quality",
    title: "Quality & Certifications",
    description:
      "Our Quality policy and apparatus is certified to ISO 9001 Quality Management System and the certification is audited and renewed every year.",
    image: "/assets/images/quality-hd.jpg",
    href: "/capabilities#quality",
    highlights: [
      "ISO 9001 certified Quality Management System",
      "Annual third-party surveillance audits & renewals",
      "Hydrostatic, dimensional & functional performance testing",
    ],
  },
];

export const INDUSTRIES: IndustryItem[] = [
  {
    name: "Chemical Industry",
    slug: "chemical",
    summary: "Vacuum ejectors, venturi loop reactors, dosing & dilution systems for corrosive and specialty chemical plants.",
  },
  {
    name: "Infrastructure",
    slug: "infrastructure",
    summary: "Dewatering priming ejectors, slurry transport, and fluid handling systems for large-scale civil projects.",
  },
  {
    name: "Mining",
    slug: "mining",
    summary: "Abrasion-resistant slurry ejectors and eductors for mineral processing, sand, and coal ash transport.",
  },
  {
    name: "Oil and Gas Exploration",
    slug: "oil-and-gas",
    summary: "Flare gas recovery ejectors, wellhead gas compressors, and crude tank jet mixers.",
  },
  {
    name: "Oil and Gas Refining",
    slug: "oil-and-gas-refining",
    summary: "Vacuum distillation ejectors, vapor recovery units, and desalter/tank agitation nozzles.",
  },
  {
    name: "Pharmaceutical",
    slug: "pharmaceutical-industry",
    summary: "Clean-process liquid jet vacuum ejectors, reactor evacuation, and precision sampling systems.",
  },
  {
    name: "Power Generation",
    slug: "power-generation",
    summary: "Condenser vacuum air ejectors, ash handling slurry ejectors, and cooling spray nozzles.",
  },
  {
    name: "Shipbuilding",
    slug: "marine-and-ship-building",
    summary: "Ballast & bilge stripping eductors, fresh water generator eductors, and pump priming systems.",
  },
  {
    name: "Utilities",
    slug: "utilities",
    summary: "Venturi flow meters, steam/air ejectors, and plant-wide process vacuum & mixing utilities.",
  },
  {
    name: "Water Treatment",
    slug: "water-treatment",
    summary: "Liquid-jet gas compressors for aeration, ozonation, chlorination, and PAC hopper dosing.",
  },
];

export const CLIENT_LOGOS: ClientLogo[] = [
  { name: "NTPC", image: "/assets/images/NTPC.jpg" },
  { name: "NPCIL", image: "/assets/images/NPCIL.jpg" },
  { name: "IOCL", image: "/assets/images/IOCL.jpg" },
  { name: "HPCL", image: "/assets/images/hpcl.jpg" },
  { name: "Cairn", image: "/assets/images/cairn.jpg" },
  { name: "ADNOC", image: "/assets/images/adnoc.jpg" },
  { name: "Thermax", image: "/assets/images/thermax.jpg" },
  { name: "L&T Construction", image: "/assets/images/LT construction.jpg" },
  { name: "BARC", image: "/assets/images/barc.jpg" },
  { name: "IIT Madras", image: "/assets/images/IITM.jpg" },
  { name: "Edwards", image: "/assets/images/Edwards.jpg" },
  { name: "Wilo", image: "/assets/images/wilo.jpg" },
  { name: "Aquatech", image: "/assets/images/aquatech.jpg" },
  { name: "KBL", image: "/assets/images/KBL.jpg" },
  { name: "Sembcorp", image: "/assets/images/sembcorp.jpg" },
  { name: "Sadara", image: "/assets/images/Sadara.jpg" },
  { name: "Wetico", image: "/assets/images/wetico.jpg" },
  { name: "Varisco", image: "/assets/images/Varisco.jpg" },
  { name: "Garden Reach Shipbuilders", image: "/assets/images/garden reach shipbuilders.jpg" },
  { name: "Chemfab Alkalis", image: "/assets/images/chemfab alkali.jpg" },
  { name: "Kutch Chemical", image: "/assets/images/Kutch Chemical.jpg" },
  { name: "Algoma", image: "/assets/images/algoma.jpg" },
  { name: "ATAL", image: "/assets/images/ATAL.jpg" },
  { name: "Target", image: "/assets/images/target.jpg" },
  { name: "Future Horizons", image: "/assets/images/future horizons.jpg" },
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    title: "Air Ejectors for Gas, Vapour & Fumes Venting",
    category: "Air Ejectors",
    image: "/assets/images/blog/blog-1.jpg",
    href: "https://www.crystaltcs.com/blog/2024/02/23/air-ejectors-for-gas-vapour-fumes-venting/",
    excerpt: "How motive air ejectors safely extract hazardous vapours and process fumes without rotating seals.",
  },
  {
    title: "Air Ejectors for Process Vacuum",
    category: "Process Vacuum",
    image: "/assets/images/blog/blog-2.jpg",
    href: "https://www.crystaltcs.com/blog/2024/02/23/air-ejectors-for-process-vacuum/",
    excerpt: "Achieving reliable vacuum levels in chemical and industrial reactors using compact air-driven ejectors.",
  },
  {
    title: "Bilge Eductors for Stripping Bilge Area",
    category: "Marine & Shipbuilding",
    image: "/assets/images/blog/blog-3.jpg",
    href: "https://www.crystaltcs.com/blog/2024/02/23/bilge-eductors-for-stripping-bilge-area/",
    excerpt: "Why marine vessels rely on self-priming, clog-resistant bilge eductors for continuous stripping.",
  },
  {
    title: "Gas Ejectors for Flare Recovery",
    category: "Oil & Gas",
    image: "/assets/images/blog/blog-5.jpg",
    href: "https://www.crystaltcs.com/blog/2024/02/23/gas-ejectors-for-flare-recovery/",
    excerpt: "Capturing low-pressure flare gases and boosting them back into fuel gas headers with zero moving parts.",
  },
  {
    title: "Jet Mixers for Mixing & Agitation of Crude Oil Storage Tanks",
    category: "Tank Mixing",
    image: "/assets/images/blog/blog-6.jpg",
    href: "https://www.crystaltcs.com/blog/2024/02/24/jet-mixers-for-mixing-agitation-of-crude-oil-storage-tanks/",
    excerpt: "Preventing BS&W sludge accumulation and maintaining uniform crude oil homogeneity in large storage tanks.",
  },
  {
    title: "Liquid Jet Gas Compressors for Aeration of Wastewater",
    category: "Water Treatment",
    image: "/assets/images/blog/blog-7.jpg",
    href: "https://www.crystaltcs.com/blog/2024/02/24/liquid-jet-gas-compressors-for-aeration-of-wastewater/",
    excerpt: "High oxygen transfer efficiency and fine bubble dispersion for industrial effluent treatment plants.",
  },
];
