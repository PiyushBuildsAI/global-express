import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Global Express collects, uses and protects enquiry, customer and supplier information.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      slug="/privacy"
      updated="1 December 2026"
      intro="We collect only the information needed to respond to a trade enquiry and execute an order. This policy explains what we hold, why, and how it is protected."
      sections={[
        {
          title: "Information we collect",
          body: [
            "When you submit an enquiry or open a file with us we collect your name, company, country, email, telephone number, product requirement and any documents you choose to attach.",
            "For active orders we also hold shipping, commercial and compliance documents required to move the consignment.",
          ],
        },
        {
          title: "How we use it",
          body: [
            "Your information is used to respond to the enquiry, prepare quotations, coordinate manufacturers and logistics providers, complete customs and shipping documentation, and keep you updated on the order.",
            "We do not sell, rent or publish customer information. We do not operate a public supplier marketplace.",
          ],
        },
        {
          title: "Supplier and commercial confidentiality",
          body: [
            "Manufacturer identities, sourcing contacts, rates and commercial arrangements form part of Global Express's private network. They are disclosed only to parties required to execute a specific order, and only on a need-to-know basis.",
          ],
        },
        {
          title: "Sharing with service providers",
          body: [
            "To complete a shipment we share the minimum necessary information with freight forwarders, customs brokers, inspection agencies, banks and carriers. These parties receive only the data required for their part of the transaction.",
          ],
        },
        {
          title: "Storage and security",
          body: [
            "Records are held in access-controlled systems with role-based permissions, encrypted in transit, and backed up. Access is limited to the trade, documentation and finance staff responsible for your file.",
            "Documents are retained for the period required by Indian commercial, tax and customs regulations and then securely deleted.",
          ],
        },
        {
          title: "Your rights",
          body: [
            "You may request access to the information we hold about your company, ask for corrections, or ask us to stop marketing communications at any time by writing to info@globalexpress.group.",
          ],
        },
        {
          title: "Cookies and analytics",
          body: [
            "The website uses essential cookies for security and basic usage measurement. Any analytics tooling, when enabled, is configured to avoid collecting contact details or document contents.",
          ],
        },
      ]}
    />
  );
}
