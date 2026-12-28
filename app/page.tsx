import Link from "next/link";
import { ArrowRight, Check, MessageCircle } from "lucide-react";
import FaqList from "@/components/FaqList";
import GlobalMarketMap from "@/components/GlobalMarketMap";
import MarketplaceLogos from "@/components/MarketplaceLogos";
import SampleSheet from "@/components/SampleSheet";
import ServiceExplorer from "@/components/ServiceExplorer";

const whatsapp =
  "https://wa.me/919828160900?text=Hi%20My%20Digital%20Setups!%20I'm%20interested%20in%20growing%20my%20business%20across%20marketplaces.";

const paymentCheck = {
  title: "Payment check: 4 of 612 orders",
  columns: ["Order", "Should be", "Paid", "Why"],
  rows: [
    ["…4471", "₹612", "₹0", "Delivered, not paid"],
    ["…4488", "₹540", "₹463", "Charged as 1 kg, weighs 480 g"],
    ["…4502", "₹705", "₹705", "Matches"],
    ["…4519", "₹0", "−₹389", "Refunded, item not returned"],
  ],
  total: "₹1,078 to claim back",
  flag: [0, 1, 3],
};

const stats = [
  { value: "3+", label: "Years of online experience" },
  { value: "6+", label: "Marketplaces managed" },
  { value: "100+", label: "Sellers served across India" },
  { value: "24 hours", label: "To start onboarding" },
];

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

