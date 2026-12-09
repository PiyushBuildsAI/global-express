import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, FileCheck2, Ship, ShieldCheck } from "lucide-react";
import { CapabilityGrid, CtaBand, PageHero, ProcessSteps, SectionHead } from "@/components/ui";
import { WhoWeWorkWith } from "@/components/who-we-work-with";
import { FaqJsonLd, FaqSection } from "@/components/faq";
import { ServiceJsonLd } from "@/components/service-json-ld";
import { categories } from "@/lib/catalog";
import { exportCapabilities, exportSteps } from "@/lib/services";
import { seoKeywords } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Export from India | Documentation & Freight",
  description:
    "Export services from India: manufacturer sourcing, inspection, export documentation, customs and freight. One accountable export company for your shipment.",
  keywords: [...seoKeywords.export],
  alternates: { canonical: "/export-services" },
};

const faqs = [
  {
    q: "How do I start exporting from India?",
    a: "Send the product, specification, quantity and destination through the enquiry form. We confirm feasibility, the manufacturer, packaging and export route, then issue a quotation. You do not need an export licence to make an enquiry.",
  },
  {
    q: "What documents are required to export from India?",
    a: "Typically a commercial invoice, packing list, shipping bill, bill of lading or airway bill, certificate of origin and, for regulated goods, inspection or phytosanitary certificates. We coordinate the full document set for your shipment.",
  },
  {
    q: "Can you find international buyers for Indian manufacturers?",
    a: "Yes. Alongside sourcing for overseas buyers, we represent Indian manufacturers to importers and distributors in our network. Buyer introductions and commercial terms stay confidential.",
  },
  {
    q: "How long does an export shipment take from India?",
    a: "Production time depends on the product and quantity. Sea transit is typically measured in weeks and air freight in days, depending on destination and routing. Your quotation states the production and transit estimate for the specific lane.",
  },
  {
    q: "Do you handle small or trial export orders?",
    a: "We work with trial orders as well as repeat programmes. Minimum order quantity is set by the manufacturer and the product, and we will tell you honestly what is viable before you commit.",
  },
];

const documents = [
  "Commercial invoice",
  "Packing list",
  "Certificate of origin",
  "Bill of lading / airway bill",
  "Inspection certificate",
  "Phytosanitary certificate",
  "Fumigation certificate",
  "Insurance certificate",
];

