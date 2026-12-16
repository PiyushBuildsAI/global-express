import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BadgeCheck, Globe2, ShieldCheck } from "lucide-react";
import { BrandMarquee } from "@/components/brand-marquee";
import { CtaBand, PageHero } from "@/components/ui";
import { brandCategories, brands, featuredBrands } from "@/lib/brands";
import { marketRegions } from "@/lib/markets";

export const metadata: Metadata = {
  title: { absolute: "Brands We Work With | Luxury Import & Export | Global Express" },
  description:
    "Luxury watches, fashion, jewellery, beauty, automobiles, spirits and lifestyle brands we handle import and export enquiries for — 60+ global names across nine categories.",
  keywords: [
    "luxury brands import India",
    "luxury brands export India",
    "brand distribution India",
    "luxury watch import India",
    "luxury fashion import India",
    "luxury jewellery import India",
    "luxury beauty brands India",
    "luxury car import India",
    "premium brands sourcing India",
  ],
  alternates: { canonical: "/brands" },
  openGraph: {
    title: "Brands We Work With — Global Express",
    description:
      "65 luxury brands across watches, fashion, jewellery, beauty, automobiles, spirits and lifestyle that our brand desk handles enquiries for.",
    images: [{ url: "/images/containers-aerial.jpg", alt: "Aerial view of shipping containers" }],
  },
};

const relatedPages = [
  { label: "Import services", href: "/import-services", copy: "Bring brands and goods into India with duty and compliance handled." },
  { label: "Export services", href: "/export-services", copy: "Move Indian products and brands into overseas markets." },
  { label: "Trade insights", href: "/trade-insights", copy: "Reported product lanes and brands entering India." },
  { label: "Global markets", href: "/global-markets", copy: "Region-by-region trade routes and demand notes." },
  { label: "Product directory", href: "/products", copy: "38 sourcing categories for Indian products." },
  { label: "Contact the brand desk", href: "/contact?type=import", copy: "Send a brand, quantity and destination for a feasibility check." },
];

