import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, FileText, PackageCheck, Ship, Wallet } from "lucide-react";
import { PortalSignIn } from "@/components/portal-signin";
import { Breadcrumbs } from "@/components/ui";
import { site } from "@/lib/site";
import { seoKeywords } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Client Portal — Login & Register",
  description:
    "Sign in to the Global Express client portal to view enquiries, quotations, orders, documents and shipment updates.",
  alternates: { canonical: "/login" },
  keywords: [...seoKeywords.login],
  robots: { index: false, follow: true },
};

const features = [
  { icon: FileText, title: "Quotations", copy: "Open, download and approve issued quotations." },
  { icon: PackageCheck, title: "Orders", copy: "Order status, specifications and approvals in one place." },
  { icon: Ship, title: "Shipments", copy: "Booking, dispatch and delivery milestones per consignment." },
  { icon: Wallet, title: "Payments", copy: "Invoice and payment status against each order." },
];

export default function LoginPage() {
  return (
    <section className="py-8 md:py-12">
      <div className="shell">
        <Breadcrumbs items={[{ label: "Client Portal" }]} />
        <div className="mt-6 grid gap-5 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div className="rounded-[24px] panel-navy noise relative overflow-hidden p-6 text-white md:p-10">
            <p className="eyebrow eyebrow-light">Client portal</p>
            <h1 className="display mt-3 max-w-[420px] text-[32px] sm:text-[42px]">
              Your files, in one secure place.
            </h1>
            <p className="mt-3 max-w-[420px] text-[13px] leading-6 text-white/65">
              Enquiries, quotations, orders, documents and shipment updates for your
              company — visible only to your team and your Global Express manager.
            </p>
            <ul className="mt-7 grid gap-2 sm:grid-cols-2">
              {features.map(({ icon: Icon, title, copy }) => (
                <li key={title} className="rounded-xl border border-white/12 bg-white/[0.06] p-3.5">
                  <Icon size={16} className="text-sky-2" strokeWidth={2} />
                  <p className="mt-2 text-[11.5px] font-bold text-white">{title}</p>
                  <p className="mt-1 text-[10.5px] leading-4 text-white/55">{copy}</p>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[11.5px] text-white/45">
              Access is role-based. Customers see only their own records.
            </p>
          </div>

          <div className="mx-auto w-full max-w-[420px]">
            <PortalSignIn />
            <div className="mt-4 rounded-xl border border-line bg-white px-4 py-3 text-[11px] leading-5 text-muted">
              New to Global Express?{" "}
              <Link href="/contact" className="font-bold text-royal hover:underline">
                Send an enquiry
              </Link>{" "}
              and a manager will open your file. Or email{" "}
              <a href={`mailto:${site.email}`} className="font-bold text-ink">
                {site.email}
              </a>
              .
            </div>
            <Link
              href="/contact"
              className="mt-3 flex items-center justify-between rounded-xl bg-ivory px-4 py-3 text-[11.5px] font-bold text-royal transition-colors hover:bg-sky-2/30"
            >
              Request portal access
              <ArrowUpRight size={14} strokeWidth={2.2} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
