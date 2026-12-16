import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Boxes,
  Check,
  ClipboardCheck,
  Factory,
  Globe2,
  MapPin,
  PackageCheck,
  Plane,
  ShieldCheck,
  Ship,
  Timer,
  Truck,
  Users,
} from "lucide-react";
import { BrandMarquee } from "@/components/brand-marquee";
import { CertificationSection } from "@/components/certification-marquee";
import { WhoWeWorkWith } from "@/components/who-we-work-with";
import { GlobalMarketsMap } from "@/components/global-markets-map";
import { SearchBar } from "@/components/search-bar";
import { IndiaGlowMap } from "@/components/india-glow-map";
import { IndiaSourcingMap } from "@/components/india-sourcing-map";
import { ArrowLink, CtaBand, SectionHead, industryIcons } from "@/components/ui";
import { featuredBrands } from "@/lib/brands";
import { industries } from "@/lib/industries";
import { marketRegions } from "@/lib/markets";
import { site } from "@/lib/site";

const marketCount = marketRegions.reduce(
  (total, region) => total + region.markets.length,
  0
);

const trustItems = [
  {
    icon: MapPin,
    title: "India sourcing map",
    copy: "28 states · 8 UTs",
  },
  {
    icon: Factory,
    title: "Direct manufacturers",
    copy: "Private verified network",
  },
  {
    icon: ShieldCheck,
    title: "Inspection at every stage",
    copy: "Pre-shipment checked",
  },
  {
    icon: Ship,
    title: "Ports & logistics",
    copy: "11 major ports",
  },
  {
    icon: Globe2,
    title: "Global markets",
    copy: `${marketCount} markets`
  },
];

const categoryTiles = [
  {
    href: "/products/agriculture-agricultural-commodities",
    label: "Agriculture & food",
    image: "/images/agri-field.jpg",
  },
  {
    href: "/products/cotton-yarn-raw-textiles",
    label: "Textile & fashion",
    image: "/images/yarn.jpg",
  },
  {
    href: "/products/iron-steel-metal-products",
    label: "Metal & minerals",
    image: "/images/steel-coils.jpg",
  },
  {
    href: "/products/machinery-industrial-equipment",
    label: "Engineering & auto",
    image: "/images/machinery.jpg",
  },
  {
    href: "/products/pharmaceuticals-api",
    label: "Pharma & chemicals",
    image: "/images/pharma.jpg",
  },
  {
    href: "/products/leather-footwear",
    label: "Leather & footwear",
    image: "/images/shoes.jpg",
  },
  {
    href: "/products/electrical-electronics",
    label: "Electronics & tech",
    image: "/images/circuit.jpg",
  },
  {
    href: "/products/gems-jewellery-precious-stones",
    label: "Gems & jewellery",
    image: "/images/jewellery.jpg",
  },
  {
    href: "/products/marine-products-seafood",
    label: "Seafood & dairy",
    image: "/images/seafood.jpg",
  },
  {
    href: "/products/furniture-wooden-products",
    label: "Handicrafts & furniture",
    image: "/images/furniture.jpg",
  },
];

const services = [
  {
    href: "/export-services",
    icon: Ship,
    title: "Export from India",
    copy: "Sourcing, manufacturing coordination, inspection and export documents — managed end to end.",
    points: ["Direct factory access", "Export documentation", "Sea & air freight"],
  },
  {
    href: "/import-services",
    icon: Plane,
    title: "Import into India",
    copy: "Overseas sourcing, landed-cost modelling, customs and last-mile delivery into India.",
    points: ["Global sourcing desk", "Landed cost estimate", "Customs coordination"],
  },
  {
    href: "/product-sourcing",
    icon: Factory,
    title: "Product sourcing",
    copy: "Tell us the specification, volume and target price. We find and verify the manufacturer.",
    points: ["OEM & private label", "Bulk procurement", "Sample coordination"],
  },
  {
    href: "/logistics",
    icon: Truck,
    title: "Freight & logistics",
    copy: "Sea, air, road and rail booked under one file, with port handling and shipment tracking.",
    points: ["FCL & LCL", "Port handling", "Live shipment updates"],
  },
];

