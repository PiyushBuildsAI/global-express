export type Brand = {
  name: string;
  origin: string;
  category: string;
  regions: string[];
  logo?: string;
};

export const brandCategories = [
  "Luxury watches",
  "Luxury fashion",
  "Bags & leather goods",
  "Jewellery",
  "Beauty & fragrance",
  "Luxury automobiles",
  "Luxury footwear",
  "Wines & spirits",
  "Home & lifestyle",
] as const;

/**
 * Curated selection shown publicly. Add `logo` (path under /public/images/brands)
 * to display the official mark instead of the typographic wordmark.
 */
export const brands: Brand[] = [
  // Luxury watches
  { name: "Rolex", origin: "Switzerland", category: "Luxury watches", regions: ["gulf-middle-east", "europe", "north-america", "east-asia"] },
  { name: "Patek Philippe", origin: "Switzerland", category: "Luxury watches", regions: ["gulf-middle-east", "europe", "east-asia", "north-america"] },
  { name: "Audemars Piguet", origin: "Switzerland", category: "Luxury watches", regions: ["gulf-middle-east", "europe", "east-asia", "southeast-asia"] },
  { name: "Richard Mille", origin: "Switzerland", category: "Luxury watches", regions: ["gulf-middle-east", "east-asia", "europe"] },
  { name: "Vacheron Constantin", origin: "Switzerland", category: "Luxury watches", regions: ["europe", "gulf-middle-east", "east-asia"] },
  { name: "Jaeger-LeCoultre", origin: "Switzerland", category: "Luxury watches", regions: ["europe", "gulf-middle-east", "north-america"] },
  { name: "Omega", origin: "Switzerland", category: "Luxury watches", regions: ["gulf-middle-east", "europe", "southeast-asia", "south-asia"] },
  { name: "Hublot", origin: "Switzerland", category: "Luxury watches", regions: ["gulf-middle-east", "europe", "southeast-asia"] },
  { name: "TAG Heuer", origin: "Switzerland", category: "Luxury watches", regions: ["gulf-middle-east", "europe", "north-america", "south-asia"] },
  { name: "Breitling", origin: "Switzerland", category: "Luxury watches", regions: ["gulf-middle-east", "europe", "north-america"] },
  { name: "IWC Schaffhausen", origin: "Switzerland", category: "Luxury watches", regions: ["europe", "gulf-middle-east", "east-asia"] },
  { name: "Longines", origin: "Switzerland", category: "Luxury watches", regions: ["gulf-middle-east", "europe", "south-asia", "southeast-asia"] },

  // Luxury fashion
  { name: "Louis Vuitton", origin: "France", category: "Luxury fashion", regions: ["europe", "gulf-middle-east", "east-asia", "north-america", "south-asia"] },
  { name: "Chanel", origin: "France", category: "Luxury fashion", regions: ["europe", "gulf-middle-east", "east-asia", "north-america"] },
  { name: "Hermès", origin: "France", category: "Luxury fashion", regions: ["europe", "gulf-middle-east", "east-asia", "southeast-asia"] },
  { name: "Dior", origin: "France", category: "Luxury fashion", regions: ["europe", "gulf-middle-east", "east-asia", "south-asia"] },
  { name: "Gucci", origin: "Italy", category: "Luxury fashion", regions: ["europe", "gulf-middle-east", "east-asia", "north-america"] },
  { name: "Prada", origin: "Italy", category: "Luxury fashion", regions: ["europe", "east-asia", "gulf-middle-east", "north-america"] },
  { name: "Giorgio Armani", origin: "Italy", category: "Luxury fashion", regions: ["europe", "gulf-middle-east", "east-asia"] },
  { name: "Versace", origin: "Italy", category: "Luxury fashion", regions: ["europe", "gulf-middle-east", "north-america", "south-asia"] },
  { name: "Burberry", origin: "United Kingdom", category: "Luxury fashion", regions: ["europe", "north-america", "gulf-middle-east", "east-asia"] },
  { name: "Saint Laurent", origin: "France", category: "Luxury fashion", regions: ["europe", "east-asia", "north-america", "gulf-middle-east"] },
  { name: "Balenciaga", origin: "Spain", category: "Luxury fashion", regions: ["europe", "north-america", "east-asia", "gulf-middle-east"] },
  { name: "Fendi", origin: "Italy", category: "Luxury fashion", regions: ["europe", "east-asia", "gulf-middle-east"] },

  // Bags & leather goods
  { name: "Bottega Veneta", origin: "Italy", category: "Bags & leather goods", regions: ["europe", "east-asia", "gulf-middle-east", "north-america"] },
  { name: "Coach", origin: "USA", category: "Bags & leather goods", regions: ["north-america", "europe", "east-asia", "southeast-asia"] },
  { name: "Michael Kors", origin: "USA", category: "Bags & leather goods", regions: ["north-america", "europe", "south-asia", "southeast-asia"] },
  { name: "Tumi", origin: "USA", category: "Bags & leather goods", regions: ["north-america", "europe", "east-asia", "gulf-middle-east"] },
  { name: "Rimowa", origin: "Germany", category: "Bags & leather goods", regions: ["europe", "east-asia", "north-america", "gulf-middle-east"] },

  // Jewellery
  { name: "Cartier", origin: "France", category: "Jewellery", regions: ["europe", "gulf-middle-east", "east-asia", "north-america", "south-asia"] },
  { name: "Van Cleef & Arpels", origin: "France", category: "Jewellery", regions: ["europe", "gulf-middle-east", "east-asia", "north-america"] },
  { name: "Bulgari", origin: "Italy", category: "Jewellery", regions: ["europe", "gulf-middle-east", "east-asia", "south-asia"] },
  { name: "Tiffany & Co.", origin: "USA", category: "Jewellery", regions: ["north-america", "europe", "east-asia", "gulf-middle-east"] },
  { name: "Harry Winston", origin: "USA", category: "Jewellery", regions: ["north-america", "europe", "gulf-middle-east", "east-asia"] },
  { name: "Chopard", origin: "Switzerland", category: "Jewellery", regions: ["europe", "gulf-middle-east", "east-asia", "north-america"] },

  // Beauty & fragrance
  { name: "La Mer", origin: "USA", category: "Beauty & fragrance", regions: ["north-america", "europe", "east-asia", "gulf-middle-east"] },
  { name: "Estée Lauder", origin: "USA", category: "Beauty & fragrance", regions: ["north-america", "europe", "east-asia", "south-asia"] },
  { name: "Lancôme", origin: "France", category: "Beauty & fragrance", regions: ["europe", "east-asia", "gulf-middle-east", "south-asia"] },
  { name: "Tom Ford Beauty", origin: "USA", category: "Beauty & fragrance", regions: ["north-america", "europe", "gulf-middle-east", "east-asia"] },
  { name: "Creed", origin: "United Kingdom", category: "Beauty & fragrance", regions: ["europe", "gulf-middle-east", "north-america", "southeast-asia"] },
  { name: "Jo Malone London", origin: "United Kingdom", category: "Beauty & fragrance", regions: ["europe", "north-america", "east-asia", "gulf-middle-east"] },
  { name: "Byredo", origin: "Sweden", category: "Beauty & fragrance", regions: ["europe", "north-america", "east-asia"] },
  { name: "Diptyque", origin: "France", category: "Beauty & fragrance", regions: ["europe", "east-asia", "north-america", "gulf-middle-east"] },

  // Luxury automobiles
  { name: "Rolls-Royce", origin: "United Kingdom", category: "Luxury automobiles", regions: ["gulf-middle-east", "europe", "east-asia", "north-america", "south-asia"] },
  { name: "Bentley", origin: "United Kingdom", category: "Luxury automobiles", regions: ["gulf-middle-east", "europe", "north-america", "east-asia"] },
  { name: "Ferrari", origin: "Italy", category: "Luxury automobiles", regions: ["europe", "gulf-middle-east", "north-america", "east-asia"] },
  { name: "Lamborghini", origin: "Italy", category: "Luxury automobiles", regions: ["gulf-middle-east", "europe", "north-america", "east-asia"] },
  { name: "McLaren", origin: "United Kingdom", category: "Luxury automobiles", regions: ["europe", "gulf-middle-east", "north-america", "east-asia"] },
  { name: "Porsche", origin: "Germany", category: "Luxury automobiles", regions: ["europe", "north-america", "east-asia", "gulf-middle-east", "south-asia"] },
  { name: "Mercedes-Maybach", origin: "Germany", category: "Luxury automobiles", regions: ["gulf-middle-east", "europe", "east-asia", "north-america"] },
  { name: "Aston Martin", origin: "United Kingdom", category: "Luxury automobiles", regions: ["europe", "gulf-middle-east", "east-asia", "north-america"] },

  // Luxury footwear
  { name: "Christian Louboutin", origin: "France", category: "Luxury footwear", regions: ["europe", "gulf-middle-east", "north-america", "east-asia"] },
  { name: "Jimmy Choo", origin: "United Kingdom", category: "Luxury footwear", regions: ["europe", "north-america", "gulf-middle-east", "southeast-asia"] },
  { name: "Manolo Blahnik", origin: "Spain", category: "Luxury footwear", regions: ["europe", "north-america", "gulf-middle-east"] },
  { name: "Tod's", origin: "Italy", category: "Luxury footwear", regions: ["europe", "east-asia", "gulf-middle-east"] },

  // Wines & spirits
  { name: "Moët & Chandon", origin: "France", category: "Wines & spirits", regions: ["europe", "gulf-middle-east", "north-america", "southeast-asia"] },
  { name: "Dom Pérignon", origin: "France", category: "Wines & spirits", regions: ["europe", "gulf-middle-east", "east-asia", "north-america"] },
  { name: "Hennessy", origin: "France", category: "Wines & spirits", regions: ["europe", "gulf-middle-east", "east-asia", "africa"] },
  { name: "The Macallan", origin: "United Kingdom", category: "Wines & spirits", regions: ["europe", "gulf-middle-east", "east-asia", "southeast-asia"] },
  { name: "Rémy Martin", origin: "France", category: "Wines & spirits", regions: ["europe", "africa", "southeast-asia", "east-asia"] },

  // Home & lifestyle
  { name: "Baccarat", origin: "France", category: "Home & lifestyle", regions: ["europe", "gulf-middle-east", "east-asia", "north-america"] },
  { name: "Bang & Olufsen", origin: "Denmark", category: "Home & lifestyle", regions: ["europe", "north-america", "east-asia", "gulf-middle-east"] },
  { name: "Montblanc", origin: "Germany", category: "Home & lifestyle", regions: ["europe", "gulf-middle-east", "east-asia", "north-america"] },
  { name: "Lalique", origin: "France", category: "Home & lifestyle", regions: ["europe", "east-asia", "gulf-middle-east"] },
  { name: "Christofle", origin: "France", category: "Home & lifestyle", regions: ["europe", "gulf-middle-east", "east-asia"] },
];

