import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CtaBand, PageHero, SectionHead, industryIcons } from "@/components/ui";
import { CertificationSection } from "@/components/certification-marquee";
import { industries } from "@/lib/industries";
import { seoKeywords } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Industries We Serve | Import & Export India",
  description:
    "Industry-specific import and export support from India: agriculture, textiles, engineering, automotive, pharma, chemicals, electronics and energy.",
  keywords: [...seoKeywords.industries],
  alternates: { canonical: "/industries" },
};

const exportGroups = [
  { label: "Agricultural Products", href: "/products/agriculture-agricultural-commodities" },
  { label: "Rice & Food Grains", href: "/products/rice-wheat-pulses-grains" },
  { label: "Spices & Condiments", href: "/products/spices-tea-coffee" },
  { label: "Fruits & Vegetables", href: "/products/fruits-vegetables-processed-foods" },
  { label: "Processed Food", href: "/products/fruits-vegetables-processed-foods" },
  { label: "Textiles & Garments", href: "/products/fabrics-garments-apparel" },
  { label: "Leather Products", href: "/products/leather-footwear" },
  { label: "Handicrafts", href: "/products/handicrafts-decorative-products" },
  { label: "Engineering Goods", href: "/products/machinery-industrial-equipment" },
  { label: "Automobile Components", href: "/products/automobile-parts-components" },
  { label: "Industrial Machinery", href: "/products/machinery-industrial-equipment" },
  { label: "Chemicals", href: "/products/chemicals-industrial-chemicals" },
  { label: "Pharmaceuticals", href: "/products/pharmaceuticals-api" },
  { label: "Electronics", href: "/products/electrical-electronics" },
  { label: "Construction Materials", href: "/products/construction-materials" },
  { label: "Packaging Materials", href: "/products/paper-packaging-printing" },
  { label: "Metal & Steel Products", href: "/products/iron-steel-metal-products" },
  { label: "Renewable Energy Products", href: "/products/renewable-energy-solar-products" },
  { label: "Consumer Goods", href: "/products/household-consumer-goods" },
  { label: "Other Industrial Products", href: "/products/industrial-tools-hardware" },
];

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries we serve"
        title={
          <>
            We understand your{" "}
            <span className="text-sky-2">industry first</span>.
          </>
        }
        intro="Every sector has its own specification language, compliance requirements and logistics realities. Our desks are organised around those differences, not around generic product lists."
        crumbs={[{ label: "Industries We Serve", href: "/industries" }]}
        image="/images/automation.jpg"
        imageAlt="Automated production line in a manufacturing plant"
        meta={[
          { label: "Industries", value: String(industries.length) },
          { label: "Product verticals", value: "38" },
          { label: "Sourcing regions", value: "36" },
          { label: "Trade desks", value: "4" },
        ]}
        actions={[
          { label: "Discuss your sector", href: "/contact", primary: true },
          { label: "Browse products", href: "/products" },
        ]}
      />

      <section className="py-12 md:py-16">
        <div className="shell">
          <div className="grid gap-2.5 sm:grid-cols-2 xl:grid-cols-3">
            {industries.map((industry) => {
              const Icon = industryIcons[industry.icon] ?? ArrowUpRight;
              return (
                <Link
                  key={industry.slug}
                  href={`/industries/${industry.slug}`}
                  className="group overflow-hidden rounded-2xl border border-line bg-white transition-all duration-300 hover:-translate-y-0.5 hover:border-royal/30 hover:shadow-[0_24px_50px_-38px_rgba(8,36,74,.6)]"
                >
                  <div className="relative aspect-[16/7] overflow-hidden">
                    <Image
                      src={industry.image}
                      alt={industry.name}
                      fill
                      quality={80}
                      sizes="(min-width: 1280px) 30vw, (min-width: 640px) 46vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/20 to-transparent" />
                    <span className="absolute left-3 top-3 flex h-8 w-8 items-center justify-center rounded-lg bg-white/90 text-royal">
                      <Icon size={16} strokeWidth={2} />
                    </span>
                    <h2 className="absolute inset-x-3 bottom-2.5 text-[16px] font-extrabold text-white">
                      {industry.name}
                    </h2>
                  </div>
                  <div className="p-4">
                    <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-royal">
                      {industry.kicker}
                    </p>
                    <p className="mt-1.5 line-clamp-2 text-[11.5px] leading-5 text-muted">
                      {industry.summary}
                    </p>
                    <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-bold text-royal">
                      Industry profile
                      <ArrowUpRight
                        size={12}
                        strokeWidth={2.4}
                        className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-white py-12 md:py-16">
        <div className="shell">
          <SectionHead
            eyebrow="Export product groups"
            title="Twenty groups that cover most export enquiries"
            copy="Every group below is served. Each one links to the product desk that handles its specification, packing and documents."
            link="/products"
            linkLabel="Full product directory"
          />
          <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
            {exportGroups.map((group) => (
              <Link
                key={group.label}
                href={group.href}
                className="group flex items-center justify-between gap-2 rounded-xl border border-line bg-paper/50 px-3.5 py-3 text-[11.5px] font-bold text-ink/80 transition-colors hover:border-royal/30 hover:bg-white hover:text-royal"
              >
                {group.label}
                <ArrowUpRight
                  size={12}
                  strokeWidth={2.4}
                  className="shrink-0 text-royal/30 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-royal"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CertificationSection />

      <CtaBand
        title="Your sector, your specification, our network."
        copy="Tell us the industry and the product. We will route it to the desk that handles that category every week."
        primary={{ label: "Talk to the right desk", href: "/contact" }}
        secondary={{ label: "See sourcing models", href: "/product-sourcing" }}
      />
    </>
  );
}
