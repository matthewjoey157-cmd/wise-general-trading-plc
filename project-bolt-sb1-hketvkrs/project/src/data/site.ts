export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Operations & Highlights', href: '/operations' },
  { label: 'Products', href: '/products' },
  { label: 'Projects & Gallery', href: '/gallery' },
  { label: 'Contact Us', href: '/contact' },
] as const;

export const SITE_URL = 'https://wisegeneraltrading.com';

export const COMPANY = {
  name: 'Wise General Trading PLC',
  tagline: 'Connecting Ethiopian Industry with Global Markets',
  shortTagline:
    'A diversified import, export, and industrial material supply company based in Addis Ababa, Ethiopia — connecting industrial requirements with global markets.',
  hours: 'Mon–Fri 8:30 AM – 5:30 PM | Sat 8:30 AM – 12:30 PM | Sun Closed',
} as const;

export interface Branch {
  key: string;
  name: string;
  label: string;
  address: string;
  poBox: string;
  phone: string;
  mobile: string;
  email: string;
  email2: string;
  mapLat: number;
  mapLon: number;
  zoom: number;
}

// Placeholder contact details from the company profile — labelled as unverified pending confirmation.
export const BRANCHES: Branch[] = [
  {
    key: 'addis',
    name: 'Addis Ababa Head Office',
    label: 'Head Office',
    address: 'Bole Sub-City, Woreda 03, Bole Road, Near Edna Mall, 4th Floor, Office 402, Addis Ababa, Ethiopia',
    poBox: 'P.O. Box 12450',
    phone: '+251 11 662 0000',
    mobile: '+251 91 100 0000',
    email: 'info@ethiotradingplc.com',
    email2: 'sales@ethiotradingplc.com',
    mapLat: 8.996355,
    mapLon: 38.78736,
    zoom: 16,
  },
  {
    key: 'adama',
    name: 'Adama Regional Branch',
    label: 'Industrial & Distribution Hub',
    address: 'Geda Sub-City, Kebele 04, Main Highway, Industrial & Distribution Hub, Ground Floor, Adama, Oromia, Ethiopia',
    poBox: 'P.O. Box 2180',
    phone: '+251 22 111 0000',
    mobile: '+251 91 200 0000',
    email: 'adama@ethiotradingplc.com',
    email2: 'support@ethiotradingplc.com',
    mapLat: 8.55,
    mapLon: 39.27,
    zoom: 14,
  },
];

export function mapEmbedSrc(b: Branch): string {
  const d = 0.012 * (18 - b.zoom);
  return `https://www.openstreetmap.org/export/embed.html?bbox=${b.mapLon - d}%2C${b.mapLat - d / 2}%2C${
    b.mapLon + d
  }%2C${b.mapLat + d / 2}&layer=mapnik&marker=${b.mapLat}%2C${b.mapLon}`;
}

export function mapLink(b: Branch): string {
  return `https://www.openstreetmap.org/?mlat=${b.mapLat}&mlon=${b.mapLon}#map=${b.zoom}/${b.mapLat}/${b.mapLon}`;
}

export const INQUIRY_TYPES = [
  'Paper Inputs',
  'Industrial Raw Materials',
  'Mineral Exports',
  'Coffee Export',
  'General Inquiry',
] as const;

export const SERVICE_TYPES = [
  'Paper Inputs',
  'Industrial Raw Materials',
  'Mineral Exports',
  'Coffee Export',
  'Freight & Logistics',
  'Other',
] as const;

export const INCOTERMS = ['FOB', 'CIF', 'CFR', 'EXW', 'DAP', 'DDP', 'Not sure yet'] as const;

