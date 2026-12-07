import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";

export default function NotFound() {
  return (
    <section className="py-16 md:py-24">
      <div className="shell">
        <div className="panel-navy noise relative overflow-hidden rounded-[26px] px-6 py-14 text-white md:px-12 md:py-20">
          <p className="eyebrow eyebrow-light">404 · Not found</p>
          <h1 className="display mt-4 max-w-[560px] text-[34px] sm:text-[48px]">
            This route is not on our shipping schedule.
          </h1>
          <p className="mt-4 max-w-[480px] text-[13.5px] leading-6 text-white/65">
            The page may have moved or the link may be incomplete. The trade desk can
            point you to the right category, service or market.
          </p>
          <div className="mt-7 flex flex-col gap-2.5 sm:flex-row">
            <Link href="/" className="btn btn-gold group">
              Back to home
              <ArrowUpRight
                size={14}
                strokeWidth={2.2}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
            <Link href="/products" className="btn btn-outline-light">
              Product directory
            </Link>
            <Link href="/contact" className="btn btn-outline-light">
              Contact the desk
            </Link>
          </div>
          <p className="mt-8 flex items-center gap-2 text-[11.5px] text-white/40">
            <MapPin size={13} strokeWidth={2} />
            Ahmedabad · Mundra · Nhava Sheva · Chennai
          </p>
        </div>
      </div>
    </section>
  );
}