const promises = [
  {
    badge: "No middlemen",
    title: "Direct from the manufacturer",
    copy: "We negotiate and coordinate with the Indian factory itself — not a directory, broker chain or trading agent between you and the source.",
    image: "/images/welding.jpg",
    alt: "Metal fabrication inside an Indian factory",
    href: "/our-network",
  },
  {
    badge: "Quality assured",
    title: "Inspected at every stage",
    copy: "Material checks, in-process review and pre-shipment inspection, with third-party inspection scheduled whenever your contract requires it.",
    image: "/images/machinery.jpg",
    alt: "Quality inspection on an industrial production line",
    href: "/how-it-works",
  },
  {
    badge: "One accountable desk",
    title: "One file, one relationship manager",
    copy: "A named manager owns sourcing, pricing, documents, freight and updates from first enquiry to final delivery. No hand-offs.",
    image: "/images/warehouse.jpg",
    alt: "Export cargo staged in a warehouse",
    href: "/about",
  },
];

const steps = [
  {
    title: "Share your requirement",
    copy: "Product, specification, quantity, destination and target price — by form, email or WhatsApp.",
  },
  {
    title: "We source and sample",
    copy: "We shortlist verified manufacturers, confirm capacity and coordinate samples or lab reports.",
  },
  {
    title: "We inspect and document",
    copy: "Packing, labelling, pre-shipment inspection and export or import documentation are completed.",
  },
  {
    title: "We ship and update",
    copy: "Freight is booked, customs coordinated and shipment milestones shared until delivery.",
  },
];

