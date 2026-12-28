import type { Metadata } from "next";
import { BadgeCheck, Recycle, Tag, UtensilsCrossed } from "lucide-react";
import ComplianceChecker from "@/components/ComplianceChecker";

const title = "FSSAI, BIS, EPR & Label Compliance for Online Sellers";
const description =
  "Help with FSSAI, BIS, EPR and pack labels for sellers on Amazon, Flipkart, Meesho and quick commerce. Check what your products may need.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/services/compliance" },
  openGraph: { title: `${title} | My Digital Setups`, description, url: "/services/compliance" },
};

const services = [
  {
    icon: UtensilsCrossed,
    name: "FSSAI",
    forWho: "Food, drinks and supplements",
    points: [
      "Find the right registration or licence type",
      "Prepare documents and file the application",
      "Reply to queries from the department",
      "Check that your licence number is shown correctly",
    ],
  },
  {
    icon: BadgeCheck,
    name: "BIS",
    forWho: "Toys, many electronics and other notified products",
    points: [
      "Check if your exact product is covered",
      "Resellers: check your supplier's certificate",
      "Manufacturers: help with lab testing and the application",
      "Prepare proof for marketplace approval",
    ],
  },
  {
    icon: Recycle,
    name: "EPR",
    forWho: "Importers and brands using plastic, electronics or batteries",
    points: [
      "Confirm if you need to register or are exempt",
      "Prepare documents for the government portal",
      "Help you understand your yearly targets",
      "Remind you about annual returns",
    ],
  },
  {
    icon: Tag,
    name: "Pack labels",
    forWho: "Anyone selling pre-packed products",
    points: [
      "Review your label against the rules for its category",
      "Mark what is missing or wrong",
      "Prepare corrected label artwork",
      "Match your listing details to the pack",
    ],
  },
];

const steps = [
  { title: "Tell us what you sell", desc: "Share product names, photos of the pack and any certificates you already have." },
  { title: "Get a clear list", desc: "We tell you what is needed, what is not, and what your supplier should provide." },
  { title: "Approve the quote", desc: "Our fee and the expected government or lab fees are listed separately." },
  { title: "We prepare and file", desc: "We handle the paperwork and keep you updated until there is a decision." },
];

const faqs = [
  {
    q: "I only resell other brands. Do I need my own BIS certificate?",
    a: "Usually not. The certificate is normally held by the manufacturer. You should still have valid proof for the exact product, because marketplaces can ask for it.",
  },
  {
    q: "I am a small brand. Do I need EPR registration?",
    a: "It depends on your size and what you do. Some micro and small brand owners are exempt for plastic packaging, but importers are treated differently. We check before you pay for anything.",
  },
  {
    q: "Do you guarantee approval?",
    a: "No. The decision and the time taken rest with the government department, and with the lab where testing is needed. We help you send a complete and correct application.",
  },
  {
    q: "What will it cost?",
    a: "It depends on the product and the type of application. You get a written quote before work starts, with government and lab fees shown separately from ours.",
  },
];

export default function CompliancePage() {
  return (
    <>
      <section className="hero-gradient px-6 pt-32 pb-20 text-center">
        <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-4 max-w-3xl mx-auto">
          Get your products ready to sell without paperwork trouble
        </h1>
        <p className="text-white/80 max-w-xl mx-auto mb-8">
          Help with FSSAI, BIS, EPR and pack labels for online sellers.
        </p>
        <a
          href="#check"
          className="inline-block bg-white text-brand-dark px-7 py-3.5 rounded-full font-semibold hover:bg-brand-goldLight transition-colors"
        >
          See what I need
        </a>
      </section>

      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-brand-dark text-center mb-12">
            What we help with
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((s) => (
              <div key={s.name} className="border border-gray-100 rounded-2xl shadow-sm p-6 sm:p-8">
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-11 h-11 shrink-0 rounded-xl bg-brand-gold/10 flex items-center justify-center">
                    <s.icon size={20} className="text-brand-gold" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-brand-dark">{s.name}</h3>
                    <p className="text-sm text-gray-600">{s.forWho}</p>
                  </div>
                </div>
                <ul className="list-disc pl-5 space-y-2 text-gray-700 marker:text-brand-gold">
                  {s.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="check" className="py-20 px-4 sm:px-6 bg-gray-50 scroll-mt-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-brand-dark mb-3">
              What might your products need?
            </h2>
            <p className="text-gray-600 max-w-xl mx-auto">
              Tick what applies to you. This is a starting list, not a final answer.
            </p>
          </div>
          <ComplianceChecker />
        </div>
      </section>

      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-brand-dark text-center mb-12">
            How it works
          </h2>
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((s, i) => (
              <li key={s.title}>
                <span className="w-9 h-9 rounded-full bg-brand-dark text-white font-semibold flex items-center justify-center mb-4">
                  {i + 1}
                </span>
                <h3 className="font-display font-bold text-brand-dark mb-1">{s.title}</h3>
                <p className="text-sm text-gray-600">{s.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="pt-20 pb-4 px-6 bg-gray-50">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-brand-dark text-center mb-10">
            Common questions
          </h2>
          <div className="space-y-3">
            {faqs.map((f) => (
              <details key={f.q} className="bg-white border border-gray-100 rounded-xl px-5 py-4">
                <summary className="font-semibold text-brand-dark cursor-pointer">{f.q}</summary>
                <p className="text-gray-600 mt-3">{f.a}</p>
              </details>
            ))}
          </div>
          <p className="text-xs text-gray-600 text-center mt-10 pb-12">
            My Digital Setups is a private agency and is not part of FSSAI, BIS, CPCB or any government
            body. Rules change, so we confirm the current position for your products before filing.
          </p>
        </div>
      </section>
    </>
  );
}
