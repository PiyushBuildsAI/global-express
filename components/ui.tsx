import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Boxes,
  Building2,
  Car,
  Cog,
  Cpu,
  Factory,
  FlaskConical,
  Layers,
  Mountain,
  Pill,
  Shirt,
  Sprout,
  Store,
  Sun,
  TowerControl,
  UtensilsCrossed,
} from "lucide-react";
import { site } from "@/lib/site";

export function ArrowLink({
  href,
  children,
  tone = "navy",
  className = "",
}: {
  href: string;
  children: ReactNode;
  tone?: "gold" | "light" | "dark" | "navy";
  className?: string;
}) {
  const color =
    tone === "light"
      ? "text-white/85 hover:text-white"
      : tone === "dark"
        ? "text-ink/70 hover:text-ink"
        : tone === "gold"
          ? "text-gold hover:text-gold-2"
          : "text-royal hover:text-navy";
  return (
    <Link href={href} className={`text-link ${color} ${className}`}>
      {children}
      <ArrowRight size={14} strokeWidth={2.2} className="arrow" />
    </Link>
  );
}

export function SectionHead({
  eyebrow,
  title,
  copy,
  link,
  linkLabel = "View all",
  dark = false,
  className = "",
  align = "between",
}: {
  eyebrow?: string;
  title: ReactNode;
  copy?: ReactNode;
  link?: string;
  linkLabel?: string;
  dark?: boolean;
  className?: string;
  align?: "between" | "start";
}) {
  return (
    <div
      className={`flex flex-col gap-5 ${
        align === "between" ? "sm:flex-row sm:items-end sm:justify-between" : ""
      } ${className}`}
    >
      <div className="max-w-[720px]">
        {eyebrow && (
          <p className={`eyebrow ${dark ? "eyebrow-light" : ""}`}>{eyebrow}</p>
        )}
        <h2
          className={`display mt-3 text-[27px] sm:text-[34px] md:text-[40px] ${
            dark ? "text-white" : "text-ink"
          }`}
        >
          {title}
        </h2>
        {copy && (
          <p
            className={`mt-3 max-w-[580px] text-[13.5px] leading-6 ${
              dark ? "text-white/60" : "text-muted"
            }`}
          >
            {copy}
          </p>
        )}
      </div>
      {link && (
        <div className="shrink-0">
          <ArrowLink href={link} tone={dark ? "light" : "navy"}>
            {linkLabel}
          </ArrowLink>
        </div>
      )}
    </div>
  );
}

