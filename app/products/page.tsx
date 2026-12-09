import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { CategoryIndex } from "@/components/category-index";
import { SearchBar } from "@/components/search-bar";
import { CtaBand, PageHero } from "@/components/ui";
import { categories } from "@/lib/catalog";
import { seoKeywords } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Indian Export Products | 38 Categories",
  description:
    "Browse Indian export products across 38 categories — agriculture, textiles, metals, chemicals, pharma, seafood, solar and more. Source directly from India.",
  keywords: [...seoKeywords.products],
  alternates: { canonical: "/products" },
};

async function DirectorySlot({
  searchParams,
}: {
  searchParams: PageProps<"/products">["searchParams"];
}) {
  const params = await searchParams;
  const query = typeof params.q === "string" ? params.q : "";
  return <CategoryIndex initialQuery={query} />;
}

const popularSearches = [
  { label: "basmati rice exporters in India", href: "/products/rice-wheat-pulses-grains" },
  { label: "spices exporters India", href: "/products/spices-tea-coffee" },
  { label: "Indian textile exporters", href: "/products/cotton-yarn-raw-textiles" },
  { label: "steel exporters India", href: "/products/iron-steel-metal-products" },
  { label: "pharmaceutical exporters India", href: "/products/pharmaceuticals-api" },
  { label: "leather footwear manufacturers India", href: "/products/leather-footwear" },
  { label: "granite and marble exporters India", href: "/products/marble-granite-natural-stones" },
  { label: "seafood exporters India", href: "/products/marine-products-seafood" },
  { label: "auto parts manufacturers India", href: "/products/automobile-parts-components" },
  { label: "solar panel suppliers India", href: "/products/renewable-energy-solar-products" },
  { label: "industrial machinery exporters India", href: "/products/machinery-industrial-equipment" },
  { label: "Indian handicraft exporters", href: "/products/handicrafts-decorative-products" },
  { label: "chemical suppliers India", href: "/products/chemicals-industrial-chemicals" },
  { label: "Indian furniture exporters", href: "/products/furniture-wooden-products" },
  { label: "packaging suppliers India", href: "/products/paper-packaging-printing" },
  { label: "Indian gemstone and jewellery exporters", href: "/products/gems-jewellery-precious-stones" },
];

export default function ProductsPage({ searchParams }: PageProps<"/products">) {
  return (
    <>
      <PageHero
        eyebrow="Product directory"
        title={
          <>
            Thirty-eight verticals.{" "}
            <span className="text-sky-2">One sourcing desk.</span>
          </>
        }
        intro="Indian agriculture, textiles, metals, engineering, chemicals, consumer goods and regulated categories — each with sourcing regions, capabilities and a direct enquiry route."
        crumbs={[{ label: "Products", href: "/products" }]}
        image="/images/containers-aerial.jpg"
        imageAlt="Export containers at an international terminal"
        meta={[
          { label: "Categories", value: String(categories.length) },
          { label: "States covered", value: "36" },
          { label: "Supplier details", value: "Private" },
          { label: "Enquiry", value: "Direct" },
        ]}
        actions={[
          { label: "Send a requirement", href: "/contact?type=export", primary: true },
          { label: "Sourcing models", href: "/product-sourcing" },
        ]}
      />

      <section className="py-10 md:py-14">
        <div className="shell">
          <div className="mb-4 max-w-[620px]">
            <SearchBar variant="inline" placeholder="Start typing — rice, steel, pharma, solar…" />
          </div>
          <Suspense
            fallback={<div className="h-[620px] animate-pulse rounded-2xl bg-white/70" aria-hidden="true" />}
          >
            <DirectorySlot searchParams={searchParams} />
          </Suspense>
          <div className="mt-4 flex flex-col gap-3 rounded-xl border border-line bg-white px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex items-start gap-2 text-[11px] leading-5 text-muted">
              <ShieldCheck size={14} className="mt-0.5 shrink-0 text-royal" strokeWidth={2.2} />
              Every category is sourced through our private manufacturer network. Supplier
              names, contacts and rates are never published.
            </p>
            <Link
              href="/contact?type=export"
              className="inline-flex shrink-0 items-center gap-1.5 text-[11.5px] font-bold text-royal hover:text-navy"
            >
              Product not listed?
              <ArrowUpRight size={13} strokeWidth={2.2} />
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-white py-10">
        <div className="shell">
          <h2 className="text-[20px] font-extrabold tracking-[-0.02em] text-ink">
            Popular sourcing searches
          </h2>
          <p className="mt-1.5 max-w-[560px] text-[12px] leading-5 text-muted">
            The product and supplier searches buyers bring to our desk most often. Follow a
            search to the category page, or send us the requirement directly.
          </p>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {popularSearches.map((item) => (
              <Link key={item.href} href={item.href} className="chip">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Found your category? Send the specification."
        copy="A category page is a starting point. Send the grade, volume, packaging and destination for a real quotation."
        primary={{ label: "Start an export enquiry", href: "/contact?type=export" }}
        secondary={{ label: "Import into India", href: "/contact?type=import" }}
      />
    </>
  );
}
