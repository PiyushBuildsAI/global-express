"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Factory, Globe2, Ship } from "lucide-react";
import { marketRegions, type MarketRegion } from "@/lib/markets";
import { brandsForRegion } from "@/lib/brands";
import { MARKET_COORDS, projectMarket } from "@/lib/market-coords";
import { WORLD_GRATICULE, WORLD_HUBS, WORLD_MAP_VIEWBOX, WORLD_SHAPES } from "@/lib/world-shapes";

function routePath(hub: readonly [number, number]) {
  const [x1, y1] = WORLD_HUBS.india;
  const [x2, y2] = hub;
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const length = Math.hypot(x2 - x1, y2 - y1);
  const lift = Math.min(130, length * 0.24);
  return `M ${x1} ${y1} Q ${mx} ${my - lift} ${x2} ${y2}`;
}

const marketCount = marketRegions.reduce((total, region) => total + region.markets.length, 0);

export function GlobalMarketsMap() {
  const [active, setActive] = useState<MarketRegion>(
    marketRegions.find((region) => region.slug === "europe") ?? marketRegions[0]
  );

  const countrySet = useMemo(() => new Set(active.countriesOnMap), [active]);
  const activeRoute = routePath(WORLD_HUBS[active.hub]);
  const activeBrands = brandsForRegion(active.slug);

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-[0_22px_48px_-40px_rgba(8,36,74,.5)]">
      <div className="flex gap-0 overflow-x-auto border-b border-line bg-paper/60">
        {marketRegions.map((region) => (
          <button
            key={region.slug}
            type="button"
            onClick={() => setActive(region)}
            onMouseEnter={() => setActive(region)}
            onFocus={() => setActive(region)}
            aria-pressed={active.slug === region.slug}
            className={`shrink-0 border-b border-r border-line px-3.5 py-2.5 text-[11.5px] font-bold transition-colors sm:px-4 ${
              active.slug === region.slug
                ? "border-b-royal bg-royal text-white"
                : "text-muted hover:bg-white hover:text-royal"
            }`}
          >
            {region.shortName}
          </button>
        ))}
      </div>

      <div className="panel-navy relative">
        <div className="absolute inset-0 map-water opacity-60" aria-hidden="true" />

        <div className="pointer-events-none absolute inset-x-5 top-5 z-10 flex items-start justify-between gap-4">
          <div>
            <p className="text-[9.5px] font-bold uppercase tracking-[0.16em] text-sky-2/80">
              Live trade lanes
            </p>
            <h3 className="mt-1 text-[20px] font-extrabold leading-none tracking-[-0.02em] text-white sm:text-[24px]">
              {active.name}
            </h3>
            <p className="mt-1.5 text-[10.5px] text-white/45">
              {active.markets.length} markets · {active.sectors.length} sectors · from India
            </p>
          </div>
          <div className="hidden shrink-0 items-center gap-3 rounded-full border border-white/12 bg-white/[0.06] px-3 py-1.5 text-[9.5px] text-white/55 backdrop-blur-sm sm:flex">
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" /> lane
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-sky-2" /> hub
            </span>
          </div>
        </div>

        <svg
          viewBox={WORLD_MAP_VIEWBOX}
          className="relative h-auto w-full"
          role="img"
          aria-label={`World map showing the ${active.name} trade lane from India`}
        >
          <defs>
            <linearGradient id="route-gradient" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#f0c04a" stopOpacity="0.15" />
              <stop offset="45%" stopColor="#ffe6a3" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#f0c04a" stopOpacity="0.85" />
            </linearGradient>
            <radialGradient id="map-glow" cx="62%" cy="46%" r="55%">
              <stop offset="0%" stopColor="#1b5bb0" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#0a2350" stopOpacity="0" />
            </radialGradient>
            <filter id="hub-glow" x="-120%" y="-120%" width="340%" height="340%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <rect width="1040" height="560" fill="transparent" />
          <ellipse cx="640" cy="270" rx="420" ry="260" fill="url(#map-glow)" />
          <path d={WORLD_GRATICULE} fill="none" stroke="#8ad5ff" strokeOpacity="0.055" strokeWidth="0.6" />

          <g>
            {WORLD_SHAPES.map((country) => {
              const highlighted = countrySet.has(country.name);
              return (
                <path
                  key={country.id + country.name}
                  d={country.path}
                  fill={highlighted ? "#3aa5ef" : "#123b6b"}
                  fillOpacity={highlighted ? 0.95 : 1}
                  stroke={highlighted ? "#bfe8ff" : "#1d4f89"}
                  strokeWidth={highlighted ? 0.8 : 0.55}
                  className={highlighted ? "transition-[fill] duration-500" : undefined}
                />
              );
            })}
          </g>

          {marketRegions.map((region) => {
            const isActive = region.slug === active.slug;
            if (isActive) return null;
            return (
              <path
                key={`route-${region.slug}`}
                d={routePath(WORLD_HUBS[region.hub])}
                fill="none"
                stroke="#8ad5ff"
                strokeOpacity="0.14"
                strokeWidth="0.7"
                className="route-flow"
              />
            );
          })}

          <path
            d={activeRoute}
            fill="none"
            stroke="#ffe6a3"
            strokeOpacity="0.16"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d={activeRoute}
            fill="none"
            stroke="url(#route-gradient)"
            strokeWidth="1.5"
            strokeLinecap="round"
            className="route-flow"
          />

          {/* Cargo moving along the active lane */}
          <g aria-hidden="true">
            <path d="M -6 1.5 L 6 1.5 L 4 5 L -4 5 Z" fill="#ffe6a3" />
            <circle cx="0" cy="0.5" r="1" fill="#04142a" />
            <animateMotion dur="9s" repeatCount="indefinite" path={activeRoute} />
          </g>
          <g aria-hidden="true" opacity="0.55">
            <circle r="2" fill="#ffe6a3" />
            <animateMotion dur="9s" begin="4.5s" repeatCount="indefinite" path={activeRoute} />
          </g>

          {marketRegions.flatMap((region) => {
            const isActive = region.slug === active.slug;
            return region.markets.map((market) => {
              const coords = MARKET_COORDS[market];
              if (!coords) return null;
              const [x, y] = projectMarket(coords);
              return (
                <g
                  key={`market-${market}`}
                  className="cursor-pointer"
                  onClick={() => setActive(region)}
                  onMouseEnter={() => setActive(region)}
                >
                  <circle cx={x} cy={y} r="6" fill="transparent" />
                  <circle
                    cx={x}
                    cy={y}
                    r={isActive ? 2.4 : 1.4}
                    fill={isActive ? "#ffe6a3" : "#8ad5ff"}
                    fillOpacity={isActive ? 0.95 : 0.5}
                    stroke={isActive ? "#04142a" : undefined}
                    strokeWidth={isActive ? 0.7 : 0}
                  />
                  <title>{market}</title>
                </g>
              );
            });
          })}

          {marketRegions.map((region) => {
            const [x, y] = WORLD_HUBS[region.hub];
            const isActive = region.slug === active.slug;
            return (
              <g
                key={`marker-${region.slug}`}
                onMouseEnter={() => setActive(region)}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                aria-label={`View ${region.name} market`}
                onFocus={() => setActive(region)}
                onClick={() => setActive(region)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setActive(region);
                  }
                }}
              >
                <circle cx={x} cy={y} r="16" fill="transparent" />
                {isActive ? (
                  <circle
                    cx={x}
                    cy={y}
                    r="6"
                    fill="none"
                    stroke="#ffe6a3"
                    strokeOpacity="0.55"
                    strokeWidth="1"
                    className="pulse-ring"
                  />
                ) : (
                  <circle cx={x} cy={y} r="7" fill="#8ad5ff" fillOpacity="0.12" />
                )}
                <circle
                  cx={x}
                  cy={y}
                  r={isActive ? 3.8 : 2.2}
                  fill={isActive ? "#ffe6a3" : "#8ad5ff"}
                  stroke="#06182e"
                  strokeWidth="1"
                  filter={isActive ? "url(#hub-glow)" : undefined}
                />
                <text
                  x={x + 9}
                  y={y + 3}
                  fill={isActive ? "#ffe6a3" : "#bfe8ff"}
                  fillOpacity={isActive ? 1 : 0.55}
                  fontSize="9"
                  fontFamily="var(--font-manrope)"
                  fontWeight="600"
                >
                  {region.shortName}
                </text>
              </g>
            );
          })}

          <g pointerEvents="none">
            <circle
              cx={WORLD_HUBS.india[0]}
              cy={WORLD_HUBS.india[1]}
              r="10"
              fill="none"
              stroke="#ffffff"
              strokeOpacity="0.25"
            />
            <circle cx={WORLD_HUBS.india[0]} cy={WORLD_HUBS.india[1]} r="3.6" fill="#ffffff" />
            <text
              x={WORLD_HUBS.india[0] + 12}
              y={WORLD_HUBS.india[1] + 3}
              fill="#ffffff"
              fillOpacity="0.92"
              fontSize="9.5"
              fontWeight="700"
              fontFamily="var(--font-manrope)"
            >
              India
            </text>
          </g>
        </svg>

        <div className="absolute bottom-3 left-5 right-5 flex flex-wrap items-center justify-between gap-2 text-[9.5px] text-white/40">
          <span>
            {marketRegions.length} regions · {marketCount} markets · 11 ports
          </span>
          <span className="hidden sm:inline">Hover or tap a hub to switch lanes</span>
        </div>
      </div>

      <div className="grid md:grid-cols-[1.1fr_0.9fr_1fr_1fr]">
        <div className="border-b border-line p-4 md:border-b-0 md:border-r">
          <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-muted">Markets</p>
          <p className="mt-1.5 text-[12px] leading-5 text-ink/75">{active.markets.join(" · ")}</p>
        </div>
        <div className="border-b border-line p-4 md:border-b-0 md:border-r">
          <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-muted">Sectors</p>
          <div className="mt-2 flex flex-wrap gap-1">
            {active.sectors.slice(0, 4).map((sector) => (
              <span
                key={sector}
                className="rounded-full border border-line bg-paper px-2 py-1 text-[9.5px] font-semibold text-ink/70"
              >
                {sector}
              </span>
            ))}
          </div>
        </div>
        <div className="border-b border-line p-4 md:border-b-0 md:border-r">
          <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.1em] text-muted">
            <Ship size={11} strokeWidth={2} /> Port focus
          </p>
          <p className="mt-1.5 text-[11.5px] leading-5 text-ink/70">{active.portNote}</p>
        </div>
        <div className="flex flex-col justify-between gap-2 p-4">
          <div>
            <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.1em] text-muted">
              <Factory size={11} strokeWidth={2} /> Brands in this lane
            </p>
            <p className="mt-1.5 text-[11px] leading-5 text-ink/70">
              {activeBrands.length > 0
                ? activeBrands.slice(0, 3).map((brand) => brand.name).join(" · ")
                : "Sourcing programmes across this region."}
            </p>
          </div>
          <Link
            href={`/global-markets/${active.slug}`}
            className="group inline-flex items-center gap-2 text-[11.5px] font-bold text-royal transition-colors hover:text-navy"
          >
            Market profile
            <ArrowUpRight
              size={13}
              strokeWidth={2.2}
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line bg-paper/50 px-4 py-2.5 text-[10.5px] text-muted">
        <span className="flex items-center gap-1.5">
          <Globe2 size={12} strokeWidth={2} /> {marketCount} markets across {marketRegions.length} regions
        </span>
        <Link href="/trade-insights" className="font-bold text-royal hover:text-navy">
          What is moving in India&apos;s trade →
        </Link>
      </div>
    </div>
  );
}
