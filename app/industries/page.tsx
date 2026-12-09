import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CtaBand, PageHero, industryIcons } from "@/components/ui";
import { industries } from "@/lib/industries";
import { seoKeywords } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Industries We Serve | Import & Export India",
  description:
    "Industry-specific import and export support from India: agriculture, textiles, engineering, automotive, pharma, chemicals, electronics and energy.",
  keywords: [...seoKeywords.industries],
  alternates: { canonical: "/industries" },
};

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

      <CtaBand
        title="Your sector, your specification, our network."
        copy="Tell us the industry and the product. We will route it to the desk that handles that category every week."
        primary={{ label: "Talk to the right desk", href: "/contact" }}
        secondary={{ label: "See sourcing models", href: "/product-sourcing" }}
      />
    </>
  );
}