export const IMG = {
  heroPort:
    'https://images.pexels.com/photos/1427107/pexels-photo-1427107.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1280&fit=crop',
  aboutPort:
    'https://images.pexels.com/photos/4570835/pexels-photo-4570835.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  ctaShip:
    'https://images.pexels.com/photos/9806482/pexels-photo-9806482.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  warehouseWide:
    'https://images.pexels.com/photos/4487363/pexels-photo-4487363.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  coffeeSack:
    'https://images.pexels.com/photos/29324430/pexels-photo-29324430.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  coffeeGreen:
    'https://images.pexels.com/photos/4815899/pexels-photo-4815899.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  coffeeBurlap:
    'https://images.pexels.com/photos/35994483/pexels-photo-35994483.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  coffeeScoop:
    'https://images.pexels.com/photos/29873454/pexels-photo-29873454.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  paperTubes:
    'https://images.pexels.com/photos/33036772/pexels-photo-33036772.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  paperRolls:
    'https://images.pexels.com/photos/3729179/pexels-photo-3729179.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  factory:
    'https://images.pexels.com/photos/18920790/pexels-photo-18920790.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  steelTanks:
    'https://images.pexels.com/photos/2760286/pexels-photo-2760286.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  mineSunset:
    'https://images.pexels.com/photos/8024762/pexels-photo-8024762.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  mineAerial:
    'https://images.pexels.com/photos/31721779/pexels-photo-31721779.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  quarry:
    'https://images.pexels.com/photos/17146231/pexels-photo-17146231.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  oreRocks:
    'https://images.pexels.com/photos/5139206/pexels-photo-5139206.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  shipSunset:
    'https://images.pexels.com/photos/262353/pexels-photo-262353.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  shipSea:
    'https://images.pexels.com/photos/32810636/pexels-photo-32810636.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  containersAerial:
    'https://images.pexels.com/photos/2231744/pexels-photo-2231744.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  containersBarcelona:
    'https://images.pexels.com/photos/4570835/pexels-photo-4570835.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  portAerial:
    'https://images.pexels.com/photos/24244234/pexels-photo-24244234.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  warehouseAisle:
    'https://images.pexels.com/photos/4483610/pexels-photo-4483610.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  warehouseBoxes:
    'https://images.pexels.com/photos/27111449/pexels-photo-27111449.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  handshake:
    'https://images.pexels.com/photos/33175650/pexels-photo-33175650.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
} as const;

export interface HighlightCard {
  slug: string;
  title: string;
  subtitle: string;
  image: string;
}

export const HIGHLIGHT_CARDS: HighlightCard[] = [
  {
    slug: 'paper-production-inputs',
    title: 'Paper Production Inputs',
    subtitle: 'Import & Industrial Supply',
    image: IMG.paperTubes,
  },
  {
    slug: 'industrial-raw-materials',
    title: 'Industrial Raw Materials',
    subtitle: 'Global Sourcing & Importation',
    image: IMG.factory,
  },
  {
    slug: 'mineral-export-operations',
    title: 'Mineral Export Operations',
    subtitle: 'Ethiopia to International Markets',
    image: IMG.mineSunset,
  },
  {
    slug: 'international-freight-cargo',
    title: 'International Freight & Cargo',
    subtitle: 'Cross-Border Trade Coordination',
    image: IMG.shipSunset,
  },
  {
    slug: 'commercial-supply-solutions',
    title: 'Commercial Supply Solutions',
    subtitle: 'Industrial & Manufacturing Support',
    image: IMG.paperRolls,
  },
  {
    slug: 'container-port-logistics',
    title: 'Container Port Logistics',
    subtitle: 'Import & Export Transit',
    image: IMG.containersAerial,
  },
  {
    slug: 'sourcing-inventory',
    title: 'Sourcing & Inventory',
    subtitle: 'Procurement & Quality Coordination',
    image: IMG.warehouseWide,
  },
  {
    slug: 'ethiopian-coffee-export',
    title: 'Ethiopian Coffee Export',
    subtitle: 'Connecting Ethiopian Coffee with Global Markets',
    image: IMG.coffeeSack,
  },
];

