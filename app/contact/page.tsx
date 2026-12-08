import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Clock,
  Globe2,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { EnquiryForm } from "@/components/enquiry-form";
import { PageHero } from "@/components/ui";
import { WhatsAppIcon } from "@/components/social-icons";
import { site } from "@/lib/site";
import { seoKeywords } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Contact Us | Export, Import & Sourcing Enquiries",
  description:
    "Contact Global Express for export, import, sourcing, partnership or freight enquiries. A senior trade manager replies within one business day.",
  keywords: [...seoKeywords.contact],
  alternates: { canonical: "/contact" },
};

const faqs = [
  {
    q: "How quickly will I get a reply?",
    a: "Every business enquiry is reviewed by a senior trade manager and answered within one business day. Urgent shipment or customs matters are handled the same working day on WhatsApp.",
  },
  {
    q: "Do you work with first-time importers?",
    a: "Yes. We handle the sourcing, documentation, landed-cost estimate and customs coordination, so a first shipment is managed the same way as a repeat programme.",
  },
  {
    q: "Will my supplier and pricing information stay private?",
    a: "Always. We do not publish supplier names, contacts, rates or sourcing arrangements. Information is shared only with the parties required to execute your order.",
  },
  {
    q: "What information should I include with an enquiry?",
                        a: "The product and what you need done — quantity, destination or delivery city, and any specification you already have. If you only have a product name or a photo, send that; we will ask the rest on the call.",
  },
];

async function EnquirySlot({
  searchParams,
}: {
  searchParams: PageProps<"/contact">["searchParams"];
}) {
  const params = await searchParams;
  const type = typeof params.type === "string" ? params.type : "export";
  const request =
    typeof params.request === "string"
      ? params.request
      : typeof params.product === "string"
        ? params.product
        : "";
  return <EnquiryForm initialType={type} initialMessage={request} />;
}

