"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { site } from "@/lib/site";

const enquiryTypes = new Set(["export", "import", "partner", "logistics", "general", "brand"]);

const typeLabel: Record<string, string> = {
  export: "Export from India",
  import: "Import into India",
  partner: "Business partnership",
  logistics: "Logistics / freight",
  general: "Product request",
  brand: "Brand request",
};

type Status = "idle" | "sending" | "sent" | "error";

export function EnquiryForm({
  initialType = "export",
  initialMessage = "",
}: {
  initialType?: string;
  initialMessage?: string;
}) {
  const type = enquiryTypes.has(initialType) ? initialType : "general";
  const [status, setStatus] = useState<Status>("idle");
  const [reference, setReference] = useState("");
  const [waLink, setWaLink] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("fullName") ?? "").trim();
    const phone = String(data.get("mobile") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    if (!name || !phone || !message) return;

    const text = `New enquiry — ${typeLabel[type]}\n\nName: ${name}\nPhone: ${phone}\n\n${message}`;
    const waUrl = `${site.whatsapp}?text=${encodeURIComponent(text)}`;
    setWaLink(waUrl);
    data.set("type", type);
    setStatus("sending");

    // Open WhatsApp straight from the submit gesture so popup blockers allow it.
    const chat = document.createElement("a");
    chat.href = waUrl;
    chat.target = "_blank";
    chat.rel = "noopener noreferrer";
    document.body.appendChild(chat);
    chat.click();
    chat.remove();

    try {
      const response = await fetch("/api/enquiry", { method: "POST", body: data });
      const body = (await response.json().catch(() => ({}))) as { reference?: string };
      setReference(body.reference ?? "");
    } catch {
      // The WhatsApp message is already prepared; keep going.
    }
    setStatus("sent");
    form.reset();
  }

  return (
    <form onSubmit={onSubmit} className="card overflow-hidden" id="enquiry">
      <div className="border-b border-line bg-paper/70 px-5 py-4 md:px-6">
        <p className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-royal">
          {typeLabel[type]}
        </p>
        <h2 className="mt-1.5 text-[22px] font-extrabold tracking-[-0.02em] text-ink md:text-[26px]">
          Send a quick enquiry
        </h2>
        <p className="mt-1 text-[12px] text-muted">
          Name, phone and what you need. A manager calls you back — usually the same
          working day.
        </p>
      </div>

      {status === "sent" ? (
        <div className="p-6 md:p-8">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-leaf/12 text-leaf">
            <Check size={24} strokeWidth={2.6} />
          </div>
          <h3 className="mt-4 text-[22px] font-extrabold text-ink">
            Your message is ready in WhatsApp
          </h3>
          <p className="mt-2 max-w-[420px] text-[13px] leading-6 text-muted">
            WhatsApp opened with your name, number and message filled in — press send
            in the chat and the trade desk receives it directly.
            {reference ? (
              <>
                {" "}
                Your reference is <span className="font-bold text-ink">{reference}</span>.
              </>
            ) : null}
          </p>
          <div className="mt-5 flex flex-wrap gap-2.5">
            <a
              href={waLink || site.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="btn btn-royal"
            >
              Open WhatsApp again
              <ArrowRight size={14} strokeWidth={2.2} />
            </a>
            <button type="button" onClick={() => setStatus("idle")} className="btn btn-outline-dark">
              Send another enquiry
            </button>
          </div>
        </div>
      ) : (
        <div className="p-5 md:p-6">
          <div className="space-y-3.5">
            <div>
              <label htmlFor="full-name" className="field-label">
                Full name *
              </label>
              <input
                id="full-name"
                name="fullName"
                required
                autoComplete="name"
                className="field"
                placeholder="Your name"
              />
            </div>
            <div>
              <label htmlFor="mobile" className="field-label">
                Phone / WhatsApp *
              </label>
              <input
                id="mobile"
                name="mobile"
                type="tel"
                inputMode="tel"
                required
                autoComplete="tel"
                className="field"
                placeholder="+91 00000 00000"
              />
            </div>
            <div>
              <label htmlFor="message" className="field-label">
                Message *
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                defaultValue={initialMessage}
                className="field min-h-[132px] resize-y"
                placeholder="Product, quantity, destination — or tell us what you would like to import or export…"
              />
            </div>
          </div>

          {status === "error" && (
            <p role="alert" className="mt-4 rounded-xl bg-red-50 px-3.5 py-2.5 text-[11.5px] text-red-700">
              We could not send the enquiry. Please email{" "}
              <a href={`mailto:${site.email}`} className="font-bold underline">
                {site.email}
              </a>{" "}
              or call {site.phone}.
            </p>
          )}

          <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <button
              type="submit"
              disabled={status === "sending"}
              className="btn btn-royal group sm:min-w-[190px]"
            >
              {status === "sending" ? "Opening WhatsApp…" : "Send via WhatsApp"}
              <ArrowRight
                size={15}
                strokeWidth={2.2}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </button>
            <p className="text-[10.5px] leading-4 text-muted">
              Opens WhatsApp with your message ready to send. Supplier and commercial
              information stays confidential.
            </p>
          </div>
        </div>
      )}
    </form>
  );
}
