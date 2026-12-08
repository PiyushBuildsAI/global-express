"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { ArrowUpRight, Search } from "lucide-react";
import { categories } from "@/lib/catalog";

type Suggestion = {
  label: string;
  href: string;
  kind: "Category" | "Product";
  detail: string;
};

const index: Suggestion[] = categories.flatMap((category) => [
  {
    label: category.name,
    href: `/products/${category.slug}`,
    kind: "Category",
    detail: category.products.slice(0, 3).join(" · "),
  },
  ...category.products.map((product) => ({
    label: product,
    href: `/products/${category.slug}`,
    kind: "Product" as const,
    detail: category.name,
  })),
]);

function search(query: string): Suggestion[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  const scored: { item: Suggestion; score: number }[] = [];
  const seen = new Set<string>();

  for (const item of index) {
    const label = item.label.toLowerCase();
    let score = -1;
    if (label === q) score = 0;
    else if (label.startsWith(q)) score = 1;
    else if (label.split(/[\s,/&()-]+/).some((word) => word.startsWith(q))) score = 2;
    else if (label.includes(q)) score = 3;
    if (score < 0) continue;
    if (seen.has(item.label + item.href)) continue;
    seen.add(item.label + item.href);
    scored.push({ item, score });
  }

  return scored
    .sort((a, b) => a.score - b.score || a.item.label.length - b.item.label.length)
    .slice(0, 7)
    .map((entry) => entry.item);
}

