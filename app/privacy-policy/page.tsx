"use client";

import { motion } from "framer-motion";
import { Lock, ShieldCheck } from "lucide-react";

const sections = [
  {
    title: "1. Introduction",
    body: [
      "This Privacy Policy explains how My Digital Setups (\"the Company\", \"we\", \"us\", \"our\") collects, uses, stores, and protects information when you visit our website, contact us, or engage us for marketplace account management, quick-commerce onboarding, website development, or any related digital service.",
      "By using this website or availing our services, you consent to the collection and use of information in accordance with this policy.",
    ],
  },
  {
    title: "2. Information We Collect",
    body: [
      "Contact & business details: name, phone number, email address, business name, GSTIN, and address, submitted through our contact forms, WhatsApp, calls, or during onboarding.",
      "Service-related information: product catalogs, images, pricing, documents, and marketplace/quick-commerce account credentials shared to enable us to deliver the requested service.",
      "Technical information: IP address, browser type, device information, and pages visited on our website, collected automatically through standard analytics tools and cookies.",
      "Payment information: transaction references and payment status shared by our payment gateway partners. We do not store full card, UPI, or net-banking credentials on our own servers.",
    ],
  },
  {
    title: "3. How We Use Your Information",
    body: [
      "To set up, manage, and operate your marketplace or quick-commerce accounts and to deliver the services you have engaged us for.",
      "To communicate with you regarding your account, service updates, invoices, and support requests via call, email, or WhatsApp.",
      "To improve our website, service offerings, and customer experience, and for internal record-keeping, reporting, and compliance purposes.",
      "For marketing communications about our services, which you may opt out of at any time by contacting us directly.",
    ],
  },
  {
    title: "4. Sharing of Information",
    body: [
      "We do not sell, rent, or trade your personal or business information to unrelated third parties for their own marketing purposes.",
      "We share necessary information with the specific marketplace or quick-commerce platforms (such as Amazon, Flipkart, Meesho, Myntra, Nykaa, Blinkit, Zepto, Swiggy Instamart, and Big Basket) strictly to the extent required to create, verify, and manage your seller account on that platform.",
      "We may share information with trusted third-party service providers who assist us in operating our business (such as payment gateways, hosting providers, and communication tools), who are bound to handle such information securely and only for the purpose specified.",
      "We may disclose information where required by law, regulation, court order, or governmental request, or where necessary to protect our legal rights, property, or safety.",
    ],
  },
  {
    title: "5. Marketplace & Third-Party Platform Data",
    body: [
      "Once your account is created and credentials are handed over to you, data held within those third-party marketplace or quick-commerce platforms is governed by that platform's own privacy policy. We are not responsible for how such third-party platforms independently collect, use, or protect your data beyond the scope of the service we provide.",
    ],
  },
  {
    title: "6. Cookies & Tracking Technologies",
    body: [
      "Our website may use cookies and similar tracking technologies to remember preferences, understand site usage, and improve performance. You can control or disable cookies through your browser settings; however, doing so may affect certain website features.",
    ],
  },
  {
    title: "7. Data Security",
    body: [
      "We implement reasonable administrative, technical, and physical safeguards to protect the information you share with us from unauthorized access, alteration, disclosure, or destruction. However, no method of electronic storage or transmission over the internet is completely secure, and we cannot guarantee absolute security.",
      "You are responsible for keeping any credentials shared between you and the Company confidential, and the Company shall not be liable for unauthorized access resulting from the Client's own negligence.",
    ],
  },
  {
    title: "8. Data Retention",
    body: [
      "We retain your personal and business information for as long as necessary to provide our services, maintain business records, comply with legal/tax obligations, and resolve disputes. Information no longer required for these purposes may be securely deleted or anonymised.",
    ],
  },
  {
    title: "9. Your Rights",
    body: [
      "You may request access to, correction of, or deletion of your personal information held by us, subject to our legal and contractual record-keeping obligations, by writing to us at mydigitalsetups@gmail.com.",
      "Please note that deletion of certain records (such as invoices, tax documents, or communication related to an active/past service) may not be possible where retention is required by law.",
    ],
  },
  {
    title: "10. Children's Privacy",
    body: [
      "Our services are intended for businesses and individuals above the age of 18. We do not knowingly collect personal information from minors.",
    ],
  },
  {
    title: "11. Changes to This Policy",
    body: [
      "We reserve the right to update or modify this Privacy Policy at any time without prior notice. The revised policy will be effective immediately upon being posted on this website. Continued use of our website or services constitutes acceptance of the updated policy.",
    ],
  },
  {
    title: "12. Contact Us",
    body: [
      "If you have any questions or concerns regarding this Privacy Policy or how your information is handled, please contact us at mydigitalsetups@gmail.com or through the details listed on our Contact page.",
    ],
  },
];

export default function PrivacyPolicyPage() {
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
            <Lock size={15} className="text-brand-gold" />
            <span className="text-xs font-medium text-gray-300">Legal</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="text-3xl md:text-5xl font-bold text-white mb-4"
          >
            Privacy Policy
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
            We take your privacy seriously. If you have any concerns about how your data is handled,
            reach out to us before sharing sensitive business documents or credentials.
          </p>
        </div>
      </section>
    </main>
  );
}
