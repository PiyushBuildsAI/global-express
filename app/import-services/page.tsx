import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Calculator, PackageCheck, ShieldCheck } from "lucide-react";
import { CapabilityGrid, CtaBand, PageHero, ProcessSteps, SectionHead } from "@/components/ui";
import { WhoWeWorkWith } from "@/components/who-we-work-with";
import { FaqJsonLd, FaqSection } from "@/components/faq";
import { ServiceJsonLd } from "@/components/service-json-ld";
import { importCapabilities, importSteps } from "@/lib/services";
import { marketRegions } from "@/lib/markets";
import { seoKeywords } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Import Services into India | Sourcing & Customs",
  description:
    "Import services into India: international sourcing, product verification, landed-cost estimates, customs clearance and delivery to your door.",
  keywords: [...seoKeywords.import],
  alternates: { canonical: "/import-services" },
};

const faqs = [
  {
    q: "How can I import goods into India?",
    a: "Share the product, specification, quantity and delivery city. We identify an overseas source, verify the product, estimate the landed cost including duty assumptions, and coordinate shipping and customs into India.",
  },
  {
    q: "Do you calculate the landed cost before I order?",
    a: "Yes. The quotation sets out product cost, freight, insurance, indicative duty and local delivery, so you can judge the real cost in India before committing to the order.",
  },
  {
    q: "Can you import from China, Vietnam or Europe?",
    a: "We source across nine regions including East Asia, Southeast Asia, Europe, the Gulf, North America and Africa, subject to Indian import regulations for the specific product.",
  },
  {
    q: "Who handles customs clearance?",
    a: "We coordinate with customs brokers and share documents ahead of arrival. The importer of record remains responsible for licences and duty payment unless a different arrangement is agreed in writing.",
  },
  {
    q: "Can I import a sample before placing a bulk order?",
    a: "Yes. Sample and trial orders can be arranged with courier or consolidated air freight before a commercial order is placed.",
  },
];

export default function ImportServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Import services"
        title={
          <>
            Source the world. <span className="text-sky-2">Deliver into India.</span>
          </>
        }
        intro="From a single machine to a container programme, we identify overseas manufacturers, verify the product, estimate the landed cost and coordinate freight and customs into India."
        crumbs={[{ label: "Import Services", href: "/import-services" }]}
        image="/images/plane.jpg"
        imageAlt="Cargo aircraft on the apron at an international airport"
        meta={[
          { label: "Sourcing regions", value: "9" },
          { label: "Markets covered", value: "45" },
          { label: "Landed cost", value: "1 quote" },
          { label: "Delivery", value: "Door" },
        ]}
        actions={[
          { label: "Start an import enquiry", href: "/contact?type=import", primary: true },
          { label: "Import process", href: "/how-it-works" },
        ]}
      />

      <section className="py-12 md:py-16">
        <div className="shell">
          <SectionHead
            eyebrow="Worldwide to India"
            title="A buying office abroad, a customs desk in India"
            copy="We act as your sourcing and import desk — evaluating suppliers, negotiating terms and handling the movement into India."
            link="/global-markets"
            linkLabel="Markets we cover"
          />
          <div className="mt-7">
            <CapabilityGrid items={importCapabilities} />
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-white py-12 md:py-16">
        <div className="shell grid gap-8 lg:grid-cols-[0.62fr_1.38fr]">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <p className="eyebrow">Import process</p>
            <h2 className="display mt-3 text-[27px] sm:text-[34px]">
              From origin factory to your Indian facility
            </h2>
            <p className="mt-3 text-[13px] leading-6 text-muted">
              Duty, freight and local delivery are estimated before you commit, so
              the invoice you approve reflects the real cost of the goods in India.
            </p>
            <div className="mt-5 space-y-2">
              {[
                { icon: Calculator, title: "Landed cost before order", copy: "Product, freight, insurance, duty assumptions and delivery." },
                { icon: ShieldCheck, title: "Supplier verification", copy: "Certification, references and sample checks before commitment." },
                { icon: PackageCheck, title: "Release to delivery", copy: "Port release, transport and final delivery coordinated." },
              ].map(({ icon: Icon, title, copy }) => (
                <div key={title} className="flex gap-3 rounded-xl border border-line bg-paper p-3.5">
                  <Icon size={16} className="mt-0.5 shrink-0 text-royal" strokeWidth={2.2} />
                  <span>
                    <span className="block text-[11.5px] font-bold text-ink">{title}</span>
                    <span className="mt-0.5 block text-[11px] leading-5 text-muted">{copy}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
          <ProcessSteps steps={importSteps} />
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="shell grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div>
            <p className="eyebrow">Sourcing origins</p>
            <h2 className="display mt-3 text-[26px] sm:text-[32px]">
              We buy where the product, price and compliance make sense
            </h2>
            <p className="mt-3 max-w-[460px] text-[13px] leading-6 text-muted">
              Not every product should come from the nearest market. We compare
              origins on specification, certification, total cost and transit — then
              recommend the source that fits your business.
            </p>
            <div className="mt-5">
              <Link href="/contact?type=import" className="btn btn-royal group">
                Request a landed-cost quote
                <ArrowUpRight
                  size={14}
                  strokeWidth={2.2}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
            </div>
          </div>
          <div className="card p-4">
            <p className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-muted">
              Active sourcing regions
            </p>
            <ul className="mt-3 grid gap-1.5 sm:grid-cols-2">
              {marketRegions.map((region) => (
                <li key={region.slug}>
                  <Link
                    href={`/global-markets/${region.slug}`}
                    className="flex items-center justify-between gap-2 rounded-lg border border-line bg-paper/50 px-3 py-2.5 text-[11.5px] font-semibold text-ink/75 transition-colors hover:border-royal/30 hover:text-royal"
                  >
                    {region.name}
                    <ArrowUpRight size={12} strokeWidth={2.2} className="text-royal/40" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <FaqSection
        items={faqs}
        title="Importing into India: common questions"
        intro="Duty, landed cost, origin selection and customs responsibility — the answers buyers need before committing to an import order."
      />

      <WhoWeWorkWith />

      <CtaBand
        title="Tell us what you need to bring into India."
        copy="Share the product, specification, volume and delivery city. We will confirm the best origin, a landed cost and a realistic timeline."
        primary={{ label: "Start an import enquiry", href: "/contact?type=import" }}
        secondary={{ label: "Export from India", href: "/export-services" }}
      />

      <ServiceJsonLd
        name="Import services into India"
        serviceType="Import management and international sourcing"
        description="International product sourcing, supplier verification, landed-cost estimates, customs coordination and delivery into India."
        url="/import-services"
      />
      <FaqJsonLd items={faqs} />
    </>
  );
}
