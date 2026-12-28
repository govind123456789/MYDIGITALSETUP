import { existsSync } from "node:fs";
import { join } from "node:path";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import FaqList from "@/components/FaqList";
import GlobalMarketMap from "@/components/GlobalMarketMap";
import MarketplaceLogos from "@/components/MarketplaceLogos";
import ParcelHero from "@/components/home/ParcelHero";
import PayoutBoard from "@/components/home/PayoutBoard";
import ServiceTiles from "@/components/home/ServiceTiles";
import WhyTiles from "@/components/home/WhyTiles";
import { h2, primary, secondary } from "@/components/page/styles";
import { VIDEO_SRC } from "@/lib/heroVideo";
import { platformGroups } from "@/lib/platforms";
import { serviceGroups } from "@/lib/services";

const whatsapp =
  "https://wa.me/919828160900?text=Hi%20My%20Digital%20Setups!%20I'm%20interested%20in%20growing%20my%20business%20across%20marketplaces.";

// Checked when the site is built.
const heroVideo = existsSync(join(process.cwd(), "public", VIDEO_SRC)) ? VIDEO_SRC : null;

const marketplaceCount = platformGroups.flatMap((g) => g.items).length;

const audiences = [
  {
    title: "New sellers",
    desc: "GST, seller account and first listings, in the right order.",
    links: [
      { name: "Marketplace setup", href: "/services#marketplaces" },
      { name: "Registrations", href: "/services/business-registration" },
    ],
  },
  {
    title: "Existing sellers",
    desc: "Stuck on one platform, low visibility, or ads that cost too much.",
    links: [
      { name: "Free account audit", href: "/services/account-audit" },
      { name: "Return reduction", href: "/services/return-reduction" },
    ],
  },
  {
    title: "D2C brands",
    desc: "Your own store and a brand presence on every channel.",
    links: [
      { name: "Website and D2C setup", href: "/services/website-d2c" },
      { name: "Photos and video", href: "/services/product-photography" },
    ],
  },
  {
    title: "High-volume sellers",
    desc: "A dedicated manager, and every payout checked.",
    links: [
      { name: "Payment reconciliation", href: "/services/payment-reconciliation" },
      { name: "Account management", href: "/pricing" },
    ],
  },
];

const steps = [
  { title: "Choose a plan or service", desc: "Not sure? The free audit shows what to fix first." },
  { title: "Pay by secure transfer", desc: "Safe and secure, with the price agreed first." },
  { title: "Onboarding starts within 24 hours", desc: "You meet your account manager and we ask for what we need." },
];

const plans = [
  {
    name: "1-Month Starter",
    price: "₹4,500",
    note: "To test our services",
    features: [
      "One platform of your choice",
      "50 SEO-optimised product listings",
      "Marketplace listing optimisation",
      "Order and return management",
      "Product image enhancement",
      "Weekly performance reports",
    ],
  },
  {
    name: "3-Month Growth",
    price: "₹15,999",
    note: "Most popular",
    popular: true,
    features: [
      "Everything in the 1-Month plan",
      "Three platforms: Amazon, Meesho and Flipkart",
      "Advanced keyword optimisation",
      "Inventory management",
      "Ad campaign setup",
      "Account health monitoring",
    ],
  },
  {
    name: "Growth Combo",
    price: "₹22,500",
    note: "Save ₹7,500",
    features: [
      "Everything in the 3-Month plan",
      "Brand Registry support",
      "Brand Store design and setup",
      "10 A+ listings with enhanced content",
      "Complete launch strategy",
      "Full support throughout",
    ],
  },
];

const faqs = [
  { q: "What does My Digital Setups do?", a: "We help Indian sellers and D2C brands launch and grow on marketplaces like Amazon, Flipkart, Meesho and Myntra. That covers account setup, listings, brand stores, ads, payment checks and ongoing account management." },
  { q: "How quickly can I get started?", a: "Onboarding usually starts within 24 hours of choosing a plan and completing payment. You are given a dedicated account manager right away." },
  { q: "Do you work with sellers outside major cities?", a: "Yes. We serve sellers across India, from metros to smaller towns, entirely online with remote support." },
  { q: "How much do your services cost?", a: "Plans start at ₹4,500 for the 1-Month Starter plan. The price depends on the platforms and services you need, so contact us for a custom quote." },
  { q: "Can I get support across multiple marketplaces?", a: "Yes. The Growth and Combo plans cover several platforms, including Amazon, Flipkart and Meesho, under one account manager." },
];

const serviceCount = serviceGroups.flatMap((g) => g.services).length;

function More({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="group inline-flex items-center gap-2 py-1.5 font-semibold text-accent">
      {children}
      <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
    </Link>
  );
}

