"use client";

import { useMemo, useState } from "react";
import { ArrowRight, Check, Paperclip } from "lucide-react";
import { site } from "@/lib/site";

const enquiryTypes = [
  { value: "export", label: "Export from India" },
  { value: "import", label: "Import into India" },
  { value: "partner", label: "Business partnership" },
  { value: "logistics", label: "Logistics / freight quote" },
  { value: "general", label: "General enquiry" },
] as const;

const categories = [
  "Agriculture & food",
  "Textiles, apparel & leather",
  "Metals, minerals & scrap",
  "Engineering, machinery & auto",
  "Chemicals, pharma & medical",
  "Construction, stone & ceramics",
  "Energy, solar & batteries",
  "Consumer goods, craft & furniture",
  "Logistics & freight",
  "Not listed / other",
];

type Status = "idle" | "sending" | "sent" | "error";

export function EnquiryForm({ initialType = "export" }: { initialType?: string }) {
  const [type, setType] = useState(
    enquiryTypes.some((item) => item.value === initialType) ? initialType : "export"
  );
  const [status, setStatus] = useState<Status>("idle");
  const [reference, setReference] = useState("");
  const [fileName, setFileName] = useState("");

  const copy = useMemo(() => {
    if (type === "import") {
      return {
        product: "Product required",
        quantity: "Required quantity",
        destination: "Delivery location in India",
        extra: "Specifications, origin preference, budget range",
      };
    }
    if (type === "partner") {
      return {
        product: "Business / partnership proposal",
        quantity: "Volume or capacity",
        destination: "Country / city",
        extra: "Business type, industry, experience and proposed partnership",
      };
    }
    if (type === "logistics") {
      return {
        product: "Cargo description",
        quantity: "Weight / volume",
        destination: "Destination",
        extra: "Origin, destination, Incoterm, ready date",
      };
    }
    return {
      product: "Product you want to export",
      quantity: "Quantity",
      destination: "Destination country",
      extra: "Product specifications and additional requirements",
    };
  }, [type]);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    data.set("type", type);
    setStatus("sending");
    try {
      const response = await fetch("/api/enquiry", { method: "POST", body: data });
      const body = (await response.json().catch(() => ({}))) as { reference?: string };
      if (!response.ok) throw new Error("Request failed");
      setReference(body.reference ?? "");
      setStatus("sent");
      form.reset();
      setFileName("");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={onSubmit} className="card overflow-hidden">
      <div className="border-b border-line bg-paper/70 px-5 py-4 md:px-6">
        <p className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-royal">
          Business enquiry
        </p>
        <h2 className="mt-1.5 text-[20px] font-extrabold tracking-[-0.02em] text-ink">
          Tell us what you need to move
        </h2>
        <p className="mt-1 text-[11.5px] text-muted">
          A senior trade manager reviews every enquiry. Fields marked * are required.
        </p>
      </div>

      {status === "sent" ? (
        <div className="p-6 md:p-8">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-leaf/12 text-leaf">
            <Check size={24} strokeWidth={2.6} />
          </div>
          <h3 className="mt-4 text-[22px] font-extrabold text-ink">Enquiry received</h3>
          <p className="mt-2 max-w-[420px] text-[13px] leading-6 text-muted">
            Thank you. Your requirement has reached the Global Express trade desk.
            {reference ? (
              <>
                {" "}
                Your reference is <span className="font-bold text-ink">{reference}</span>.
              </>
            ) : null}{" "}
            We reply within one business day.
          </p>
          <div className="mt-5 flex flex-wrap gap-2.5">
            <a href={site.whatsapp} target="_blank" rel="noreferrer" className="btn btn-royal">
              Continue on WhatsApp
              <ArrowRight size={14} strokeWidth={2.2} />
            </a>
            <button type="button" onClick={() => setStatus("idle")} className="btn btn-outline-dark">
              Send another enquiry
            </button>
          </div>
        </div>
      ) : (
        <div className="p-5 md:p-6">
          <div className="grid gap-3.5 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="enquiry-type" className="field-label">
                Enquiry type *
              </label>
              <select
                id="enquiry-type"
                name="enquiryType"
                value={type}
                onChange={(event) => setType(event.target.value)}
                className="field"
              >
                {enquiryTypes.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="full-name" className="field-label">
                Full name *
              </label>
              <input id="full-name" name="fullName" required autoComplete="name" className="field" placeholder="Your name" />
            </div>
            <div>
              <label htmlFor="company" className="field-label">
                Company name *
              </label>
              <input id="company" name="company" required autoComplete="organization" className="field" placeholder="Company / trading name" />
            </div>
            <div>
              <label htmlFor="email" className="field-label">
                Business email *
              </label>
              <input id="email" name="email" type="email" required autoComplete="email" className="field" placeholder="name@company.com" />
            </div>
            <div>
              <label htmlFor="mobile" className="field-label">
                Mobile / WhatsApp *
              </label>
              <input id="mobile" name="mobile" required autoComplete="tel" className="field" placeholder="+91 00000 00000" />
            </div>
            <div>
              <label htmlFor="country" className="field-label">
                Country *
              </label>
              <input id="country" name="country" required autoComplete="country-name" className="field" placeholder="Country of business" />
            </div>
            <div>
              <label htmlFor="destination" className="field-label">
                {copy.destination}
              </label>
              <input id="destination" name="destination" className="field" placeholder="Country or city" />
            </div>

            <div className="sm:col-span-2 border-t border-line pt-1" />

            <div>
              <label htmlFor="product" className="field-label">
                {copy.product} *
              </label>
              <input id="product" name="product" required className="field" placeholder="Product or service" />
            </div>
            <div>
              <label htmlFor="category" className="field-label">
                Product category
              </label>
              <select id="category" name="category" className="field" defaultValue="">
                <option value="">Select a category</option>
                {categories.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="quantity" className="field-label">
                {copy.quantity}
              </label>
              <input id="quantity" name="quantity" className="field" placeholder="e.g. 1 x 40ft container / 5,000 pcs" />
            </div>
            <div>
              <label htmlFor="contact-pref" className="field-label">
                Preferred reply
              </label>
              <select id="contact-pref" name="contactPreference" className="field" defaultValue="Email">
                <option>Email</option>
                <option>Phone</option>
                <option>WhatsApp</option>
              </select>
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="message" className="field-label">
                {copy.extra} *
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={4}
                className="field min-h-[112px] resize-y"
                placeholder="Specifications, grade, packaging, target price, delivery timeline…"
              />
            </div>

            <div className="sm:col-span-2">
              <span className="field-label">Specification sheet (optional)</span>
              <label
                htmlFor="attachment"
                className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-dashed border-line bg-paper/60 px-4 py-3 text-[11.5px] text-muted transition-colors hover:border-royal/40 hover:text-royal"
              >
                <span className="flex items-center gap-2">
                  <Paperclip size={14} strokeWidth={2} />
                  {fileName || "Attach a PDF, image or sheet (max 10 MB)"}
                </span>
                <span className="rounded-full bg-white px-3 py-1 text-[10.5px] font-bold text-royal ring-1 ring-line">
                  Browse
                </span>
              </label>
              <input
                id="attachment"
                name="attachment"
                type="file"
                accept=".pdf,.doc,.docx,.xls,.xlsx,.png,.jpg,.jpeg,.webp"
                className="sr-only"
                onChange={(event) => setFileName(event.target.files?.[0]?.name ?? "")}
              />
            </div>

            <label className="flex items-start gap-2.5 text-[11px] leading-5 text-muted sm:col-span-2">
              <input type="checkbox" name="consent" required className="mt-0.5 h-3.5 w-3.5 accent-[#1257c4]" />
              <span>
                I agree to be contacted about this enquiry and accept the{" "}
                <a href="/privacy" className="font-semibold text-royal hover:underline">
                  privacy policy
                </a>
                . Supplier and commercial information shared with Global Express is treated as confidential.
              </span>
            </label>
          </div>

          {status === "error" && (
            <p role="alert" className="mt-4 rounded-xl bg-red-50 px-3.5 py-2.5 text-[11.5px] text-red-700">
              We could not send the enquiry. Please email {""}
              <a href="mailto:info@globalexpress.in" className="font-bold underline">
                info@globalexpress.in
              </a>{" "}
              or call +91 1800 123 4567.
            </p>
          )}

          <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <button type="submit" disabled={status === "sending"} className="btn btn-royal group sm:min-w-[190px]">
              {status === "sending" ? "Sending…" : "Send enquiry"}
              <ArrowRight
                size={15}
                strokeWidth={2.2}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </button>
            <p className="text-[10.5px] leading-4 text-muted">
              Your details are used only to respond to this enquiry. We never publish
              supplier or customer information.
            </p>
          </div>
        </div>
      )}
    </form>
  );
}
