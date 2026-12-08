"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronDown, MapPin } from "lucide-react";
import { INDIA_MAP_VIEWBOX, INDIA_PORTS, INDIA_SHAPES } from "@/lib/india-shapes";
import {
  focusAreas,
  sourcingStates,
  stateByMapName,
  stateBySlug,
  type FocusFilter,
} from "@/lib/india";
import { marketRegions } from "@/lib/markets";

const marketCount = marketRegions.reduce(
  (total, region) => total + region.markets.length,
  0
);

const smallStates = new Set([
  "Chandigarh",
  "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi",
  "Lakshadweep",
  "Puducherry",
  "Andaman and Nicobar Islands",
]);

const labelPorts = new Set([
  "Mundra",
  "Kandla",
  "Nhava Sheva",
  "Mormugao",
  "New Mangalore",
  "Cochin",
  "Tuticorin",
  "Chennai",
  "Visakhapatnam",
  "Paradip",
  "Haldia",
  "Kolkata",
]);

const portByName = new Map<string, (typeof INDIA_PORTS)[number]>(
  INDIA_PORTS.map((port) => [port.name, port])
);

function portLane(names: string[]) {
  const points = names
    .map((name) => portByName.get(name))
    .filter((port): port is (typeof INDIA_PORTS)[number] => Boolean(port));
  if (points.length < 2) return "";
  return points
    .map((port, index) => {
      if (index === 0) return `M ${port.x} ${port.y}`;
      const previous = points[index - 1];
      const mx = (previous.x + port.x) / 2;
      const my = (previous.y + port.y) / 2;
      return `Q ${mx} ${my + 12} ${port.x} ${port.y}`;
    })
    .join(" ");
}

const coastalLane = portLane([
  "Mundra",
  "Nhava Sheva",
  "New Mangalore",
  "Cochin",
  "Tuticorin",
  "Chennai",
  "Visakhapatnam",
  "Paradip",
  "Haldia",
  "Kolkata",
]);

