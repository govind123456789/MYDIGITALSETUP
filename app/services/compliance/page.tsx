import type { Metadata } from "next";
import { BadgeCheck, Recycle, Tag, UtensilsCrossed } from "lucide-react";
import ComplianceChecker from "@/components/ComplianceChecker";
import ClosingPanel from "@/components/page/ClosingPanel";
import PageHero from "@/components/page/PageHero";
import Questions from "@/components/page/Questions";
import Steps from "@/components/page/Steps";
import { h2, h2Small, primary, section, tile } from "@/components/page/styles";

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
      <PageHero
        title="Get your products ready to sell without paperwork trouble"
        intro="Help with FSSAI, BIS, EPR and pack labels for online sellers."
        trail={[{ name: "Services", href: "/services" }]}
        here="Product compliance"
      >
        <a href="#check" className={primary}>
          See what I need
        </a>
      </PageHero>

      <section className={section}>
        <div className="max-w-6xl mx-auto">
          <h2 className={h2}>What we help with</h2>
          <div className="mt-10 md:mt-14 grid md:grid-cols-2 gap-4 sm:gap-5">
            {services.map((s) => (
              <div key={s.name} className={`${tile} p-6 sm:p-8`}>
                <s.icon size={26} className="text-accent" />
                <h3 className="mt-5 font-display text-2xl font-semibold">{s.name}</h3>
                <p className="mt-1 text-muted">{s.forWho}</p>
                <ul className="mt-5 list-disc pl-5 space-y-2 marker:text-accent">
                  {s.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="check" className={`${section} bg-wash scroll-mt-10`}>
        <div className="max-w-6xl mx-auto">
          <h2 className={`${h2} max-w-3xl`}>What might your products need?</h2>
          <p className="mt-5 mb-10 md:mb-14 text-lg text-muted max-w-xl">
            Tick what applies to you. This is a starting list, not a final answer.
          </p>
          <ComplianceChecker />
        </div>
      </section>

      <section className="px-4 sm:px-6 pt-20 md:pt-28">
        <div className="max-w-6xl mx-auto">
          <h2 className={`${h2Small} mb-10 md:mb-12`}>How it works</h2>
          <Steps steps={steps} />
        </div>
      </section>

      <Questions faqs={faqs}>
        <p className="mt-8 text-sm text-muted max-w-prose">
          My Digital Setups is a private agency and is not part of FSSAI, BIS, CPCB or any government body. Rules change, so
          we confirm the current position for your products before filing.
        </p>
      </Questions>

      <ClosingPanel
        title="Want us to handle the paperwork?"
        text="Tell us what you sell. You get a written quote before any work starts."
        message="Hi My Digital Setups! I need help with product compliance."
      />
    </>
  );
}
