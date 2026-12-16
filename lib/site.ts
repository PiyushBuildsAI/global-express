export const site = {
  name: "Global Express",
  legalName: "Global Express Trade & Sourcing",
  tagline: "Connecting India to the World. Connecting the World to India.",
  shortDescription:
    "India's import, export, product sourcing and international trade management partner.",
  description:
    "Global Express connects Indian manufacturers and products with international buyers, and helps Indian businesses source from markets worldwide through a private manufacturer network, in-house inspection and one accountable trade desk. Trusted since 2016.",
  metaDescription:
    "Import, export and product sourcing from India. Direct manufacturer access, inspection and one accountable trade desk. Trusted since 2016.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.globalexpress.group",
  email: "info@globalexpress.group",
  phone: "+91 911-555-3553",
  phoneHref: "tel:+919115553553",
  whatsapp: "https://wa.me/919115553553",
  location: "66 Basant Avenue, Pakhowal Road, Ludhiana, Punjab, India",
  offices: [
    { city: "Ludhiana", role: "Corporate office", state: "Punjab" },
    { city: "Noida", role: "Office", state: "Uttar Pradesh" },
    { city: "Chennai", role: "Office", state: "Tamil Nadu" },
    { city: "Pune", role: "Office", state: "Maharashtra" },
  ],
  hours: "Monday–Saturday, 09:30–18:30 IST",
  founded: "2016",
  socials: [
    // Instagram is shown but not clickable until the business profile is ready.
    { label: "Instagram", href: null },
    {
      label: "Facebook",
      href: "https://www.facebook.com/share/1dmC5NniqW/?mibextid=wwXIfr",
    },
  ],
} as const;

export const primaryNav = [
  { label: "Home", short: "Home", href: "/" },
  { label: "About Us", short: "About", href: "/about" },
  { label: "Export Services", short: "Export", href: "/export-services" },
  { label: "Import Services", short: "Import", href: "/import-services" },
  { label: "Product Sourcing", short: "Sourcing", href: "/product-sourcing" },
  { label: "Industries We Serve", short: "Industries", href: "/industries" },
  { label: "Global Markets", short: "Markets", href: "/global-markets" },
  { label: "Our Network", short: "Network", href: "/our-network" },
  { label: "How It Works", short: "Process", href: "/how-it-works" },
  { label: "Contact Us", short: "Contact", href: "/contact" },
] as const;

export const actionLinks = [
  { label: "Start Exporting", href: "/contact?type=export" },
  { label: "Start Importing", href: "/contact?type=import" },
  { label: "Become a Business Partner", href: "/contact?type=partner" },
] as const;

export const footerColumns = [
  {
    title: "Services",
    links: [
      { label: "Export services", href: "/export-services" },
      { label: "Import services", href: "/import-services" },
      { label: "Product sourcing", href: "/product-sourcing" },
      { label: "Logistics & freight", href: "/logistics" },
      { label: "How it works", href: "/how-it-works" },
    ],
  },
  {
    title: "Explore",
    links: [
      { label: "India sourcing map", href: "/our-network#india-map" },
      { label: "Global markets", href: "/global-markets" },
      { label: "Product directory", href: "/products" },
      { label: "Brands we work with", href: "/brands" },
      { label: "Trade insights", href: "/trade-insights" },
      { label: "Industries we serve", href: "/industries" },
      { label: "Our private network", href: "/our-network" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Global Express", href: "/about" },
      { label: "Contact the trade desk", href: "/contact" },
      { label: "Become a partner", href: "/contact?type=partner" },
      { label: "Careers", href: "/contact?type=careers" },
    ],
  },
] as const;

export const legalLinks = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Shipping & Refund Policy", href: "/shipping-refund" },
  { label: "Disclaimer", href: "/disclaimer" },
] as const;

export const trustMarkers = [
  { value: "28", label: "states covered" },
  { value: "8", label: "union territories" },
  { value: "38", label: "sourcing verticals" },
  { value: "45", label: "markets served" },
] as const;

export const photos = {
  hero: "/images/hero-port.jpg",
  shipAtSea: "/images/ship-at-sea.jpg",
  portAerial: "/images/port-aerial.jpg",
  containersAerial: "/images/containers-aerial.jpg",
  plane: "/images/plane.jpg",
  truck: "/images/truck.jpg",
  warehouse: "/images/warehouse.jpg",
} as const;
