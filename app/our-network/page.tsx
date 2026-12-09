import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Lock, ShieldCheck } from "lucide-react";
import { GlobalMarketsMap } from "@/components/global-markets-map";
import { IndiaSourcingMap } from "@/components/india-sourcing-map";
import { CtaBand, PageHero, SectionHead } from "@/components/ui";
import { privateNetworkStats, networkPrinciples } from "@/lib/services";
import { sourcingStates } from "@/lib/india";
import { marketRegions } from "@/lib/markets";
import { seoKeywords } from "@/lib/seo";

export const metadata: Metadata = {
  title: "India Sourcing Network | 28 States & 8 UTs",
  description:
    "Global Express sources from all 28 Indian states and 8 union territories through a private manufacturer network. Supplier details stay confidential.",
  keywords: [...seoKeywords.network],
  alternates: { canonical: "/our-network" },
};

const marketCount = marketRegions.reduce(
  (total, region) => total + region.markets.length,
  0
);

export default function OurNetworkPage() {
  return (
    <>
      <PageHero
        eyebrow="Our network"
        title={
          <>
            Built over decades.{" "}
            <span className="text-sky-2">Kept private.</span>
          </>
        }
        intro="A working network of manufacturers, processors and logistics partners across India, and supplier relationships across nine world regions. You get the access — never the directory."
        crumbs={[{ label: "Our Network", href: "/our-network" }]}
        image="/images/ship-at-sea.jpg"
        imageAlt="Container vessel at sea"
        meta={[
          { label: "States & UTs", value: "36" },
          { label: "Product verticals", value: "38" },
          { label: "Market regions", value: "9" },
          { label: "Public listings", value: "0" },
        ]}
        actions={[
          { label: "Ask about coverage", href: "/contact", primary: true },
          { label: "Global markets", href: "/global-markets" },
        ]}
      />

      <section className="py-12 md:py-16">
        <div className="shell">
          <div className="grid gap-2.5 sm:grid-cols-2 xl:grid-cols-4">
            {privateNetworkStats.map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-line bg-white p-5">
                <p className="text-[30px] font-extrabold leading-none tracking-[-0.03em] text-royal">
                  {stat.value}
                </p>
                <p className="mt-2 text-[11.5px] leading-5 text-muted">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="india-map" className="scroll-mt-24 border-y border-line bg-white py-12 md:py-16">
        <div className="shell">
          <SectionHead
            eyebrow="India coverage"
            title="Every state and union territory, mapped to capability"
            copy={`${sourcingStates.length} sourcing regions with their industrial sectors, manufacturing hubs, product categories and export opportunities.`}
            link="/products"
            linkLabel="Product directory"
          />
          <div className="mt-7">
            <IndiaSourcingMap />
          </div>
          <div className="mt-5 grid gap-2.5 sm:grid-cols-2 xl:grid-cols-4">
            {networkPrinciples.map((principle) => (
              <div key={principle.title} className="rounded-xl border border-line bg-paper/60 p-4">
                <h3 className="text-[12px] font-bold text-ink">{principle.title}</h3>
                <p className="mt-1.5 text-[11px] leading-5 text-muted">{principle.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="shell">
          <SectionHead
            eyebrow="International network"
            title="Buyers and suppliers across nine regions"
            copy={`${marketCount} markets where we can support sourcing, export and import — with the Indian gateway port planned for each route.`}
            link="/global-markets"
            linkLabel="All market profiles"
          />
          <div className="mt-7">
            <GlobalMarketsMap />
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-white py-12 md:py-16">
        <div className="shell grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <p className="eyebrow">Confidentiality</p>
            <h2 className="display mt-3 text-[27px] sm:text-[34px]">
              What we will never publish
            </h2>
            <p className="mt-3 max-w-[460px] text-[13px] leading-6 text-muted">
              Our network is our business, and your commercial position depends on it
              staying private. This is how we protect both.
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <Link href="/contact" className="btn btn-royal group">
                Discuss your requirement
                <ArrowUpRight
                  size={14}
                  strokeWidth={2.2}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
              <Link href="/product-sourcing" className="btn btn-outline-dark">
                Sourcing models
              </Link>
            </div>
          </div>
          <ul className="grid gap-2.5 sm:grid-cols-2">
            {[
              ["Supplier identities", "No factory names, addresses or contacts on this website."],
              ["Commercial rates", "Buying prices and margins stay inside the engagement."],
              ["Sourcing arrangements", "Which factory makes which product is never disclosed publicly."],
              ["Customer files", "Your enquiries, quotations and shipment data are access-controlled."],
            ].map(([title, copy]) => (
              <li key={title} className="rounded-xl border border-line bg-paper/50 p-4">
                <Lock size={15} className="text-royal" strokeWidth={2.2} />
                <h3 className="mt-2.5 text-[12px] font-bold text-ink">{title}</h3>
                <p className="mt-1 text-[11px] leading-5 text-muted">{copy}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="shell mt-6">
          <p className="flex items-start gap-2 rounded-xl bg-ivory px-4 py-3 text-[11px] leading-5 text-ink/70">
            <ShieldCheck size={14} className="mt-0.5 shrink-0 text-royal" strokeWidth={2.2} />
            Supplier details, rates and internal sourcing arrangements are confidential. This
            website is a capability showcase, not a supplier marketplace.
          </p>
        </div>
      </section>

      <CtaBand
        title="Need a source we have not listed?"
        copy="Our coverage is broader than any public page. Tell us the product and we will confirm whether the network can supply it."
        primary={{ label: "Ask the sourcing desk", href: "/contact?type=export" }}
        secondary={{ label: "Explore product categories", href: "/products" }}
      />
    </>
  );
}
