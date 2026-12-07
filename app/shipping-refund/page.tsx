import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Shipping & Refund Policy",
  description:
    "Shipping, inspection, cancellation and refund terms for Global Express export and import orders.",
  alternates: { canonical: "/shipping-refund" },
};

export default function ShippingRefundPage() {
  return (
    <LegalPage
      title="Shipping & Refund Policy"
      slug="/shipping-refund"
      updated="1 December 2026"
      intro="This policy explains how shipments are booked, what happens when a consignment is delayed or rejected, and how refunds are handled."
      sections={[
        {
          title: "Shipping modes and terms",
          body: [
            "We arrange sea, air, road and rail movement, including FCL, LCL and break-bulk, from major Indian ports, airports and inland container depots.",
            "The applicable Incoterm, port of loading, port of discharge, transit estimate and freight responsibility are stated in the quotation and commercial invoice.",
          ],
        },
        {
          title: "Dispatch and transit",
          body: [
            "Dispatch dates are confirmed once the order, advance payment, packing and documents are complete. Transit times are carrier estimates and may change due to schedules, congestion or customs inspection.",
            "Shipment milestones are shared with the buyer's nominated contact until delivery.",
          ],
        },
        {
          title: "Inspection and rejection",
          body: [
            "Goods are inspected against the agreed specification before dispatch. If a consignment fails the agreed specification at pre-shipment inspection, we coordinate rework, replacement or cancellation with the manufacturer before any shipment is made.",
            "Claims after delivery must be raised in writing within the period stated in the contract, with photographs, inspection reports and packing details.",
          ],
        },
        {
          title: "Cancellation",
          body: [
            "Orders may be cancelled before production or procurement begins, subject to a written request. Costs already incurred for materials, tooling, sampling, inspection or freight are payable.",
            "Custom-manufactured, private-label and perishable goods cannot be cancelled once production has started.",
          ],
        },
        {
          title: "Refunds",
          body: [
            "Where Global Express is unable to fulfil a confirmed order, eligible amounts are refunded to the original payer account within 10–15 working days of approval, net of bank charges and costs already incurred.",
            "Freight, inspection, bank and government charges paid to third parties are refundable only to the extent those parties refund them.",
          ],
        },
        {
          title: "Insurance",
          body: [
            "Marine cargo insurance can be arranged on request and is recommended for all consignments. Where insurance is not taken, the buyer bears the risk of transit loss or damage as per the agreed Incoterm.",
          ],
        },
      ]}
    />
  );
}