/** Indian export brands shown on the trade desk and trade insights pages. */
export const indianExportBrands: Brand[] = [
  { name: "Kama Ayurveda", origin: "India", category: "Ayurvedic skincare", regions: ["north-america", "europe", "gulf-middle-east"] },
  { name: "Welspun", origin: "India", category: "Home textiles", regions: ["north-america", "europe"] },
  { name: "Aashirvaad", origin: "India", category: "Staples & foods", regions: ["gulf-middle-east", "north-america", "oceania"] },
  { name: "NESCAFÉ Sunrise", origin: "India", category: "Instant coffee", regions: ["gulf-middle-east", "southeast-asia"] },
  { name: "MAGGI Masala-Ae-Magic", origin: "India", category: "Packaged foods", regions: ["europe", "north-america", "gulf-middle-east"] },
];

const featuredNames = [
  "Rolex",
  "Patek Philippe",
  "Louis Vuitton",
  "Chanel",
  "Hermès",
  "Gucci",
  "Cartier",
  "Tiffany & Co.",
  "Bulgari",
  "La Mer",
  "Creed",
  "Rolls-Royce",
  "Porsche",
  "Christian Louboutin",
  "Jimmy Choo",
  "Moët & Chandon",
  "The Macallan",
  "Baccarat",
  "Bang & Olufsen",
  "Rimowa",
];

export const featuredBrands = featuredNames
  .map((name) => brands.find((brand) => brand.name === name))
  .filter((brand): brand is Brand => Boolean(brand));

export function brandsForRegion(slug: string) {
  return brands.filter((brand) => brand.regions.includes(slug)).slice(0, 5);
}
