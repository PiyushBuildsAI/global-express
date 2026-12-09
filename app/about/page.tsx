import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Globe2,
  Handshake,
  MapPin,
  Scale,
  ShieldCheck,
  Target,
} from "lucide-react";
import { CtaBand, PageHero } from "@/components/ui";
import { WhoWeWorkWith } from "@/components/who-we-work-with";
import { site } from "@/lib/site";
import { seoKeywords } from "@/lib/seo";

export const metadata: Metadata = {
  title: "About Our India Trade House Since 2016",
  description:
    "Global Express is a Ludhiana-based import, export and sourcing company. Since 2016 we have connected Indian manufacturers with buyers in 45 markets.",
  keywords: [...seoKeywords.about],
  alternates: { canonical: "/about" },
};

const values = [
  {
    icon: Target,
    title: "Our vision",
    copy: "To be the sourcing partner international buyers trust first when they think of India — and the desk Indian businesses call when they need the world.",
  },
  {
    icon: Handshake,
    title: "Our mission",
    copy: "To make cross-border trade predictable: the right manufacturer, the agreed quality, a clear price and a shipment that arrives when promised.",
  },
  {
    icon: Scale,
    title: "Our approach",
    copy: "We buy and coordinate directly. We inspect before we ship. We quote what we can deliver, and we keep supplier and commercial information private.",
  },
];

