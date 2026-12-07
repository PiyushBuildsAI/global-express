import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Disclaimer",
  description:
    "Important information about the content, capabilities and claims presented on the Global Express website.",
  alternates: { canonical: "/disclaimer" },
};

export default function DisclaimerPage() {
  return (
    <LegalPage
      title="Disclaimer"
      slug="/disclaimer"
      updated="1 December 2026"
      intro="This website describes the sourcing, import, export and logistics services offered by Global Express. Please read the following before relying on any information here."
      sections={[
        {
          title: "Service information",
          body: [
            "Product categories, sourcing regions, ports and market coverage describe the capabilities of Global Express and its network. They are not a guarantee of availability, price or delivery for any specific order.",
            "All commercial terms are confirmed only in a written quotation, proforma invoice or contract issued by Global Express.",
          ],
        },
        {
          title: "No public supplier directory",
          body: [
            "Global Express maintains a private supplier and manufacturer network. We do not publish supplier identities, contact details, rates or internal sourcing arrangements, and this website does not operate as a supplier marketplace or third-party directory.",
          ],
        },
        {
          title: "Regulated products",
          body: [
            "Certain categories, including defence and aerospace components, pharmaceuticals, chemicals and controlled goods, are subject to Indian and destination-country regulations. Such enquiries are accepted only where the required licences and end-use declarations are in place.",
          ],
        },
        {
          title: "Third-party information",
          body: [
            "Trade statistics, port information and market notes referenced on this site are drawn from public sources and are indicative only. They should not be treated as commercial advice for a specific transaction.",
          ],
        },
        {
          title: "External links",
          body: [
            "Links to government, industry or partner websites are provided for convenience. Global Express is not responsible for the content or availability of external sites.",
          ],
        },
      ]}
    />
  );
}
