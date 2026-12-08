import Link from "next/link";

type LogoProps = {
  variant?: "light" | "dark";
  className?: string;
};

export function Logo({ variant = "dark", className = "" }: LogoProps) {
  const light = variant === "light";
  return (
    <Link
      href="/"
      aria-label="Global Express home"
      className={`group inline-flex shrink-0 items-center ${className}`}
    >
      <span
        className={
          light
            ? "flex items-center justify-center rounded-xl bg-white p-1.5 shadow-[0_10px_24px_-14px_rgba(0,0,0,.65)]"
            : "flex items-center justify-center"
        }
      >
        {/* The supplied brand artwork is an SVG mark, served as-is. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/global-express-icon.svg"
          alt=""
          aria-hidden="true"
          width={52}
          height={46}
          decoding="async"
          className="h-10 w-auto md:h-11"
        />
      </span>
    </Link>
  );
}
