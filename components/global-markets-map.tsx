"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { marketRegions, type MarketRegion } from "@/lib/markets";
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

export function GlobalMarketsMap() {
  const [active, setActive] = useState<MarketRegion>(
    marketRegions.find((region) => region.slug === "europe") ?? marketRegions[0]
  );

  const countrySet = useMemo(() => new Set(active.countriesOnMap), [active]);

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-[0_22px_48px_-40px_rgba(8,36,74,.5)]">
      <div className="flex flex-wrap border-b border-line bg-paper/60">
        {marketRegions.map((region) => (
          <button
            key={region.slug}
            type="button"
            onClick={() => setActive(region)}
            onMouseEnter={() => setActive(region)}
            onFocus={() => setActive(region)}
            aria-pressed={active.slug === region.slug}
            className={`border-b border-r border-line px-3.5 py-2.5 text-[11.5px] font-bold transition-colors sm:px-4 ${
              active.slug === region.slug
                ? "bg-royal text-white"
                : "text-muted hover:bg-white hover:text-royal"
            }`}
          >
            {region.shortName}
          </button>
        ))}
      </div>

      <div className="panel-navy relative">
        <div className="absolute inset-0 map-water opacity-50" aria-hidden="true" />
        <svg
          viewBox={WORLD_MAP_VIEWBOX}
          className="relative h-auto w-full"
          role="img"
          aria-label="World map showing Global Express trade regions and routes from India"
        >
          <defs>
            <linearGradient id="route-gradient" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#f0c04a" stopOpacity="0.15" />
              <stop offset="50%" stopColor="#ffe6a3" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#f0c04a" stopOpacity="0.15" />
            </linearGradient>
          </defs>

          <rect width="1040" height="560" fill="transparent" />
          <path
            d={WORLD_GRATICULE}
            fill="none"
            stroke="#8ad5ff"
            strokeOpacity="0.06"
            strokeWidth="0.6"
          />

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
                />
              );
            })}
          </g>

          {marketRegions.map((region) => {
            const regionHub = WORLD_HUBS[region.hub];
            const isActive = region.slug === active.slug;
            return (
              <path
                key={`route-${region.slug}`}
                d={routePath(regionHub)}
                fill="none"
                stroke={isActive ? "url(#route-gradient)" : "#8ad5ff"}
                strokeOpacity={isActive ? 1 : 0.12}
                strokeWidth={isActive ? 1.6 : 0.7}
                strokeDasharray={isActive ? undefined : "3 6"}
              />
            );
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
                <circle cx={x} cy={y} r="14" fill="transparent" />
                {isActive && (
                  <circle
                    cx={x}
                    cy={y}
                    r="6"
                    fill="none"
                    stroke="#ffe6a3"
                    strokeOpacity="0.5"
                    strokeWidth="1"
                    className="pulse-ring"
                  />
                )}
                <circle
                  cx={x}
                  cy={y}
                  r={isActive ? 3.8 : 2.1}
                  fill={isActive ? "#ffe6a3" : "#8ad5ff"}
                  stroke="#06182e"
                  strokeWidth="1"
                />
                {isActive && (
                  <text
                    x={x + 9}
                    y={y + 3}
                    fill="#ffe6a3"
                    fontSize="9"
                    fontFamily="var(--font-manrope)"
                    fontWeight="600"
                  >
                    {region.shortName}
                  </text>
                )}
              </g>
            );
          })}

          <g pointerEvents="none">
            <circle
              cx={WORLD_HUBS.india[0]}
              cy={WORLD_HUBS.india[1]}
              r="9"
              fill="none"
              stroke="#ffffff"
              strokeOpacity="0.25"
            />
            <circle
              cx={WORLD_HUBS.india[0]}
              cy={WORLD_HUBS.india[1]}
              r="3.4"
              fill="#ffffff"
            />
            <text
              x={WORLD_HUBS.india[0] + 12}
              y={WORLD_HUBS.india[1] + 3}
              fill="#ffffff"
              fillOpacity="0.9"
              fontSize="9"
              fontWeight="700"
              fontFamily="var(--font-manrope)"
            >
              India
            </text>
          </g>
        </svg>
      </div>

      <div className="grid md:grid-cols-[1.2fr_1fr_1.05fr_auto]">
        <div className="border-b border-line p-4 md:border-b-0 md:border-r">
          <p className="text-[10.5px] font-bold uppercase tracking-[0.1em] text-muted">Markets</p>
          <p className="mt-1.5 text-[12px] leading-5 text-ink/75">{active.markets.join(" · ")}</p>
        </div>
        <div className="border-b border-line p-4 md:border-b-0 md:border-r">
          <p className="text-[10.5px] font-bold uppercase tracking-[0.1em] text-muted">Key sectors</p>
          <p className="mt-1.5 text-[12px] leading-5 text-ink/75">
            {active.sectors.slice(0, 3).join(" · ")}
          </p>
        </div>
        <div className="border-b border-line p-4 md:border-b-0 md:border-r">
          <p className="text-[10.5px] font-bold uppercase tracking-[0.1em] text-muted">Port focus</p>
          <p className="mt-1.5 text-[12px] leading-5 text-ink/75">{active.portNote}</p>
        </div>
        <div className="flex items-center p-4">
          <Link
            href={`/global-markets/${active.slug}`}
            className="group inline-flex items-center gap-2 text-[12px] font-bold text-royal transition-colors hover:text-navy"
          >
            Market profile
            <ArrowUpRight
              size={14}
              strokeWidth={2.2}
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </div>
      </div>
    </div>
  );
}
