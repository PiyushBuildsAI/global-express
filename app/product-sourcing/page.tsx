import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, EyeOff, Factory, Search, ShieldCheck } from "lucide-react";
import { CtaBand, PageHero, SectionHead } from "@/components/ui";
import { WhoWeWorkWith } from "@/components/who-we-work-with";
import { FaqJsonLd, FaqSection } from "@/components/faq";
import { ServiceJsonLd } from "@/components/service-json-ld";
import { networkPrinciples, sourcingModels } from "@/lib/services";
import { seoKeywords } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Sourcing Agent in India | Product & OEM Sourcing",
  description:
    "Work with a sourcing agent in India. We find and verify manufacturers for product sourcing, bulk procurement, custom manufacturing, OEM and private label.",
  keywords: [...seoKeywords.sourcing],
  alternates: { canonical: "/product-sourcing" },
};

const faqs = [
  {
    q: "What does a sourcing agent in India do?",
    a: "A sourcing agent identifies and verifies manufacturers, negotiates pricing, coordinates samples, inspection and documentation, and manages the shipment — so you deal with one accountable desk instead of many suppliers.",
  },
  {
    q: "How do you verify manufacturers?",
    a: "We check capability, capacity, certifications and references, and review samples before introduction. Supplier identities remain private and are shared only as needed to execute your order.",
  },
  {
    q: "Do you source small or custom quantities?",
    a: "Yes, where the manufacturer can produce economically. Custom, OEM and private-label programmes are quoted with tooling, minimum order quantity and lead time stated up front.",
  },
  {
    q: "Will you disclose my supplier or pricing to others?",
    a: "No. Manufacturer names, rates and sourcing arrangements are confidential and are never published or shared outside the engagement.",
  },
  {
    q: "How are your sourcing fees structured?",
    a: "Fees are agreed in the quotation — either a sourcing margin built into the price or a stated service fee, depending on the engagement. There are no hidden charges added after the order is confirmed.",
  },
];

const briefSteps = [
  {
    title: "Describe the product",
    copy: "Name, specification, target price, quantity and destination. A drawing, photo or sample reference helps.",
  },
  {
    title: "We search the network",
    copy: "We match the brief to manufacturers in our private network and confirm real capacity — not catalogue claims.",
  },
  {
    title: "Samples and verification",
    copy: "Samples, test reports and factory checks are coordinated before a commercial proposal is issued.",
  },
  {
    title: "Quote and production",
    copy: "You approve the price, specification and inspection plan; we manage production and dispatch.",
  },
];

