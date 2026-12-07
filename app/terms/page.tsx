import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms governing the use of the Global Express website and trade services.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      slug="/terms"
      updated="1 December 2026"
      intro="These terms govern use of this website and the trade services provided by Global Express. Individual transactions are also governed by the signed quotation, proforma invoice or contract."
      sections={[
        {
          title: "About these terms",
          body: [
            "This website is operated by Global Express Trade & Sourcing, Ahmedabad, India. By using the site or submitting an enquiry you agree to these terms.",
          ],
        },
        {
          title: "Enquiries and quotations",
          body: [
            "An enquiry does not create a contract. Prices, specifications, Incoterms, payment terms and delivery windows are confirmed only in a written quotation or proforma invoice issued by Global Express.",
            "Quotations are valid for the period stated in the document and are subject to stock, manufacturer capacity, freight rates and regulatory changes.",
          ],
        },
        {
          title: "Orders and documentation",
          body: [
            "An order is confirmed when we acknowledge it in writing and receive the agreed advance. Commercial documents are reviewed and approved internally before issue.",
            "The buyer is responsible for providing accurate import licences, registrations and destination compliance information where required.",
          ],
        },
        {
          title: "Quality and inspection",
          body: [
            "Inspection is carried out against the specification agreed in the order. Third-party inspection can be arranged where requested and is charged at cost.",
            "Natural commodities are subject to normal trade tolerances and quality variation described in the contract.",
          ],
        },
        {
          title: "Delays and force majeure",
          body: [
            "Global Express is not liable for delays caused by events outside its reasonable control, including port congestion, carrier schedule changes, customs holds, strikes, weather, regulatory action or supplier force majeure.",
          ],
        },
        {
          title: "Liability",
          body: [
            "Our liability for any order is limited to the value of the services invoiced for that order, except where Indian law provides otherwise. We are not liable for indirect or consequential loss.",
          ],
        },
        {
          title: "Governing law",
          body: [
            "These terms are governed by the laws of India. Disputes are subject to the exclusive jurisdiction of the courts of Ahmedabad, Gujarat.",
          ],
        },
      ]}
    />
  );
}