export default function ExportServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Export services"
        title={
          <>
            Export from India, <span className="text-sky-2">without the guesswork</span>.
          </>
        }
        intro="We source the manufacturer, confirm the specification, inspect the goods and coordinate documents and freight. One desk, one file, from your first enquiry to the buyer's door."
        crumbs={[{ label: "Export Services", href: "/export-services" }]}
        image="/images/containers-aerial.jpg"
        imageAlt="Containers stacked at an international port"
        meta={[
          { label: "Major ports", value: "13" },
          { label: "Freight modes", value: "4" },
          { label: "Inspection stages", value: "3" },
          { label: "Documents handled", value: "8+" },
        ]}
        actions={[
          { label: "Start an export enquiry", href: "/contact?type=export", primary: true },
          { label: "See the process", href: "/how-it-works" },
        ]}
      />

      <section className="py-12 md:py-16">
        <div className="shell">
          <SectionHead
            eyebrow="End-to-end export support"
            title="Everything between your purchase order and the vessel"
            copy="Each element can be handled as part of a full programme or added to a file you already manage internally."
            link="/products"
            linkLabel="Browse export categories"
          />
          <div className="mt-7">
            <CapabilityGrid items={exportCapabilities} />
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-white py-12 md:py-16">
        <div className="shell grid gap-8 lg:grid-cols-[0.62fr_1.38fr]">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <p className="eyebrow">Export process</p>
            <h2 className="display mt-3 text-[27px] sm:text-[34px]">
              Nine steps, documented at every stage
            </h2>
            <p className="mt-3 text-[13px] leading-6 text-muted">
              You always know what is happening, who is responsible and what comes
              next. Quotation, approvals and shipping documents are reviewed before
              issue.
            </p>
            <div className="mt-5 rounded-xl border border-line bg-paper p-4">
              <p className="flex items-center gap-2 text-[11px] font-bold text-royal">
                <ShieldCheck size={14} strokeWidth={2.2} />
                Indian side, fully managed
              </p>
              <p className="mt-1.5 text-[11.5px] leading-5 text-muted">
                Factory collection, port formalities and export documentation are
                coordinated by our own logistics desk — not left to the buyer to chase.
              </p>
            </div>
          </div>
          <ProcessSteps steps={exportSteps} />
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="shell grid gap-8 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Documentation</p>
            <h2 className="display mt-3 text-[26px] sm:text-[32px]">
              The paperwork that clears customs
            </h2>
            <p className="mt-3 max-w-[440px] text-[13px] leading-6 text-muted">
              Documents are prepared against the order and destination requirements,
              cross-checked against the packing list and reviewed before they are
              issued.
            </p>
            <ul className="mt-5 grid grid-cols-2 gap-2">
              {documents.map((doc) => (
                <li
                  key={doc}
                  className="flex items-center gap-2 rounded-lg border border-line bg-white px-3 py-2.5 text-[11.5px] font-semibold text-ink/75"
                >
                  <FileCheck2 size={13} className="shrink-0 text-royal" strokeWidth={2.2} />
                  {doc}
                </li>
              ))}
            </ul>
          </div>
          <div className="panel-navy relative overflow-hidden rounded-2xl p-6 text-white md:p-8">
            <Ship size={80} strokeWidth={0.8} className="absolute -right-4 -top-4 text-white/10" />
            <p className="eyebrow eyebrow-light">Freight & ports</p>
            <h2 className="display mt-3 max-w-[380px] text-[26px]">
              Sailing from the port that fits the cargo
            </h2>
            <p className="mt-3 max-w-[420px] text-[12.5px] leading-6 text-white/60">
              Mundra, Nhava Sheva, Chennai, Cochin, Kolkata and inland container depots
              — we compare sailing schedules, transit time and total landed cost before
              booking.
            </p>
            <div className="mt-5 flex flex-wrap gap-1.5">
              {["FCL", "LCL", "Break-bulk", "Reefer", "Air freight", "Rail / ICD"].map((mode) => (
                <span key={mode} className="chip chip-light">
                  {mode}
                </span>
              ))}
            </div>
            <Link href="/logistics" className="btn btn-gold group mt-6">
              Logistics & freight
              <ArrowUpRight
                size={14}
                strokeWidth={2.2}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-white py-10 md:py-12">
        <div className="shell">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="eyebrow">What we export</p>
              <h2 className="mt-2 text-[20px] font-extrabold tracking-[-0.02em] text-ink">
                38 product verticals, sourced across India
              </h2>
            </div>
            <Link href="/products" className="btn btn-outline-dark">
              Full product directory
              <ArrowUpRight size={14} strokeWidth={2.2} />
            </Link>
          </div>
          <div className="mt-5 flex flex-wrap gap-1.5">
            {categories.slice(0, 18).map((category) => (
              <Link key={category.slug} href={`/products/${category.slug}`} className="chip">
                {category.name}
              </Link>
            ))}
            <Link href="/products" className="chip border-royal/30 text-royal">
              + 20 more categories
            </Link>
          </div>
        </div>
      </section>

      <FaqSection
        items={faqs}
        title="Exporting from India: common questions"
        intro="Process, documents, timelines and buyer introductions — answered without sales language. If your question is not covered, the trade desk will answer it directly."
      />

      <WhoWeWorkWith />

      <CtaBand
        title="Have a buyer and a specification? We will handle India."
        copy="Send the product, quantity, destination and delivery window. We will come back with a manufacturer, a price and an inspection plan."
        primary={{ label: "Start an export enquiry", href: "/contact?type=export" }}
        secondary={{ label: "Import into India", href: "/import-services" }}
      />

      <ServiceJsonLd
        name="Export services from India"
        serviceType="Export management and international trade services"
        description="Manufacturer sourcing, inspection, export documentation, customs and freight coordination for shipments from India to international buyers."
        url="/export-services"
      />
      <FaqJsonLd items={faqs} />
    </>
  );
}
