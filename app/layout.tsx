import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { Analytics } from "@/components/analytics";
import { site } from "@/lib/site";
import { seoKeywords } from "@/lib/seo";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Global Express | Import Export Company in India",
    template: "%s | Global Express",
  },
  description: site.metaDescription,
  applicationName: site.name,
  keywords: [...seoKeywords.home, "customs clearance India", "freight forwarding India"],
  authors: [{ name: site.legalName }],
  creator: site.legalName,
  publisher: site.legalName,
  category: "International trade",
  alternates: { canonical: "/", languages: { "en-IN": "/" } },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: site.name,
    title: "Global Express — From India to the World. From the World to India.",
    description: site.metaDescription,
    images: [
      {
        url: "/images/hero-port.jpg",
        width: 1392,
        height: 752,
        alt: "Container ship, port cranes and a cargo aircraft at golden hour",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Global Express — India's Global Trade Partner",
    description: site.metaDescription,
    images: ["/images/hero-port.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
    other: process.env.BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION }
      : undefined,
  },
  icons: {
    icon: [
      { url: "/global_express_favicon.ico", sizes: "16x16 32x32 48x48", type: "image/x-icon" },
    ],
    shortcut: "/global_express_favicon.ico",
    apple: "/global_express_transparent.png",
  },
  formatDetection: { telephone: true, email: true, address: true },
  other: { "site-kind": "service", "page-type": "service" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a2350",
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${site.url}/#organization`,
  name: site.name,
  legalName: site.legalName,
  url: site.url,
  logo: {
    "@type": "ImageObject",
    url: `${site.url}/global_express_transparent.png`,
    width: 1254,
    height: 1254,
  },
  email: site.email,
  telephone: site.phone,
  foundingDate: site.founded,
  slogan: site.tagline,
  description: site.description,
  areaServed: "Worldwide",
  address: {
    "@type": "PostalAddress",
    streetAddress: "66 Basant Avenue, Pakhowal Road",
    addressLocality: "Ludhiana",
    addressRegion: "Punjab",
    addressCountry: "IN",
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    email: site.email,
    telephone: site.phone,
    availableLanguage: ["English", "Hindi", "Gujarati"],
  },
  knowsAbout: [
    "Import",
    "Export",
    "Product sourcing",
    "International trade",
    "Freight coordination",
    "Customs clearance",
    "Quality inspection",
  ],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${site.url}/#website`,
  url: site.url,
  name: site.name,
  inLanguage: "en-IN",
  publisher: { "@id": `${site.url}/#organization` },
  potentialAction: {
    "@type": "SearchAction",
    target: `${site.url}/products?q={search_term_string}`,
    "query-input": "required name=search_term_string",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html id="top" lang="en-IN" className={`${manrope.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-paper text-ink">
        <a
          href="#main"
          className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-full bg-gold px-4 py-3 text-xs font-bold uppercase tracking-[0.12em] text-ink transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <WhatsAppButton />
        <Analytics />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
      </body>
    </html>
  );
}