export function Breadcrumbs({
  items,
  dark = false,
}: {
  items: { label: string; href: string }[];
  dark?: boolean;
}) {
  return (
    <nav aria-label="Breadcrumb">
      <ol
        className={`flex flex-wrap items-center gap-2 text-[11px] font-semibold ${
          dark ? "text-white/50" : "text-muted/80"
        }`}
      >
        <li>
          <Link href="/" className="transition-colors hover:text-sky-2">
            Home
          </Link>
        </li>
        {items.map((item, index) => (
          <li key={item.href} className="flex items-center gap-2">
            <span aria-hidden="true" className="opacity-50">/</span>
            {index === items.length - 1 ? (
              <span
                aria-current="page"
                className={dark ? "text-white/80" : "text-ink/70"}
              >
                {item.label}
              </span>
            ) : (
              <Link href={item.href} className="transition-colors hover:text-sky-2">
                {item.label}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageHero({
  title,
  intro,
  crumbs,
  eyebrow,
  actions,
  meta,
  image = "/images/port-aerial.jpg",
  imageAlt = "Container terminal and cargo operations",
}: {
  title: ReactNode;
  intro: string;
  crumbs: { label: string; href: string }[];
  eyebrow?: string;
  actions?: { label: string; href: string; primary?: boolean }[];
  meta?: { label: string; value: string }[];
  image?: string;
  imageAlt?: string;
}) {
  return (
    <section className="bg-paper pt-4 md:pt-6">
      <div className="shell">
        <div className="panel-navy noise relative overflow-hidden rounded-[26px] text-white">
          <div className="absolute inset-y-0 right-0 hidden w-[52%] lg:block">
            <Image
              src={image}
              alt={imageAlt}
              fill
              priority
              sizes="(min-width: 1024px) 52vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#06182e] via-[#06182e]/70 to-[#06182e]/20" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#06182e]/80 via-transparent to-transparent" />
          </div>
          <div className="relative px-5 py-9 sm:px-9 md:px-12 md:py-12 lg:py-14">
            <Breadcrumbs items={crumbs} dark />
            <div className="mt-7 grid gap-9 lg:grid-cols-[1.25fr_0.75fr] lg:items-end">
              <div>
                {eyebrow && <p className="eyebrow eyebrow-light">{eyebrow}</p>}
                <h1 className="display mt-3 max-w-[800px] text-[34px] sm:text-[46px] md:text-[54px]">
                  {title}
                </h1>
                <p className="mt-4 max-w-[580px] text-[13.5px] leading-6 text-white/65 md:text-[14.5px] md:leading-7">
                  {intro}
                </p>
                {actions && (
                  <div className="mt-7 flex flex-col gap-2.5 sm:flex-row">
                    {actions.map((action) => (
                      <Link
                        key={action.href}
                        href={action.href}
                        className={`btn ${action.primary ? "btn-gold" : "btn-outline-light"} group`}
                      >
                        {action.label}
                        <ArrowUpRight
                          size={14}
                          strokeWidth={2.2}
                          className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                      </Link>
                    ))}
                  </div>
                )}
              </div>
              {meta && (
                <dl className="grid grid-cols-2 gap-2.5">
                  {meta.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl border border-white/20 bg-[#04142a]/60 px-4 py-3.5 backdrop-blur-md"
                    >
                      <dd className="text-[23px] font-extrabold leading-none text-gold">
                        {item.value}
                      </dd>
                      <dt className="mt-1.5 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-white/50">
                        {item.label}
                      </dt>
                    </div>
                  ))}
                </dl>
              )}
            </div>
          </div>
        </div>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: site.url.replace(/\/$/, ""),
              },
              ...crumbs.map((crumb, index) => ({
                "@type": "ListItem",
                position: index + 2,
                name: crumb.label,
                item: `${site.url.replace(/\/$/, "")}${crumb.href}`,
              })),
            ],
          }),
        }}
      />
    </section>
  );
}

