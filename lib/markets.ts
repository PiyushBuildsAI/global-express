export type MarketRegion = {
  slug: string;
  name: string;
  shortName: string;
  hub: "newyork" | "rotterdam" | "dubai" | "nairobi" | "colombo" | "singapore" | "tokyo" | "sydney" | "saopaulo";
  overview: string;
  markets: string[];
  countriesOnMap: string[];
  sectors: string[];
  opportunities: string[];
  portNote: string;
  image: string;
};

export const marketRegions: MarketRegion[] = [
  {
    slug: "north-america",
    name: "North America",
    shortName: "N. America",
    hub: "newyork",
    overview:
      "A specification-led market where documentation, consistency and compliance matter as much as price. We support Indian exporters and North American buyers with sourcing, sampling and shipment coordination.",
    markets: ["United States", "Canada", "Mexico"],
    countriesOnMap: ["United States of America", "Canada", "Mexico"],
    sectors: ["Industrial components", "Home textiles", "Seafood", "Spices", "Pharma"],
    opportunities: [
      "Private-label apparel and home textiles",
      "Specialty foods and ingredients",
      "Auto and engineering components",
      "Pharmaceutical and nutraceutical inputs",
    ],
    portNote: "West-coast and east-coast sea lanes, plus consolidated air freight.",
    image: "/images/containers-aerial.jpg",
  },
  {
    slug: "europe",
    name: "Europe",
    shortName: "Europe",
    hub: "rotterdam",
    overview:
      "A mature, regulation-heavy region with demand for traceable supply chains, certified production and strong product presentation. We coordinate suppliers, testing and documents for European buyers.",
    markets: ["Germany", "Netherlands", "United Kingdom", "France", "Italy", "Spain", "Poland"],
    countriesOnMap: [
      "Germany",
      "Netherlands",
      "United Kingdom",
      "France",
      "Italy",
      "Spain",
      "Poland",
    ],
    sectors: ["Textiles", "Leather", "Chemicals", "Engineering", "Agri-food"],
    opportunities: [
      "Apparel and home-textile programmes",
      "Leather goods and footwear",
      "Specialty chemicals and intermediates",
      "Organic and certified food ingredients",
    ],
    portNote: "North European gateways including Rotterdam, Hamburg and Antwerp.",
    image: "/images/port-aerial.jpg",
  },
  {
    slug: "gulf-middle-east",
    name: "Gulf & Middle East",
    shortName: "Gulf",
    hub: "dubai",
    overview:
      "A fast-moving region with strong re-export, construction and food supply chains. We support buyers and distributors across the Gulf with consolidated Indian sourcing.",
    markets: ["UAE", "Saudi Arabia", "Qatar", "Oman", "Kuwait"],
    countriesOnMap: ["United Arab Emirates", "Saudi Arabia", "Qatar", "Oman", "Kuwait"],
    sectors: ["Food", "Construction materials", "Textiles", "Machinery", "Gems"],
    opportunities: [
      "Rice, spices and packaged foods",
      "Tiles, stone and building materials",
      "Garments and home textiles",
      "Machinery and spare parts",
    ],
    portNote: "Short sea lanes to Jebel Ali, Dammam, Hamad and Sohar.",
    image: "/images/ship-at-sea.jpg",
  },
  {
    slug: "africa",
    name: "Africa",
    shortName: "Africa",
    hub: "nairobi",
    overview:
      "A diverse continent with growing demand for affordable industrial goods, food staples, pharma and renewable-energy products. We coordinate Indian supply against local standards and delivery realities.",
    markets: ["Kenya", "South Africa", "Egypt", "Nigeria", "Morocco", "Tanzania"],
    countriesOnMap: ["Kenya", "South Africa", "Egypt", "Nigeria", "Morocco", "Tanzania"],
    sectors: ["Pharma", "Agriculture", "Machinery", "Solar", "Textiles"],
    opportunities: [
      "Generic formulations and healthcare products",
      "Agri inputs and processing equipment",
      "Solar and storage systems",
      "Affordable textiles and consumer goods",
    ],
    portNote: "East, west and south African gateways including Mombasa, Durban and Lagos.",
    image: "/images/solar.jpg",
  },
  {
    slug: "south-asia",
    name: "South Asia",
    shortName: "S. Asia",
    hub: "colombo",
    overview:
      "India's closest neighbourhood, with deep cultural and commercial links. We support regional buyers with Indian products and coordinate cross-border trade requirements.",
    markets: ["Bangladesh", "Sri Lanka", "Nepal", "Maldives", "Bhutan"],
    countriesOnMap: ["Bangladesh", "Sri Lanka", "Nepal"],
    sectors: ["Agri", "Textiles", "Construction", "Consumer goods", "Energy"],
    opportunities: [
      "Grain, pulses and packaged foods",
      "Yarn, fabric and apparel inputs",
      "Construction materials and ceramics",
      "Small machinery and consumer goods",
    ],
    portNote: "Road, rail and short-sea routes through Benapole, Colombo and Birgunj.",
    image: "/images/agri-field.jpg",
  },
  {
    slug: "southeast-asia",
    name: "Southeast Asia",
    shortName: "SE Asia",
    hub: "singapore",
    overview:
      "A manufacturing and trading hub with strong demand for inputs, food products and industrial components. We coordinate Indian sourcing for buyers across ASEAN.",
    markets: ["Singapore", "Vietnam", "Thailand", "Malaysia", "Indonesia", "Philippines"],
    countriesOnMap: ["Vietnam", "Thailand", "Malaysia", "Indonesia", "Philippines"],
    sectors: ["Agri", "Textiles", "Chemicals", "Machinery", "Seafood"],
    opportunities: [
      "Spices, tea and processed foods",
      "Cotton yarn and fabrics",
      "Specialty chemicals",
      "Industrial machinery and components",
    ],
    portNote: "Consolidated sea freight via Singapore, Port Klang and Ho Chi Minh City.",
    image: "/images/containers-aerial.jpg",
  },
  {
    slug: "east-asia",
    name: "East Asia",
    shortName: "E. Asia",
    hub: "tokyo",
    overview:
      "A precision-led market with exacting quality requirements. We support Japanese, Korean and Chinese buyers with Indian components, chemicals and food ingredients.",
    markets: ["Japan", "South Korea", "China", "Taiwan"],
    countriesOnMap: ["Japan", "South Korea", "China", "Taiwan"],
    sectors: ["Engineering", "Chemicals", "Seafood", "Metals", "Precision components"],
    opportunities: [
      "Machined and forged components",
      "Specialty chemicals and intermediates",
      "Frozen seafood and ingredients",
      "Castings, fasteners and tooling",
    ],
    portNote: "Direct and transhipment sea routes to Yokohama, Busan and Shanghai.",
    image: "/images/defence.jpg",
  },
  {
    slug: "oceania",
    name: "Oceania",
    shortName: "Oceania",
    hub: "sydney",
    overview:
      "A high-standard market with demand for food, textiles, engineering products and sustainable goods. We coordinate Indian supply with Australian and New Zealand buyers.",
    markets: ["Australia", "New Zealand", "Fiji"],
    countriesOnMap: ["Australia", "New Zealand"],
    sectors: ["Food", "Textiles", "Engineering", "Sustainable goods", "Pharma"],
    opportunities: [
      "Processed foods and ingredients",
      "Home textiles and apparel",
      "Engineering components",
      "Recycled and sustainable products",
    ],
    portNote: "Sea freight via Sydney, Melbourne, Auckland and Fremantle.",
    image: "/images/ship-at-sea.jpg",
  },
  {
    slug: "latin-america",
    name: "Latin America",
    shortName: "LatAm",
    hub: "saopaulo",
    overview:
      "A growing region for Indian pharma, engineering, textiles and consumer goods. We coordinate long-haul shipments with attention to documentation and payment security.",
    markets: ["Brazil", "Chile", "Peru", "Colombia", "Argentina", "Panama"],
    countriesOnMap: ["Brazil", "Chile", "Peru", "Colombia", "Argentina", "Panama"],
    sectors: ["Pharma", "Engineering", "Textiles", "Chemicals", "Consumer goods"],
    opportunities: [
      "Generic formulations and APIs",
      "Auto and engineering components",
      "Textiles and home products",
      "Industrial chemicals",
    ],
    portNote: "Long-haul routes via Santos, Valparaíso, Callao and Balboa.",
    image: "/images/port-aerial.jpg",
  },
];

export const marketBySlug = new Map(marketRegions.map((market) => [market.slug, market]));
