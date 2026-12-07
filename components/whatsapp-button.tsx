import { WhatsAppIcon } from "@/components/social-icons";
import { site } from "@/lib/site";

export function WhatsAppButton() {
  return (
    <a
      href={site.whatsapp}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Global Express on WhatsApp"
      className="fixed bottom-4 right-4 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#25d366] text-white shadow-[0_14px_30px_-10px_rgba(37,211,102,.8)] transition-transform hover:scale-105 md:bottom-6 md:right-6"
    >
      <WhatsAppIcon width={24} height={24} />
    </a>
  );
}