export function SearchBar({
  variant = "inline",
  placeholder = "Search products, categories or a requirement…",
}: {
  variant?: "hero" | "inline";
  placeholder?: string;
}) {
  const router = useRouter();
  const listId = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const [rect, setRect] = useState<{
    left: number;
    width: number;
    top?: number;
    bottom?: number;
    maxHeight: number;
  } | null>(null);

  const results = useMemo(() => search(query), [query]);
  const trimmed = query.trim();
  const showPanel = open && trimmed.length > 0 && rect !== null;

  function position() {
    const form = formRef.current;
    const box = form?.getBoundingClientRect();
    if (!form || !box) return;
    // The desktop scale is applied with CSS zoom on <body>; the portal also
    // lives inside it, so viewport coordinates must be converted back.
    const zoom = Number.parseFloat(getComputedStyle(document.body).zoom) || 1;
    const css = (value: number) => value / zoom;
    const below = window.innerHeight - box.bottom - 12;
    const above = box.top - 12;
    if (below >= 220 || below >= above) {
      setRect({
        left: css(box.left),
        width: css(box.width),
        top: css(box.bottom + 8),
        maxHeight: css(Math.min(330, Math.max(160, below))),
      });
    } else {
      setRect({
        left: css(box.left),
        width: css(box.width),
        bottom: css(window.innerHeight - box.top + 8),
        maxHeight: css(Math.min(330, Math.max(160, above))),
      });
    }
  }

  useEffect(() => {
    if (!showPanel) return;
    position();
    const onScroll = () => position();
    window.addEventListener("scroll", onScroll, true);
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll, true);
      window.removeEventListener("resize", onScroll);
    };
  }, [showPanel]);

  useEffect(() => {
    if (!showPanel) return;
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (formRef.current?.contains(target) || panelRef.current?.contains(target)) return;
      setOpen(false);
      setActive(-1);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [showPanel]);

  function go(href: string) {
    setOpen(false);
    setActive(-1);
    router.push(href);
  }

  function submit() {
    if (!trimmed) {
      inputRef.current?.focus();
      return;
    }
    if (active >= 0 && results[active]) {
      go(results[active].href);
      return;
    }
    if (results[0]) {
      go(results[0].href);
      return;
    }
    go(`/contact?type=general&request=${encodeURIComponent(trimmed)}`);
  }

  const panel =
    showPanel && rect ? (
      <div
        ref={panelRef}
        style={{
          position: "fixed",
          top: rect.top,
          bottom: rect.bottom,
          left: rect.left,
          width: rect.width,
          maxHeight: rect.maxHeight,
        }}
        className="z-[80] overflow-hidden rounded-2xl border border-line bg-white shadow-[0_30px_60px_-30px_rgba(8,36,74,.55)]"
      >
        <ul
          id={listId}
          role="listbox"
          aria-label="Product suggestions"
          className="overflow-y-auto"
          style={{ maxHeight: rect.maxHeight - 2 }}
        >
          {results.map((item, position) => (
            <li
              key={item.label + item.href}
              id={`${listId}-option-${position}`}
              role="option"
              aria-selected={active === position}
            >
              <button
                type="button"
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => go(item.href)}
                onMouseEnter={() => setActive(position)}
                className={`flex w-full items-start gap-3 px-4 py-3 text-left transition-colors ${
                  active === position ? "bg-paper" : "bg-white"
                }`}
              >
                <span className="mt-0.5 flex h-6 shrink-0 items-center rounded-md bg-royal/8 px-1.5 text-[9px] font-extrabold uppercase tracking-[0.08em] text-royal">
                  {item.kind === "Category" ? "Cat" : "SKU"}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[12.5px] font-bold text-ink">{item.label}</span>
                  <span className="mt-0.5 block truncate text-[10.5px] text-muted">{item.detail}</span>
                </span>
                <ArrowUpRight size={13} strokeWidth={2.2} className="mt-1 shrink-0 text-royal/40" />
              </button>
            </li>
          ))}

          <li role="option" aria-selected={active === results.length}>
            <button
              type="button"
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => go(`/contact?type=general&request=${encodeURIComponent(trimmed)}`)}
              onMouseEnter={() => setActive(results.length)}
              className={`flex w-full items-center gap-3 border-t border-line px-4 py-3 text-left transition-colors ${
                active === results.length ? "bg-paper" : "bg-paper/50"
              }`}
            >
              <span className="flex h-6 shrink-0 items-center rounded-md bg-gold/20 px-1.5 text-[9px] font-extrabold uppercase tracking-[0.08em] text-[#8a6100]">
                {results.length === 0 ? "New" : "Ask"}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[12.5px] font-bold text-ink">
                  {results.length === 0
                    ? `Request “${trimmed}”`
                    : `Can’t find it? Request “${trimmed}”`}
                </span>
                <span className="mt-0.5 block text-[10.5px] text-muted">
                  Send it to the desk — we will confirm whether our network can source it.
                </span>
              </span>
              <ArrowUpRight size={13} strokeWidth={2.2} className="shrink-0 text-royal/40" />
            </button>
          </li>
        </ul>
      </div>
    ) : null;

  return (
    <div className="relative w-full">
      <form
        ref={formRef}
        role="search"
        onSubmit={(event) => {
          event.preventDefault();
          submit();
        }}
        className={
          variant === "hero"
            ? "flex items-center gap-1 rounded-full border border-white/20 bg-white p-1 shadow-[0_18px_40px_-24px_rgba(0,0,0,.7)]"
            : "flex items-center gap-1 rounded-full border border-line bg-white p-1 shadow-[0_18px_40px_-32px_rgba(8,36,74,.5)]"
        }
      >
        <label htmlFor={`${listId}-input`} className="sr-only">
          Search products and categories
        </label>
        <Search size={17} strokeWidth={2} className="ml-3 shrink-0 text-muted" aria-hidden="true" />
        <input
          ref={inputRef}
          id={`${listId}-input`}
          name="q"
          type="search"
          autoComplete="off"
          role="combobox"
          aria-expanded={showPanel}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={active >= 0 ? `${listId}-option-${active}` : undefined}
          value={query}
          placeholder={placeholder}
          onChange={(event) => {
            setQuery(event.target.value);
            position();
            setOpen(true);
            setActive(-1);
          }}
          onFocus={() => {
            position();
            setOpen(true);
          }}
          onKeyDown={(event) => {
            if (event.key === "ArrowDown") {
              event.preventDefault();
              setOpen(true);
              setActive((current) => Math.min(current + 1, results.length));
            } else if (event.key === "ArrowUp") {
              event.preventDefault();
              setActive((current) => Math.max(current - 1, -1));
            } else if (event.key === "Escape") {
              setOpen(false);
              setActive(-1);
            } else if (event.key === "Enter") {
              event.preventDefault();
              submit();
            }
          }}
          className={
            variant === "hero"
              ? "h-10 min-w-0 flex-1 bg-transparent px-2 text-[13px] text-ink outline-none placeholder:text-muted/70"
              : "h-11 min-w-0 flex-1 bg-transparent px-2 text-[13px] text-ink outline-none placeholder:text-muted/70"
          }
        />
        <button
          type="submit"
          className={
            variant === "hero"
              ? "h-10 shrink-0 rounded-full bg-royal px-5 text-[12.5px] font-bold text-white transition-colors hover:bg-royal-2"
              : "h-11 shrink-0 rounded-full bg-royal px-5 text-[12.5px] font-bold text-white transition-colors hover:bg-royal-2"
          }
        >
          Search
        </button>
      </form>

      {panel && typeof document !== "undefined" ? createPortal(panel, document.body) : null}
    </div>
  );
}