const desks = [
  { title: "Sourcing desk", copy: "Manufacturer search, capability checks, samples and specification matching." },
  { title: "Commercial desk", copy: "Quotations, landed cost, negotiation, proforma and commercial invoices." },
  { title: "Quality desk", copy: "Material review, in-process checks and pre-shipment inspection coordination." },
  { title: "Logistics desk", copy: "Freight booking, port handling, customs coordination and shipment updates." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Since 2016"
        title={
          <>
            An Indian trade house the world has relied on for{" "}
            <span className="text-sky-2">10 years</span>.
          </>
        }
        intro="Global Express began as a regional sourcing desk in India. Today the same team coordinates manufacturers across every Indian state and suppliers across nine world regions — still with one manager accountable for your file."
        crumbs={[{ label: "About Us", href: "/about" }]}
        image="/images/ship-at-sea.jpg"
        imageAlt="Container ship at sea carrying export cargo"
        meta={[
          { label: "Founded", value: site.founded },
          { label: "States & UTs", value: "36" },
          { label: "Product verticals", value: "38" },
          { label: "Market regions", value: "9" },
        ]}
        actions={[
          { label: "Talk to the trade desk", href: "/contact", primary: true },
          { label: "How we work", href: "/how-it-works" },
        ]}
      />

      <section className="py-12 md:py-16">
        <div className="shell grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line">
            <Image
              src="/images/port-aerial.jpg"
              alt="Aerial view of a container terminal"
              fill
              quality={88}
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-x-3 bottom-3 rounded-xl bg-navy/85 px-4 py-3 backdrop-blur-sm">
              <p className="text-[10.5px] font-bold uppercase tracking-[0.1em] text-sky-2">
                Headquarters
              </p>
              <p className="mt-1 text-[12.5px] font-semibold text-white">
                Corporate office — 66 Basant Avenue, Pakhowal Road, Ludhiana
              </p>
            </div>
          </div>

          <div>
            <p className="eyebrow">Our story</p>
            <h2 className="display mt-3 text-[27px] sm:text-[34px]">
              Built on relationships, not listings
            </h2>
            <div className="mt-4 space-y-3 text-[13px] leading-6 text-ink/70">
              <p>
                In 2016, Indian manufacturing was opening to the world but buyers
                abroad had no reliable way to reach the right factory. We started by
                sourcing textiles and engineering goods for a handful of overseas
                importers — visiting units, checking capacity, standing on the
                factory floor at inspection.
              </p>
              <p>
                A decade later the categories have widened to 38 verticals
                and the network spans every state, but the operating model has not
                changed. We know the manufacturers personally, we negotiate directly,
                and we do not hand your file to a third party.
              </p>
              <p>
                That is why buyers return: not because we list the most suppliers, but
                because the supplier we introduce is the right one — and because what
                leaves the factory is what was agreed.
              </p>
            </div>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[11.5px] font-semibold text-ink/75">
              <span className="flex items-center gap-1.5">
                <BadgeCheck size={14} className="text-leaf" strokeWidth={2.2} />
                Direct manufacturer access
              </span>
              <span className="flex items-center gap-1.5">
                <ShieldCheck size={14} className="text-royal" strokeWidth={2.2} />
                Inspection discipline
              </span>
              <span className="flex items-center gap-1.5">
                <Globe2 size={14} className="text-royal" strokeWidth={2.2} />
                Nine trade regions
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-line py-12 md:py-16">
        <div className="shell grid gap-8 lg:grid-cols-[0.42fr_0.58fr] lg:items-center">
          <div className="relative aspect-[4/5] w-full max-w-[420px] overflow-hidden rounded-2xl border border-line bg-white">
            <Image
              src="/images/chandan-girdhar.jpg"
              alt="Chandan Girdhar, founder of Global Express"
              fill
              quality={90}
              sizes="(min-width: 1024px) 32vw, (min-width: 640px) 420px, 100vw"
              className="object-cover object-top"
            />
            <div className="absolute inset-x-3 bottom-3 rounded-xl bg-navy/88 px-4 py-3 backdrop-blur-sm">
              <p className="text-[15px] font-bold text-white">Chandan Girdhar</p>
              <p className="mt-0.5 text-[10px] font-bold uppercase tracking-[0.1em] text-sky-2">
                Founder &amp; Managing Director
              </p>
            </div>
          </div>

          <div>
            <p className="eyebrow">The founder</p>
            <h2 className="display mt-3 text-[27px] sm:text-[34px]">
              &ldquo;Know the factory. Inspect the goods. Keep one person
              accountable.&rdquo;
            </h2>
            <div className="mt-4 space-y-3 text-[13px] leading-6 text-ink/70">
              <p>
                Chandan Girdhar founded Global Express in {site.founded} with a
                simple observation: buyers abroad did not need another directory of
                suppliers, they needed someone on the factory floor who could tell
                them the truth about capacity, quality and timing.
              </p>
              <p>
                That principle still runs the company. Every engagement has a named
                manager, every consignment is inspected before it ships, and no
                supplier name, rate or sourcing arrangement leaves the file.
              </p>
            </div>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[11.5px] font-semibold text-ink/75">
              <span className="flex items-center gap-1.5">
                <BadgeCheck size={14} className="text-leaf" strokeWidth={2.2} />
                Founder-led since {site.founded}
              </span>
              <span className="flex items-center gap-1.5">
                <ShieldCheck size={14} className="text-royal" strokeWidth={2.2} />
                Confidential by default
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-white py-12 md:py-16">
        <div className="shell">
          <div className="grid gap-2.5 md:grid-cols-3">
            {values.map(({ icon: Icon, title, copy }) => (
              <article key={title} className="rounded-2xl border border-line bg-paper/50 p-5">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-royal ring-1 ring-line">
                  <Icon size={19} strokeWidth={1.9} />
                </span>
                <h3 className="mt-4 text-[16px] font-extrabold text-ink">{title}</h3>
                <p className="mt-2 text-[12.5px] leading-6 text-muted">{copy}</p>
              </article>
            ))}
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="eyebrow">The people on your file</p>
              <h2 className="display mt-3 text-[26px] sm:text-[32px]">
                Four desks. One accountable manager.
              </h2>
              <p className="mt-3 max-w-[380px] text-[13px] leading-6 text-muted">
                Each engagement is led by a named relationship manager who draws on
                specialist desks — so nothing is lost between sourcing, documents and
                freight.
              </p>
              <div className="mt-5">
                <Link href="/our-network" className="btn btn-outline-dark">
                  How our network works
                  <ArrowUpRight size={14} strokeWidth={2.2} />
                </Link>
              </div>
            </div>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {desks.map((desk, index) => (
                <div key={desk.title} className="rounded-xl border border-line bg-white p-4">
                  <span className="text-[10px] font-extrabold text-royal/45">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-1.5 text-[13px] font-bold text-ink">{desk.title}</h3>
                  <p className="mt-1.5 text-[11.5px] leading-5 text-muted">{desk.copy}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="shell grid gap-8 lg:grid-cols-2">
          <div>
            <p className="eyebrow">What we stand for</p>
            <h2 className="display mt-3 text-[27px] sm:text-[34px]">
              The commitments we do not trade away
            </h2>
            <p className="mt-3 max-w-[440px] text-[13px] leading-6 text-muted">
              Our reputation was built over decades, one shipment at a time. These
              principles protect it.
            </p>
            <div className="mt-5">
              <Link href="/contact" className="btn btn-royal group">
                Start a conversation
                <ArrowRight size={14} strokeWidth={2.2} className="transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
          <ul className="space-y-2.5">
            {[
              ["We do not operate a public supplier marketplace.", "Supplier identities, contacts and rates stay private. You get a vetted source, not a directory listing."],
              ["We quote only what we can deliver.", "Capacity is confirmed before a price is issued. Delivery windows include realistic production and transit time."],
              ["We inspect before we ship.", "Material, in-process and pre-shipment checks are part of the standard file — not an optional extra."],
              ["We publish only verified claims.", "Company details, registrations and capabilities shown on this site are ones we can substantiate."],
            ].map(([title, copy]) => (
              <li key={title} className="flex gap-3 rounded-xl border border-line bg-white p-4">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-leaf/12 text-leaf">
                  <BadgeCheck size={12} strokeWidth={2.6} />
                </span>
                <span>
                  <span className="block text-[12.5px] font-bold text-ink">{title}</span>
                  <span className="mt-1 block text-[11.5px] leading-5 text-muted">{copy}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-line bg-white py-10">
        <div className="shell flex flex-wrap items-center justify-between gap-4">
          <p className="flex items-center gap-2 text-[12px] text-muted">
            <MapPin size={14} className="text-royal" strokeWidth={2.2} />
            {site.location} · {site.hours}
          </p>
          <p className="text-[12px] text-muted">
            {site.email} · {site.phone}
          </p>
        </div>
      </section>

      <WhoWeWorkWith />

      <CtaBand
        title="Work with a trade house that remembers your file."
        copy="Tell us what you are buying or selling. We will tell you honestly whether we can source it, at what price and by when."
        primary={{ label: "Talk to the trade desk", href: "/contact" }}
        secondary={{ label: "See our services", href: "/export-services" }}
      />
    </>
  );
}
