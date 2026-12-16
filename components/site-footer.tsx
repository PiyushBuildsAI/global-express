import Link from "next/link";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { footerColumns, legalLinks, site } from "@/lib/site";
import { Logo } from "@/components/logo";
import { FacebookIcon, InstagramIcon } from "@/components/social-icons";

const copyrightYear = 2026;

const socials = site.socials.map((social) => ({
  ...social,
  icon: social.label === "Instagram" ? InstagramIcon : FacebookIcon,
}));

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-navy text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky/50 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-royal/25 blur-3xl"
      />
      <div className="shell relative">
        <div className="grid gap-10 py-14 md:py-16 lg:grid-cols-[1.25fr_2.1fr_1.1fr] lg:gap-12">
          <div>
            <Logo variant="light" size="lg" />
            <p className="mt-5 max-w-[290px] text-[13px] leading-6 text-white/55">
              Connecting India to the world and the world to India — with direct
              manufacturer access, in-house inspection and one accountable desk.
            </p>
            <div className="mt-5 space-y-2 text-[12.5px]">
              <a
                href={`mailto:${site.email}`}
                className="flex items-center gap-2 text-white/75 transition-colors hover:text-gold"
              >
                <Mail size={13} strokeWidth={1.8} aria-hidden="true" />
                {site.email}
              </a>
              <a
                href={site.phoneHref}
                className="flex items-center gap-2 text-white/75 transition-colors hover:text-gold"
              >
                <Phone size={13} strokeWidth={1.8} aria-hidden="true" />
                {site.phone}
              </a>
              <p className="flex items-start gap-2 text-white/45">
                <MapPin size={13} strokeWidth={1.8} className="mt-0.5 shrink-0" aria-hidden="true" />
                {site.offices[0].city}, {site.offices[0].state}, India
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-9 sm:grid-cols-3">
            {footerColumns.map((column) => (
              <div key={column.title}>
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-sky-2/80">
                  {column.title}
                </p>
                <ul className="mt-4 space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-[12.5px] leading-5 text-white/55 transition-colors hover:text-white"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-sky-2/80">
              Stay connected
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {socials.map(({ label, icon: Icon, href }) =>
                href ? (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Global Express on ${label}`}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/65 transition-colors hover:border-gold hover:text-gold"
                  >
                    <Icon width={15} height={15} strokeWidth={1.5} />
                  </a>
                ) : (
                  <span
                    key={label}
                    aria-label={`${label} — coming soon`}
                    aria-disabled="true"
                    title={`${label} — coming soon`}
                    className="flex h-9 w-9 cursor-not-allowed items-center justify-center rounded-full border border-white/10 text-white/20"
                  >
                    <Icon width={15} height={15} strokeWidth={1.5} />
                  </span>
                )
              )}
            </div>
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center gap-2 text-[12.5px] font-bold text-gold transition-colors hover:text-gold-2"
            >
              Talk to the trade desk
              <ArrowRight size={14} strokeWidth={2} />
            </Link>
          </div>
        </div>

        <div className="grid gap-5 border-t border-white/10 py-8 sm:grid-cols-2 lg:grid-cols-4">
          {site.offices.map((office) => (
            <div key={office.city}>
              <p className="text-[9.5px] font-bold uppercase tracking-[0.14em] text-gold/75">
                {office.role}
              </p>
              <p className="mt-1.5 text-[13px] font-bold text-white">{office.city}</p>
              <p className="mt-0.5 text-[11px] text-white/40">{office.state}, India</p>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 py-6 text-[11.5px] text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {copyrightYear} {site.legalName}. All Rights Reserved. · Made in India 🇮🇳
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {legalLinks.map((link) => (
              <Link key={link.href} href={link.href} className="transition-colors hover:text-white/80">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div aria-hidden="true" className="relative mt-2 h-16 overflow-hidden opacity-40 md:h-24">
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="absolute inset-x-0 bottom-0 h-full w-full"
          fill="#06182e"
        >
          <path d="M0 120V84h48V64h26v20h38V52h34v32h46V70h28v14h52V44h30v40h40V72h34v12h48V58h36v26h44V68h30v16h46V48h32v36h48V70h28v14h50V56h34v28h44V66h30v18h48V42h32v42h46V68h28v16h50V58h34v26h44V70h30v14h50V50h32v34h48V66h28v18h46V60h34v24h44V72h30v12h48V56h32v28h46V68h26v16h52V46h32v38h44V70h30v14h50V60h34v24h44V74h28v10h44v36H0Z" />
          <rect y="104" width="1440" height="16" fill="#04122a" />
        </svg>
      </div>

      <div className="relative border-t border-white/[0.07] bg-[#04122a] px-6 py-3 text-center text-[10.5px] leading-5 text-white/30">
        Supplier names, contacts, rates and sourcing arrangements are confidential and
        are never published. Global Express does not operate a public supplier marketplace.
      </div>
    </footer>
  );
}