export interface OperationDetail {
  slug: string;
  title: string;
  eyebrow: string;
  summary: string;
  image: string;
  intro: string[];
  offerings: { title: string; text: string }[];
  process: { step: string; title: string; text: string }[];
  whoFor: string[];
}

export const OPERATIONS: OperationDetail[] = [
  {
    slug: 'paper-production-inputs',
    title: 'Paper Production Materials Importation',
    eyebrow: 'Import & Industrial Supply',
    summary:
      'Importation of materials and inputs required for paper manufacturing and production operations.',
    image: IMG.paperTubes,
    intro: [
      'Paper manufacturing depends on a steady flow of imported materials — pulp, recycled fiber, paper reels, and production inputs. Wise General Trading PLC engages in the importation of these materials, connecting paper manufacturing requirements with suitable international sourcing opportunities.',
      'Our focus is on reliable sourcing and international supplier coordination, so that paper producers can plan production around deliveries rather than around uncertainty. We handle the import process end to end: supplier engagement, shipping, customs documentation, and inland delivery.',
    ],
    offerings: [
      {
        title: 'Importation of Paper-Production Materials',
        text: 'Materials and inputs associated with paper manufacturing and production processes, imported to order.',
      },
      {
        title: 'Sourcing of Relevant Production Inputs',
        text: 'Identification of suitable production inputs against the manufacturer’s stated requirements.',
      },
      {
        title: 'International Supplier Coordination',
        text: 'Communication and arrangement with international suppliers on specification, volumes, and delivery.',
      },
      {
        title: 'Support for Industrial Procurement',
        text: 'Procurement support for industrial customers buying paper-production materials.',
      },
    ],
    process: [
      {
        step: '01',
        title: 'Understand Requirements',
        text: 'We identify the product and business needs — grades, volumes, and delivery timing.',
      },
      {
        step: '02',
        title: 'Source',
        text: 'We explore suitable suppliers and product sources in international markets.',
      },
      {
        step: '03',
        title: 'Coordinate',
        text: 'We facilitate communication and trade arrangements with the selected supplier.',
      },
      {
        step: '04',
        title: 'Support Supply',
        text: 'We support the import process through shipping, clearance, and delivery.',
      },
    ],
    whoFor: [
      'Paper and pulp manufacturers',
      'Carton and packaging converters',
      'Industrial procurement teams',
      'Businesses purchasing paper-production inputs',
    ],
  },
  {
    slug: 'industrial-raw-materials',
    title: 'Industrial Raw Material Importation & Supply',
    eyebrow: 'Global Sourcing & Importation',
    summary:
      'Importation and supply of raw materials supporting industrial, manufacturing, and commercial requirements.',
    image: IMG.factory,
    intro: [
      'Different business and manufacturing sectors require raw materials that are often sourced internationally. Wise General Trading PLC facilitates the importation of these industrial raw materials — sourcing and bringing relevant materials into the local market to support industrial and commercial requirements.',
      'Beyond importation, we are involved in supplying raw materials to industrial and commercial customers. Our approach emphasizes understanding each customer’s requirements and identifying suitable materials for their operations, supported by business-to-business supply coordination.',
    ],
    offerings: [
      {
        title: 'Industrial Raw Material Sourcing',
        text: 'Exploration of suitable suppliers and product sources for required materials.',
      },
      {
        title: 'International Procurement Coordination',
        text: 'Coordination of international purchasing, documentation, and trade arrangements.',
      },
      {
        title: 'Importation of Industrial Inputs',
        text: 'Management of the import process from supplier to local market entry.',
      },
      {
        title: 'Business-to-Business Supply Coordination',
        text: 'Supply arrangements connecting imported materials with industrial and commercial customers.',
      },
    ],
    process: [
      {
        step: '01',
        title: 'Understand Requirements',
        text: 'We work with the customer to define the material specification and volume needed.',
      },
      {
        step: '02',
        title: 'Source',
        text: 'We identify suitable international suppliers for the required materials.',
      },
      {
        step: '03',
        title: 'Coordinate',
        text: 'We arrange the trade, shipping, and import formalities.',
      },
      {
        step: '04',
        title: 'Support Supply',
        text: 'We support delivery to the customer’s operation and any ongoing supply needs.',
      },
    ],
    whoFor: [
      'Manufacturing businesses',
      'Industrial and commercial operators',
      'Construction materials producers',
      'Businesses needing recurring material supply',
    ],
  },
  {
    slug: 'mineral-export-operations',
    title: 'Mineral Export',
    eyebrow: 'Ethiopia to International Markets',
    summary:
      'Facilitating the export of mineral products from Ethiopia to international markets.',
    image: IMG.mineSunset,
    intro: [
      'Ethiopia holds significant mineral resources. Wise General Trading PLC engages in the export of mineral products, contributing to the movement of Ethiopian mineral resources into international markets.',
      'Our role covers export sourcing coordination and international trade facilitation — connecting mineral products with international buyers under proper documentation and internationally recognized trade terms, and building business-to-business relationships that last.',
    ],
    offerings: [
      {
        title: 'Mineral Product Export',
        text: 'Export handling of mineral products from Ethiopia to international markets.',
      },
      {
        title: 'Export Sourcing Coordination',
        text: 'Coordination of product sources, volumes, and readiness for export.',
      },
      {
        title: 'International Trade Facilitation',
        text: 'Management of export documentation, trade terms, and shipment arrangements.',
      },
      {
        title: 'Business-to-Business Relationships',
        text: 'Connecting Ethiopian suppliers with international buyers for ongoing trade.',
      },
    ],
    process: [
      {
        step: '01',
        title: 'Understand Requirements',
        text: 'We assess the mineral products, volumes available, and export readiness.',
      },
      {
        step: '02',
        title: 'Source',
        text: 'We coordinate product sources and prepare consignments for export.',
      },
      {
        step: '03',
        title: 'Coordinate',
        text: 'We arrange buyers, trade terms, and export documentation.',
      },
      {
        step: '04',
        title: 'Support Trade',
        text: 'We support the export process through shipment and delivery.',
      },
    ],
    whoFor: [
      'Mineral producers in Ethiopia',
      'International buyers of mineral products',
      'Partners exploring mineral trade ventures',
      'Businesses needing export facilitation',
    ],
  },
  {
    slug: 'international-freight-cargo',
    title: 'International Freight & Cargo',
    eyebrow: 'Cross-Border Trade Coordination',
    summary:
      'Coordination of sea, air, and land freight for import and export consignments — documentation, insurance, and tracking included.',
    image: IMG.shipSunset,
    intro: [
      'International trade stands or falls on logistics. A consignment that leaves late, arrives undocumented, or sits unclaimed at a port costs far more than the freight saving it was bought on.',
      'Wise General Trading PLC coordinates international freight and cargo movements for our own import and export operations and for clients’ consignments. We book the right mode for the cargo, prepare documentation correctly the first time, insure appropriately, and keep you informed from pickup to delivery.',
    ],
    offerings: [
      {
        title: 'Sea Freight',
        text: 'Full container and groupage (LCL) shipments through major international ports, routed for cost and transit-time balance.',
      },
      {
        title: 'Air Freight',
        text: 'Time-critical and high-value cargo moved by air, with expedited handling at both ends.',
      },
      {
        title: 'Land & Corridor Transport',
        text: 'Inland and cross-border trucking on Ethiopian trade corridors, including port-to-city movement.',
      },
      {
        title: 'Customs & Documentation',
        text: 'Bill of lading, certificates of origin, permits, and customs declarations prepared and processed correctly.',
      },
      {
        title: 'Cargo Insurance',
        text: 'Marine and transit insurance arranged to match cargo value and risk profile.',
      },
    ],
    process: [
      {
        step: '01',
        title: 'Cargo Assessment',
        text: 'We assess cargo type, volume, urgency, and destination to recommend the right routing and mode.',
      },
      {
        step: '02',
        title: 'Booking & Documentation',
        text: 'We book space with carriers and prepare all shipping and regulatory documentation.',
      },
      {
        step: '03',
        title: 'In-Transit Management',
        text: 'We track the consignment, manage handovers between carriers, and keep you updated.',
      },
      {
        step: '04',
        title: 'Delivery & Handover',
        text: 'We clear and deliver the cargo, closing out with complete documentation for your records.',
      },
    ],
    whoFor: [
      'Importers needing reliable inbound freight',
      'Exporters shipping to international buyers',
      'Businesses moving cargo on Ethiopian trade corridors',
      'Companies needing documentation and customs support',
    ],
  },
  {
    slug: 'commercial-supply-solutions',
    title: 'Commercial Supply Solutions',
    eyebrow: 'Industrial & Manufacturing Support',
    summary:
      'Ongoing commercial supply arrangements for industrial and manufacturing operations — consumables, equipment, and repeat supply.',
    image: IMG.paperRolls,
    intro: [
      'Beyond one-off shipments, factories and industrial operations need a dependable commercial partner — someone who can keep consumables flowing, source equipment and spares, and handle repeat supply without being chased.',
      'Wise General Trading PLC provides commercial supply solutions for industrial and manufacturing clients: standing supply arrangements, procurement support, and a single point of accountability for materials that keep operations running.',
    ],
    offerings: [
      {
        title: 'Standing Supply Agreements',
        text: 'Scheduled supply of recurring materials at agreed terms, reviewed against your production plan.',
      },
      {
        title: 'Equipment & Spares Sourcing',
        text: 'Machinery, equipment, and spare parts sourced internationally, including documentation and after-sales coordination.',
      },
      {
        title: 'Office & Operational Supplies',
        text: 'Commercial supplies for offices, warehouses, and operational facilities.',
      },
      {
        title: 'Tender & Bulk Quotations',
        text: 'Structured quotations for institutional, NGO, and corporate tenders requiring bulk or project supply.',
      },
      {
        title: 'Procurement Support',
        text: 'Acting as your procurement arm for categories you don’t want to manage in-house.',
      },
    ],
    process: [
      {
        step: '01',
        title: 'Needs Review',
        text: 'We review what your operation consumes, how often, and at what volumes.',
      },
      {
        step: '02',
        title: 'Supply Agreement',
        text: 'We propose a supply arrangement — items, pricing basis, cycle, and terms.',
      },
      {
        step: '03',
        title: 'Order & Delivery Cycles',
        text: 'Orders are placed, shipped, cleared, and delivered on the agreed rhythm.',
      },
      {
        step: '04',
        title: 'Review & Adjust',
        text: 'We periodically review volumes, performance, and pricing so the arrangement keeps working.',
      },
    ],
    whoFor: [
      'Manufacturing plants and factories',
      'Bottling, food, and consumer goods producers',
      'Institutions and NGOs with bulk supply needs',
      'Businesses outsourcing procurement categories',
    ],
  },
  {
    slug: 'container-port-logistics',
    title: 'Container Port Logistics',
    eyebrow: 'Import & Export Transit',
    summary:
      'Container handling, port clearance, and transit management for import and export cargo moving through Ethiopian trade gateways.',
    image: IMG.containersAerial,
    intro: [
      'As a land-linked market, Ethiopia’s trade moves through neighboring ports — Djibouti above all — and every day a container spends at the terminal is a cost. Port logistics is where punctual trade is won or lost.',
      'Wise General Trading PLC manages container port logistics for inbound and outbound cargo: terminal handling, demurrage-conscious clearance, de Stuffing and transfer, and inland haulage on the Djibouti corridor and beyond.',
    ],
    offerings: [
      {
        title: 'Terminal Handling',
        text: 'Coordination of container receipt, handling, and release at port terminals.',
      },
      {
        title: 'Port Clearance',
        text: 'Customs clearance and port formalities handled promptly to avoid demurrage and storage exposure.',
      },
      {
        title: 'De Stuffing & Transfer',
        text: 'Container de Stuffing, cargo transfer, and warehouse handover managed end to end.',
      },
      {
        title: 'Corridor Haulage',
        text: 'Inland trucking from port to Addis Ababa and regional destinations on established trade corridors.',
      },
      {
        title: 'Export Loading',
        text: 'Container loading, sealing, and port delivery for export consignments, on schedule.',
      },
    ],
    process: [
      {
        step: '01',
        title: 'Arrival Monitoring',
        text: 'We track vessel arrival and container discharge so clearance starts before costs start.',
      },
      {
        step: '02',
        title: 'Clearance & Release',
        text: 'Documentation and customs steps are completed to release the container quickly.',
      },
      {
        step: '03',
        title: 'Haulage & Transfer',
        text: 'Containers move inland on planned routing to your premises or warehouse.',
      },
      {
        step: '04',
        title: 'Confirmation',
        text: 'Delivery is confirmed and the file is closed with complete documentation.',
      },
    ],
    whoFor: [
      'Importers moving containers through Djibouti corridor',
      'Exporters loading containers for international buyers',
      'Businesses seeking to reduce port dwell time',
      'Clients needing corridor haulage coordination',
    ],
  },
  {
    slug: 'sourcing-inventory',
    title: 'Sourcing & Inventory',
    eyebrow: 'Procurement & Quality Coordination',
    summary:
      'Procurement and inventory coordination — supplier vetting, quality checks, and stock planning against your consumption.',
    image: IMG.warehouseWide,
    intro: [
      'Good sourcing is invisible: the right material, at the right quality, arrives before it’s needed, at a cost that was agreed in advance. That takes supplier relationships, quality control, and forward planning rather than last-minute buying.',
      'Wise General Trading PLC runs procurement and inventory coordination for clients who want their materials managed — from supplier vetting and order placement through quality inspection, receipt, and stock planning against consumption.',
    ],
    offerings: [
      {
        title: 'Supplier Vetting',
        text: 'Suppliers assessed for capability, reliability, and compliance before they enter your supply chain.',
      },
      {
        title: 'Quality Inspection',
        text: 'Pre-shipment and on-arrival quality checks so what was ordered is what arrives.',
      },
      {
        title: 'Order Management',
        text: 'Purchase orders, confirmations, and shipment tracking handled by our team.',
      },
      {
        title: 'Stock Planning',
        text: 'Reorder levels and shipment cycles planned against your actual consumption pattern.',
      },
      {
        title: 'Landed Cost Tracking',
        text: 'Full landed-cost visibility — product, freight, duty, and handling — for every line you buy.',
      },
    ],
    process: [
      {
        step: '01',
        title: 'Material Profiling',
        text: 'We profile the materials you use: specification, volumes, suppliers, and current pain points.',
      },
      {
        step: '02',
        title: 'Supply Setup',
        text: 'We set up vetted supply lines with agreed quality benchmarks and costs.',
      },
      {
        step: '03',
        title: 'Managed Ordering',
        text: 'Orders and shipments are managed on schedule, with quality checked at each stage.',
      },
      {
        step: '04',
        title: 'Review & Reporting',
        text: 'We report on spend, lead times, and stock levels, adjusting the plan as needed.',
      },
    ],
    whoFor: [
      'Manufacturers with recurring material needs',
      'Businesses without in-house procurement teams',
      'Companies improving supplier reliability',
      'Operations needing landed-cost clarity',
    ],
  },
  {
    slug: 'ethiopian-coffee-export',
    title: 'Ethiopian Coffee Export',
    eyebrow: 'Connecting Ethiopian Coffee with Global Markets',
    summary:
      'Export of Ethiopian coffee, connecting local coffee products with international trade opportunities.',
    image: IMG.coffeeSack,
    intro: [
      'Ethiopia is recognized for its coffee heritage and distinctive coffee products. Wise General Trading PLC participates in the export of Ethiopian coffee, connecting local coffee products with international trade opportunities.',
      'Our coffee export activity covers product sourcing and coordination, international trade facilitation, and the development of export business relationships — supporting the movement of Ethiopian coffee from origin to international buyers.',
    ],
    offerings: [
      {
        title: 'Ethiopian Coffee Export',
        text: 'Export of Ethiopian coffee products to international markets.',
      },
      {
        title: 'Product Sourcing & Coordination',
        text: 'Coordination of coffee product sources and preparation for export.',
      },
      {
        title: 'International Trade Facilitation',
        text: 'Management of export documentation, trade terms, and shipment arrangements.',
      },
      {
        title: 'Export Business Relationships',
        text: 'Building ongoing relationships between Ethiopian suppliers and international coffee buyers.',
      },
    ],
    process: [
      {
        step: '01',
        title: 'Understand Requirements',
        text: 'We review the coffee products, volumes, and destination market requirements.',
      },
      {
        step: '02',
        title: 'Source',
        text: 'We coordinate suitable coffee product sources for the order.',
      },
      {
        step: '03',
        title: 'Coordinate',
        text: 'We arrange buyers, trade terms, and export documentation.',
      },
      {
        step: '04',
        title: 'Support Export',
        text: 'We support the export process through shipment and delivery to the buyer.',
      },
    ],
    whoFor: [
      'International coffee buyers',
      'Ethiopian coffee suppliers and producers',
      'Coffee trading companies',
      'Partners exploring coffee export ventures',
    ],
  },
];

