"use client";

import { motion } from "framer-motion";
import { Wallet, ShieldCheck } from "lucide-react";

const sections = [
  {
    title: "1. Advance Payment Policy",
    body: [
      "My Digital Setups operates on a prepaid service model. Full or advance payment (as communicated at the time of onboarding) is mandatory before commencement of any service, including but not limited to marketplace account setup, quick-commerce onboarding, catalog management, advertising management, and website development.",
      "No service, consultation deliverable, account access, or work output will be initiated, shared, or handed over until the applicable payment has been received and cleared in the Company's designated account.",
    ],
  },
  {
    title: "2. General Refund Policy",
    body: [
      "As our services involve immediate allocation of manpower, tools, third-party platform fees, and dedicated account-manager time from the moment an order is confirmed, payments made towards any service are strictly non-refundable once the service has commenced, in whole or in part.",
      "By making payment, the Client acknowledges and accepts that they are purchasing a service (not a physical, returnable good) and that refund requests made after work has started will not be entertained, except as expressly stated in this policy.",
    ],
  },
  {
    title: "3. Cancellation Before Service Commencement",
    body: [
      "If a Client wishes to cancel an order strictly before any work has commenced on their account (i.e., no account setup, catalog, listing, campaign, or development work has begun), a written cancellation request may be submitted within 24 hours of payment.",
      "In such cases, the Company may, at its sole discretion, refund the amount paid after deducting a processing and administrative fee of up to 20% of the total amount paid. Payment gateway charges, if any, are non-refundable and will be deducted separately.",
    ],
  },
  {
    title: "4. No Refund Once Work Has Commenced",
    body: [
      "Once any part of the service has commenced — including but not limited to account creation, document submission, catalog upload, listing creation, ad-campaign setup, design work, or development sprint — the amount paid for that service becomes non-refundable, regardless of the outcome, timeline, or Client's change of mind.",
      "This applies even if the Client later decides to discontinue the service, becomes unresponsive, fails to provide required information/documents, or is unsatisfied with results, since results depend on multiple external factors outside the Company's control as detailed in our Terms &amp; Conditions.",
    ],
  },
  {
    title: "5. Account Suspension / Rejection by Marketplace",
    body: [
      "In the event a marketplace or quick-commerce platform rejects, suspends, or delays account approval due to reasons attributable to the Client (incorrect/incomplete documents, policy violations, product category restrictions, GST/compliance issues, etc.), no refund will be issued, as the Company's service and effort in the application/setup process have already been rendered.",
      "If such rejection is proven to be solely due to an error directly caused by the Company (and not the platform's independent policy decision or Client-provided information), the Company will, at its discretion, either re-attempt the service at no additional cost or offer a partial credit adjustable against future services. Cash refunds in such cases are not guaranteed.",
    ],
  },
  {
    title: "6. Monthly / Recurring Services",
    body: [
      "For services billed on a monthly or recurring basis (such as ongoing account management or advertising management), the fee for the current billing cycle is non-refundable once the cycle has commenced. Clients wishing to discontinue recurring services must provide written notice at least 15 days before the next billing cycle to avoid being charged for the following month.",
    ],
  },
  {
    title: "7. Third-Party Costs",
    body: [
      "Any amount paid directly towards third-party costs on the Client's behalf — including but not limited to marketplace registration fees, advertising/ad-spend budgets, domain/hosting charges, or software subscriptions — is strictly non-refundable once paid to the respective third party, irrespective of the status of the Company's own service.",
    ],
  },
  {
    title: "8. Chargebacks & Payment Disputes",
    body: [
      "Raising a chargeback or payment dispute with a bank or payment provider without first raising the concern with the Company directly is considered a breach of this policy. The Company reserves the right to contest any such chargeback with supporting evidence of work delivered and to suspend ongoing services until the dispute is resolved.",
    ],
  },
  {
    title: "9. How to Raise a Refund Request",
    body: [
      "Any eligible refund request (as per Clause 3 above) must be sent in writing to mydigitalsetups@gmail.com along with the payment reference/invoice number. Approved refunds, where applicable, will be processed within 7–10 business days to the original mode of payment.",
    ],
  },
  {
    title: "10. Policy Updates",
    body: [
      "The Company reserves the right to update or modify this Refund & Return Policy at any time without prior notice. The updated policy will be effective immediately upon being posted on this website and will apply to all payments made thereafter.",
    ],
  },
];

export default function RefundReturnPolicyPage() {
  return (
    <main className="bg-white text-brand-dark">
      <section className="bg-brand-darker pt-36 pb-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 mb-5"
          >
            <Wallet size={15} className="text-brand-gold" />
            <span className="text-xs font-medium text-gray-300">Legal</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="text-3xl md:text-5xl font-bold text-white mb-4"
          >
            Refund &amp; Return Policy
          </motion.h1>
          <p className="text-gray-400 text-sm">Last updated: July 2026</p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-6 py-16">
        <div className="space-y-10">
          {sections.map((sec, i) => (
            <motion.div
              key={sec.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: (i % 4) * 0.05 }}
            >
              <h2 className="text-lg md:text-xl font-semibold text-brand-dark mb-3">
                {sec.title}
              </h2>
              <div className="space-y-3">
                {sec.body.map((p, j) => (
                  <p key={j} className="text-gray-600 text-sm md:text-base leading-relaxed">
                    {p}
                  </p>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-14 flex items-start gap-3 bg-gray-50 border border-gray-200 rounded-2xl p-5">
          <ShieldCheck size={20} className="text-brand-gold shrink-0 mt-0.5" />
          <p className="text-sm text-gray-500 leading-relaxed">
            All services require advance payment before commencement. For any billing questions, please
            contact us before making payment so we can clarify scope and timelines in advance.
          </p>
        </div>
      </section>
    </main>
  );
}