export function CtaBand({
  title = "Tell us what needs to move.",
  copy = "Send the product, specification and destination. A senior trade manager will review it and come back with the sourcing route, landed cost and timeline.",
  primary = { label: "Start an export enquiry", href: "/contact?type=export" },
  secondary = { label: "Start an import enquiry", href: "/contact?type=import" },
}: {
  title?: string;
  copy?: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
}) {
  return (
    <section className="bg-paper py-10 md:py-14">
      <div className="shell">
        <div className="panel-navy noise relative overflow-hidden rounded-[26px] px-5 py-10 text-white sm:px-9 md:px-12 md:py-14">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-40">
            <svg viewBox="0 0 900 400" className="h-full w-full" fill="none">
              <circle cx="720" cy="200" r="150" stroke="#3aa5ef" strokeOpacity="0.25" />
              <circle cx="720" cy="200" r="105" stroke="#8ad5ff" strokeOpacity="0.22" />
              <circle cx="720" cy="200" r="60" stroke="#f0c04a" strokeOpacity="0.3" />
              <ellipse cx="720" cy="200" rx="150" ry="52" stroke="#8ad5ff" strokeOpacity="0.2" />
              <ellipse cx="720" cy="200" rx="52" ry="150" stroke="#8ad5ff" strokeOpacity="0.16" />
              <path d="M60 300 C 240 150, 520 120, 700 200" stroke="#f0c04a" strokeOpacity="0.35" strokeDasharray="4 7" />
            </svg>
          </div>
          <div className="relative grid gap-8 lg:grid-cols-[1.4fr_0.6fr] lg:items-end">
            <div>
              <p className="eyebrow eyebrow-light">Start today</p>
              <h2 className="display mt-3 max-w-[620px] text-[28px] sm:text-[36px]">{title}</h2>
              <p className="mt-3 max-w-[540px] text-[13.5px] leading-6 text-white/65">{copy}</p>
              <p className="mt-4 text-[12px] text-white/45">
                Direct line:{" "}
                <a href={`mailto:${site.email}`} className="text-sky-2 hover:text-white">
                  {site.email}
                </a>{" "}
                ·{" "}
                <a href={site.phoneHref} className="text-sky-2 hover:text-white">
                  {site.phone}
                </a>
              </p>
            </div>
            <div className="flex flex-col gap-2.5">
              <Link href={primary.href} className="btn btn-gold group w-full justify-between sm:justify-center">
                {primary.label}
                <ArrowUpRight
                  size={15}
                  strokeWidth={2.2}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
              <Link href={secondary.href} className="btn btn-outline-light w-full">
                {secondary.label}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function StatCard({
  value,
  label,
  copy,
  icon,
}: {
  value: string;
  label: string;
  copy: string;
  icon: ReactNode;
}) {
  return (
    <div className="card p-5">
      <div className="flex items-center gap-2.5 text-royal">
        {icon}
        <span className="text-[10.5px] font-bold uppercase tracking-[0.1em] text-muted">{label}</span>
      </div>
      <p className="mt-3 text-[30px] font-extrabold leading-none tracking-[-0.03em] text-ink">{value}</p>
      <p className="mt-2 text-[11.5px] leading-5 text-muted">{copy}</p>
    </div>
  );
}

export const industryIcons: Record<string, typeof Sprout> = {
  sprout: Sprout,
  utensils: UtensilsCrossed,
  shirt: Shirt,
  factory: Factory,
  cog: Cog,
  car: Car,
  building: Building2,
  pill: Pill,
  flask: FlaskConical,
  cpu: Cpu,
  mountain: Mountain,
  layers: Layers,
  store: Store,
  sun: Sun,
  tower: TowerControl,
  boxes: Boxes,
};

export function CapabilityGrid({
  items,
  columns = 3,
}: {
  items: { title: string; copy: string }[];
  columns?: 2 | 3 | 4;
}) {
  const grid =
    columns === 4
      ? "sm:grid-cols-2 xl:grid-cols-4"
      : columns === 2
        ? "sm:grid-cols-2"
        : "sm:grid-cols-2 xl:grid-cols-3";
  return (
    <div className={`grid gap-2.5 ${grid}`}>
      {items.map((item, index) => (
        <div key={item.title} className="rounded-xl border border-line bg-white p-4">
          <span className="text-[10px] font-extrabold text-royal/45">
            {String(index + 1).padStart(2, "0")}
          </span>
          <h3 className="mt-1.5 text-[13px] font-bold leading-5 text-ink">{item.title}</h3>
          <p className="mt-1.5 text-[11.5px] leading-5 text-muted">{item.copy}</p>
        </div>
      ))}
    </div>
  );
}

export function ProcessSteps({
  steps,
  dark = false,
}: {
  steps: { number?: string; title: string; copy: string }[];
  dark?: boolean;
}) {
  return (
    <ol className="grid gap-2.5 sm:grid-cols-2 xl:grid-cols-3">
      {steps.map((step, index) => (
        <li
          key={step.title}
          className={`rounded-xl border p-4 ${
            dark ? "border-white/12 bg-white/[0.05]" : "border-line bg-white"
          }`}
        >
          <div className="flex items-center gap-2">
            <span
              className={`flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-extrabold ${
                dark ? "bg-sky/20 text-sky-2" : "bg-royal/10 text-royal"
              }`}
            >
              {step.number ?? String(index + 1).padStart(2, "0")}
            </span>
            <span className={`h-px flex-1 ${dark ? "bg-white/10" : "bg-line"}`} />
          </div>
          <h3 className={`mt-2.5 text-[13px] font-bold leading-5 ${dark ? "text-white" : "text-ink"}`}>
            {step.title}
          </h3>
          <p className={`mt-1.5 text-[11.5px] leading-5 ${dark ? "text-white/55" : "text-muted"}`}>
            {step.copy}
          </p>
        </li>
      ))}
    </ol>
  );
}

export function DataChip({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-line bg-white px-3 py-1.5 text-[10.5px] font-semibold text-muted">
      {children}
    </span>
  );
}
