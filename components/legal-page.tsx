import Link from "next/link";
import { PageHero } from "@/components/ui";
import { site } from "@/lib/site";

export type LegalSection = { title: string; body: string[] };

export function LegalPage({
  title,
  intro,
  updated,
  sections,
  slug,
}: {
  title: string;
  intro: string;
  updated: string;
  sections: LegalSection[];
  slug: string;
}) {
  return (
    <>
      <PageHero
        eyebrow="Company policy"
        title={title}
        intro={intro}
        crumbs={[{ label: "Legal" }, { label: title }]}
        image="/images/warehouse.jpg"
        imageAlt="Export cargo staged in a warehouse"
        actions={[{ label: "Contact the trade desk", href: "/contact", primary: true }]}
      />

      <section className="py-10 md:py-14">
        <div className="shell grid gap-8 lg:grid-cols-[0.28fr_0.72fr] lg:items-start">
          <aside className="card p-5 lg:sticky lg:top-24">
            <p className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-muted">
              On this page
            </p>
            <ol className="mt-3 space-y-2">
              {sections.map((section, index) => (
                <li key={section.title}>
                  <a
                    href={`#section-${index + 1}`}
                    className="flex gap-2 text-[11.5px] leading-5 text-ink/70 transition-colors hover:text-royal"
                  >
                    <span className="text-royal/50">{String(index + 1).padStart(2, "0")}</span>
                    {section.title}
                  </a>
                </li>
              ))}
            </ol>
            <div className="mt-5 border-t border-line pt-4 text-[11px] leading-5 text-muted">
              <p>Last updated: {updated}</p>
              <p className="mt-2">
                Questions?{" "}
                <a href={`mailto:${site.email}`} className="font-semibold text-royal">
                  {site.email}
                </a>
              </p>
              <Link href={slug} className="sr-only">
                {title}
              </Link>
            </div>
          </aside>

          <div className="space-y-4">
            {sections.map((section, index) => (
              <article
                key={section.title}
                id={`section-${index + 1}`}
                className="card scroll-mt-24 p-5 md:p-7"
              >
                <div className="flex items-baseline gap-3">
                  <span className="text-[11px] font-extrabold text-royal/50">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h2 className="text-[19px] font-extrabold tracking-[-0.02em] text-ink md:text-[22px]">
                    {section.title}
                  </h2>
                </div>
                <div className="mt-3 space-y-3 pl-7 text-[12.5px] leading-6 text-ink/70">
                  {section.body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
