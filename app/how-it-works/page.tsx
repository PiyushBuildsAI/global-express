import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, ClipboardCheck, FileCheck2, ShieldCheck } from "lucide-react";
import { CtaBand, PageHero, ProcessSteps, SectionHead } from "@/components/ui";
import { exportSteps, importSteps } from "@/lib/services";
import { site } from "@/lib/site";
import { seoKeywords } from "@/lib/seo";

export const metadata: Metadata = {
  title: "How to Export from India | Import Process",
  description:
    "How to export from India and import into India, step by step: enquiry, sourcing, quotation, inspection, documentation, customs and delivery.",
  keywords: [...seoKeywords.process],
  alternates: { canonical: "/how-it-works" },
};

export default function HowItWorksPage() {
  return (
    <>
      <PageHero
        eyebrow="How it works"
        title={
          <>
            A process built to remove{" "}
            <span className="text-sky-2">surprises</span>.
          </>
        }
        intro="Twelve clear stages across export and import — each with a named owner, a document and a decision point. You approve the price and specification before anything moves."
        crumbs={[{ label: "How It Works", href: "/how-it-works" }]}
        image="/images/warehouse.jpg"
        imageAlt="Palletised export cargo inside a warehouse"
        meta={[
          { label: "Export stages", value: "9" },
          { label: "Import stages", value: "9" },
          { label: "Inspection points", value: "3" },
          { label: "Manager per file", value: "1" },
        ]}
        actions={[
          { label: "Start an enquiry", href: "/contact", primary: true },
          { label: "Talk on WhatsApp", href: site.whatsapp },
        ]}
      />

      <section className="py-12 md:py-16">
        <div className="shell">
          <SectionHead
            eyebrow="Export process"
            title="India to worldwide"
            copy="For international buyers sourcing from India and Indian manufacturers exporting their own products."
            link="/export-services"
            linkLabel="Export services"
          />
          <div className="mt-7">
            <ProcessSteps steps={exportSteps} />
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-white py-12 md:py-16">
        <div className="shell">
          <SectionHead
            eyebrow="Import process"
            title="Worldwide to India"
            copy="For Indian importers, distributors and industrial buyers sourcing from overseas markets."
            link="/import-services"
            linkLabel="Import services"
          />
          <div className="mt-7">
            <ProcessSteps steps={importSteps} />
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="shell grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="eyebrow">Control points</p>
            <h2 className="display mt-3 text-[27px] sm:text-[34px]">
              Where quality and money are protected
            </h2>
            <p className="mt-3 text-[13px] leading-6 text-muted">
              Commercial documents are reviewed and approved before issue. Payment
              milestones are tied to documented progress, not verbal updates.
            </p>
            <Link href="/contact" className="btn btn-outline-dark mt-5">
              Ask about our terms
              <ArrowUpRight size={14} strokeWidth={2.2} />
            </Link>
          </div>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {[
              {
                icon: ClipboardCheck,
                title: "Specification lock",
                copy: "Written specification, approved sample and tolerance are agreed before production.",
              },
              {
                icon: ShieldCheck,
                title: "Three inspection gates",
                copy: "Incoming material, in-process production and pre-shipment inspection.",
              },
              {
                icon: FileCheck2,
                title: "Document review",
                copy: "Invoice, packing list, origin and shipping documents cross-checked before issue.",
              },
              {
                icon: ArrowUpRight,
                title: "Payment milestones",
                copy: "Advance, production and balance stages documented against agreed proof.",
              },
            ].map(({ icon: Icon, title, copy }) => (
              <div key={title} className="rounded-xl border border-line bg-white p-4">
                <Icon size={17} className="text-royal" strokeWidth={2} />
                <h3 className="mt-2.5 text-[12.5px] font-bold text-ink">{title}</h3>
                <p className="mt-1.5 text-[11.5px] leading-5 text-muted">{copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Ready to start a file?"
        copy="A manager will map your requirement onto this process and tell you exactly what is needed at each stage."
        primary={{ label: "Start an enquiry", href: "/contact" }}
        secondary={{ label: "See logistics", href: "/logistics" }}
      />
    </>
  );
}
