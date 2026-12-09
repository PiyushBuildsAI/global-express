import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, Globe2, Ship } from "lucide-react";
import { CtaBand, PageHero } from "@/components/ui";
import { marketRegions } from "@/lib/markets";
import { marketKeywords, marketSeoDescription, marketSeoTitle } from "@/lib/seo";

export function generateStaticParams() {
  return marketRegions.map((region) => ({ slug: region.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/global-markets/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const region = marketRegions.find((item) => item.slug === slug);
  if (!region) return { title: "Market" };
  return {
    title: marketSeoTitle(region),
    description: marketSeoDescription(region),
    keywords: marketKeywords(region),
    alternates: { canonical: `/global-markets/${region.slug}` },
    openGraph: { title: `${region.name} — Global Express`, description: region.overview },
  };
}

export default async function MarketPage({ params }: PageProps<"/global-markets/[slug]">) {
  const { slug } = await params;
  const region = marketRegions.find((item) => item.slug === slug);
  if (!region) notFound();

  const others = marketRegions.filter((item) => item.slug !== region.slug);

  return (
    <>
      <PageHero
        eyebrow="Market profile"
        title={region.name}
        intro={region.overview}
        crumbs={[
          { label: "Global Markets", href: "/global-markets" },
          { label: region.name, href: `/global-markets/${region.slug}` },
        ]}
        image={region.image}
        imageAlt={region.name}
        meta={[
          { label: "Markets", value: String(region.markets.length) },
          { label: "Key sectors", value: String(region.sectors.length) },
          { label: "Opportunities", value: String(region.opportunities.length) },
          { label: "Gateway", value: "India" },
        ]}
        actions={[
          { label: "Discuss this market", href: "/contact", primary: true },
          { label: "All markets", href: "/global-markets" },
        ]}
      />

      <section className="py-12 md:py-16">
        <div className="shell grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          <div>
            <p className="eyebrow">Coverage</p>
            <h2 className="display mt-3 text-[26px] sm:text-[32px]">
              Trade support across {region.name}
            </h2>
            <p className="mt-3 text-[13.5px] leading-7 text-ink/70">
              We work with buyers, distributors and manufacturers in this region on
              sourcing from India, imports into India and coordinated freight. Country
              pages are added as coverage expands; we do not claim offices or
              partnerships we cannot verify.
            </p>

            <div className="mt-6">
              <h3 className="text-[12px] font-bold uppercase tracking-[0.08em] text-muted">
                Markets covered
              </h3>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {region.markets.map((market) => (
                  <span key={market} className="chip">
                    {market}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <h3 className="text-[12px] font-bold uppercase tracking-[0.08em] text-muted">
                Trade opportunities
              </h3>
              <ul className="mt-2.5 space-y-2">
                {region.opportunities.map((opportunity) => (
                  <li
                    key={opportunity}
                    className="flex items-start gap-2.5 rounded-xl border border-line bg-white px-4 py-3 text-[12px] leading-5 text-ink/75"
                  >
                    <ArrowUpRight size={13} className="mt-0.5 shrink-0 text-royal" strokeWidth={2.2} />
                    {opportunity}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-3 lg:sticky lg:top-24">
            <div className="card p-5">
              <p className="flex items-center gap-2 text-[10.5px] font-bold uppercase tracking-[0.1em] text-royal">
                <Globe2 size={13} strokeWidth={2.2} />
                Key sectors
              </p>
              <ul className="mt-3 space-y-2">
                {region.sectors.map((sector) => (
                  <li key={sector} className="flex items-center justify-between border-b border-line pb-2 text-[11.5px] text-ink/75 last:border-b-0 last:pb-0">
                    {sector}
                    <ArrowRight size={12} className="text-royal/30" strokeWidth={2.2} />
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-line bg-ivory p-5">
              <p className="flex items-center gap-2 text-[10.5px] font-bold uppercase tracking-[0.1em] text-royal">
                <Ship size={13} strokeWidth={2.2} />
                Port & routing focus
              </p>
              <p className="mt-2 text-[11.5px] leading-5 text-ink/70">{region.portNote}</p>
            </div>
            <Link href="/contact" className="btn btn-royal group w-full">
              Enquire about this market
              <ArrowUpRight
                size={14}
                strokeWidth={2.2}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-white py-10">
        <div className="shell">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-[18px] font-extrabold tracking-[-0.02em] text-ink">
              Other regions
            </h2>
            <Link href="/global-markets" className="text-link text-royal hover:text-navy">
              All markets
              <ArrowRight size={13} strokeWidth={2.2} />
            </Link>
          </div>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {others.map((item) => (
              <Link key={item.slug} href={`/global-markets/${item.slug}`} className="chip">
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title={`Sourcing from or selling into ${region.name}?`}
        copy="Send the product, volume and destination. We will confirm the sourcing route, gateway and an indicative cost."
        primary={{ label: "Talk to the trade desk", href: "/contact" }}
        secondary={{ label: "Our network", href: "/our-network" }}
      />
    </>
  );
}
