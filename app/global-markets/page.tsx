import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { GlobalMarketsMap } from "@/components/global-markets-map";
import { CtaBand, PageHero } from "@/components/ui";
import { marketRegions } from "@/lib/markets";
import { seoKeywords } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Global Markets | Export & Import from India",
  description:
    "Export from India to 45 markets across nine regions, or import into India from Europe, Asia, the Gulf and the Americas. Market profiles, sectors and freight.",
  keywords: [...seoKeywords.markets],
  alternates: { canonical: "/global-markets" },
};

const marketCount = marketRegions.reduce(
  (total, region) => total + region.markets.length,
  0
);

export default function GlobalMarketsPage() {
  return (
    <>
      <PageHero
        eyebrow="Global markets"
        title={
          <>
            Nine regions.{" "}
            <span className="text-sky-2">{marketCount} markets.</span>
          </>
        }
        intro="Where our buyers and suppliers are, and how we route cargo from India to each region. Country profiles are added as operations expand — only where we can genuinely support the trade."
        crumbs={[{ label: "Global Markets", href: "/global-markets" }]}
        image="/images/plane.jpg"
        imageAlt="Cargo aircraft at an international airport"
        meta={[
          { label: "Regions", value: String(marketRegions.length) },
          { label: "Markets", value: String(marketCount) },
          { label: "Indian ports", value: "13" },
          { label: "Freight modes", value: "4" },
        ]}
        actions={[
          { label: "Discuss a trade lane", href: "/contact", primary: true },
          { label: "Our network", href: "/our-network" },
        ]}
      />

      <section className="py-10 md:py-14">
        <div className="shell">
          <GlobalMarketsMap />
        </div>
      </section>

      <section className="border-t border-line bg-white py-12 md:py-16">
        <div className="shell">
          <h2 className="display text-[26px] sm:text-[32px]">Region profiles</h2>
          <p className="mt-2 max-w-[560px] text-[13px] leading-6 text-muted">
            Market overview, trade sectors, opportunities and the Indian gateway we
            plan for each region.
          </p>
          <div className="mt-6 grid gap-2.5 sm:grid-cols-2 xl:grid-cols-3">
            {marketRegions.map((region) => (
              <Link
                key={region.slug}
                href={`/global-markets/${region.slug}`}
                className="group overflow-hidden rounded-2xl border border-line bg-paper/40 transition-all duration-300 hover:-translate-y-0.5 hover:border-royal/30 hover:bg-white hover:shadow-[0_24px_50px_-38px_rgba(8,36,74,.6)]"
              >
                <div className="relative aspect-[16/8] overflow-hidden">
                  <Image
                    src={region.image}
                    alt={region.name}
                    fill
                    quality={80}
                    sizes="(min-width: 1280px) 30vw, (min-width: 640px) 46vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/20 to-transparent" />
                  <h3 className="absolute inset-x-3 bottom-2.5 text-[16px] font-extrabold text-white">
                    {region.name}
                  </h3>
                </div>
                <div className="p-4">
                  <p className="text-[10.5px] font-bold uppercase tracking-[0.08em] text-royal">
                    {region.markets.length} markets
                  </p>
                  <p className="mt-1.5 line-clamp-2 text-[11.5px] leading-5 text-muted">
                    {region.overview}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-bold text-royal">
                    Market profile
                    <ArrowUpRight
                      size={12}
                      strokeWidth={2.4}
                      className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Which market are you buying from or selling into?"
        copy="Tell us the country and the product. We will confirm the sourcing route, gateway port and realistic transit."
        primary={{ label: "Talk to the desk", href: "/contact" }}
        secondary={{ label: "Export services", href: "/export-services" }}
      />
    </>
  );
}
