import Image from "next/image";
import Link from "next/link";

type LogoProps = {
  variant?: "light" | "dark";
  size?: "md" | "lg" | "xl";
  className?: string;
};

export function Logo({ variant = "dark", size = "md", className = "" }: LogoProps) {
  const light = variant === "light";
  const imageClass =
    size === "xl"
      ? "h-12 w-auto md:h-14"
      : size === "lg"
        ? "h-11 w-auto md:h-14"
        : "h-10 w-auto md:h-11";
  const textClass =
    size === "xl"
      ? "text-[24px] md:text-[28px]"
      : size === "lg"
        ? "text-[22px] md:text-[26px]"
        : "text-[18px] md:text-[21px]";
  return (
    <Link
      href="/"
      aria-label="Global Express home"
      className={`group inline-flex shrink-0 items-center gap-2.5 ${className}`}
    >
      <span
        className={
          light
            ? "flex items-center justify-center rounded-xl bg-white p-1.5 shadow-[0_10px_24px_-14px_rgba(0,0,0,.65)]"
            : "flex items-center justify-center"
        }
      >
        <Image
          src="/global_express_transparent.png"
          alt=""
          aria-hidden="true"
          width={88}
          height={88}
          priority
          className={imageClass}
        />
      </span>
      <span
        className={`whitespace-nowrap font-extrabold leading-none tracking-[-0.035em] ${textClass} ${
          light ? "text-[#45d394]" : "text-leaf"
        }`}
      >
        Global Express
      </span>
    </Link>
  );
}
