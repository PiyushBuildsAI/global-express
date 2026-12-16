"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Mail, Menu, Phone, X } from "lucide-react";
import { actionLinks, primaryNav, site } from "@/lib/site";
import { Logo } from "@/components/logo";
import { FacebookIcon, InstagramIcon } from "@/components/social-icons";

const socials = site.socials.map((social) => ({
  ...social,
  icon: social.label === "Instagram" ? InstagramIcon : FacebookIcon,
}));

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <div className="hidden bg-navy text-white/70 md:block">
        <div className="shell flex h-9 items-center justify-between gap-6 text-[11px]">
          <p className="flex items-center gap-2.5">
            <span aria-hidden="true">🇮🇳</span>
            <span className="font-semibold text-white/90">India&apos;s complete import–export platform</span>
            <span aria-hidden="true" className="text-white/25">|</span>
            <span>Trusted since {site.founded}</span>
          </p>
          <div className="flex items-center gap-5">
            <a href={`mailto:${site.email}`} className="flex items-center gap-1.5 transition-colors hover:text-white">
              <Mail size={12} strokeWidth={1.8} aria-hidden="true" />
              {site.email}
            </a>
            <a href={site.phoneHref} className="flex items-center gap-1.5 transition-colors hover:text-white">
              <Phone size={12} strokeWidth={1.8} aria-hidden="true" />
              {site.phone}
            </a>
            <span className="flex items-center gap-2.5 border-l border-white/15 pl-5">
              {socials.map(({ label, icon: Icon, href }) =>
                href ? (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Global Express on ${label}`}
                    className="text-white/60 transition-colors hover:text-gold"
                  >
                    <Icon width={12} height={12} strokeWidth={1.7} />
                  </a>
                ) : (
                  <span
                    key={label}
                    aria-label={`${label} — coming soon`}
                    aria-disabled="true"
                    title={`${label} — coming soon`}
                    className="cursor-not-allowed text-white/25"
                  >
                    <Icon width={12} height={12} strokeWidth={1.7} />
                  </span>
                )
              )}
            </span>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-50 border-b border-line bg-white/95 backdrop-blur-md">
        <div className="shell flex h-[76px] items-center justify-between gap-4 md:h-[92px]">
          <Logo variant="dark" size="xl" className="shrink-0" />

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-0 rounded-full border border-line bg-paper/80 p-0.5 xl:flex 2xl:gap-0.5 2xl:p-1"
          >
            {primaryNav.slice(1).map((item) => {
              const active =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(`${item.href}/`));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-label={item.label}
                  className={`rounded-full px-2 py-1.5 text-[11px] font-bold transition-colors 2xl:px-2.5 2xl:py-2 2xl:text-[11.5px] ${
                    active
                      ? "bg-royal text-white shadow-[0_8px_18px_-10px_rgba(18,87,196,.9)]"
                      : "text-ink/70 hover:bg-white hover:text-royal"
                  }`}
                >
                  {item.short}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <Link
              href="/contact"
              className="group hidden items-center gap-2 rounded-full bg-royal px-4 py-2.5 text-[11.5px] font-bold text-white shadow-[0_10px_24px_-14px_rgba(18,87,196,.95)] transition-colors hover:bg-royal-2 sm:inline-flex"
            >
              Start an enquiry
              <ArrowUpRight
                size={13}
                strokeWidth={2.2}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink transition-colors hover:border-royal hover:text-royal xl:hidden"
            >
              <Menu size={18} strokeWidth={2} />
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        aria-hidden={!open}
        inert={!open}
        className={`fixed inset-0 z-[60] bg-white transition-all duration-300 xl:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <div className="flex h-full flex-col">
          <div className="shell flex h-[76px] shrink-0 items-center justify-between border-b border-line md:h-[92px]">
            <Logo variant="dark" size="xl" />
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink transition-colors hover:border-royal hover:text-royal"
            >
              <X size={19} strokeWidth={2} />
            </button>
          </div>
          <div className="shell flex-1 overflow-y-auto py-8">
            <nav aria-label="Mobile navigation" className="grid gap-1">
              {primaryNav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between rounded-xl px-3 py-3 text-[18px] font-bold text-ink transition-colors hover:bg-paper hover:text-royal"
                >
                  {item.label}
                  <ArrowUpRight size={17} strokeWidth={1.8} className="text-royal/40" />
                </Link>
              ))}
            </nav>
            <div className="mt-6 grid gap-2.5 border-t border-line pt-6">
              {actionLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="btn btn-outline-dark w-full justify-between"
                >
                  {link.label}
                  <ArrowUpRight size={15} strokeWidth={2} />
                </Link>
              ))}
            </div>
            <div className="mt-8 space-y-2 rounded-xl bg-paper p-4 text-[12.5px] text-muted">
              <a href={`mailto:${site.email}`} className="block hover:text-royal">{site.email}</a>
              <a href={site.phoneHref} className="block hover:text-royal">{site.phone}</a>
              <p>{site.offices[0].city}, {site.offices[0].state}, India</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