const promises = [
  { title: "One account manager", desc: "One person for strategy, daily work, reports and problems." },
  { title: "Weekly reports", desc: "What we did, what changed, and what we will do next." },
  { title: "Work built around your category", desc: "Fees, rules and buyers differ by product, so the plan does too." },
  { title: "Setup to daily running", desc: "Accounts, listings, ads, orders, returns and payments under one team." },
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

const h2 = "font-display text-3xl md:text-[2.75rem] leading-[1.1] font-semibold";

export default function HomePage() {
  return (
    <>
      <section className="relative px-6 pt-[4.5rem] overflow-hidden">
        <div className="hidden lg:block absolute inset-y-0 right-0 w-[41%] bg-night" aria-hidden="true" />
        <div className="relative max-w-6xl mx-auto grid lg:grid-cols-[1.02fr_1fr] gap-12 lg:gap-14 items-center py-16 lg:py-28">
          <div>
            <h1 className="font-display text-[2.7rem] sm:text-6xl lg:text-[4.1rem] font-semibold leading-[1.02]">
              Sell on every marketplace. Get paid for every order.
            </h1>
            <p className="mt-7 text-lg text-muted max-w-lg">
              We set up and run seller accounts on Amazon, Flipkart, Meesho, Myntra and more. We also check fees, returns
              and payouts, so the money you earn reaches you.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href="/services/account-audit"
                className="bg-brand-green text-brand-dark px-7 py-4 rounded-lg font-semibold hover:bg-brand-mint transition-colors"
              >
                Get a free account audit
              </Link>
              <a
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-ink/25 px-7 py-4 rounded-lg font-semibold hover:border-ink transition-colors"
              >
                <MessageCircle size={18} /> WhatsApp us
              </a>
            </div>
          </div>
          <div className="min-w-0 bg-night lg:bg-transparent -mx-6 px-6 py-12 lg:m-0 lg:p-0">
            <SampleSheet sheet={paymentCheck} />
            <p className="mt-6 text-white/80 lg:pl-[22%]">
              Small gaps like these hide inside one payout total.{" "}
              <Link
                href="/services/payment-reconciliation"
                className="text-white font-medium underline underline-offset-4 decoration-brand-green decoration-2"
              >
                See how we find them
              </Link>
            </p>
          </div>
        </div>
      </section>

      <MarketplaceLogos />

      <section className="px-6 py-20 md:py-28">
        <div className="max-w-6xl mx-auto">
          <h2 className={`${h2} mb-10`}>What do you need done?</h2>
          <ServiceExplorer />
        </div>
      </section>

      <section className="px-6 py-20 md:py-28 bg-wash">
        <div className="max-w-6xl mx-auto">
          <h2 className={`${h2} max-w-2xl`}>The right first step depends on where you are</h2>
          <ul className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
            {audiences.map((a) => (
              <li key={a.title} className="border-t border-ink/80 pt-5 flex flex-col">
                <h3 className="font-display text-xl font-semibold">{a.title}</h3>
                <p className="mt-2 mb-5 text-muted">{a.desc}</p>
                <div className="mt-auto space-y-1">
                  {a.links.map((l) => (
                    <Link key={l.name} href={l.href} className="group flex items-center gap-2 py-1.5 font-semibold text-accent">
                      {l.name}
                      <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                    </Link>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="px-6 py-20 md:py-28">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-[5fr_6fr] gap-14 lg:gap-20">
          <div>
            <h2 className={h2}>One team that answers for the whole account</h2>
            <dl className="mt-12 grid grid-cols-2 gap-x-8 gap-y-9">
              {stats.map((s) => (
                <div key={s.label} className="flex flex-col-reverse justify-end">
                  <dt className="mt-1 text-sm text-muted">{s.label}</dt>
                  <dd className="font-display text-4xl font-semibold whitespace-nowrap">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <ul className="divide-y divide-line border-y border-line self-start">
            {promises.map((p) => (
              <li key={p.title} className="py-6">
                <h3 className="font-display text-xl font-semibold">{p.title}</h3>
                <p className="mt-1.5 text-muted">{p.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <GlobalMarketMap />

      <section className="px-6 py-20 md:py-28">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <h2 className={h2}>Plans with a fixed price</h2>
            <Link href="/pricing" className="group inline-flex items-center gap-2 font-semibold text-accent">
              Monthly plans and profit calculator
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="grid lg:grid-cols-3 border border-line rounded-2xl overflow-hidden divide-y lg:divide-y-0 lg:divide-x divide-line">
            {plans.map((p) => (
              <div key={p.name} className={`p-8 flex flex-col ${p.popular ? "bg-night text-white" : ""}`}>
                <h3 className="font-display text-xl font-semibold">{p.name}</h3>
                <p className="mt-5 font-display text-[2.75rem] leading-none font-semibold">{p.price}</p>
                <p className={`mt-2 ${p.popular ? "text-brand-mint" : "text-muted"}`}>{p.note}</p>
                <ul className="mt-7 mb-9 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-3">
                      <Check size={18} className="shrink-0 mt-1 text-accent" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact-us"
                  className={`mt-auto text-center py-3.5 rounded-lg font-semibold transition-colors ${
                    p.popular ? "bg-brand-green text-brand-dark hover:bg-brand-mint" : "border border-ink/25 hover:border-ink"
                  }`}
                >
                  Choose {p.name}
                </Link>
              </div>
            ))}
          </div>
          <div className="mt-6 border border-line rounded-2xl p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <h3 className="font-display text-xl font-semibold">Premium Account Manager</h3>
              <p className="mt-2 text-muted max-w-2xl">
                One-to-one expert support, daily monitoring and guidance, and a launch and growth plan made for you.
              </p>
            </div>
            <p className="shrink-0">
              <span className="font-display text-3xl font-semibold">₹11,250</span> <span className="text-muted">a month</span>
              <span className="block text-sm text-muted">₹33,750 for 3 months</span>
            </p>
            <Link
              href="/contact-us"
              className="shrink-0 text-center border border-ink/25 px-7 py-3.5 rounded-lg font-semibold hover:border-ink transition-colors"
            >
              Ask about Premium
            </Link>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 md:py-28 bg-wash">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-[1fr_2fr] gap-12">
          <h2 className={h2}>How we start</h2>
          <ol className="grid sm:grid-cols-3 gap-x-8 gap-y-10">
            {steps.map((s, i) => (
              <li key={s.title}>
                <span className="grid place-items-center w-10 h-10 rounded-full bg-brand-dark text-white font-semibold">{i + 1}</span>
                <h3 className="mt-5 font-display text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-muted">{s.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="px-6 py-20 md:py-28">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-[1fr_2fr] gap-12">
          <h2 className={h2}>Questions sellers ask</h2>
          <FaqList faqs={faqs} />
        </div>
      </section>

      <section className="px-6 py-20 md:py-24 bg-night">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-[3fr_2fr] gap-12 items-center">
          <div>
            <h2 className={`${h2} text-white`}>How healthy is your store?</h2>
            <p className="mt-4 text-lg text-white/80 max-w-xl">
              Answer 12 quick questions. Get a free score out of 100 and your top 3 fixes.
            </p>
            <Link
              href="/health-score"
              className="mt-8 inline-block bg-brand-green text-brand-dark px-7 py-4 rounded-lg font-semibold hover:bg-brand-mint transition-colors"
            >
              Check my score
            </Link>
          </div>
          <div className="lg:border-l border-line lg:pl-12">
            <h3 className="font-display text-xl font-semibold text-white">Or talk to us</h3>
            <p className="mt-3 text-white/80">
              We work with sellers in every state, from our offices in Meerut and Falna.
            </p>
            <p className="mt-5 space-y-2">
              <a href="tel:+919828160900" className="block text-lg font-semibold text-white hover:underline">+91 98281 60900</a>
              <a href="mailto:mydigitalsetups@gmail.com" className="block text-white hover:underline">mydigitalsetups@gmail.com</a>
              <Link href="/pan-india" className="block text-white underline underline-offset-4 decoration-brand-green decoration-2">
                Cities we serve
              </Link>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
