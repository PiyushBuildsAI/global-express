export type Brand = {
  name: string;
  origin: string;
  category: string;
  regions: string[];
  logo?: string;
};

/**
 * Curated selection shown publicly. Add `logo` (path under /public/images/brands)
 * to display the official mark instead of the typographic wordmark.
 */
export const brands: Brand[] = [
  { name: "Rolex", origin: "Switzerland", category: "Luxury watches", regions: ["gulf-middle-east", "europe", "north-america"] },
  { name: "Omega", origin: "Switzerland", category: "Luxury watches", regions: ["gulf-middle-east", "europe", "southeast-asia"] },
  { name: "Longines", origin: "Switzerland", category: "Luxury watches", regions: ["gulf-middle-east", "europe"] },
  { name: "Rado", origin: "Switzerland", category: "Luxury watches", regions: ["gulf-middle-east", "south-asia"] },
  { name: "TAG Heuer", origin: "Switzerland", category: "Luxury watches", regions: ["gulf-middle-east", "europe", "north-america"] },
  { name: "Breitling", origin: "Switzerland", category: "Luxury watches", regions: ["gulf-middle-east", "europe"] },
  { name: "IWC Schaffhausen", origin: "Switzerland", category: "Luxury watches", regions: ["europe", "gulf-middle-east"] },
  { name: "On Running", origin: "Switzerland", category: "Performance footwear", regions: ["europe", "north-america"] },
  { name: "New Balance", origin: "USA", category: "Footwear", regions: ["north-america", "europe", "southeast-asia"] },
  { name: "Saucony", origin: "USA", category: "Footwear", regions: ["north-america"] },
  { name: "Rockport", origin: "USA", category: "Footwear", regions: ["north-america"] },
  { name: "Coach", origin: "USA", category: "Bags & accessories", regions: ["north-america", "europe", "east-asia"] },
  { name: "Tumi", origin: "USA", category: "Travel & accessories", regions: ["north-america", "europe", "east-asia"] },
  { name: "Michael Kors", origin: "USA", category: "Fashion & accessories", regions: ["north-america", "europe"] },
  { name: "Bottega Veneta", origin: "Italy", category: "Luxury fashion", regions: ["europe", "east-asia"] },
  { name: "Kama Ayurveda", origin: "India", category: "Ayurvedic skincare", regions: ["north-america", "europe", "gulf-middle-east"] },
  { name: "Welspun", origin: "India", category: "Home textiles", regions: ["north-america", "europe"] },
  { name: "Aashirvaad", origin: "India", category: "Staples & foods", regions: ["gulf-middle-east", "north-america", "oceania"] },
  { name: "NESCAFÉ Sunrise", origin: "India", category: "Instant coffee", regions: ["gulf-middle-east", "southeast-asia"] },
  { name: "MAGGI Masala-Ae-Magic", origin: "India", category: "Packaged foods", regions: ["europe", "north-america", "gulf-middle-east"] },
];

export const featuredBrands = brands.slice(0, 14);

export function brandsForRegion(slug: string) {
  return brands.filter((brand) => brand.regions.includes(slug)).slice(0, 5);
}