export function getOperation(slug: string): OperationDetail | undefined {
  return OPERATIONS.find((o) => o.slug === slug);
}

// Five consolidated service areas from the company profile
export interface ServiceArea {
  title: string;
  subheading: string;
  text: string;
  highlights: string[];
  image: string;
  operationSlug: string;
}

export const SERVICE_AREAS: ServiceArea[] = [
  {
    title: 'Paper Production Materials Importation',
    subheading: 'Supporting Paper Manufacturing Operations',
    text: 'We engage in the importation of materials and inputs required for paper-production operations. Our focus is on connecting paper manufacturing requirements with suitable international sourcing opportunities.',
    highlights: [
      'Importation of paper-production materials',
      'Sourcing of relevant production inputs',
      'International supplier coordination',
      'Support for industrial procurement requirements',
    ],
    image: IMG.paperRolls,
    operationSlug: 'paper-production-inputs',
  },
  {
    title: 'Industrial Raw Material Importation',
    subheading: 'Connecting Industries with Essential Materials',
    text: 'We facilitate the importation of industrial raw materials required by different business and manufacturing sectors. Our activities focus on sourcing and bringing relevant materials into the local market to support industrial and commercial requirements.',
    highlights: [
      'Industrial raw material sourcing',
      'International procurement coordination',
      'Importation of industrial inputs',
      'Supply-chain coordination',
    ],
    image: IMG.factory,
    operationSlug: 'industrial-raw-materials',
  },
  {
    title: 'Industrial Raw Material Supply',
    subheading: 'Industrial Materials for Business Operations',
    text: 'In addition to importing industrial materials, Wise General Trading PLC is involved in supplying raw materials to support the needs of industrial and commercial customers. Our approach emphasizes understanding customer requirements and identifying suitable materials for their operations.',
    highlights: [
      'Industrial material supply',
      'Product sourcing',
      'Business-to-business supply coordination',
      'Customer requirement-based procurement',
    ],
    image: IMG.warehouseAisle,
    operationSlug: 'industrial-raw-materials',
  },
  {
    title: 'Ethiopian Coffee Export',
    subheading: 'Connecting Ethiopian Coffee with Global Markets',
    text: 'Ethiopia is recognized for its coffee heritage and distinctive coffee products. Wise General Trading PLC participates in the export of Ethiopian coffee, connecting local coffee products with international trade opportunities.',
    highlights: [
      'Ethiopian coffee export',
      'Product sourcing and coordination',
      'International trade facilitation',
      'Export business relationships',
    ],
    image: IMG.coffeeGreen,
    operationSlug: 'ethiopian-coffee-export',
  },
  {
    title: 'Mineral Export',
    subheading: 'Facilitating Mineral Trade Opportunities',
    text: 'Wise General Trading PLC engages in the export of mineral products, contributing to the movement of Ethiopian mineral resources into international markets.',
    highlights: [
      'Mineral product export',
      'Export sourcing coordination',
      'International trade facilitation',
      'Business-to-business relationships',
    ],
    image: IMG.mineAerial,
    operationSlug: 'mineral-export-operations',
  },
];

