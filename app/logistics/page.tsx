import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Plane, Ship, TrainFront, Warehouse } from "lucide-react";
import { CtaBand, PageHero, SectionHead } from "@/components/ui";
import { INDIA_PORTS } from "@/lib/india-shapes";
import { logisticsModes } from "@/lib/services";
import { seoKeywords } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Freight Forwarding India | Sea, Air & Rail",
  description:
    "Freight forwarding in India: sea and air freight, FCL and LCL, road and rail, port handling, customs coordination and shipment tracking.",
  keywords: [...seoKeywords.logistics],
  alternates: { canonical: "/logistics" },
};

const airports = ["Ahmedabad", "Mumbai", "Delhi NCR", "Chennai", "Bengaluru", "Kolkata", "Hyderabad"];
const icds = ["Tughlakabad", "Dadri", "Ludhiana", "Ahmedabad", "Nagpur", "Dighi", "Whitefield"];

export default function LogisticsPage() {
  return (
    <>
      <PageHero
        eyebrow="Logistics & freight"
        title={
          <>
            Booked once. Tracked <span className="text-sky-2">all the way</span>.
          </>
        }
        intro="Sea, air, road and rail — compared on transit, cost and cargo suitability, then booked and tracked under the same file as your order."
        crumbs={[{ label: "Logistics & Freight", href: "/logistics" }]}
        image="/images/truck.jpg"
        imageAlt="Freight truck moving export cargo"
        meta={[
          { label: "Freight modes", value: "4" },
          { label: "Major ports", value: String(INDIA_PORTS.length) },
          { label: "ICDs covered", value: "7" },
          { label: "Tracking", value: "Live" },
        ]}
        actions={[
          { label: "Request a freight quote", href: "/contact?type=logistics", primary: true },
          { label: "Export services", href: "/export-services" },
        ]}
      />

      <section className="py-12 md:py-16">
        <div className="shell">
          <SectionHead
            eyebrow="Freight modes"
            title="The right mode for the cargo, not the default"
            copy="We compare sailing and flight options, consolidation possibilities and inland movement before recommending a route."
          />
          <div className="mt-7 grid gap-2.5 sm:grid-cols-2 xl:grid-cols-3">
            {logisticsModes.map((mode) => (
              <div key={mode.title} className="rounded-2xl border border-line bg-white p-5">
                <div className="flex items-start justify-between gap-3">
                  <Ship size={20} className="text-royal" strokeWidth={1.8} />
                  <span className="rounded-full bg-paper px-2.5 py-1 text-[9.5px] font-bold uppercase tracking-[0.06em] text-royal">
                    {mode.tag}
                  </span>
                </div>
                <h3 className="mt-3.5 text-[14px] font-bold text-ink">{mode.title}</h3>
                <p className="mt-1.5 text-[11.5px] leading-5 text-muted">{mode.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-white py-12 md:py-16">
        <div className="shell grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="eyebrow">Indian gateways</p>
            <h2 className="display mt-3 text-[27px] sm:text-[34px]">
              Ports, airports and inland container depots
            </h2>
            <p className="mt-3 max-w-[480px] text-[13px] leading-6 text-muted">
              Cargo is routed through the gateway that fits the product, the buyer and
              the sailing schedule — including coastal and inland options where they
              reduce total cost.
            </p>
            <div className="mt-5 flex flex-wrap gap-1.5">
              {INDIA_PORTS.map((port) => (
                <span key={port.name} className="chip">
                  {port.name}
                </span>
              ))}
            </div>

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-line bg-paper p-4">
                <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.08em] text-royal">
                  <Plane size={14} strokeWidth={2.2} />
                  Air cargo
                </p>
                <p className="mt-2 text-[11.5px] leading-5 text-muted">{airports.join(" · ")}</p>
              </div>
              <div className="rounded-xl border border-line bg-paper p-4">
                <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.08em] text-royal">
                  <TrainFront size={14} strokeWidth={2.2} />
                  Inland container depots
                </p>
                <p className="mt-2 text-[11.5px] leading-5 text-muted">{icds.join(" · ")}</p>
              </div>
            </div>
          </div>

          <div className="panel-navy relative overflow-hidden rounded-2xl p-6 text-white md:p-8">
            <Warehouse size={90} strokeWidth={0.7} className="absolute -right-3 -top-3 text-white/10" />
            <p className="eyebrow eyebrow-light">One file</p>
            <h2 className="display mt-3 max-w-[340px] text-[26px]">
              Freight is not a separate errand
            </h2>
            <p className="mt-3 text-[12.5px] leading-6 text-white/60">
              Booking, port handling, customs coordination and delivery sit on the same
              file as the commercial order. Milestones are shared with you and, where
              you approve, with your buyer.
            </p>
            <ul className="mt-5 space-y-2 text-[11.5px] text-white/75">
              {[
                "Factory collection and export packing",
                "Container loading and stowage checks",
                "Customs broker coordination",
                "Shipment milestones until delivery",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-gold" />
                  {item}
                </li>
              ))}
            </ul>
            <Link href="/contact?type=logistics" className="btn btn-gold group mt-6">
              Request a freight quote
              <ArrowUpRight
                size={14}
                strokeWidth={2.2}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand
        title="Need a freight number before you commit?"
        copy="Send the cargo description, weight, origin and destination. We will compare modes and come back with transit and cost."
        primary={{ label: "Request a logistics quote", href: "/contact?type=logistics" }}
        secondary={{ label: "See export services", href: "/export-services" }}
      />
    </>
  );
}
