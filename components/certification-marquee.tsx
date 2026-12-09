import { BadgeCheck } from "lucide-react";

const certifications = [
  { mark: "ISO", name: "ISO 9001", note: "Quality management" },
  { mark: "ISO", name: "ISO 14001", note: "Environmental management" },
  { mark: "ISO", name: "ISO 45001", note: "Occupational safety" },
  { mark: "HACCP", name: "HACCP", note: "Food safety control" },
  { mark: "GMP", name: "GMP", note: "Good manufacturing practice" },
  { mark: "BRC", name: "BRCGS", note: "Food safety standard" },
  { mark: "APEDA", name: "APEDA", note: "Agri export registration" },
  { mark: "FIEO", name: "FIEO", note: "Export trade body" },
  { mark: "IEC", name: "IEC", note: "Import export code" },
  { mark: "MSME", name: "Udyam", note: "MSME registration" },
  { mark: "RoHS", name: "RoHS", note: "Restricted substances" },
  { mark: "REACH", name: "REACH", note: "EU chemical compliance" },
  { mark: "GOTS", name: "GOTS", note: "Organic textiles" },
  { mark: "FSC", name: "FSC", note: "Responsible forestry" },
  { mark: "CE", name: "CE", note: "EU product conformity" },
  { mark: "PHYTO", name: "Phytosanitary", note: "Plant health certificate" },
];

export function CertificationMarquee() {
  const track = [...certifications, ...certifications];

  return (
    <div className="brand-marquee" aria-label="Certifications and compliance documents we coordinate">
      <div className="brand-marquee-track">
        {track.map((item, index) => (
          <div
            key={`${item.name}-${index}`}
            aria-hidden={index >= certifications.length}
            className="flex shrink-0 items-center gap-3 border-r border-line/80 px-6 py-3.5 sm:px-7"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-ivory text-[8.5px] font-extrabold uppercase tracking-[0.02em] text-royal ring-1 ring-line">
              {item.mark}
            </span>
            <span className="whitespace-nowrap">
              <span className="block text-[12.5px] font-bold leading-4 text-ink/80">
                {item.name}
              </span>
              <span className="mt-0.5 block text-[10px] leading-4 text-muted">
                {item.note}
              </span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function CertificationSection() {
  return (
    <section className="border-b border-line bg-white py-6 md:py-7">
      <div className="shell flex flex-col gap-4 md:flex-row md:items-center md:gap-8">
        <div className="shrink-0 md:max-w-[230px]">
          <p className="flex items-center gap-1.5 text-[9.5px] font-bold uppercase tracking-[0.16em] text-royal">
            <BadgeCheck size={12} strokeWidth={2.4} className="text-leaf" />
            Certification desk
          </p>
          <p className="mt-1.5 text-[15px] font-extrabold leading-5 tracking-[-0.02em] text-ink">
            Standards, certificates and compliance documents
          </p>
          <p className="mt-1.5 text-[10.5px] leading-4 text-muted">
            Arranged with the manufacturer, lab or authority for the order. We do not
            display a certificate we have not verified.
          </p>
        </div>
        <div className="min-w-0 flex-1">
          <CertificationMarquee />
        </div>
      </div>
    </section>
  );
}