// Products page — general categories only; no invented specifications, grades, or types.
export interface ProductCategory {
  title: string;
  description: string;
  image: string;
  direction: 'import' | 'export';
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    title: 'Paper Production Materials',
    description:
      'Materials and inputs associated with paper manufacturing and production processes — imported and supplied for paper producers.',
    image: IMG.paperTubes,
    direction: 'import',
  },
  {
    title: 'Industrial Raw Materials',
    description:
      'Raw materials imported and supplied for different industrial and commercial applications.',
    image: IMG.steelTanks,
    direction: 'import',
  },
  {
    title: 'Ethiopian Coffee',
    description:
      'Ethiopian coffee products intended for international trading and export opportunities.',
    image: IMG.coffeeBurlap,
    direction: 'export',
  },
  {
    title: 'Mineral Products',
    description:
      'Mineral products associated with the company’s export activities from Ethiopia.',
    image: IMG.oreRocks,
    direction: 'export',
  },
];

// Projects & Gallery — illustrative stock photography, never presented as company projects.
export type GalleryCategory = 'Paper Production Materials' | 'Industrial Raw Materials' | 'Coffee Export' | 'Mineral Export' | 'Trading and Logistics';

export interface GalleryItem {
  title: string;
  category: GalleryCategory;
  image: string;
}

