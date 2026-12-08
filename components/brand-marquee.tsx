import Image from "next/image";
import type { Brand } from "@/lib/brands";

export function BrandMarquee({
  brands,
  tone = "light",
}: {
  brands: Brand[];
  tone?: "light" | "dark";
}) {
  const track = [...brands, ...brands];
  const dark = tone === "dark";

  return (
    <div className="brand-marquee">
      <div className="brand-marquee-track">
        {track.map((brand, index) => (
          <div
            key={`${brand.name}-${index}`}
            aria-hidden={index >= brands.length}
            className="group flex shrink-0 items-center gap-3 border-r border-line/80 px-6 py-4 sm:px-8"
          >
            {brand.logo ? (
              <Image
                src={brand.logo}
                alt={`${brand.name} logo`}
                width={120}
                height={32}
                className="h-7 w-auto object-contain opacity-70 grayscale transition hover:opacity-100 hover:grayscale-0"
              />
            ) : (
              <span
                className={`whitespace-nowrap text-[17px] font-extrabold leading-none tracking-[-0.03em] transition-colors sm:text-[19px] ${
                  dark ? "text-white/55 group-hover:text-white" : "text-ink/45 group-hover:text-ink"
                }`}
              >
                {brand.name}
              </span>
            )}
            <span
              className={`whitespace-nowrap text-[9px] font-bold uppercase tracking-[0.1em] ${
                dark ? "text-sky-2/50" : "text-muted/65"
              }`}
            >
              {brand.category}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
