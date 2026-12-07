import Link from "next/link";

type LogoProps = {
  variant?: "light" | "dark";
  compact?: boolean;
  className?: string;
};

export function Logo({ variant = "dark", compact = false, className = "" }: LogoProps) {
  const light = variant === "light";
  return (
    <Link
      href="/"
      aria-label="Global Express home"
      className={`group inline-flex items-center gap-2.5 ${className}`}
    >
      <span
        className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full md:h-11 md:w-11 ${
          light ? "bg-white/10 ring-1 ring-white/20" : "bg-white shadow-[0_8px_18px_-10px_rgba(10,35,80,.55)] ring-1 ring-line"
        }`}
      >
        <svg aria-hidden="true" viewBox="0 0 42 42" className="h-8 w-8 md:h-9 md:w-9" fill="none">
          <circle cx="21" cy="21" r="15.5" stroke={light ? "#8ad5ff" : "#1257c4"} strokeWidth="1.5" />
          <ellipse
            cx="21"
            cy="21"
            rx="7.2"
            ry="15.5"
            stroke={light ? "rgba(255,255,255,.5)" : "rgba(18,87,196,.4)"}
            strokeWidth="1.1"
          />
          <path
            d="M6 16.4h30M6 25.6h30"
            stroke={light ? "rgba(255,255,255,.5)" : "rgba(18,87,196,.4)"}
            strokeWidth="1.1"
          />
          <path
            d="M10.5 29.8c7-7.6 14-12.2 21.4-16"
            stroke={light ? "#ffffff" : "#0a2350"}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M28.6 12.2l5.4 1.3-2.8 4.9"
            stroke={light ? "#f0c04a" : "#f0c04a"}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="10.5" cy="29.8" r="2.3" fill={light ? "#f0c04a" : "#1257c4"} />
        </svg>
      </span>
      <span className="flex flex-col">
        <span className="flex items-baseline gap-[5px] leading-none">
          <span
            className={`text-[17px] font-extrabold tracking-[0.02em] md:text-[19px] ${
              light ? "text-white" : "text-ink"
            }`}
          >
            GLOBAL
          </span>
          <span className="text-[17px] font-extrabold tracking-[0.02em] text-royal md:text-[19px]">
            EXPRESS
          </span>
        </span>
        {!compact && (
          <span
            className={`mt-1 text-[8.5px] font-bold uppercase tracking-[0.16em] ${
              light ? "text-white/50" : "text-muted/80"
            }`}
          >
            Import · Export · Sourcing
          </span>
        )}
      </span>
    </Link>
  );
}