export default function BrandsPage() {
  const grouped = brandCategories.map((category) => ({
    category,
    items: brands.filter((brand) => brand.category === category),
  }));

  return (
    <>
      <PageHero
        eyebrow="Brand & category desk"
        title="Brands we work with"
        intro="Luxury watches, fashion, jewellery, beauty, automobiles, spirits and lifestyle — the global names our desk handles import and export enquiries for, across every luxury category."
        crumbs={[{ label: "Brands We Work With", href: "/brands" }]}
        image="/images/containers-aerial.jpg"
        imageAlt="Aerial view of shipping containers at a port"
        meta={[
          { label: "Brands in view", value: String(brands.length) },
          { label: "Luxury categories", value: String(brandCategories.length) },
          { label: "Trade regions", value: String(marketRegions.length) },
          { label: "Channels", value: "Verified" },
        ]}
        actions={[
          { label: "Discuss a brand enquiry", href: "/contact?type=import", primary: true },
          { label: "Import services", href: "/import-services" },
        ]}
      />

      <section className="border-b border-line bg-white py-6">
        <div className="shell">
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-royal">
            {brands.length} brands · {brandCategories.length} categories
          </p>
          <div className="mt-3">
            <BrandMarquee brands={featuredBrands} />
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="shell">
          <p className="eyebrow">Luxury brand directory</p>
          <h2 className="display mt-3 text-[27px] sm:text-[34px]">
            Big names across watches, fashion, beauty, cars and more
          </h2>
          <p className="mt-2 max-w-[660px] text-[13px] leading-6 text-muted">
            These are the brands our brand desk handles enquiries around. We work in both
            directions: import into India for retail, distribution and gifting, or export
            and place in overseas markets. Every enquiry is checked against the brand
            owner&apos;s channel rules before we quote.
          </p>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {grouped.map(({ category, items }) => (
              <div key={category} className="card p-5">
                <div className="flex items-baseline justify-between gap-3 border-b border-line pb-3">
                  <h3 className="text-[14px] font-extrabold tracking-[-0.01em] text-ink">
                    {category}
                  </h3>
                  <span className="shrink-0 rounded-full bg-ivory px-2 py-0.5 text-[10px] font-bold text-royal">
                    {items.length}
                  </span>
                </div>
                <ul className="mt-3 grid gap-2">
                  {items.map((brand) => (
                    <li
                      key={brand.name}
                      className="flex items-baseline justify-between gap-3 border-b border-line/60 pb-2 last:border-b-0 last:pb-0"
                    >
                      <span className="text-[12px] font-bold leading-4 text-ink/80">
                        {brand.name}
                      </span>
                      <span className="shrink-0 text-[9.5px] font-semibold uppercase tracking-[0.06em] text-muted/80">
                        {brand.origin}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="panel-navy noise mt-5 rounded-2xl p-5 text-white md:p-6">
            <div className="grid gap-5 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
              <div>
                <p className="eyebrow eyebrow-light">Can&apos;t find your brand?</p>
                <h3 className="display mt-2 text-[22px] sm:text-[26px]">
                  Ask for the brand you need.
                </h3>
                <p className="mt-2 max-w-[440px] text-[12.5px] leading-5 text-white/65">
                  Not every brand or product we can source is listed here. Tell us the brand,
                  product and destination — the brand desk checks availability, channel rules
                  and landed cost before you commit.
                </p>
              </div>
              <form
                action="/contact"
                method="get"
                className="flex flex-col gap-2.5 sm:flex-row sm:items-center"
              >
                <input type="hidden" name="type" value="brand" />
                <label htmlFor="brand-request" className="sr-only">
                  Brand, product and destination you are looking for
                </label>
                <input
                  id="brand-request"
                  name="request"
                  required
                  placeholder="Brand, product and destination…"
                  className="h-11 min-w-0 flex-1 rounded-xl border border-white/15 bg-white/10 px-3.5 text-[12.5px] text-white outline-none placeholder:text-white/40 focus:border-sky-2"
                />
                <button type="submit" className="btn btn-gold group shrink-0">
                  Ask for a brand
                  <ArrowRight
                    size={14}
                    strokeWidth={2.4}
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-white py-12">
        <div className="shell grid gap-4 sm:grid-cols-3">
          {[
            {
              icon: BadgeCheck,
              title: "Verified channels only",
              copy: "We buy through authorised distributors and confirmed sources, not grey-market stock. Brand-owner rules are checked before supply.",
            },
            {
              icon: Globe2,
              title: "Both directions",
              copy: "Import luxury goods into India for retail and gifting, or place Indian brands and products into overseas distribution.",
            },
            {
              icon: ShieldCheck,
              title: "Documents in order",
              copy: "Duty, labelling, restricted-item permits and destination compliance are checked with the brand and category.",
            },
          ].map(({ icon: Icon, title, copy }) => (
            <div key={title} className="rounded-2xl border border-line bg-paper/50 p-5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-royal ring-1 ring-line">
                <Icon size={17} strokeWidth={2} />
              </span>
              <p className="mt-3 text-[13px] font-bold text-ink">{title}</p>
              <p className="mt-1 text-[11.5px] leading-5 text-muted">{copy}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-12 md:py-14">
        <div className="shell">
          <p className="eyebrow">Keep exploring</p>
          <h2 className="display mt-3 text-[25px] sm:text-[31px]">Pages linked to the brand desk</h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {relatedPages.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group rounded-2xl border border-line bg-white p-4 transition-colors hover:border-royal/40"
              >
                <span className="flex items-center justify-between gap-3 text-[13px] font-bold text-ink transition-colors group-hover:text-royal">
                  {item.label}
                  <ArrowUpRight size={14} strokeWidth={2.2} className="shrink-0 text-royal/50" />
                </span>
                <span className="mt-1 block text-[11.5px] leading-5 text-muted">{item.copy}</span>
              </Link>
            ))}
          </div>
          <p className="mt-6 max-w-[720px] text-[11px] leading-5 text-muted">
            Brand names are trademarks of their owners. References describe categories and
            distribution channels our desk handles enquiries for. They do not state agency,
            dealership, partnership or endorsement. Supply is subject to brand-owner and
            channel confirmation.
          </p>
        </div>
      </section>

      <CtaBand
        title="Tell us the brand, quantity and destination."
        copy="Send the brand, product line, quantity and market. We will check the channel, the landed cost and the route before you commit."
        primary={{ label: "Send a brand enquiry", href: "/contact?type=import" }}
        secondary={{ label: "See import services", href: "/import-services" }}
      />
    </>
  );
}
