import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, Check, ShieldCheck } from "lucide-react";
import { CtaBand, PageHero, industryIcons } from "@/components/ui";
import { categories } from "@/lib/catalog";
import { industries } from "@/lib/industries";
import { industryKeywords, industrySeoTitle } from "@/lib/seo";

export function generateStaticParams() {
  return industries.map((industry) => ({ slug: industry.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/industries/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const industry = industries.find((item) => item.slug === slug);
  if (!industry) return { title: "Industry" };
  return {
    title: industrySeoTitle(industry),
    description: industry.summary,
    keywords: industryKeywords(industry),
    alternates: { canonical: `/industries/${industry.slug}` },
    openGraph: { title: `${industry.name} — Global Express`, description: industry.summary },
  };
}

export default async function IndustryPage({ params }: PageProps<"/industries/[slug]">) {
  const { slug } = await params;
  const industry = industries.find((item) => item.slug === slug);
  if (!industry) notFound();

  const Icon = industryIcons[industry.icon] ?? ArrowUpRight;
  const served = industry.categorySlugs
    .map((categorySlug) => categories.find((category) => category.slug === categorySlug))
    .filter((category): category is (typeof categories)[number] => Boolean(category));
  const others = industries.filter((item) => item.slug !== industry.slug).slice(0, 5);

  return (
    <>
      <PageHero
        eyebrow={industry.kicker}
        title={industry.name}
        intro={industry.summary}
        crumbs={[
          { label: "Industries", href: "/industries" },
          { label: industry.name, href: `/industries/${industry.slug}` },
        ]}
        image={industry.image}
        imageAlt={industry.name}
        meta={[
          { label: "Categories served", value: String(served.length) },
          { label: "Sourcing base", value: "India" },
          { label: "Inspection", value: "3 gates" },
          { label: "Desk", value: "Dedicated" },
        ]}
        actions={[
          { label: "Discuss your requirement", href: "/contact", primary: true },
          { label: "All industries", href: "/industries" },
        ]}
      />

      <section className="py-12 md:py-16">
        <div className="shell grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          <div>
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-royal/10 text-royal">
              <Icon size={20} strokeWidth={1.9} />
            </span>
            <h2 className="display mt-4 text-[26px] sm:text-[32px]">
              How we support {industry.name.toLowerCase()}
            </h2>
            <p className="mt-3 text-[13.5px] leading-7 text-ink/70">{industry.overview}</p>

            <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
              <div className="rounded-xl border border-line bg-white p-4">
                <p className="text-[10.5px] font-bold uppercase tracking-[0.1em] text-muted">
                  What buyers need
                </p>
                <ul className="mt-2.5 space-y-2">
                  {industry.needs.map((need) => (
                    <li key={need} className="flex items-start gap-2 text-[11.5px] leading-5 text-ink/70">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-royal" />
                      {need}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border border-line bg-white p-4">
                <p className="text-[10.5px] font-bold uppercase tracking-[0.1em] text-muted">
                  How we support it
                </p>
                <ul className="mt-2.5 space-y-2">
                  {industry.support.map((support) => (
                    <li key={support} className="flex items-start gap-2 text-[11.5px] leading-5 text-ink/70">
                      <Check size={11} strokeWidth={3} className="mt-1 shrink-0 text-leaf" />
                      {support}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="space-y-3 lg:sticky lg:top-24">
            <div className="card p-5">
              <p className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-royal">
                Categories we source
              </p>
              <ul className="mt-3 space-y-1.5">
                {served.map((category) => (
                  <li key={category.slug}>
                    <Link
                      href={`/products/${category.slug}`}
                      className="flex items-center justify-between gap-3 rounded-lg border border-line bg-paper/50 px-3 py-2.5 text-[11.5px] font-semibold text-ink/75 transition-colors hover:border-royal/30 hover:text-royal"
                    >
                      {category.name}
                      <ArrowUpRight size={12} strokeWidth={2.2} className="shrink-0 text-royal/40" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl bg-ivory p-4">
              <p className="flex items-center gap-2 text-[10.5px] font-bold uppercase tracking-[0.08em] text-royal">
                <ShieldCheck size={13} strokeWidth={2.2} />
                Sector compliance
              </p>
              <p className="mt-1.5 text-[11px] leading-5 text-ink/65">
                Regulated categories are handled subject to applicable licences, end-use
                declarations and destination requirements.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-white py-10">
        <div className="shell">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-[18px] font-extrabold tracking-[-0.02em] text-ink">Other industries</h2>
            <Link href="/industries" className="text-link text-royal hover:text-navy">
              View all
              <ArrowRight size={13} strokeWidth={2.2} />
            </Link>
          </div>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {others.map((item) => (
              <Link key={item.slug} href={`/industries/${item.slug}`} className="chip">
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title={`Sourcing for ${industry.name.toLowerCase()}?`}
        copy="Send the product and specification. A manager who works this sector will respond with a verified source and a price."
        primary={{ label: "Start an enquiry", href: "/contact" }}
        secondary={{ label: "Our network", href: "/our-network" }}
      />
    </>
  );
}