export default function ProductSourcingPage() {
  return (
    <>
      <PageHero
        eyebrow="Product sourcing"
        title={
          <>
            Tell us what you need. We will find the{" "}
            <span className="text-sky-2">right factory</span>.
          </>
        }
        intro="A sourcing brief, not a shopping cart. Share the specification, volume and target price — we will match it against Indian manufacturers or international suppliers and come back with a verifiable option."
        crumbs={[{ label: "Product Sourcing", href: "/product-sourcing" }]}
        image="/images/welding.jpg"
        imageAlt="Fabrication work inside an Indian manufacturing unit"
        meta={[
          { label: "Verticals", value: "38" },
          { label: "Sourcing bases", value: "India + 9" },
          { label: "Middlemen", value: "Zero" },
          { label: "Supplier details", value: "Private" },
        ]}
        actions={[
          { label: "Send a sourcing brief", href: "/contact?type=export", primary: true },
          { label: "Browse categories", href: "/products" },
        ]}
      />

      <section className="py-12 md:py-16">
        <div className="shell">
          <SectionHead
            eyebrow="What we source"
            title="Eight sourcing models, one private network"
            copy="Whether you are buying a commodity, a component or a finished private-label product, the brief is handled by the same senior desk."
          />
          <div className="mt-7 grid gap-2.5 sm:grid-cols-2 xl:grid-cols-4">
            {sourcingModels.map((model, index) => (
              <div key={model.title} className="group rounded-2xl border border-line bg-white p-4 transition-colors hover:border-royal/30">
                <div className="flex items-center justify-between">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-royal/10 text-[10.5px] font-extrabold text-royal">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <Search size={14} className="text-royal/25" strokeWidth={2} />
                </div>
                <h3 className="mt-3 text-[13px] font-bold leading-5 text-ink">{model.title}</h3>
                <p className="mt-1.5 text-[11.5px] leading-5 text-muted">{model.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-white py-12 md:py-16">
        <div className="shell grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div>
            <p className="eyebrow">How a brief works</p>
            <h2 className="display mt-3 text-[27px] sm:text-[34px]">
              From a specification to a verified source
            </h2>
            <p className="mt-3 max-w-[440px] text-[13px] leading-6 text-muted">
              Most sourcing failures happen before the order — the wrong factory, an
              unclear specification or a price that cannot be held. We close those gaps
              first.
            </p>
            <ol className="mt-6 space-y-3">
              {briefSteps.map((step, index) => (
                <li key={step.title} className="flex gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-royal text-[10.5px] font-extrabold text-white">
                    {index + 1}
                  </span>
                  <span>
                    <span className="block text-[12.5px] font-bold text-ink">{step.title}</span>
                    <span className="mt-1 block text-[11.5px] leading-5 text-muted">{step.copy}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-line">
            <div className="panel-navy p-6 text-white md:p-8">
              <p className="eyebrow eyebrow-light">Private by design</p>
              <h2 className="display mt-3 max-w-[340px] text-[25px]">
                No public supplier directory. Ever.
              </h2>
              <p className="mt-3 max-w-[400px] text-[12.5px] leading-6 text-white/60">
                Manufacturer identities, contacts, commercial rates and sourcing
                arrangements are part of our private network. They are shared only
                where needed to execute your order.
              </p>
              <ul className="mt-5 space-y-2.5">
                {networkPrinciples.map((principle) => (
                  <li key={principle.title} className="flex items-start gap-2.5 text-[11.5px] leading-5 text-white/75">
                    <EyeOff size={13} className="mt-0.5 shrink-0 text-gold" strokeWidth={2.2} />
                    <span>
                      <span className="font-bold text-white">{principle.title}. </span>
                      {principle.copy}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="shell grid gap-3 sm:grid-cols-3">
          {[
            { icon: Factory, title: "Direct manufacturer access", copy: "We negotiate with the factory, not through a broker chain." },
            { icon: ShieldCheck, title: "Verified before introduction", copy: "Capability, documentation and capacity are checked first." },
            { icon: ArrowUpRight, title: "One accountable manager", copy: "The same person owns your brief from search to shipment." },
          ].map(({ icon: Icon, title, copy }) => (
            <div key={title} className="rounded-2xl border border-line bg-white p-5">
              <Icon size={20} className="text-royal" strokeWidth={1.9} />
              <h3 className="mt-3 text-[13.5px] font-bold text-ink">{title}</h3>
              <p className="mt-1.5 text-[11.5px] leading-5 text-muted">{copy}</p>
            </div>
          ))}
        </div>
        <div className="shell mt-8 flex flex-col gap-3 rounded-2xl border border-line bg-ivory p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-[13px] font-bold text-ink">Not sure which category fits?</p>
            <p className="mt-1 text-[11.5px] text-muted">
              Send the product description and we will route it to the right desk.
            </p>
          </div>
          <Link href="/contact" className="btn btn-royal shrink-0">
            Ask the desk
            <ArrowUpRight size={14} strokeWidth={2.2} />
          </Link>
        </div>
      </section>

      <FaqSection
        items={faqs}
        title="Working with a sourcing agent in India"
        intro="How verification, confidentiality and fees work before you share a specification with us."
      />

      <WhoWeWorkWith />

      <CtaBand
        title="Send us the brief. We will send back the source."
        copy="Specification, volume, target price and destination are enough to start. A manager will confirm feasibility and the next step."
        primary={{ label: "Send a sourcing brief", href: "/contact?type=export" }}
        secondary={{ label: "See the product directory", href: "/products" }}
      />

      <ServiceJsonLd
        name="Product sourcing in India"
        serviceType="Product sourcing and procurement"
        description="Private-network product sourcing from India and overseas: bulk procurement, custom manufacturing, OEM and private label, with verification and inspection."
        url="/product-sourcing"
      />
      <FaqJsonLd items={faqs} />
    </>
  );
}
