export type Industry = {
  slug: string;
  name: string;
  kicker: string;
  summary: string;
  overview: string;
  needs: string[];
  support: string[];
  categorySlugs: string[];
  image: string;
  icon: string;
};

export const industries: Industry[] = [
  {
    slug: "agriculture",
    name: "Agriculture",
    kicker: "From farm gate to first port",
    summary:
      "Commodity sourcing, grading, packing and export coordination for agricultural buyers and processors.",
    overview:
      "Agricultural trade depends on timing and trust. Global Express works with growers, aggregators and processors across India's producing belts, coordinating the grade, testing and packing plan that the buyer has agreed.",
    needs: [
      "Consistent grade and moisture",
      "Phytosanitary and fumigation documents",
      "Bulk or container loading plans",
      "Seasonal supply visibility",
    ],
    support: [
      "Origin and growing-belt selection",
      "Aggregator and processor coordination",
      "Sampling and third-party inspection",
      "Export documentation and freight",
    ],
    categorySlugs: [
      "agriculture-agricultural-commodities",
      "rice-wheat-pulses-grains",
      "spices-tea-coffee",
      "fruits-vegetables-processed-foods",
    ],
    image: "/images/agri-field.jpg",
    icon: "sprout",
  },
  {
    slug: "food-processing",
    name: "Food Processing",
    kicker: "Ingredients, formats and shelf life",
    summary:
      "Sourcing and export support for ingredients, packaged foods, private-label products and processing inputs.",
    overview:
      "Food buyers need a supplier who understands the difference between a sample and a production run. We coordinate ingredient suppliers, processors and packaging partners, with documentation and shelf-life discipline.",
    needs: [
      "Ingredient specifications and COA",
      "Allergen and labelling compliance",
      "Shelf-life and packaging formats",
      "Cold-chain or ambient logistics",
    ],
    support: [
      "Processor and ingredient sourcing",
      "Private-label development",
      "Lab testing coordination",
      "Buyer-specific packing and labelling",
    ],
    categorySlugs: [
      "fruits-vegetables-processed-foods",
      "dairy-food-ingredients",
      "spices-tea-coffee",
      "paper-packaging-printing",
    ],
    image: "/images/produce.jpg",
    icon: "utensils",
  },
  {
    slug: "textiles",
    name: "Textiles",
    kicker: "Fibre to finished programme",
    summary:
      "Yarn, fabric, apparel and home-textile sourcing from India's most established textile clusters.",
    overview:
      "India's textile advantage is its depth: spinners, weavers, dyers, printers and garment makers within a few hours of each other. We coordinate that chain as one programme, so approvals and timelines stay aligned.",
    needs: [
      "Shade, count and construction approval",
      "Sampling and fit consistency",
      "AQL-based inspection",
      "Retail-ready packing",
    ],
    support: [
      "Mill and manufacturer coordination",
      "Lab-dip and sample management",
      "Production tracking",
      "Consolidated export logistics",
    ],
    categorySlugs: [
      "cotton-yarn-raw-textiles",
      "fabrics-garments-apparel",
      "home-textiles-furnishings",
      "leather-footwear",
    ],
    image: "/images/garments.jpg",
    icon: "shirt",
  },
  {
    slug: "manufacturing",
    name: "Manufacturing",
    kicker: "Inputs, components and capacity",
    summary:
      "Industrial sourcing and supply-chain coordination for manufacturers in India and overseas.",
    overview:
      "Manufacturers win on reliable inputs. We source raw materials, components and tooling, coordinate multiple suppliers and keep inspection, packing and delivery aligned with the production plan.",
    needs: [
      "Drawing and specification clarity",
      "Sample and PPAP approval",
      "Inspection and traceability",
      "Delivery reliability",
    ],
    support: [
      "Supplier identification and vetting",
      "Technical pack coordination",
      "Incoming and pre-dispatch inspection",
      "Consolidation and freight",
    ],
    categorySlugs: [
      "machinery-industrial-equipment",
      "industrial-tools-hardware",
      "automobile-parts-components",
      "electrical-electronics",
    ],
    image: "/images/machinery.jpg",
    icon: "factory",
  },
  {
    slug: "engineering",
    name: "Engineering",
    kicker: "Specification-led procurement",
    summary:
      "Precision components, capital equipment and engineered products with technical coordination.",
    overview:
      "Engineering sourcing is a technical conversation before it is a commercial one. We work from the drawing, duty and standard, coordinate the right Indian manufacturer and arrange the inspections the buyer needs.",
    needs: [
      "Material and process specifications",
      "Tolerance and surface standards",
      "FAT and inspection records",
      "Crating and heavy-lift planning",
    ],
    support: [
      "Technical scope review",
      "Supplier qualification coordination",
      "Inspection and documentation",
      "Project and break-bulk logistics",
    ],
    categorySlugs: [
      "machinery-industrial-equipment",
      "automobile-parts-components",
      "industrial-tools-hardware",
      "defence-aerospace-components",
    ],
    image: "/images/machinery.jpg",
    icon: "cog",
  },
  {
    slug: "automotive",
    name: "Automotive",
    kicker: "OEM discipline, aftermarket range",
    summary:
      "Auto components, tyres, batteries and workshop products from India's automotive supply base.",
    overview:
      "India's automotive clusters combine global OEM discipline with a deep aftermarket. We source against part numbers and technical packs, and support both production supply and distributor ranges.",
    needs: [
      "Part-number and drawing accuracy",
      "PPAP and quality records",
      "Surface protection and packing",
      "Scheduled shipments",
    ],
    support: [
      "Component and accessory sourcing",
      "Tier-one and tier-two coordination",
      "Inspection and packaging review",
      "Consolidated and scheduled shipping",
    ],
    categorySlugs: [
      "automobile-parts-components",
      "auto-tyres-batteries",
      "industrial-tools-hardware",
      "machinery-industrial-equipment",
    ],
    image: "/images/automation.jpg",
    icon: "car",
  },
  {
    slug: "construction",
    name: "Construction",
    kicker: "Materials for the build programme",
    summary:
      "Stone, tiles, sanitaryware, steel and fit-out materials for projects, contractors and distributors.",
    overview:
      "Construction procurement is schedule-driven. We consolidate materials from multiple Indian suppliers, protect fragile finishes and align shipments with the site programme.",
    needs: [
      "Project BOQ and schedule",
      "Finish and size approval",
      "Damage-resistant packing",
      "Site delivery coordination",
    ],
    support: [
      "Multi-supplier consolidation",
      "Shade and finish approvals",
      "Crating and load planning",
      "Project documentation",
    ],
    categorySlugs: [
      "construction-materials",
      "marble-granite-natural-stones",
      "glass-ceramics-tiles",
      "iron-steel-metal-products",
    ],
    image: "/images/construction.jpg",
    icon: "building",
  },
  {
    slug: "pharmaceuticals",
    name: "Pharmaceuticals",
    kicker: "Documented, regulated, traceable",
    summary:
      "API, formulation and healthcare-product sourcing with regulatory and cold-chain coordination.",
    overview:
      "Pharmaceutical trade is built on evidence. We coordinate manufacturers, regulatory teams and logistics partners, keeping batch records, COAs and registration documents aligned with the destination market.",
    needs: [
      "Registration and dossier support",
      "Batch COA and stability data",
      "Cold-chain validation",
      "Serialisation and labelling",
    ],
    support: [
      "Manufacturer and API sourcing",
      "Regulatory file coordination",
      "Sample and commercial shipments",
      "Temperature-controlled freight",
    ],
    categorySlugs: [
      "pharmaceuticals-api",
      "medical-equipment-healthcare-products",
      "chemicals-industrial-chemicals",
      "industrial-safety-products",
    ],
    image: "/images/pharma.jpg",
    icon: "pill",
  },
  {
    slug: "chemicals",
    name: "Chemicals",
    kicker: "Grade, hazard and documentation",
    summary:
      "Specialty chemicals, intermediates, polymers and industrial raw materials with safe logistics.",
    overview:
      "Chemicals move on specification and classification. We coordinate producers and traders against CAS numbers and purity, and align packing, SDS and freight mode with the hazard profile.",
    needs: [
      "CAS, purity and COA",
      "SDS and dangerous-goods documents",
      "Hazard-compliant packing",
      "Mode and route approval",
    ],
    support: [
      "Producer and trader sourcing",
      "Lab and COA coordination",
      "DG packing and documentation",
      "Multimodal freight",
    ],
    categorySlugs: [
      "chemicals-industrial-chemicals",
      "plastic-rubber-products",
      "paper-packaging-printing",
      "pharmaceuticals-api",
    ],
    image: "/images/chemicals.jpg",
    icon: "flask",
  },
  {
    slug: "electronics",
    name: "Electronics",
    kicker: "Components, assemblies and compliance",
    summary:
      "Electronic components, PCB assemblies, controls and consumer electronics sourcing.",
    overview:
      "Electronics sourcing is a balance of availability, compliance and protection. We coordinate Indian manufacturers and assemblers, verify standards and plan packaging that protects the product in transit.",
    needs: [
      "Certification and voltage variants",
      "Sample and batch approval",
      "ESD-safe packaging",
      "Air-freight speed",
    ],
    support: [
      "Component and assembly sourcing",
      "Compliance documentation",
      "Inspection and testing",
      "Air and sea freight",
    ],
    categorySlugs: [
      "electrical-electronics",
      "batteries-energy-storage",
      "industrial-tools-hardware",
      "medical-equipment-healthcare-products",
    ],
    image: "/images/circuit.jpg",
    icon: "cpu",
  },
  {
    slug: "mining",
    name: "Mining",
    kicker: "Grade, origin and port",
    summary:
      "Mineral, ore and processed-mineral sourcing with mining and port documentation.",
    overview:
      "Mining products need a clear chain from origin to port. We coordinate mines, processors and testing labs, confirm permissions and align bulk or container logistics with the buyer's plant.",
    needs: [
      "Grade and moisture specification",
      "Mining and royalty documents",
      "Port and vessel planning",
      "Environmental compliance",
    ],
    support: [
      "Mine and processor coordination",
      "Testing and inspection",
      "Bulk-vessel and container loading",
      "Port handling",
    ],
    categorySlugs: [
      "minerals-mining-products",
      "marble-granite-natural-stones",
      "metal-scrap-industrial-scrap",
      "construction-materials",
    ],
    image: "/images/mining.jpg",
    icon: "mountain",
  },
  {
    slug: "metals",
    name: "Metals",
    kicker: "Standards before price",
    summary:
      "Steel, non-ferrous metals, scrap and fabricated metal products for industrial buyers.",
    overview:
      "Metals are traded on grade and standard. We work from the required specification and mill certificate, then coordinate production, inspection and heavy logistics.",
    needs: [
      "Grade and standard",
      "Mill test certificate",
      "Dimension and weight checks",
      "Heavy-lift logistics",
    ],
    support: [
      "Mill and fabricator coordination",
      "Inspection and certification",
      "Break-bulk and container plans",
      "Port and vessel coordination",
    ],
    categorySlugs: [
      "iron-steel-metal-products",
      "copper-aluminium-metals",
      "metal-scrap-industrial-scrap",
      "industrial-tools-hardware",
    ],
    image: "/images/welding.jpg",
    icon: "layers",
  },
  {
    slug: "retail-wholesale",
    name: "Retail & Wholesale",
    kicker: "Ranges that arrive ready",
    summary:
      "Multi-category sourcing, private label and retail-ready supply for distributors and retail chains.",
    overview:
      "Retail buyers need a range, not a single product. We coordinate multiple Indian suppliers, manage packaging and barcodes, and consolidate shipments against the buying calendar.",
    needs: [
      "Range and SKU planning",
      "Retail-ready packaging",
      "Barcodes and labelling",
      "Consolidated delivery",
    ],
    support: [
      "Multi-category sourcing",
      "Private-label development",
      "Quality and packing checks",
      "Container consolidation",
    ],
    categorySlugs: [
      "household-consumer-goods",
      "handicrafts-decorative-products",
      "home-textiles-furnishings",
      "packaging-machinery",
    ],
    image: "/images/household.jpg",
    icon: "store",
  },
  {
    slug: "energy",
    name: "Energy",
    kicker: "Projects, products and storage",
    summary:
      "Solar, storage and energy-efficiency products with project logistics and certification support.",
    overview:
      "Energy equipment is a capital purchase with a project schedule. We coordinate manufacturers, verify certifications and warranties, and plan freight and site delivery.",
    needs: [
      "Certification and warranty",
      "Project packing and marking",
      "Battery dangerous-goods compliance",
      "Site delivery",
    ],
    support: [
      "Solar and storage sourcing",
      "Certification review",
      "Project freight",
      "Installation coordination",
    ],
    categorySlugs: [
      "renewable-energy-solar-products",
      "batteries-energy-storage",
      "electrical-electronics",
      "construction-materials",
    ],
    image: "/images/solar.jpg",
    icon: "sun",
  },
  {
    slug: "infrastructure",
    name: "Infrastructure",
    kicker: "One schedule, many suppliers",
    summary:
      "Consolidated sourcing for infrastructure projects, from materials to machinery and fit-out.",
    overview:
      "Infrastructure procurement has many moving parts. We act as the single coordination desk across Indian suppliers, aligning specifications, documentation and shipments with the project milestone.",
    needs: [
      "Consolidated BOQ",
      "Supplier scheduling",
      "Inspection and traceability",
      "Multi-port logistics",
    ],
    support: [
      "Project sourcing office",
      "Multi-supplier coordination",
      "Consolidation and shipping",
      "Site delivery planning",
    ],
    categorySlugs: [
      "construction-materials",
      "machinery-industrial-equipment",
      "iron-steel-metal-products",
      "electrical-electronics",
    ],
    image: "/images/construction.jpg",
    icon: "tower",
  },
];

export const industryBySlug = new Map(industries.map((industry) => [industry.slug, industry]));
