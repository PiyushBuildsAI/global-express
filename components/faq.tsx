import Link from "next/link";
import { ArrowUpRight, HelpCircle } from "lucide-react";

export type FaqItem = { q: string; a: string };

export function FaqSection({
  items,
  title = "Frequently asked questions",
  intro,
  id = "faq",
}: {
  items: FaqItem[];
  title?: string;
  intro?: string;
  id?: string;
}) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-line bg-white py-12 md:py-16">
      <div className="shell grid gap-8 lg:grid-cols-[0.72fr_1.28fr]">
        <div>
          <p className="eyebrow">Queries</p>
          <h2 className="display mt-3 text-[27px] sm:text-[33px]">{title}</h2>
          <p className="mt-3 max-w-[380px] text-[13px] leading-6 text-muted">
            {intro ??
              "The questions buyers and exporters ask most often. If yours is not here, send it to the desk and a manager will answer directly."}
          </p>
          <Link href="/contact" className="btn btn-outline-dark mt-5">
            Ask the trade desk
            <ArrowUpRight size={14} strokeWidth={2.2} />
          </Link>
        </div>
        <div className="divide-y divide-line border-y border-line">
          {items.map((item) => (
            <details key={item.q} className="group py-4">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-[13px] font-bold leading-5 text-ink marker:hidden">
                <span className="flex items-start gap-2.5">
                  <HelpCircle
                    size={15}
                    strokeWidth={2}
                    className="mt-0.5 shrink-0 text-royal/50"
                    aria-hidden="true"
                  />
                  {item.q}
                </span>
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-line text-royal transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-2.5 pl-[26px] text-[12.5px] leading-6 text-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FaqJsonLd({ items }: { items: FaqItem[] }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
