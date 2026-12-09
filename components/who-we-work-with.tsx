import Link from "next/link";
import { ArrowUpRight, Container, Factory, Globe2, Store } from "lucide-react";
import { SectionHead } from "@/components/ui";

const audiences = [
  {
    title: "For International Buyers",
    copy: "Find Indian manufacturers and source products for your market.",
    href: "/export-services",
    linkLabel: "Start sourcing",
    icon: Globe2,
  },
  {
    title: "For Indian Manufacturers",
    copy: "Expand your business internationally and connect with overseas buyers.",
    href: "/contact?type=export",
    linkLabel: "Talk to the export desk",
    icon: Factory,
  },
  {
    title: "For Indian Importers",
    copy: "Discover international products, suppliers and sourcing opportunities.",
    href: "/import-services",
    linkLabel: "Start importing",
    icon: Container,
  },
  {
    title: "For International Suppliers",
    copy: "Connect with Indian businesses looking for overseas products and supply partnerships.",
    href: "/contact?type=partner",
    linkLabel: "Offer your products",
    icon: Store,
  },
];

export function WhoWeWorkWith() {
  return (
    <section className="border-t border-line bg-paper py-12 md:py-16">
      <div className="shell">
        <SectionHead
          eyebrow="Who we work with"
          title="Four sides of the same trade desk"
          copy="A buyer, a factory, an importer and an overseas supplier each need something different. Tell us which side you are on and we route you to the right desk."
        />
        <div className="mt-7 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {audiences.map(({ title, copy, href, linkLabel, icon: Icon }) => (
            <Link
              key={title}
              href={href}
              className="group flex flex-col rounded-2xl border border-line bg-white p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-royal/30 hover:shadow-[0_24px_50px_-38px_rgba(8,36,74,.6)]"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-royal/10 text-royal transition-colors group-hover:bg-royal group-hover:text-white">
                <Icon size={18} strokeWidth={1.9} />
              </span>
              <h3 className="mt-4 text-[14px] font-extrabold leading-5 tracking-[-0.01em] text-ink">
                {title}
              </h3>
              <p className="mt-1.5 flex-1 text-[12px] leading-5 text-muted">{copy}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-[11px] font-bold text-royal">
                {linkLabel}
                <ArrowUpRight
                  size={12}
                  strokeWidth={2.4}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