const heroStats = [
  { value: site.founded, label: "Trusted since" },
  { value: String(marketCount), label: "Markets served" },
  { value: "100%", label: "Pre-shipment checked" },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="bg-paper pt-4 md:pt-6">
        <div className="shell">
          <div className="panel-navy noise relative overflow-hidden rounded-[26px] text-white">
            <div className="absolute inset-y-0 right-0 w-full lg:w-[56%]">
              <Image
                src="/images/hero-port.jpg"
                alt="Container ship, port cranes and a cargo aircraft at golden hour"
                fill
                priority
                quality={90}
                sizes="(min-width: 1024px) 56vw, 100vw"
                className="object-cover object-center opacity-60 lg:opacity-100 lg:brightness-110"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#04142a] via-[#04142a]/90 to-[#04142a]/20 lg:via-[#04142a]/40" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#04142a] via-transparent to-transparent lg:from-[#04142a]/45" />
            </div>

            <div className="relative flex flex-col px-5 pb-9 pt-8 sm:px-9 md:pb-10 md:pt-9 lg:min-h-[400px] lg:justify-center lg:px-12 lg:pb-9 lg:pt-9 2xl:px-14 2xl:pb-8 2xl:pt-8">
              <div>
                <div className="flex items-center gap-2.5 sm:gap-3.5">
                  <Image
                    src="/images/global-express-icon.svg"
                    alt=""
                    aria-hidden="true"
                    width={1023}
                    height={902}
                    priority
                    unoptimized
                    className="h-11 w-auto shrink-0 sm:h-16 md:h-20 lg:h-24"
                  />
                  <span className="whitespace-nowrap text-[24px] font-extrabold leading-none tracking-[-0.04em] text-white sm:text-[38px] md:text-[52px] lg:text-[60px] 2xl:text-[64px]">
                    Global <span className="text-[#65B82E]">Express</span>
                  </span>
                </div>
                <div className="mt-3 flex max-w-[620px] items-center gap-2 sm:gap-3">
                  <span aria-hidden="true" className="h-px flex-1 bg-white/30" />
                  <p className="whitespace-nowrap text-[8px] font-bold uppercase tracking-[0.11em] text-white/90 sm:text-[10.5px] sm:tracking-[0.16em] md:text-[12px]">
                    India&apos;s trusted trade house since {site.founded}
                  </p>
                  <span aria-hidden="true" className="h-px flex-1 bg-white/30" />
                </div>
              </div>

              <h1 className="display mt-4 max-w-[640px] text-[32px] text-white sm:text-[42px] lg:text-[46px] xl:text-[48px] 2xl:text-[44px]">
                Your global trade
                <br />
                partner from <span className="text-sky-2">India</span>.
              </h1>

              <p className="mt-3 max-w-[500px] text-[13px] leading-6 text-white/70 md:text-[14px] md:leading-7 2xl:mt-3 2xl:max-w-[510px] 2xl:text-[13.5px] 2xl:leading-6">
                From India to the world, from the world to India. Direct
                manufacturer access, in-house inspection and one accountable desk
                for import, export and product sourcing.
              </p>

              <div className="mt-7 flex flex-col gap-2.5 sm:flex-row">
                <Link href="/contact?type=export" className="btn btn-gold group">
                  Start exporting
                  <ArrowUpRight
                    size={15}
                    strokeWidth={2.2}
                    className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </Link>
                <Link href="/contact?type=import" className="btn btn-outline-light group">
                  Start importing
                  <ArrowUpRight
                    size={15}
                    strokeWidth={2.2}
                    className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </Link>
              </div>

              <div className="mt-5 max-w-[520px]">
                <SearchBar variant="hero" />
                <div className="mt-3 flex flex-wrap items-center gap-1.5 text-[11px]">
                  <span className="mr-1 text-white/50">Popular:</span>
                  {["Basmati rice", "Spices", "Cotton", "Steel", "Pharma", "Auto parts"].map(
                    (item) => (
                      <Link
                        key={item}
                        href={`/products?q=${encodeURIComponent(item)}`}
                        className="chip chip-light"
                      >
                        {item}
                      </Link>
                    )
                  )}
                </div>
              </div>

              <dl className="mt-7 grid max-w-[500px] grid-cols-3 gap-3 border-t border-white/12 pt-4 2xl:mt-5 2xl:max-w-[500px]">
                {heroStats.map((stat) => (
                  <div key={stat.label}>
                    <dd className="text-[22px] font-extrabold leading-none text-white">{stat.value}</dd>
                    <dt className="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-white/45">
                      {stat.label}
                    </dt>
                  </div>
                ))}
              </dl>
            </div>

            <div className="float-slow absolute right-5 top-6 hidden w-[205px] rounded-2xl border border-white/15 bg-navy/70 p-3.5 backdrop-blur-md lg:block">
              <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.1em] text-sky-2">
                <ShieldCheck size={13} strokeWidth={2.2} />
                Verified supply
              </div>
              <p className="mt-2 text-[12px] font-semibold leading-5 text-white">
                Manufacturer identity, capacity and compliance checked before your order.
              </p>
              <p className="mt-2 text-[10.5px] text-white/45">Every consignment inspected.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="relative z-10 -mt-6 md:-mt-7">
        <div className="shell">
          <div className="card grid grid-cols-2 divide-line overflow-hidden sm:grid-cols-3 lg:grid-cols-5 lg:divide-x">
            {trustItems.map(({ icon: Icon, title, copy }) => (
              <div
                key={title}
                className="flex items-center gap-3 border-b border-line px-4 py-4 last:border-b-0 max-sm:last:col-span-2 lg:border-b-0"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-ivory text-royal">
                  <Icon size={19} strokeWidth={1.9} />
                </span>
                <div>
                  <p className="text-[12px] font-bold leading-4 text-ink">{title}</p>
                  <p className="mt-0.5 text-[10.5px] text-muted">{copy}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications & compliance */}
      <CertificationSection />

      {/* Brands marquee */}
      <section className="border-b border-line bg-white py-6 md:py-7">
        <div className="shell flex flex-col gap-4 md:flex-row md:items-center md:gap-8">
          <div className="shrink-0 md:max-w-[210px]">
            <p className="text-[9.5px] font-bold uppercase tracking-[0.16em] text-royal">
              Brand &amp; category desk
            </p>
            <p className="mt-1.5 text-[15px] font-extrabold leading-5 tracking-[-0.02em] text-ink">
              Names we source, move and place
            </p>
            <Link
              href="/brands"
              className="mt-1.5 flex items-center gap-1 text-[10.5px] font-bold text-royal transition-colors hover:text-royal-2"
            >
              Brands we work with
              <ArrowRight size={11} strokeWidth={2.4} />
            </Link>
            <Link
              href="/contact?type=brand"
              className="mt-1 inline-flex items-center gap-1 text-[10.5px] font-bold text-muted transition-colors hover:text-royal"
            >
              Ask for a brand
              <ArrowRight size={11} strokeWidth={2.4} />
            </Link>
            <Link
              href="/trade-insights"
              className="mt-1 inline-flex items-center gap-1 text-[10.5px] font-bold text-muted transition-colors hover:text-royal"
            >
              Trade insights
              <ArrowRight size={11} strokeWidth={2.4} />
            </Link>
          </div>
          <div className="min-w-0 flex-1">
            <BrandMarquee brands={featuredBrands} />
          </div>
        </div>
      </section>

      {/* Sourcing map teaser + categories */}
      <section className="py-10 md:py-14">
        <div className="shell grid items-start gap-4 lg:grid-cols-[1fr_1.12fr]">
          <div className="panel-navy noise relative overflow-hidden rounded-2xl p-5 text-white md:p-7">
            <p className="eyebrow eyebrow-light">Sourcing intelligence</p>
            <h2 className="display mt-3 max-w-[340px] text-[26px] sm:text-[30px]">
              Explore India&apos;s <span className="text-sky-2">sourcing map</span>
            </h2>
            <p className="mt-2.5 max-w-[330px] text-[12.5px] leading-5 text-white/60">
              Find products, clusters and ports across every region of India with
              our interactive map.
            </p>

            <div className="mt-4 grid grid-cols-[1fr_auto] items-center gap-2">
              <ul className="space-y-2.5">
                {[
                  "Industrial areas & SEZs",
                  "Mandi & farming belts",
                  "Ports, airports & ICDs",
                  "Manufacturing clusters",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-[11.5px] text-white/80">
                    <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-sky/25 text-sky-2">
                      <Check size={10} strokeWidth={3} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <IndiaGlowMap className="h-[210px] w-auto opacity-95 sm:h-[250px]" />
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <Link href="#india-map" className="btn btn-gold group">
                Open India map
                <ArrowRight
                  size={14}
                  strokeWidth={2.2}
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </Link>
              <span className="text-[10.5px] text-white/40">All 28 states · 8 UTs</span>
            </div>
          </div>

          <div className="card p-4 md:p-5">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-[16px] font-extrabold tracking-[-0.02em] text-ink">
                Browse by product category
              </h2>
              <ArrowLink href="/products" tone="navy">
                View all
              </ArrowLink>
            </div>
            <div className="mt-3.5 grid grid-cols-3 gap-2 sm:grid-cols-5">
              {categoryTiles.map((tile) => (
                <Link key={tile.href} href={tile.href} className="group">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-line bg-ivory">
                    <Image
                      src={tile.image}
                      alt=""
                      fill
                      quality={80}
                      sizes="(min-width: 640px) 18vw, 30vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <p className="mt-1.5 text-center text-[10.5px] font-semibold leading-4 text-ink/75 transition-colors group-hover:text-royal">
                    {tile.label}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Full interactive India map */}
      <section id="india-map" className="scroll-mt-24 pb-10 md:pb-14">
        <div className="shell">
          <div className="card p-4 md:p-6 lg:p-7">
            <SectionHead
              eyebrow="State-by-state capability"
              title={
                <>
                  Sourcing intelligence across all{" "}
                  <span className="text-royal">28 states</span> and 8 union territories
                </>
              }
              copy="Select a state to see its industrial sectors, sourcing hubs, product categories and export opportunities. Select a category to highlight where we source it."
              link="/our-network"
              linkLabel="Network & coverage"
            />
            <div className="mt-6">
              <IndiaSourcingMap />
            </div>
            <p className="mt-4 flex items-start gap-2 rounded-xl bg-paper px-3.5 py-2.5 text-[11px] leading-5 text-muted">
              <ShieldCheck size={14} className="mt-0.5 shrink-0 text-royal" strokeWidth={2} />
              This map shows Global Express sourcing capability. Manufacturer names, contacts and
              commercial rates remain private and are shared only inside a live requirement.
            </p>
          </div>
        </div>
      </section>

      {/* State spotlight + promise */}
      <section className="pb-10 md:pb-14">
        <div className="shell grid gap-4 lg:grid-cols-[0.82fr_2.18fr]">
          <div className="relative overflow-hidden rounded-2xl bg-navy text-white">
            <Image
              src="/images/port-aerial.jpg"
              alt="Aerial view of a container terminal"
              fill
              quality={85}
              sizes="(min-width: 1024px) 30vw, 100vw"
              className="object-cover opacity-55"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#04142a] via-[#04142a]/70 to-[#04142a]/20" />
            <div className="relative flex h-full flex-col p-5 md:p-6">
              <p className="inline-flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-[0.1em] text-gold">
                <MapPin size={12} strokeWidth={2.4} />
                State spotlight
              </p>
              <h2 className="mt-2 text-[26px] font-extrabold leading-tight tracking-[-0.03em]">
                Gujarat
              </h2>
              <p className="mt-1 text-[12px] text-white/65">A hub of Indian manufacturing & export</p>
              <ul className="mt-4 space-y-2">
                {[
                  ["Ahmedabad", "Textiles & chemicals"],
                  ["Surat", "Diamonds & textiles"],
                  ["Rajkot", "Engineering"],
                  ["Vadodara", "Chemicals & pharma"],
                ].map(([city, sector]) => (
                  <li key={city} className="flex items-start gap-2 text-[11.5px] leading-4">
                    <MapPin size={11} strokeWidth={2.4} className="mt-0.5 shrink-0 text-sky-2" />
                    <span>
                      <span className="font-semibold text-white">{city}</span>
                      <span className="text-white/55"> — {sector}</span>
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-5">
                <Link
                  href="/our-network#india-map"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-[11.5px] font-bold text-navy transition-colors hover:bg-sky-2"
                >
                  Explore Gujarat
                  <ArrowUpRight size={13} strokeWidth={2.4} />
                </Link>
              </div>
            </div>
          </div>

          <div>
            <SectionHead
              eyebrow="Why buyers stay"
              title="The advantage of an old, accountable trade house"
              copy="A decade of relationships, direct factory access and inspection discipline — the reasons international buyers keep coming back."
              link="/about"
              linkLabel="Our story"
            />
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {promises.map((promise) => (
                <article key={promise.title} className="card group overflow-hidden">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={promise.image}
                      alt={promise.alt}
                      fill
                      quality={82}
                      sizes="(min-width: 640px) 20vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute right-2 top-2 inline-flex items-center gap-1 rounded-full bg-leaf px-2 py-1 text-[9px] font-bold uppercase tracking-[0.05em] text-white shadow-sm">
                      <BadgeCheck size={10} strokeWidth={2.6} />
                      {promise.badge}
                    </span>
                  </div>
                  <div className="p-4">
                    <h3 className="text-[13.5px] font-bold leading-5 text-ink">{promise.title}</h3>
                    <p className="mt-1.5 text-[11.5px] leading-5 text-muted">{promise.copy}</p>
                    <Link
                      href={promise.href}
                      className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-bold text-royal transition-colors hover:text-navy"
                    >
                      Learn more
                      <ArrowRight size={12} strokeWidth={2.4} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="border-y border-line bg-white py-12 md:py-16">
        <div className="shell">
          <SectionHead
            eyebrow="What we do"
            title="Four services. One accountable file."
            copy="Whether you are buying from India, importing into India, or looking for a manufacturer, the same desk owns the outcome."
            link="/how-it-works"
            linkLabel="See the full process"
          />
          <div className="mt-7 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {services.map(({ href, icon: Icon, title, copy, points }) => (
              <Link
                key={href}
                href={href}
                className="group relative overflow-hidden rounded-2xl border border-line bg-paper/60 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-royal/30 hover:bg-white hover:shadow-[0_24px_50px_-38px_rgba(8,36,74,.6)]"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-royal/10 text-royal transition-colors group-hover:bg-royal group-hover:text-white">
                  <Icon size={20} strokeWidth={1.9} />
                </span>
                <h3 className="mt-4 text-[15px] font-extrabold tracking-[-0.01em] text-ink">{title}</h3>
                <p className="mt-1.5 text-[12px] leading-5 text-muted">{copy}</p>
                <ul className="mt-3 space-y-1.5 border-t border-line pt-3">
                  {points.map((point) => (
                    <li key={point} className="flex items-center gap-1.5 text-[11px] text-ink/70">
                      <Check size={11} strokeWidth={3} className="text-leaf" />
                      {point}
                    </li>
                  ))}
                </ul>
                <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-bold text-royal">
                  Explore service
                  <ArrowRight
                    size={12}
                    strokeWidth={2.4}
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Numbers */}
      <section className="py-12 md:py-16">
        <div className="shell grid gap-6 lg:grid-cols-[0.9fr_1.6fr] lg:items-center">
          <div>
            <p className="eyebrow">Proven at scale</p>
            <h2 className="display mt-3 text-[27px] sm:text-[34px]">
              A decade of India–world trade
            </h2>
            <p className="mt-3 max-w-[420px] text-[13px] leading-6 text-muted">
              We started as a regional sourcing desk in India in {site.founded}.
              Today our desk covers every Indian state and buyers across nine world
              regions — with the same private network and the same inspection discipline.
            </p>
            <div className="mt-5">
              <ArrowLink href="/about" tone="navy">
                Read the Global Express story
              </ArrowLink>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { value: site.founded, label: "Founded", copy: `India · ${site.offices[0].city}`, icon: Timer },
              { value: "36", label: "States & UTs", copy: "Full India coverage", icon: MapPin },
              { value: "38", label: "Verticals", copy: "Agri to aerospace", icon: Boxes },
              { value: String(marketCount), label: "Markets", copy: "Across nine regions", icon: Globe2 },
            ].map(({ value, label, copy, icon: Icon }) => (
              <div key={label} className="card p-4">
                <Icon size={18} strokeWidth={1.9} className="text-royal" />
                <p className="mt-3 text-[26px] font-extrabold leading-none tracking-[-0.03em] text-ink">
                  {value}
                </p>
                <p className="mt-1.5 text-[11px] font-bold text-ink/75">{label}</p>
                <p className="mt-0.5 text-[10px] leading-4 text-muted">{copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-white py-12 md:py-16">
        <div className="shell">
          <SectionHead
            eyebrow="How it works"
            title="From enquiry to delivery, without surprises"
            copy="A clear, documented process at every stage — so you always know what is happening to your order."
            link="/how-it-works"
            linkLabel="Export & import steps"
          />
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {steps.map((step, index) => (
              <li key={step.title} className="relative rounded-2xl border border-line bg-paper/60 p-5">
                <div className="flex items-center justify-between">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-royal text-[12.5px] font-extrabold text-white">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {index < steps.length - 1 && (
                    <ArrowRight size={16} strokeWidth={2} className="hidden text-royal/30 xl:block" />
                  )}
                </div>
                <h3 className="mt-4 text-[14px] font-extrabold text-ink">{step.title}</h3>
                <p className="mt-1.5 text-[12px] leading-5 text-muted">{step.copy}</p>
              </li>
            ))}
          </ol>
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 rounded-2xl border border-line bg-paper px-4 py-3.5 text-[11.5px] text-muted">
            <span className="flex items-center gap-2 font-bold text-ink">
              <PackageCheck size={15} strokeWidth={2.2} className="text-leaf" />
              Every stage documented
            </span>
            <span className="flex items-center gap-2">
              <ClipboardCheck size={14} strokeWidth={2} className="text-royal" />
              Quotation, PI, commercial invoice and packing list
            </span>
            <span className="flex items-center gap-2">
              <Users size={14} strokeWidth={2} className="text-royal" />
              Named relationship manager
            </span>
          </div>
        </div>
      </section>

      {/* Global markets */}
      <section className="py-12 md:py-16">
        <div className="shell">
          <SectionHead
            eyebrow="Global reach"
            title="Where we trade"
            copy={`Buyers and suppliers across ${marketCount} markets in nine regions — with sourcing routes planned from the right Indian port.`}
            link="/global-markets"
            linkLabel="All markets"
          />
          <div className="mt-7">
            <GlobalMarketsMap />
          </div>
        </div>
      </section>

      {/* Trade insights */}
      <section className="border-t border-line bg-white py-12 md:py-16">
        <div className="shell grid gap-7 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="eyebrow">Trade intelligence</p>
            <h2 className="display mt-3 text-[26px] sm:text-[32px]">
              What is moving in India&apos;s import and export
            </h2>
            <p className="mt-2.5 max-w-[440px] text-[13px] leading-6 text-muted">
              Reported product lanes, foreign brands entering India and Indian brands
              selling abroad — the list our desk actually works from.
            </p>
            <Link href="/trade-insights" className="btn btn-outline-dark mt-5">
              See the full trade map
              <ArrowRight size={14} strokeWidth={2.2} />
            </Link>
          </div>
          <div className="overflow-hidden rounded-2xl border border-line">
            {[
              { direction: "Import", product: "Doped silicon wafers", market: "Semiconductor supply chain" },
              { direction: "Entering India", product: "Medicube · South Korea", market: "Age-R skincare devices" },
              { direction: "Export", product: "Frozen food products", market: "Canada" },
              { direction: "Export", product: "Networking equipment", market: "USA, Netherlands" },
            ].map((item) => (
              <div
                key={item.product}
                className="grid gap-1.5 border-b border-line bg-paper/40 px-4 py-3.5 last:border-b-0 sm:grid-cols-[auto_1fr_auto] sm:items-center sm:gap-3"
              >
                <span
                  className={`w-fit rounded-full px-2 py-1 text-[9px] font-extrabold uppercase tracking-[0.06em] ${
                    item.direction === "Import"
                      ? "bg-royal/10 text-royal"
                      : item.direction === "Export"
                        ? "bg-leaf/10 text-leaf"
                        : "bg-gold/20 text-[#8a6100]"
                  }`}
                >
                  {item.direction}
                </span>
                <span className="text-[12.5px] font-bold text-ink">{item.product}</span>
                <span className="text-[10.5px] text-muted">{item.market}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="border-t border-line bg-white py-12 md:py-16">
        <div className="shell">
          <SectionHead
            eyebrow="Industries we serve"
            title="Built around your industry, not ours"
            copy="Sector-specific sourcing, documentation and handling for the industries that move India's trade."
            link="/industries"
            linkLabel="All 15 industries"
          />
          <div className="mt-7 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {industries.slice(0, 8).map((industry) => {
              const Icon = industryIcons[industry.icon] ?? Boxes;
              return (
                <Link
                  key={industry.slug}
                  href={`/industries/${industry.slug}`}
                  className="group flex items-center gap-3 rounded-xl border border-line bg-paper/50 p-3.5 transition-colors hover:border-royal/30 hover:bg-white"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-royal shadow-sm ring-1 ring-line">
                    <Icon size={17} strokeWidth={1.9} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[12px] font-bold text-ink">{industry.name}</span>
                    <span className="block truncate text-[10px] text-muted">{industry.kicker}</span>
                  </span>
                  <ArrowUpRight
                    size={13}
                    strokeWidth={2.2}
                    className="shrink-0 text-royal/30 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-royal"
                  />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <WhoWeWorkWith />

      <CtaBand
        title="Start your global sourcing journey today."
        copy="Tell us the product, the market and the timeline. A senior manager will come back with a sourcing plan, a price and a delivery date."
        primary={{ label: "Talk to the trade desk", href: "/contact" }}
        secondary={{ label: "Start an import enquiry", href: "/contact?type=import" }}
      />
    </>
  );
}