export const GALLERY_CATEGORIES: readonly GalleryCategory[] = [
  'Paper Production Materials',
  'Industrial Raw Materials',
  'Coffee Export',
  'Mineral Export',
  'Trading and Logistics',
];

export const GALLERY_ITEMS: GalleryItem[] = [
  { title: 'Paper Production Materials', category: 'Paper Production Materials', image: IMG.paperTubes },
  { title: 'Paper Roll Inputs', category: 'Paper Production Materials', image: IMG.paperRolls },
  { title: 'Industrial Raw Materials', category: 'Industrial Raw Materials', image: IMG.factory },
  { title: 'Industrial Material Storage', category: 'Industrial Raw Materials', image: IMG.steelTanks },
  { title: 'Ethiopian Coffee', category: 'Coffee Export', image: IMG.coffeeSack },
  { title: 'Green Coffee Preparation', category: 'Coffee Export', image: IMG.coffeeGreen },
  { title: 'Coffee in Burlap', category: 'Coffee Export', image: IMG.coffeeBurlap },
  { title: 'Mineral Export Operations', category: 'Mineral Export', image: IMG.mineSunset },
  { title: 'Mineral Ore Commodities', category: 'Mineral Export', image: IMG.oreRocks },
  { title: 'Quarry Operations', category: 'Mineral Export', image: IMG.quarry },
  { title: 'International Freight & Cargo', category: 'Trading and Logistics', image: IMG.shipSunset },
  { title: 'Container Port Logistics', category: 'Trading and Logistics', image: IMG.containersAerial },
  { title: 'Port Cargo Terminal', category: 'Trading and Logistics', image: IMG.portAerial },
  { title: 'Sourcing & Inventory', category: 'Trading and Logistics', image: IMG.warehouseAisle },
  { title: 'Global Trade Connections', category: 'Trading and Logistics', image: IMG.handshake },
];