export default function ContactPage({ searchParams }: PageProps<"/contact">) {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <>
      <PageHero
        eyebrow="Contact Global Express"
        title={
          <>
            Talk to a senior <span className="text-sky-2">trade manager</span>.
          </>
        }
        intro="Export, import, sourcing, partnership or freight — send the requirement and a manager who handles that trade lane will reply personally. No call centre, no ticket queue."
        crumbs={[{ label: "Contact Us" }]}
        image="/images/containers-aerial.jpg"
        imageAlt="Containers stacked at an international port"
        meta={[
          { label: "Reply time", value: "1 day" },
          { label: "Desk hours", value: "Mon–Sat" },
          { label: "Languages", value: "3" },
          { label: "Based in", value: "India" },
        ]}
      />

      <section className="py-10 md:py-14">
        <div className="shell grid gap-5 lg:grid-cols-[0.78fr_1.22fr] lg:items-start">
          <div className="space-y-3">
            <div className="card p-5">
              <p className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-royal">
                Direct lines
              </p>
              <div className="mt-4 space-y-3">
                {[
                  {
                    icon: Mail,
                    label: "Trade desk",
                    value: site.email,
                    href: `mailto:${site.email}`,
                  },
                  {
                    icon: Phone,
                    label: "Call us",
                    value: site.phone,
                    href: site.phoneHref,
                  },
                  {
                    icon: WhatsAppIcon,
                    label: "WhatsApp",
                    value: "Chat with the desk",
                    href: site.whatsapp,
                  },
                ].map(({ icon: Icon, label, value, href }) => (
                  <a
                    key={label}
                    href={href}
                    className="group flex items-center gap-3 rounded-xl border border-line bg-paper/50 p-3.5 transition-colors hover:border-royal/30 hover:bg-white"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-royal ring-1 ring-line">
                      <Icon size={16} strokeWidth={2} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[10px] font-bold uppercase tracking-[0.1em] text-muted">
                        {label}
                      </span>
                      <span className="mt-0.5 block truncate text-[12.5px] font-bold text-ink group-hover:text-royal">
                        {value}
                      </span>
                    </span>
                    <ArrowUpRight size={14} strokeWidth={2.2} className="shrink-0 text-royal/40" />
                  </a>
                ))}
              </div>
              <div className="mt-4 space-y-2 border-t border-line pt-4 text-[11.5px] leading-5 text-muted">
                <p className="flex items-start gap-2">
                  <MapPin size={13} strokeWidth={2} className="mt-0.5 shrink-0 text-royal" />
                  {site.location}
                </p>
                <p className="flex items-start gap-2">
                  <Clock size={13} strokeWidth={2} className="mt-0.5 shrink-0 text-royal" />
                  {site.hours}
                </p>
                <p className="flex items-start gap-2">
                  <Globe2 size={13} strokeWidth={2} className="mt-0.5 shrink-0 text-royal" />
                  English · Hindi · Gujarati
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-line bg-white p-5">
              <p className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-royal">
                Our offices
              </p>
              <div className="mt-4 grid grid-cols-2 gap-3">
                {site.offices.map((office) => (
                  <div key={office.city} className="rounded-xl border border-line bg-paper/50 p-3">
                    <p className="flex items-center gap-1.5 text-[9.5px] font-bold uppercase tracking-[0.08em] text-muted">
                      <MapPin size={11} strokeWidth={2.2} className="shrink-0 text-royal" />
                      {office.role}
                    </p>
                    <p className="mt-1.5 text-[13px] font-bold text-ink">{office.city}</p>
                    {"address" in office ? (
                      <p className="text-[10.5px] leading-4 text-muted">{office.address}</p>
                    ) : null}
                    <p className="text-[10.5px] text-muted">{office.state}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-line bg-white p-5">
              <p className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-royal">
                What happens next
              </p>
              <ol className="mt-4 space-y-3.5">
                {[
                  "A senior manager reviews your requirement — usually within a few hours.",
                  "We confirm feasibility, the sourcing route and any missing information.",
                  "You receive a quotation with specification, price, Incoterm and timeline.",
                ].map((step, index) => (
                  <li key={step} className="flex gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-royal/10 text-[10.5px] font-extrabold text-royal">
                      {index + 1}
                    </span>
                    <span className="text-[12px] leading-5 text-ink/75">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-2xl border border-royal/15 bg-ivory p-5">
              <p className="flex items-center gap-2 text-[11px] font-bold text-royal">
                <ShieldCheck size={15} strokeWidth={2.2} />
                Confidential by design
              </p>
              <p className="mt-2 text-[11.5px] leading-5 text-ink/65">
                Supplier identities, commercial rates and sourcing arrangements remain
                private. We do not operate a public supplier marketplace or share your
                requirement with third parties.
              </p>
            </div>
          </div>

          <Suspense
            fallback={
              <div className="card h-[640px] animate-pulse bg-white/70" aria-hidden="true" />
            }
          >
            <EnquirySlot searchParams={searchParams} />
          </Suspense>
        </div>
      </section>

      <section className="border-t border-line bg-white py-12 md:py-16">
        <div className="shell grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="eyebrow">Questions</p>
            <h2 className="display mt-3 text-[27px] sm:text-[34px]">
              Before you write to us
            </h2>
            <p className="mt-3 max-w-[360px] text-[13px] leading-6 text-muted">
              The answers most buyers ask for. If your question is not here, send it
              through the form — a manager will answer directly.
            </p>
            <div className="mt-5">
              <Link href="/how-it-works" className="btn btn-outline-dark">
                See the full process
                <ArrowUpRight size={14} strokeWidth={2.2} />
              </Link>
            </div>
          </div>
          <div className="divide-y divide-line border-y border-line">
            {faqs.map((item) => (
              <details key={item.q} className="group py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[13.5px] font-bold text-ink marker:hidden">
                  {item.q}
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-line text-royal transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-2.5 max-w-[620px] text-[12.5px] leading-6 text-muted">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}