export function IndiaSourcingMap({ compact = false }: { compact?: boolean }) {
  const [selectedSlug, setSelectedSlug] = useState("gujarat");
  const [filter, setFilter] = useState<FocusFilter>("all");
  const [hovered, setHovered] = useState<string | null>(null);

  const selected = stateBySlug.get(selectedSlug) ?? sourcingStates[9];
  const highlightSet = useMemo(() => {
    if (filter === "all") return null;
    return new Set(
      sourcingStates
        .filter((state) => state.focus.includes(filter))
        .map((state) => state.mapName)
    );
  }, [filter]);

  function chooseMapName(mapName: string) {
    const state = stateByMapName.get(mapName);
    if (state) setSelectedSlug(state.slug);
  }

  return (
    <div className="grid gap-5 lg:grid-cols-[0.88fr_1.12fr] lg:items-start">
      <div className="order-2 lg:order-1">
        <div className="flex flex-col rounded-2xl border border-line bg-white p-5 shadow-[0_22px_48px_-40px_rgba(8,36,74,.5)] md:p-6">
          <div className="flex items-center justify-between gap-4 border-b border-line pb-3.5">
            <p className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-muted">
              Sourcing profile
            </p>
            <span className="rounded-full bg-paper px-2.5 py-1 text-[10px] font-bold text-royal">
              {selected.type}
            </span>
          </div>

          <div className="mt-3 flex items-center justify-between gap-3 rounded-xl border border-line bg-paper px-3 py-2">
            <label htmlFor="state-select" className="text-[11px] font-semibold text-muted">
              Jump to a state
            </label>
            <div className="relative">
              <select
                id="state-select"
                aria-label="Select an Indian state or union territory"
                value={selected.slug}
                onChange={(event) => setSelectedSlug(event.target.value)}
                className="h-8 min-w-[164px] appearance-none rounded-full border border-line bg-white pl-3 pr-8 text-[11px] font-semibold text-ink focus:border-royal focus:outline-none"
              >
                {sourcingStates.map((state) => (
                  <option key={state.slug} value={state.slug}>
                    {state.name}
                  </option>
                ))}
              </select>
              <ChevronDown
                size={12}
                aria-hidden="true"
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted"
              />
            </div>
          </div>

          <div className="pt-4">
            <h3 className="text-[28px] font-extrabold leading-none tracking-[-0.03em] text-ink md:text-[32px]">
              {selected.name}
            </h3>
            <p className="mt-2 text-[12px] text-muted">Capital · {selected.capital}</p>

            <p className="mt-3.5 text-[13px] leading-6 text-ink/70">{selected.overview}</p>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <p className="text-[10.5px] font-bold uppercase tracking-[0.1em] text-muted">
                  Key sectors
                </p>
                <p className="mt-2 text-[12px] leading-5 text-ink/70">
                  {selected.sectors.join(" · ")}
                </p>
              </div>
              <div>
                <p className="text-[10.5px] font-bold uppercase tracking-[0.1em] text-muted">
                  Sourcing hubs
                </p>
                <ul className="mt-2 space-y-1.5">
                  {selected.hubs.slice(0, 4).map((hub) => (
                    <li key={hub} className="flex items-start gap-2 text-[12px] leading-5 text-ink/70">
                      <MapPin size={11} className="mt-1 shrink-0 text-royal" strokeWidth={2.2} />
                      {hub}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-4 rounded-xl bg-paper p-3.5">
              <p className="text-[10.5px] font-bold uppercase tracking-[0.1em] text-muted">
                What we source
              </p>
              <p className="mt-1.5 text-[12px] leading-5 text-ink/75">
                {selected.products.join(" · ")}
              </p>
            </div>

            <div className="pt-5">
              <Link
                href={`/contact?type=export&state=${selected.slug}`}
                className="btn btn-royal group w-full"
              >
                Source from {selected.name}
                <ArrowUpRight
                  size={15}
                  strokeWidth={2.2}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="order-1 flex min-w-0 flex-col lg:order-2">
        <div className="mb-3 flex flex-wrap gap-1.5">
          {focusAreas.map((area) => (
            <button
              key={area.id}
              type="button"
              onClick={() => setFilter(area.id)}
              aria-pressed={filter === area.id}
              className={`h-8 rounded-full border px-3 text-[11px] font-bold transition-colors ${
                filter === area.id
                  ? "border-royal bg-royal text-white"
                  : "border-line bg-white text-muted hover:border-royal/40 hover:text-royal"
              }`}
            >
              {area.label}
            </button>
          ))}
        </div>

        <div className="panel-navy relative flex-1 overflow-hidden rounded-2xl border border-navy-3">
          <div className="absolute inset-0 map-water opacity-60" aria-hidden="true" />

          {hovered && (
            <div className="absolute bottom-4 left-4 z-10 rounded-xl border border-white/15 bg-navy/95 px-3.5 py-2.5 backdrop-blur-sm">
              <p className="text-[14px] font-bold leading-none text-white">
                {stateByMapName.get(hovered)?.name ?? hovered}
              </p>
              <p className="mt-1.5 text-[10.5px] text-sky-2/80">
                {stateByMapName.get(hovered)?.sectors.slice(0, 2).join(" · ")}
              </p>
            </div>
          )}

          <svg
            viewBox={INDIA_MAP_VIEWBOX}
            className="relative mx-auto h-auto w-full max-w-[600px]"
            role="img"
            aria-label="Interactive map of India showing sourcing coverage across states and union territories"
          >
            <defs>
              <radialGradient id="india-halo" cx="50%" cy="45%" r="55%">
                <stop offset="0%" stopColor="#3aa5ef" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#3aa5ef" stopOpacity="0" />
              </radialGradient>
              <filter id="state-glow" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="4.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            <ellipse cx="310" cy="340" rx="280" ry="315" fill="url(#india-halo)" />

            <g>
              {INDIA_SHAPES.map((shape) => {
                const state = stateByMapName.get(shape.name);
                const isSelected = state?.slug === selected.slug;
                const isHovered = hovered === shape.name;
                const dimmed = highlightSet ? !highlightSet.has(shape.name) : false;
                return (
                  <path
                    key={shape.name}
                    d={shape.path}
                    role={state ? "button" : undefined}
                    tabIndex={state ? 0 : undefined}
                    aria-label={state ? `View sourcing profile for ${state.name}` : undefined}
                    onClick={() => chooseMapName(shape.name)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        chooseMapName(shape.name);
                      }
                    }}
                    onMouseEnter={() => setHovered(shape.name)}
                    onMouseLeave={() => setHovered(null)}
                    onFocus={() => setHovered(shape.name)}
                    onBlur={() => setHovered(null)}
                    className="cursor-pointer outline-none transition-[fill,opacity] duration-300 focus-visible:stroke-gold"
                    style={{
                      fill: isSelected
                        ? "#f0c04a"
                        : isHovered
                          ? "#8ad5ff"
                          : highlightSet && highlightSet.has(shape.name)
                            ? "#3aa5ef"
                            : "#1a4f8f",
                      stroke: isSelected ? "#ffe6a3" : "#5e9ad4",
                      strokeWidth: isSelected ? 1.2 : 0.7,
                      opacity: dimmed ? 0.28 : 1,
                      filter: isSelected ? "url(#state-glow)" : undefined,
                    }}
                  >
                    <title>{shape.name}</title>
                  </path>
                );
              })}
            </g>

            {INDIA_SHAPES.filter((shape) => smallStates.has(shape.name)).map((shape) => (
              <circle
                key={`small-${shape.name}`}
                cx={shape.centroid[0]}
                cy={shape.centroid[1]}
                r={2.6}
                fill="#8ad5ff"
                stroke="#06182e"
                strokeWidth={1}
                className="cursor-pointer"
                onClick={() => chooseMapName(shape.name)}
              />
            ))}

            {coastalLane && (
              <>
                <path
                  d={coastalLane}
                  fill="none"
                  stroke="#f0c04a"
                  strokeOpacity="0.35"
                  strokeWidth="1.1"
                  strokeDasharray="3 5"
                  className="route-flow"
                />
                <g aria-hidden="true">
                  <path d="M -4 1 L 4 1 L 2.5 3.6 L -2.5 3.6 Z" fill="#ffe6a3" />
                  <animateMotion dur="16s" repeatCount="indefinite" path={coastalLane} />
                </g>
              </>
            )}

            {INDIA_PORTS.map((port) => (
              <g key={port.name} pointerEvents="none">
                <title>{port.name} port</title>
                <circle
                  cx={port.x}
                  cy={port.y}
                  r="7"
                  fill="none"
                  stroke="#f0c04a"
                  strokeOpacity="0.26"
                  strokeWidth="0.8"
                />
                <circle cx={port.x} cy={port.y} r="2.4" fill="#f0c04a" />
                {!compact && labelPorts.has(port.name) && (
                  <text
                    x={port.x + 8}
                    y={port.y + 3}
                    fill="#ffe6a3"
                    fillOpacity="0.85"
                    fontSize="8.6"
                    fontFamily="var(--font-manrope)"
                  >
                    {port.name}
                  </text>
                )}
              </g>
            ))}

            <g pointerEvents="none" fill="#8ad5ff" fillOpacity="0.35" fontSize="8" fontStyle="italic" fontFamily="var(--font-manrope)">
              <text x="30" y="410" transform="rotate(-72 30 410)">Arabian Sea</text>
              <text x="286" y="468" transform="rotate(38 286 468)">Bay of Bengal</text>
            </g>
          </svg>

          <div className="absolute bottom-4 right-4 hidden items-center gap-4 rounded-full bg-navy/70 px-3 py-1.5 text-[10.5px] text-white/60 backdrop-blur-sm sm:flex">
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-gold" />
              Selected state
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-sky-2" />
              Major port
            </span>
          </div>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {[
            { value: String(sourcingStates.length), label: "States & UTs" },
            { value: "38", label: "Categories" },
            { value: String(INDIA_PORTS.length), label: "Major ports" },
            { value: String(marketCount), label: "Markets" },
          ].map((item) => (
            <div key={item.label} className="rounded-xl border border-line bg-white px-3.5 py-2.5">
              <p className="text-[18px] font-extrabold leading-none text-ink">{item.value}</p>
              <p className="mt-1 text-[10.5px] font-semibold text-muted">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