export default function HomePage() {
  return (
    <>
      <ParcelHero video={heroVideo} marketplaceCount={marketplaceCount} whatsapp={whatsapp} />

      <MarketplaceLogos count={marketplaceCount} />

      <section className="px-4 sm:px-6 pt-20 md:pt-28">
        <div className="max-w-6xl mx-auto">
          <h2 className={`${h2} max-w-3xl`}>We check that every order was paid</h2>
          <p className="mt-5 mb-10 md:mb-14 text-lg text-muted max-w-xl">
            Each payout is matched to its order. When money is missing, we claim it back.
          </p>
          <PayoutBoard />
        </div>
      </section>

      <section className="px-4 sm:px-6 py-20 md:py-28">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-14">
            <h2 className={h2}>We do the work behind the sale</h2>
            <More href="/services">All {serviceCount} services</More>
          </div>
          <ServiceTiles />
          <p className="mt-5 text-sm text-muted">Figures in these pictures are examples.</p>
        </div>
      </section>

      <GlobalMarketMap />

      <section className="px-4 sm:px-6 py-20 md:py-28">
        <div className="max-w-6xl mx-auto">
          <h2 className={`${h2} max-w-3xl`}>Start from where you are</h2>
          <ul className="mt-10 md:mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {audiences.map((a) => (
              <li key={a.title} className="flex flex-col rounded-2xl bg-wash p-6">
                <h3 className="font-display text-2xl font-semibold">{a.title}</h3>
                <p className="mt-2 mb-8 text-muted">{a.desc}</p>
                <div className="mt-auto flex flex-col items-start">
                  {a.links.map((l) => (
                    <More key={l.name} href={l.href}>
                      {l.name}
                    </More>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <WhyTiles marketplaceCount={marketplaceCount} />

      <section className="px-4 sm:px-6 py-20 md:py-28">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-14">
            <h2 className={h2}>Plans with a fixed price</h2>
            <More href="/pricing">Monthly plans and profit calculator</More>
          </div>
          <div className="grid lg:grid-cols-3 gap-4 sm:gap-5">
            {plans.map((p) => (
              <div
                key={p.name}
                className={`rounded-2xl p-7 sm:p-8 flex flex-col text-ink ${p.popular ? "bg-night shadow-lift ring-2 ring-brand-gold" : "bg-card border border-line"}`}
              >
                <h3 className="font-display text-xl font-semibold">{p.name}</h3>
                <p className="mt-5 font-display text-5xl leading-none font-semibold">{p.price}</p>
                <p className={`mt-3 ${p.popular ? "font-semibold text-accent" : "text-muted"}`}>{p.note}</p>
                <ul className="mt-7 mb-9 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-3">
                      <Check size={18} className="shrink-0 mt-1 text-accent" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link href="/contact-us" className={`mt-auto text-center ${p.popular ? primary : secondary}`}>
                  Choose {p.name}
                </Link>
              </div>
            ))}
          </div>
          <div className="mt-4 sm:mt-5 rounded-2xl border border-line bg-card p-7 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <h3 className="font-display text-xl font-semibold">Premium Account Manager</h3>
              <p className="mt-2 text-muted max-w-xl">
                One-to-one expert support, daily monitoring and guidance, and a launch and growth plan made for you.
              </p>
            </div>
            <p className="shrink-0">
              <span className="font-display text-3xl font-semibold">₹11,250</span> <span className="text-muted">a month</span>
              <span className="block text-sm text-muted">₹33,750 for 3 months</span>
            </p>
            <Link href="/contact-us" className={`shrink-0 text-center ${secondary}`}>
              Ask about Premium
            </Link>
          </div>

          <div className="mt-20 md:mt-28 grid lg:grid-cols-[1fr_2fr] gap-10 lg:gap-14">
            <h2 className="font-display text-3xl md:text-4xl leading-tight font-semibold">Then we start, usually within a day</h2>
            <ol className="grid sm:grid-cols-3 gap-8">
              {steps.map((s, i) => (
                <li key={s.title}>
                  <span className="grid place-items-center w-10 h-10 rounded-full bg-ink text-page font-semibold">{i + 1}</span>
                  <h3 className="mt-5 font-display text-lg font-semibold">{s.title}</h3>
                  <p className="mt-2 text-muted">{s.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6 pb-20 md:pb-28">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-[1fr_2fr] gap-10 lg:gap-14">
          <h2 className="font-display text-3xl md:text-4xl leading-tight font-semibold">Questions sellers ask</h2>
          <FaqList faqs={faqs} />
        </div>
      </section>

      <section className="px-4 sm:px-6 pb-6">
        <div className="max-w-6xl mx-auto rounded-3xl bg-night px-6 py-14 sm:p-14 md:p-20 grid lg:grid-cols-[3fr_2fr] gap-14 text-ink">
          <div>
            <h2 className={h2}>How healthy is your store?</h2>
            <p className="mt-5 text-lg text-muted max-w-md">
              Answer 12 quick questions. Get a free score out of 100 and your top 3 fixes.
            </p>
            <Link href="/health-score" className={`mt-8 inline-block ${primary}`}>
              Check my score
            </Link>
          </div>
          <div className="lg:border-l border-line lg:pl-12 self-end">
            <h3 className="font-display text-xl font-semibold">Or talk to us</h3>
            <p className="mt-3 text-muted">We work with sellers in every state, from our offices in Meerut and Falna.</p>
            <p className="mt-5 space-y-2">
              <a href="tel:+919828160900" className="block text-xl font-semibold hover:underline">+91 98281 60900</a>
              <a href="mailto:mydigitalsetups@gmail.com" className="block hover:underline">mydigitalsetups@gmail.com</a>
              <Link href="/pan-india" className="block underline underline-offset-4 decoration-brand-gold decoration-2">
                Cities we serve
              </Link>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
