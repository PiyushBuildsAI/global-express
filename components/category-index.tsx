"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search } from "lucide-react";
import {
  categories,
  categoriesByGroup,
  categoryGroups,
  type CategoryGroupId,
} from "@/lib/catalog";

export function CategoryIndex({ initialQuery = "" }: { initialQuery?: string }) {
  const [active, setActive] = useState<CategoryGroupId>("agri");
  const [query, setQuery] = useState(initialQuery);

  const group = categoryGroups.find((item) => item.id === active) ?? categoryGroups[0];
  const normalised = query.trim().toLowerCase();

  const items = useMemo(() => {
    if (normalised) {
      return categories.filter((category) =>
        [category.name, category.summary, ...category.products]
          .join(" ")
          .toLowerCase()
          .includes(normalised)
      );
    }
    return categoriesByGroup(group.id);
  }, [normalised, group.id]);

  return (
    <div className="grid overflow-hidden rounded-2xl border border-line bg-white lg:grid-cols-[280px_1fr]">
      <div className="flex flex-col border-b border-line lg:border-b-0 lg:border-r">
        <div className="border-b border-line px-5 py-4">
          <p className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-muted">
            Sourcing index
          </p>
          <div className="mt-2.5 flex items-center gap-2 rounded-full border border-line bg-paper px-3 focus-within:border-royal/50">
            <Search size={13} className="shrink-0 text-muted" strokeWidth={2.2} />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search 38 categories"
              aria-label="Search product categories"
              className="h-9 min-w-0 flex-1 bg-transparent text-[11.5px] text-ink outline-none placeholder:text-muted/70"
            />
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-1">
          {categoryGroups.map((item) => {
            const count = categoriesByGroup(item.id).length;
            const selected = item.id === active && !normalised;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActive(item.id);
                  setQuery("");
                }}
                aria-pressed={selected}
                className={`flex items-center gap-2.5 border-b border-r border-line px-4 py-3 text-left transition-colors last:border-b-0 lg:border-r-0 ${
                  selected ? "bg-royal text-white" : "text-ink/70 hover:bg-paper hover:text-royal"
                }`}
              >
                <span className={`text-[9px] font-extrabold ${selected ? "text-white/60" : "text-royal/40"}`}>
                  {String(count).padStart(2, "0")}
                </span>
                <span className="flex-1 text-[11.5px] font-bold leading-4">{item.label}</span>
              </button>
            );
          })}
        </div>
        <div className="mt-auto hidden border-t border-line bg-paper px-5 py-4 lg:block">
          <p className="text-[9.5px] font-bold uppercase tracking-[0.1em] text-muted">
            Confidentiality
          </p>
          <p className="mt-1.5 text-[10.5px] leading-5 text-muted">
            Supplier names, contacts and rates are private and shared only inside a
            live requirement.
          </p>
        </div>
      </div>

      <div className="min-w-0">
        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-line bg-paper/40 px-4 py-4 md:px-6">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-royal">
              {normalised
                ? `${items.length} result${items.length === 1 ? "" : "s"} for “${query}”`
                : `${String(categoryGroups.findIndex((item) => item.id === group.id) + 1).padStart(2, "0")} / 08`}
            </p>
            <h2 className="mt-1 text-[22px] font-extrabold tracking-[-0.025em] text-ink md:text-[26px]">
              {normalised ? "Search results" : group.label}
            </h2>
            {!normalised && <p className="mt-1 text-[11px] text-muted">{group.blurb}</p>}
          </div>
          {normalised && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="text-[11px] font-bold text-royal hover:text-navy"
            >
              Clear search
            </button>
          )}
        </div>

        <ul className="grid sm:grid-cols-2">
          {items.map((category) => (
            <li key={category.slug} className="border-b border-line sm:[&:nth-child(odd)]:border-r">
              <Link
                href={`/products/${category.slug}`}
                className="group flex h-full flex-col justify-between gap-3 p-4 transition-colors hover:bg-paper md:p-5"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-[9.5px] font-bold uppercase tracking-[0.1em] text-royal/45">
                      GX · {String(categories.indexOf(category) + 1).padStart(2, "0")}
                    </p>
                    <ArrowUpRight
                      size={13}
                      strokeWidth={2.2}
                      className="shrink-0 text-royal/30 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-royal"
                    />
                  </div>
                  <h3 className="mt-2 text-[13.5px] font-bold leading-5 text-ink group-hover:text-royal">
                    {category.name}
                  </h3>
                  <p className="mt-1.5 text-[11px] leading-5 text-muted">{category.summary}</p>
                </div>
                <p className="text-[9.5px] font-semibold uppercase tracking-[0.06em] text-muted/80">
                  {category.products.slice(0, 3).join(" · ")}
                </p>
              </Link>
            </li>
          ))}
        </ul>
        {items.length === 0 && (
          <p className="p-6 text-[12px] leading-6 text-muted">
            No category matched “{query}”. Send us the product and we will confirm whether
            our network can source it.
          </p>
        )}
      </div>
    </div>
  );
}
