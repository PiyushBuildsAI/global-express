import { INDIA_MAP_VIEWBOX, INDIA_PORTS, INDIA_SHAPES } from "@/lib/india-shapes";

const litStates = new Set([
  "Gujarat",
  "Maharashtra",
  "Tamil Nadu",
  "Uttar Pradesh",
  "Punjab",
  "Rajasthan",
  "Karnataka",
  "West Bengal",
  "Telangana",
  "Andhra Pradesh",
  "Kerala",
  "Madhya Pradesh",
]);

/**
 * Compact, decorative India map used in the homepage sourcing panel.
 * The full interactive map lives in IndiaSourcingMap.
 */
export function IndiaGlowMap({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox={INDIA_MAP_VIEWBOX}
      role="img"
      aria-label="India map highlighting major sourcing states and ports"
      className={className}
    >
      <defs>
        <linearGradient id="india-fill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2f7bea" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#1257c4" stopOpacity="0.22" />
        </linearGradient>
        <radialGradient id="india-halo" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#3aa5ef" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#3aa5ef" stopOpacity="0" />
        </radialGradient>
        <filter id="india-glow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <ellipse cx="310" cy="330" rx="280" ry="300" fill="url(#india-halo)" />

      <g>
        {INDIA_SHAPES.map((shape) => (
          <path
            key={shape.name}
            d={shape.path}
            fill="url(#india-fill)"
            stroke="#8ad5ff"
            strokeOpacity={litStates.has(shape.name) ? 0.55 : 0.28}
            strokeWidth={litStates.has(shape.name) ? 1 : 0.6}
          />
        ))}
      </g>

      <g style={{ filter: "url(#india-glow)" }}>
        {INDIA_SHAPES.filter((shape) => litStates.has(shape.name)).map((shape) => (
          <g key={`dot-${shape.name}`}>
            <circle
              cx={shape.centroid[0]}
              cy={shape.centroid[1]}
              r="7"
              fill="#8ad5ff"
              fillOpacity="0.12"
            />
            <circle cx={shape.centroid[0]} cy={shape.centroid[1]} r="2.6" fill="#bfe8ff" />
          </g>
        ))}
      </g>

      <g>
        {INDIA_PORTS.map((port) => (
          <g key={port.name}>
            <rect
              x={port.x - 2.6}
              y={port.y - 2.6}
              width="5.2"
              height="5.2"
              rx="1"
              fill="#f0c04a"
              transform={`rotate(45 ${port.x} ${port.y})`}
            />
          </g>
        ))}
      </g>

      <path
        d="M120 250 C 200 200, 300 210, 420 160"
        stroke="#f0c04a"
        strokeOpacity="0.5"
        strokeWidth="1"
        strokeDasharray="3 6"
        fill="none"
      />
      <path
        d="M150 380 C 230 330, 330 330, 430 300"
        stroke="#8ad5ff"
        strokeOpacity="0.4"
        strokeWidth="1"
        strokeDasharray="3 6"
        fill="none"
      />
    </svg>
  );
}
