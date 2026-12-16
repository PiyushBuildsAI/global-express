import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, BadgeCheck, Globe2, Ship, TrendingUp } from "lucide-react";
import { BrandMarquee } from "@/components/brand-marquee";
import { CtaBand, PageHero } from "@/components/ui";
import { brands, indianExportBrands } from "@/lib/brands";
import { seoKeywords } from "@/lib/seo";

export const metadata: Metadata = {
  title: { absolute: "What Is Importing & Exporting in India | Trade Insights" },
  description:
    "Product-level import and export opportunities in India, foreign and luxury brands entering the market, and Indian brands selling overseas — with the sourcing routes behind them.",
  keywords: [
    ...seoKeywords.markets,
    "what is importing and exporting in India",
    "import opportunities India",
    "export opportunities from India",
    "brands entering India",
    "Indian brands exporting",
    "India trade data 2025",
  ],
  alternates: { canonical: "/trade-insights" },
};

const opportunities = [
  { product: "Doped silicon wafers", direction: "Import", market: "Semiconductor supply chain" },
  { product: "Safety glass", direction: "Import", market: "China, other suppliers" },
  { product: "Lithium-ion battery cells", direction: "Import", market: "China, South Korea" },
  { product: "Silver powder", direction: "Import", market: "Global suppliers" },
  { product: "Viscose staple-fibre yarn", direction: "Import", market: "Textile manufacturers" },
  { product: "Liquid glucose", direction: "Export", market: "Vietnam" },
  { product: "Organic palmyra jaggery powder", direction: "Export", market: "Bulgaria" },
  { product: "Frozen food products", direction: "Export", market: "Canada" },
  { product: "Sinduri pomegranates", direction: "Export", market: "Dubai" },
  { product: "Networking equipment", direction: "Export", market: "USA, Netherlands" },
] as const;

const enteringBrands = [
  { brand: "Medicube", country: "South Korea", product: "Age-R skincare devices, PDRN skincare" },
  { brand: "CALPIS", country: "Japan", product: "Fermented milk drinks" },
  { brand: "Yves Rocher", country: "France", product: "Botanical skincare and cosmetics" },
  { brand: "SKIMS", country: "USA", product: "Shapewear and clothing" },
  { brand: "Rare Beauty", country: "USA", product: "Makeup and cosmetics" },
  { brand: "Fazer", country: "Finland", product: "Premium chocolates" },
] as const;

const indianExporters = [
  { brand: "Kama Ayurveda", product: "Oils, skincare", opportunity: "International wellness" },
  { brand: "Welspun", product: "Bedsheets, towels", opportunity: "USA, Europe" },
  { brand: "Aashirvaad", product: "Atta, besan", opportunity: "Overseas Indian consumers" },
  { brand: "MAGGI Masala-Ae-Magic", product: "Masala seasoning", opportunity: "UK, USA, UAE" },
  { brand: "NESCAFÉ Sunrise", product: "Instant coffee", opportunity: "UAE, Saudi Arabia, Singapore" },
] as const;

const luxuryBrands = brands;
const indiaBrands = indianExportBrands;

