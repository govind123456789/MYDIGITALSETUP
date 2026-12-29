import { ArrowUpRight, Eye, Gem, Target } from "lucide-react";
import ClosingPanel from "@/components/page/ClosingPanel";
import Offices from "@/components/page/Offices";
import PageHero from "@/components/page/PageHero";
import Questions from "@/components/page/Questions";
import { h2, h2Small, section, tile } from "@/components/page/styles";
import { marketplaceCount } from "@/lib/platforms";

const beliefs = [
  { icon: Target, title: "Mission", text: "Consult smarter, grow faster, succeed sustainably." },
  { icon: Eye, title: "Vision", text: "A trusted marketplace and quick commerce growth partner for Indian sellers." },
  { icon: Gem, title: "Values", text: "Transparency, results, compliance, and the client first." },
];

const stats = [
  { value: `${marketplaceCount}`, label: "Marketplaces managed" },
  { value: "4", label: "Quick commerce platforms" },
  { value: "2", label: "Offices" },
  { value: "5", label: "Team members" },
];

const team = [
  { initial: "A", name: "Anuj", role: "Business Consultant" },
  { initial: "M", name: "Mohit", role: "Web Developer" },
  { initial: "R", name: "Rishabh", role: "Ecommerce Manager" },
  { initial: "R", name: "Rajesh", role: "Account & Tax Manager" },
  { initial: "R", name: "Rahul", role: "Quick Commerce Expert" },
];

const deliverables = [
  {
    title: "Marketplace Launch & Scale",
    desc: "End-to-end onboarding, catalog, and growth management for sellers on Amazon, Flipkart, Meesho, and Myntra.",
  },
  {
    title: "Quick Commerce Expansion",
    desc: "Blinkit, Zepto, Swiggy Instamart, and Big Basket onboarding with catalog, pricing, and dark-store readiness.",
  },
  {
    title: "Account Management & Ads",
    desc: "Day-to-day order, inventory, and ad management so sellers can focus on their product, not the panel.",
  },
  {
    title: "Compliance & Reporting",
    desc: "GST-aligned marketplace compliance with transparent monthly reporting and a dedicated account manager.",
  },
];

const faqs = [
  {
    q: "What does My Digital Setups do?",
    a: "We manage seller accounts end-to-end across marketplaces like Amazon, Flipkart, Meesho, and Myntra, along with quick commerce platforms such as Blinkit, Zepto, Swiggy Instamart, and Big Basket.",
  },
  {
    q: "Do you work with new sellers who haven't launched yet?",
    a: "Yes — we handle onboarding from scratch, including catalog setup and account activation, as well as growth for existing sellers.",
  },
  {
    q: "Does My Digital Setups serve businesses outside Meerut and Rajasthan?",
    a: "Yes, we work with sellers across India remotely, with our two offices in Meerut (UP) and Falna (Rajasthan) as our operational bases.",
  },
  {
    q: "What makes My Digital Setups different from other agencies?",
    a: "One team owns your entire marketplace presence — catalog, ads, compliance, and reporting — instead of juggling separate vendors for each.",
  },
  {
    q: "How do I get started?",
    a: "Book a free strategy call and our team will review your catalogue and category to recommend the right platforms and plan.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="We don’t just market brands. We build businesses."
        intro="My Digital Setups began with hands-on marketplace work in Meerut and Falna. Today we manage seller growth across Amazon, Flipkart, Meesho, Myntra and the leading quick commerce platforms."
      />

      <section className={section}>
        <div className="max-w-6xl mx-auto grid lg:grid-cols-[1fr_2fr] gap-6 lg:gap-14">
          <h2 className={h2Small}>Why we started</h2>
          <div>
            <p className="text-2xl md:text-3xl leading-snug">
              We saw Indian sellers struggle with one agency for ads, another for the marketplace panel, a CA for GST, and
              no one owning the full picture. My Digital Setups was built to fix that.
            </p>
            <p className="mt-6 text-lg text-muted max-w-2xl">
              Our motto is <strong className="text-ink">Consult, Grow, Succeed</strong>. Every engagement starts with a free
              strategy call and includes a dedicated account manager throughout.
            </p>
          </div>
        </div>
        <dl className="max-w-6xl mx-auto mt-20 grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse justify-end">
              <dt className="mt-1.5 text-muted">{s.label}</dt>
              <dd className="font-display text-5xl font-semibold">{s.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className={`${section} bg-wash`}>
        <div className="max-w-6xl mx-auto">
          <h2 className={h2}>What we do for clients</h2>
          <div className="mt-10 md:mt-14 grid md:grid-cols-2 gap-4 sm:gap-5">
            {deliverables.map((d) => (
              <div key={d.title} className={`${tile} p-6 sm:p-8`}>
                <h3 className="font-display text-2xl font-semibold leading-tight">{d.title}</h3>
                <p className="mt-3 text-muted">{d.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 sm:mt-5 rounded-2xl bg-night text-ink grid md:grid-cols-3 gap-8 p-6 sm:p-8">
            {beliefs.map((b) => (
              <div key={b.title}>
                <b.icon className="text-accent" size={26} />
                <h3 className="mt-4 font-display text-xl font-semibold">{b.title}</h3>
                <p className="mt-1.5 text-muted">{b.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={section}>
        <div className="max-w-6xl mx-auto">
          <h2 className={`${h2} max-w-3xl`}>The people behind your growth</h2>
          <ul className="mt-10 md:mt-14 grid grid-cols-2 md:grid-cols-5 gap-4 sm:gap-5">
            {team.map((m) => (
              <li key={m.name} className={`${tile} p-5 sm:p-6 last:col-span-2 md:last:col-span-1`}>
                <span className="grid place-items-center w-14 h-14 rounded-full bg-brand-gold text-brand-dark font-display text-xl font-semibold" aria-hidden="true">
                  {m.initial}
                </span>
                <h3 className="mt-8 font-display text-xl font-semibold">{m.name}</h3>
                <p className="mt-0.5 text-sm text-muted">{m.role}</p>
              </li>
            ))}
          </ul>

          <a
            href="https://www.nablax.in/"
            target="_blank"
            rel="noopener noreferrer"
            className={`${tile} group mt-4 sm:mt-5 flex items-center justify-between gap-6 p-6 sm:p-8 transition-shadow duration-300 hover:shadow-lift`}
          >
            <span>
              <span className="block font-display text-2xl font-semibold">
                Part of Nabla-<span className="text-accent">X</span>
              </span>
              <span className="mt-1.5 block text-muted">My Digital Setups is a Nabla-X company. Visit nablax.in to see our parent company.</span>
            </span>
            <ArrowUpRight size={24} className="shrink-0 text-muted group-hover:text-accent transition-colors" />
          </a>
        </div>
      </section>

      <section className={`${section} bg-wash`}>
        <div className="max-w-6xl mx-auto">
          <h2 className={`${h2} mb-10 md:mb-14`}>Our offices</h2>
          <Offices />
        </div>
      </section>

      <Questions faqs={faqs} />

      <ClosingPanel title="Tell us what you sell" text="Book your free strategy call today. No obligation." button="Book a free call" />
    </>
  );
}
