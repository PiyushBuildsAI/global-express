import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check, MapPin, PackageCheck, ShieldCheck } from "lucide-react";
import { CtaBand, PageHero } from "@/components/ui";
import { categories, categoriesByGroup } from "@/lib/catalog";
import { site } from "@/lib/site";
import {
  categoryKeywords,
  categorySeoDescription,
  categorySeoTitle,
} from "@/lib/seo";

export function generateStaticParams() {
  return categories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const category = categories.find((item) => item.slug === slug);
  if (!category) return { title: "Product category" };
  return {
    title: { absolute: categorySeoTitle(category) },
    description: categorySeoDescription(category),
    keywords: categoryKeywords(category),
    alternates: { canonical: `/products/${category.slug}` },
    openGraph: {
      title: `${category.name} — Global Express`,
      description: category.summary,
      images: [{ url: category.image, alt: category.imageAlt }],
    },
  };
}

export default async function ProductCategoryPage({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const category = categories.find((item) => item.slug === slug);
  if (!category) notFound();

  const related = categoriesByGroup(category.group)
    .filter((item) => item.slug !== category.slug)
    .slice(0, 4);

  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: category.name,
    description: category.summary,
    url: `${site.url.replace(/\/$/, "")}/products/${category.slug}`,
    isPartOf: { "@type": "WebSite", name: "Global Express" },
  };

  return (
    <>
      <PageHero
        eyebrow="Product category"
        title={category.name}
        intro={category.summary}
        crumbs={[
          { label: "Products", href: "/products" },
          { label: category.name, href: `/products/${category.slug}` },
        ]}
        image={category.image}
        imageAlt={category.imageAlt}
        meta={[
          { label: "Sourcing regions", value: String(category.regions.length) },
          { label: "Product lines", value: String(category.products.length) },
          { label: "Capabilities", value: String(category.capabilities.length) },
          { label: "Access", value: "Private" },
        ]}
        actions={[
          { label: "Send an enquiry", href: "/contact?type=export", primary: true },
          { label: "All categories", href: "/products" },
        ]}
      />

      <section className="py-12 md:py-16">
        <div className="shell grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
          <div>
            <p className="eyebrow">Overview</p>
            <h2 className="display mt-3 text-[26px] sm:text-[32px]">
              How we source {category.name.toLowerCase()}
            </h2>
            <p className="mt-3 text-[13.5px] leading-7 text-ink/70">{category.overview}</p>

            <div className="mt-7">
              <h3 className="text-[13px] font-bold text-ink">Product lines</h3>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {category.products.map((product) => (
                  <li
                    key={product}
                    className="flex items-center gap-2 rounded-lg border border-line bg-white px-3 py-2.5 text-[11.5px] font-semibold text-ink/75"
                  >
                    <Check size={12} strokeWidth={3} className="shrink-0 text-leaf" />
                    {product}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7">
              <h3 className="text-[13px] font-bold text-ink">Sourcing capabilities</h3>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {category.capabilities.map((capability) => (
                  <li key={capability} className="flex items-start gap-2 text-[11.5px] leading-5 text-ink/70">
                    <ShieldCheck size={13} className="mt-0.5 shrink-0 text-royal" strokeWidth={2.2} />
                    {capability}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-3 lg:sticky lg:top-24">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line">
              <Image
                src={category.image}
                alt={category.imageAlt}
                fill
                quality={88}
                sizes="(min-width: 1024px) 38vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="card p-5">
              <p className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-royal">
                Where we source it
              </p>
              <ul className="mt-3 space-y-2.5">
                {category.regions.map((region) => (
                  <li key={region.state} className="flex items-start gap-2.5">
                    <MapPin size={13} className="mt-0.5 shrink-0 text-royal" strokeWidth={2.2} />
                    <span>
                      <span className="block text-[11.5px] font-bold text-ink">{region.state}</span>
                      <span className="block text-[10.5px] leading-4 text-muted">{region.hubs}</span>
                    </span>
                  </li>
                ))}
              </ul>
              <Link href="/our-network#india-map" className="btn btn-outline-dark mt-4 w-full justify-between">
                View on India map
                <ArrowUpRight size={13} strokeWidth={2.2} />
              </Link>
            </div>
            <div className="rounded-xl bg-ivory p-4">
              <p className="flex items-center gap-2 text-[10.5px] font-bold uppercase tracking-[0.08em] text-royal">
                <PackageCheck size={13} strokeWidth={2.2} />
                Inspection included
              </p>
              <p className="mt-1.5 text-[11px] leading-5 text-ink/65">
                Material, in-process and pre-shipment checks are part of the standard file.
              </p>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="border-t border-line bg-white py-12">
          <div className="shell">
            <div className="flex items-end justify-between gap-4">
              <h2 className="text-[20px] font-extrabold tracking-[-0.02em] text-ink">
                Related categories
              </h2>
              <Link href="/products" className="text-link text-royal hover:text-navy">
                All products
                <ArrowUpRight size={13} strokeWidth={2.2} />
              </Link>
            </div>
            <div className="mt-5 grid gap-2.5 sm:grid-cols-2 xl:grid-cols-4">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/products/${item.slug}`}
                  className="group rounded-xl border border-line bg-paper/50 p-4 transition-colors hover:border-royal/30 hover:bg-white"
                >
                  <p className="text-[12px] font-bold leading-5 text-ink group-hover:text-royal">
                    {item.name}
                  </p>
                  <p className="mt-1.5 line-clamp-2 text-[10.5px] leading-4 text-muted">
                    {item.summary}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand
        title={`Need a quotation for ${category.name.toLowerCase()}?`}
        copy="Send the grade, quantity, packaging and destination. We will respond with a verified source and a commercial proposal."
        primary={{ label: "Send an enquiry", href: "/contact?type=export" }}
        secondary={{ label: "Talk to the desk", href: "/contact" }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </>
  );
}