export default function TradeInsightsPage() {
  return (
    <>
      <PageHero
        eyebrow="Trade intelligence"
        title={
          <>
            What is actually moving in{" "}
            <span className="text-sky-2">India&apos;s trade</span>.
          </>
        }
        intro="Product-level opportunities, foreign brands entering India and Indian brands selling abroad — a working list our desk uses for conversations, not a prediction of profit."
        crumbs={[{ label: "Trade Insights", href: "/trade-insights" }]}
        image="/images/port-aerial.jpg"
        imageAlt="Aerial view of a container port"
        meta={[
          { label: "Product leads", value: String(opportunities.length) },
          { label: "Brand entries", value: String(enteringBrands.length) },
          { label: "Indian exports", value: String(indianExporters.length) },
          { label: "Watch imports", value: "CHF 296m" },
        ]}
        actions={[
          { label: "Discuss a product", href: "/contact?type=general", primary: true },
          { label: "Global markets", href: "/global-markets" },
        ]}
      />

      <section className="border-b border-line bg-white py-5">
        <div className="shell flex flex-col gap-2 text-[11.5px] leading-5 text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            Compiled from reported trade movements, public market-entry announcements,
            company newsrooms and investor disclosures.
          </p>
          <p className="shrink-0 text-[10.5px] font-semibold text-ink/60">
            Not a forecast of profitability.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">01 · Product opportunities</p>
              <h2 className="display mt-3 text-[27px] sm:text-[34px]">
                Specific products with real trade movement
              </h2>
              <p className="mt-2 max-w-[560px] text-[13px] leading-6 text-muted">
                Each row is a product where reported movements show an active lane. If one
                is close to your line of business, send the specification and we will map
                the factory or the overseas source.
              </p>
            </div>
            <Link href="/contact?type=general" className="btn btn-outline-dark">
              Send a product brief
              <ArrowUpRight size={14} strokeWidth={2.2} />
            </Link>
          </div>

          <div className="mt-6 overflow-hidden rounded-2xl border border-line bg-white">
            <div className="hidden grid-cols-[1.4fr_0.5fr_1.1fr] gap-4 border-b border-line bg-paper/60 px-5 py-3 text-[10px] font-bold uppercase tracking-[0.1em] text-muted sm:grid">
              <span>Product</span>
              <span>Direction</span>
              <span>Market / source</span>
            </div>
            {opportunities.map((item) => (
              <div
                key={item.product}
                className="grid gap-2 border-b border-line px-5 py-4 last:border-b-0 sm:grid-cols-[1.4fr_0.5fr_1.1fr] sm:items-center sm:gap-4"
              >
                <p className="text-[13px] font-bold text-ink">{item.product}</p>
                <p>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[9.5px] font-extrabold uppercase tracking-[0.08em] ${
                      item.direction === "Import"
                        ? "bg-royal/10 text-royal"
                        : "bg-leaf/10 text-leaf"
                    }`}
                  >
                    {item.direction === "Import" ? <Ship size={10} /> : <Globe2 size={10} />}
                    {item.direction}
                  </span>
                </p>
                <p className="text-[12px] text-ink/65">{item.market}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-white py-10">
        <div className="shell grid gap-6 md:grid-cols-[1.1fr_1fr] md:items-center">
          <div>
            <p className="eyebrow">Signal · Swiss watches</p>
            <h2 className="display mt-3 text-[26px] sm:text-[32px]">
              India&apos;s Swiss-watch imports reached{" "}
              <span className="text-royal">CHF 296 million</span> in 2025.
            </h2>
            <p className="mt-2 text-[13px] leading-6 text-muted">
              Reported at roughly 35% above 2023 levels — a clear signal for luxury retail,
              authorised distribution and after-sales supply. Figures are as reported by
              trade press; confirm before quoting them commercially.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-2.5">
            {[
              { value: "CHF 296m", label: "2025 imports" },
              { value: "+35%", label: "vs 2023" },
              { value: String(luxuryBrands.length), label: "luxury brands in view" },
            ].map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-line bg-paper/60 p-4">
                <p className="text-[20px] font-extrabold leading-none text-ink">{stat.value}</p>
                <p className="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-muted">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="shell grid gap-10 lg:grid-cols-2">
          <div>
            <p className="eyebrow">02 · Entering India</p>
            <h2 className="display mt-3 text-[25px] sm:text-[30px]">
              Foreign brands expanding in India
            </h2>
            <p className="mt-2 text-[12.5px] leading-6 text-muted">
              Documented entries and expansion announcements. A brand being present in India
              does not automatically mean an open import lane — but it does show where
              demand, retail and distribution are moving.
            </p>
            <div className="mt-5 overflow-hidden rounded-2xl border border-line bg-white">
              {enteringBrands.map((item) => (
                <div
                  key={item.brand}
                  className="grid gap-1 border-b border-line px-4 py-3.5 last:border-b-0 sm:grid-cols-[0.9fr_0.7fr_1.4fr] sm:items-center"
                >
                  <p className="text-[13px] font-bold text-ink">{item.brand}</p>
                  <p className="text-[10.5px] font-semibold uppercase tracking-[0.06em] text-muted">
                    {item.country}
                  </p>
                  <p className="text-[11.5px] leading-5 text-ink/70">{item.product}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="eyebrow">03 · Going global</p>
            <h2 className="display mt-3 text-[25px] sm:text-[30px]">
              Indian brands exporting specific products
            </h2>
            <p className="mt-2 text-[12.5px] leading-6 text-muted">
              Where Indian brands already sell abroad, the category usually has room for a
              second supplier. These are the lanes we watch for private-label and
              distributor conversations.
            </p>
            <div className="mt-5 overflow-hidden rounded-2xl border border-line bg-white">
              {indianExporters.map((item) => (
                <div
                  key={item.brand}
                  className="grid gap-1 border-b border-line px-4 py-3.5 last:border-b-0 sm:grid-cols-[0.9fr_1.1fr_1fr] sm:items-center"
                >
                  <p className="text-[13px] font-bold text-ink">{item.brand}</p>
                  <p className="text-[11.5px] leading-5 text-ink/70">{item.product}</p>
                  <p className="text-[10.5px] font-semibold text-muted">{item.opportunity}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-white py-12">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Brand desk</p>
              <h2 className="display mt-3 text-[26px] sm:text-[32px]">
                Luxury watches, fashion, beauty, cars and lifestyle
              </h2>
              <p className="mt-2 max-w-[620px] text-[12.5px] leading-6 text-muted">
                Our brand desk handles enquiries across luxury categories — watches,
                fashion, leather goods, jewellery, beauty, automobiles, footwear, fine
                spirits and home lifestyle — plus Indian export brands. Brand names are
                trademarks of their owners; references describe product categories and
                distribution channels, not endorsement.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link href="/brands" className="btn btn-outline-dark">
                Brands we work with
                <ArrowUpRight size={14} strokeWidth={2.2} />
              </Link>
              <Link href="/contact?type=partner" className="btn btn-outline-dark">
                Discuss distribution
                <ArrowUpRight size={14} strokeWidth={2.2} />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-7 space-y-0 border-y border-line">
          <BrandMarquee brands={luxuryBrands.slice(0, 33)} />
          <BrandMarquee brands={luxuryBrands.slice(33)} />
          <BrandMarquee brands={indiaBrands} />
        </div>

        <div className="shell mt-6 grid gap-4 sm:grid-cols-3">
          {[
            {
              icon: BadgeCheck,
              title: "Authentic channels",
              copy: "Authorised retail, distribution and after-sales support — not grey-market supply.",
            },
            {
              icon: TrendingUp,
              title: "Category demand",
              copy: "Luxury watches, performance footwear and premium fashion are growing faster than mass retail in India.",
            },
            {
              icon: Globe2,
              title: "Both directions",
              copy: "Import for Indian retail, or take Indian brands and products into overseas distribution.",
            },
          ].map(({ icon: Icon, title, copy }) => (
            <div key={title} className="rounded-2xl border border-line bg-paper/50 p-4">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-royal ring-1 ring-line">
                <Icon size={17} strokeWidth={2} />
              </span>
              <p className="mt-3 text-[13px] font-bold text-ink">{title}</p>
              <p className="mt-1 text-[11.5px] leading-5 text-muted">{copy}</p>
            </div>
          ))}
        </div>
      </section>

      <CtaBand
        title="A product on this page is close to your business?"
        copy="Send the product, volume and destination. We will tell you whether there is a real source, a realistic landed cost and a lane worth pursuing."
        primary={{ label: "Start an enquiry", href: "/contact?type=general" }}
        secondary={{ label: "Browse the product directory", href: "/products" }}
      />

      <section className="border-t border-line bg-white py-8">
        <div className="shell">
          <BrandMarquee brands={luxuryBrands.slice(0, 20)} tone="dark" />
        </div>
      </section>
    </>
  );
}
