import type { Category } from "@/lib/catalog";
import type { Industry } from "@/lib/industries";
import type { MarketRegion } from "@/lib/markets";

/**
 * Keyword map for the site.
 *
 * Each page targets one primary intent plus supporting long-tail queries.
 * These strings feed the `keywords` metadata, page titles/descriptions and
 * internal anchor text. Search volume is deliberately not hard-coded here —
 * validate priority in Search Console and Google Keyword Planner before
 * committing content budget.
 */

export const seoKeywords = {
  home: [
    "import export company in India",
    "India sourcing agent",
    "global sourcing company India",
    "export services India",
    "import services India",
    "product sourcing India",
    "international trade company India",
    "Indian manufacturers for export",
    "import export consultant India",
    "India global trade partner",
    "sourcing company Ahmedabad",
  ],
  about: [
    "India import export company",
    "trusted export company India",
    "sourcing company since 1998",
    "Indian trade house",
    "import export company Ahmedabad",
    "global trade company Gujarat",
  ],
  export: [
    "export services from India",
    "export company in India",
    "export documentation services India",
    "Indian exporters and manufacturers",
    "export from India to UAE",
    "export from India to USA",
    "export from India to Europe",
    "customs clearance for export India",
    "freight forwarding for exports India",
    "export inspection services India",
  ],
  import: [
    "import services India",
    "import company in India",
    "import from China to India",
    "import from Vietnam to India",
    "customs clearance for import India",
    "landed cost calculation India",
    "international sourcing company India",
    "import documentation India",
    "product verification before import",
  ],
  sourcing: [
    "sourcing agent in India",
    "India sourcing company",
    "product sourcing India",
    "OEM manufacturer India",
    "private label sourcing India",
    "bulk procurement India",
    "custom manufacturing India",
    "industrial raw material sourcing India",
    "wholesale sourcing India",
  ],
  products: [
    "Indian export products",
    "export products list India",
    "Indian products for export",
    "wholesale suppliers India",
    "bulk export products India",
    "Indian export product directory",
  ],
  industries: [
    "industry sourcing India",
    "textile export India",
    "agriculture export India",
    "pharmaceutical export India",
    "engineering export India",
    "auto components export India",
    "chemical export India",
    "food processing export India",
  ],
  markets: [
    "export markets from India",
    "export to Europe from India",
    "export to USA from India",
    "export to UAE from India",
    "export to Africa from India",
    "import from Europe to India",
    "global trade routes from India",
  ],
  network: [
    "India sourcing network",
    "Indian manufacturer network",
    "suppliers in India",
    "sourcing regions India",
    "India sourcing map",
    "verified manufacturers India",
  ],
  process: [
    "how to export from India",
    "export procedure India",
    "import procedure India",
    "export documentation process",
    "how to import into India",
    "export steps for beginners India",
    "import customs process India",
  ],
  logistics: [
    "freight forwarding India",
    "sea freight from India",
    "air freight from India",
    "container shipping India",
    "FCL LCL shipping India",
    "customs clearance India",
    "ports in India for export",
    "ICD shipping India",
  ],
  contact: [
    "contact export company India",
    "export enquiry India",
    "import enquiry India",
    "product sourcing enquiry",
    "request export quotation India",
    "global express contact",
  ],
  login: ["client portal global express", "export order tracking India"],
} as const;

export function categoryKeywords(category: Category): string[] {
  const name = category.name.toLowerCase();
  const productKeywords = category.products.slice(0, 3).map((product) => {
    const clean = product.split(/[,(&]/)[0].trim().toLowerCase();
    return clean ? `${clean} export from India` : "";
  });
  return [
    `${name} exporters in India`,
    `${name} export from India`,
    `buy ${name} from India`,
    `${name} supplier India`,
    `bulk ${name} supply`,
    ...productKeywords.filter(Boolean),
    `${category.regions[0]?.state ?? "India"} ${name} manufacturers`,
  ];
}

export function categorySeoTitle(category: Category) {
  return `${category.name} Exporters in India`;
}

export function categorySeoDescription(category: Category) {
  const short = `${category.name} sourcing from India: verified manufacturers, direct factory access, inspection and export coordination with Global Express.`;
  return short.length <= 158
    ? short
    : `${category.name} sourcing from India: verified manufacturers, inspection and export coordination. Global Express.`;
}

export function industryKeywords(industry: Industry): string[] {
  const name = industry.name.toLowerCase();
  return [
    `${name} sourcing India`,
    `${name} export from India`,
    `${name} import into India`,
    `${name} suppliers India`,
    `${name} trade support`,
  ];
}

export function industrySeoTitle(industry: Industry) {
  return `${industry.name} Sourcing & Export from India`;
}

export function marketKeywords(region: MarketRegion): string[] {
  return [
    `export to ${region.name} from India`,
    `import from ${region.name} to India`,
    `${region.name} trade partner India`,
    `shipping from India to ${region.name}`,
    `${region.name} importers Indian products`,
    ...region.markets.slice(0, 4).map((market) => `export to ${market} from India`),
  ];
}

export function marketSeoTitle(region: MarketRegion) {
  return `${region.name} Trade from India | Export & Import`;
}

export function marketSeoDescription(region: MarketRegion) {
  const markets = region.markets.slice(0, 3).join(", ");
  const short = `Export to ${region.name} from India or import into India: sourcing, freight and market support for ${markets}. Global Express.`;
  return short.length <= 158
    ? short
    : `Export to ${region.name} from India or import into India: sourcing, freight and market support. Global Express.`;
}

export const queryClusters = [
  {
    cluster: "Sourcing agent & company",
    intent: "Commercial investigation",
    pages: ["/", "/product-sourcing", "/about"],
    queries: [
      "sourcing agent in India",
      "India sourcing company",
      "import export agent India",
      "buy from India sourcing partner",
    ],
  },
  {
    cluster: "Export from India",
    intent: "Transactional",
    pages: ["/export-services", "/products", "/global-markets"],
    queries: [
      "export services from India",
      "export from India to UAE",
      "Indian exporter for [product]",
      "export documentation India",
    ],
  },
  {
    cluster: "Import into India",
    intent: "Transactional",
    pages: ["/import-services", "/global-markets"],
    queries: [
      "import services India",
      "import from China to India",
      "customs clearance India import",
      "landed cost India",
    ],
  },
  {
    cluster: "Product / category",
    intent: "Transactional",
    pages: ["/products/[category]"],
    queries: [
      "[product] exporters in India",
      "[product] supplier India",
      "bulk [product] price India",
    ],
  },
  {
    cluster: "Process & documentation",
    intent: "Informational",
    pages: ["/how-it-works", "/export-services", "/import-services"],
    queries: [
      "how to export from India",
      "export documents required India",
      "import procedure India",
      "how to import goods into India",
    ],
  },
  {
    cluster: "Freight & ports",
    intent: "Commercial",
    pages: ["/logistics"],
    queries: [
      "freight forwarder India",
      "sea freight from Nhava Sheva",
      "FCL LCL India",
      "customs broker India",
    ],
  },
] as const;
