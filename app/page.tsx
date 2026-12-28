"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  TrendingUp, MapPin, Globe, Target, BarChart3, ShieldCheck, ClipboardList, Store, Star, Crown, Package, Flame, Building2, Truck, Phone, Mail, MessageCircle, Send, Rocket, Users, Quote, ChevronDown, CheckCircle2,
} from "lucide-react";
import SampleSheet from "@/components/SampleSheet";
import ServiceIndex from "@/components/ServiceIndex";
import MarketplaceMarquee from "@/components/MarketplaceMarquee";
import GlobalMarketMap from "@/components/GlobalMarketMap";

/* ---------- DATA ---------- */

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

// "Which business are you" — audience segmentation cards
const whoWeHelp = [
  {
    icon: Rocket,
    title: "New Seller / Startup",
    desc: "Need account setup, GST-ready onboarding & your first marketplace launch",
    tags: ["Account Setup", "Compliance", "First Listing"],
    cta: "Start selling →",
  },
  {
    icon: Store,
    title: "Existing Seller",
    desc: "Stuck on one platform, low visibility, or wasting ad spend",
    tags: ["Multi-Platform", "PPC Ads", "SEO Listings"],
    cta: "Scale marketplaces →",
  },
  {
    icon: Building2,
    title: "D2C Brand",
    desc: "Need a brand store, A+ content & multi-channel growth",
    tags: ["Brand Store", "A+ Content", "Ad Campaigns"],
    cta: "Grow brand revenue →",
  },
  {
    icon: Crown,
    title: "High-Volume Seller",
    desc: "Need dedicated account management to scale aggressively",
    tags: ["Premium Support", "Inventory", "Reporting"],
    cta: "Get dedicated manager →",
  },
];

const statsByNumbers = [
  { value: "3+", label: "Years Online Experience" },
  { value: "6+", label: "Marketplaces Managed" },
  { value: "100+", label: "Sellers Served Pan-India" },
  { value: "24 Hrs", label: "Onboarding Turnaround" },
];

const whyChooseUs = [
  { icon: Target, title: "Multi-Platform Expertise", desc: "We know Amazon, Flipkart, Meesho, Myntra & more — tax, compliance and consumer trends across each." },
  { icon: BarChart3, title: "Tailored Growth Plans", desc: "No one-size-fits-all — we build strategies specific to your products and category." },
  { icon: ShieldCheck, title: "End-to-End Management", desc: "From account setup to brand building & ad campaigns, everything handled for you." },
  { icon: ClipboardList, title: "Transparent Reporting", desc: "Weekly reports, clear communication, and a dedicated account manager." },
  { icon: Users, title: "Dedicated Account Manager", desc: "One point of contact for strategy, execution, reporting and escalation." },
  { icon: CheckCircle2, title: "Fast Onboarding", desc: "Get started within 24 hours — no long waiting periods to go live." },
];

const pricingPlans = [
  {
    icon: Package,
    name: "1-Month Starter Plan",
    price: "₹4,500",
    note: "Perfect for testing our services",
    features: ["50 SEO-optimized product listings", "Marketplace listing optimization", "Order & return management", "Product image enhancement", "Only for Single platform as you want", "Weekly performance reports"],
    cta: "Get Started",
    highlight: false,
  },
  {
    icon: TrendingUp,
    name: "3-Month Growth Plan",
    price: "₹15,999",
    note: "Best for consistent growth",
    features: ["Everything from 1-Month Plan", "Advanced keyword optimization", "Only for 3 Platforms (Amazon, Meesho, Flipkart)", "Inventory management", "Ad campaign setup", "Account health monitoring"],
    cta: "Choose Growth Plan",
    highlight: true,
    tag: "Most Popular",
  },
  {
    icon: Flame,
    name: "Growth Combo",
    price: "₹22,500",
    note: "Save ₹7,500",
    features: ["All 3-Month Plan services", "Brand Registry support", "Everything you want full support", "Brand Store design & setup", "10 A+ listings + enhanced content", "Complete launch strategy"],
    cta: "Get Combo Deal",
    highlight: false,
    tag: "Best Value",
  },
];

const cities = [
  "Delhi & Mumbai", "Bangalore & Hyderabad", "Pune & Chennai", "Indore & Ahmedabad",
  "Kolkata & Jaipur", "Lucknow & Bhopal", "Meerut & Falna", "Coimbatore & Nagpur",
];

const whoWeServe = [
  { icon: Building2, title: "D2C Brands", desc: "Direct-to-consumer brands looking to expand their marketplace presence." },
  { icon: Store, title: "Retailers", desc: "Traditional retailers moving online to reach wider audiences." },
  { icon: Truck, title: "Manufacturers", desc: "Manufacturers seeking direct-to-consumer channels via marketplaces." },
];

const processSteps = [
  { num: 1, title: "Choose your plan or service", desc: "Select the perfect package for your business needs." },
  { num: 2, title: "Make payment via secure transfer", desc: "Safe and secure payment process, every time." },
  { num: 3, title: "Onboarding starts within 24 hours", desc: "Get assigned a dedicated account manager immediately." },
];

// Placeholder client results — swap these for real client quotes before launch.
const testimonials = [
  { quote: "My Digital Setups got our Amazon listings live and optimized within days. Orders started coming in the very first week.", name: "Seller Client", meta: "Amazon & Flipkart Seller" },
  { quote: "The weekly reports and dedicated manager made it easy to track exactly where our ad spend was going.", name: "Seller Client", meta: "D2C Brand" },
  { quote: "From GST-ready onboarding to A+ content, everything was handled end-to-end so we could focus on our product.", name: "Seller Client", meta: "New Marketplace Seller" },
];

const faqs = [
  { q: "What does My Digital Setups do?", a: "We help Indian sellers and D2C brands launch and grow on marketplaces like Amazon, Flipkart, Meesho and Myntra — covering account setup, listing optimization, brand stores, ad campaigns and ongoing account management." },
  { q: "How quickly can I get started?", a: "Onboarding typically starts within 24 hours of choosing a plan and completing payment. You'll be assigned a dedicated account manager right away." },
  { q: "Do you work with sellers outside major cities?", a: "Yes — we serve sellers pan-India, from metros to smaller towns, entirely online with remote support." },
  { q: "How much do your services cost?", a: "Plans start at ₹4,500 for our 1-Month Starter Plan. Pricing depends on the platforms and services you need — see our Pricing section above or contact us for a custom quote." },
  { q: "Can I get support across multiple marketplaces?", a: "Absolutely. Our Growth and Combo plans cover multiple platforms — Amazon, Flipkart, Meesho and more — under one dedicated account manager." },
];

/* ---------- PAGE ---------- */

export default function HomePage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      <section className="hero-gradient px-6 pt-32 pb-24">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <h1 className="font-display text-[2.6rem] md:text-6xl font-bold leading-[1.04] text-white">
              Sell on every marketplace. <span className="text-gradient-gold">Get paid for every order.</span>
            </h1>
            <p className="mt-6 text-lg text-white/80 max-w-xl">
              We set up and run seller accounts on Amazon, Flipkart, Meesho, Myntra and more. We also check fees,
              returns and payouts, so the money you earn reaches you.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/services/account-audit"
                className="bg-brand-gold text-brand-dark px-7 py-3.5 rounded-lg font-semibold hover:bg-brand-goldLight transition-colors"
              >
                Get a free account audit
              </Link>
              <a
                href="https://wa.me/919828160900?text=Hi%20My%20Digital%20Setups!%20I'm%20interested%20in%20growing%20my%20business%20across%20marketplaces."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-white/30 text-white px-7 py-3.5 rounded-lg font-semibold hover:bg-white/10 transition-colors"
              >
                <MessageCircle size={18} className="text-brand-green" /> WhatsApp us
              </a>
            </div>
            <p className="mt-8 text-sm text-muted">
              Serving sellers across India from Meerut and Falna. Call{" "}
              <a href="tel:+919828160900" className="text-white font-medium hover:underline">+91 98281 60900</a>
            </p>
          </div>
          <div className="min-w-0">
            <SampleSheet sheet={paymentCheck} />
            <p className="mt-4 text-sm text-muted">
              Small gaps like these hide inside one payout total.{" "}
              <Link href="/services/payment-reconciliation" className="text-white underline underline-offset-4 decoration-brand-gold">
                See how we find them
              </Link>
            </p>
          </div>
        </div>
      </section>

      <MarketplaceMarquee />

      {/* ================= SERVICES ================= */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-display text-3xl md:text-4xl font-bold">What do you need done?</h2>
          <p className="mt-3 mb-10 text-muted max-w-xl">Pick one job, or hand us the whole account.</p>
          <ServiceIndex />
        </div>
      </section>

      {/* ================= WHO WE HELP ================= */}
      <section className="py-24 px-6 bg-page">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-ink mb-3">
              Which <span className="text-gradient-gold">Business Are You?</span>
            </h2>
            <p className="text-muted max-w-xl mx-auto">
              We tailor the roadmap to your stage — new seller, existing seller, D2C brand, or high-volume business.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whoWeHelp.map((w, i) => (
              <motion.div
                key={w.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -6 }}
                className="bg-card border border-line rounded-2xl p-6 shadow-sm flex flex-col"
              >
                <div className="w-11 h-11 rounded-xl bg-brand-gold/10 flex items-center justify-center mb-4">
                  <w.icon size={20} className="text-accent" />
                </div>
                <h3 className="font-display font-semibold text-ink mb-2">{w.title}</h3>
                <p className="text-sm text-muted mb-4 flex-1">{w.desc}</p>
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {w.tags.map((tag) => (
                    <span key={tag} className="bg-brand-gold/10 text-ink text-[11px] font-medium px-2.5 py-1 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
                <Link href="/contact-us" className="text-accent text-sm font-semibold hover:underline mt-auto">
                  {w.cta}
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= BY THE NUMBERS ================= */}
      <section className="py-20 px-6 bg-wash border-y border-line">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-ink">
              Built for <span className="text-gradient-gold">Indian Sellers at Scale</span>
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {statsByNumbers.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center bg-card border border-line rounded-2xl py-8 px-4 shadow-sm"
              >
                <p className="font-display text-3xl md:text-4xl font-bold text-accent mb-1">{s.value}</p>
                <p className="text-muted text-sm">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= WHY CHOOSE US ================= */}
      <section className="py-24 px-6 bg-page">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-ink mb-3">
              Why Choose <span className="text-gradient-gold">My Digital Setups?</span>
            </h2>
            <p className="text-muted max-w-xl mx-auto">
              We're your trusted partner for scaling across every major Indian marketplace,
              with proven strategies and dedicated support.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChooseUs.map((w, i) => (
              <motion.div
                key={w.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -6 }}
                className="bg-card border border-line rounded-2xl p-6 shadow-sm"
              >
                <div className="w-11 h-11 rounded-xl bg-brand-gold/10 flex items-center justify-center mb-4">
                  <w.icon size={20} className="text-accent" />
                </div>
                <h3 className="font-display font-semibold text-ink mb-2">{w.title}</h3>
                <p className="text-sm text-muted">{w.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= COMPLIANCE + FREE HEALTH SCORE ================= */}
      <section className="px-6 py-20 bg-page">
        <div className="max-w-6xl mx-auto bg-brand-dark text-white rounded-2xl p-8 md:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-2">How healthy is your store?</h2>
            <p className="text-white/70">
              Answer 12 quick questions. Get a free score out of 100 and your top 3 fixes.
            </p>
          </div>
          <Link
            href="/health-score"
            className="shrink-0 text-center bg-brand-gold text-brand-dark px-7 py-3.5 rounded-xl font-semibold hover:bg-white transition-colors"
          >
            Check my score
          </Link>
        </div>
      </section>

      {/* ================= PROCESS ================= */}
      <section className="py-24 px-6 bg-page">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-ink">
              Get Started in <span className="text-gradient-gold">24 Hours</span>
            </h2>
            <p className="text-muted mt-3">Simple process to begin your marketplace success journey</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-16">
            {processSteps.map((s) => (
              <motion.div
                key={s.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (s.num - 1) * 0.1 }}
                className="text-center"
              >
                <div className="w-12 h-12 rounded-full bg-brand-dark text-accent font-display font-bold flex items-center justify-center mx-auto mb-4">
                  {s.num}
                </div>
                <h3 className="font-display font-semibold text-ink mb-2">{s.title}</h3>
                <p className="text-sm text-muted">{s.desc}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="hero-gradient rounded-2xl p-10 text-center"
          >
            <span className="inline-flex items-center gap-1.5 text-accent text-xs font-semibold uppercase tracking-widest mb-4">
              Fast Track Your Success
            </span>
            <h3 className="font-display text-2xl md:text-3xl font-bold text-white mb-3">
              Our proven process ensures you start seeing results from day one
            </h3>
            <p className="text-white/70 mb-6 max-w-lg mx-auto">
              With dedicated support and expert guidance, your marketplace journey begins immediately.
            </p>
            <Link href="/contact-us" className="inline-block bg-white text-ink px-7 py-3.5 rounded-full font-semibold hover:bg-brand-gold transition-colors">
              Start Your Journey →
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ================= PRICING ================= */}
      <section className="py-24 px-6 bg-wash">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-ink">
              E-Commerce <span className="text-gradient-gold">Growth Plans</span>
            </h2>
            <p className="text-muted mt-3">Choose the perfect plan for your business growth</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
            {pricingPlans.map((p) => (
              <motion.div
                key={p.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`rounded-2xl p-8 relative ${
                  p.highlight
                    ? "bg-brand-dark text-white shadow-xl scale-[1.03]"
                    : "bg-card border border-line shadow-sm text-ink"
                }`}
              >
                {p.tag && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-brand-gold text-brand-dark text-xs font-bold px-3 py-1 rounded-full">
                    {p.tag}
                  </span>
                )}
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 ${p.highlight ? "bg-white/10" : "bg-brand-gold/10"}`}>
                  <p.icon size={20} className="text-accent" />
                </div>
                <h3 className="font-display font-bold text-lg mb-1">{p.name}</h3>
                <p className="font-display text-3xl font-bold mb-1">{p.price}</p>
                <p className={`text-sm mb-6 ${p.highlight ? "text-white/60" : "text-muted"}`}>{p.note}</p>
                <ul className="space-y-2.5 mb-6">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm">
                      <ShieldCheck size={16} className="text-accent mt-0.5 shrink-0" />
                      <span className={p.highlight ? "text-white/80" : "text-muted"}>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact-us"
                  className={`block text-center py-3 rounded-xl font-semibold transition-colors ${
                    p.highlight ? "bg-card text-ink hover:bg-brand-gold" : "bg-brand-dark text-white hover:bg-brand-gold hover:text-brand-dark"
                  }`}
                >
                  {p.cta}
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= PREMIUM BANNER ================= */}
      <section className="px-6 py-24 bg-wash">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 rounded-2xl overflow-hidden shadow-xl">
          <div className="bg-brand-dark text-white p-8">
            <span className="inline-flex items-center gap-1.5 text-accent text-xs font-semibold uppercase tracking-widest mb-4">
              <Crown size={14} /> Premium
            </span>
            <h3 className="font-display text-2xl font-bold mb-2">Premium Account Manager</h3>
            <p className="text-3xl font-display font-bold mb-1">
              ₹11,250 <span className="text-base font-normal text-white/60">/Month</span>
            </p>
            <p className="text-white/60 text-sm mb-6">For sellers aiming to scale aggressively</p>
            <ul className="space-y-2 text-sm text-white/80 mb-6">
              <li>✓ Dedicated 1-on-1 expert support</li>
              <li>✓ Daily monitoring &amp; guidance</li>
              <li>✓ Custom launch strategies</li>
              <li>✓ Personalized growth strategies</li>
            </ul>
            <Link href="/contact-us" className="inline-block bg-brand-gold text-brand-dark px-6 py-3 rounded-xl font-semibold hover:bg-white transition-colors">
              Get Premium Support
            </Link>
          </div>
          <div className="bg-gradient-to-br from-brand-dark to-[#2c3a14] text-white p-8">
            <span className="inline-flex items-center gap-1.5 text-accent text-xs font-semibold uppercase tracking-widest mb-4">
              <Star size={14} /> Special Offer
            </span>
            <h3 className="font-display text-2xl font-bold mb-3">Get 3 Months Premium at just</h3>
            <p className="text-4xl font-display font-bold text-accent mb-3">₹33,750!</p>
            <p className="text-white/60 text-sm mb-6">
              Save significantly with our quarterly premium package — all premium features for 3 full months.
            </p>
            <Link href="/contact-us" className="inline-block bg-brand-gold text-brand-dark px-6 py-3 rounded-xl font-semibold hover:bg-white transition-colors">
              Claim Special Offer
            </Link>
          </div>
        </div>
      </section>

      {/* ================= TESTIMONIALS ================= */}
      <section className="py-24 px-6 bg-page">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-ink">
              Real Stories from <span className="text-gradient-gold">Real Sellers</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-wash border border-line rounded-2xl p-7 flex flex-col"
              >
                <Quote size={22} className="text-accent mb-4" />
                <p className="text-sm text-muted mb-6 flex-1">{t.quote}</p>
                <div>
                  <p className="font-display font-semibold text-ink text-sm">{t.name}</p>
                  <p className="text-xs text-muted">{t.meta}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= GLOBAL MARKET ================= */}
      <GlobalMarketMap />

      {/* ================= LOCATIONS ================= */}
      <section className="py-24 px-6 bg-wash">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-ink">
              We proudly serve sellers <span className="text-gradient-gold">across India</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div>
              <h3 className="flex items-center gap-2 font-display font-semibold text-ink mb-4">
                <MapPin size={18} className="text-accent" /> Major Cities We Serve
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                {cities.map((c) => (
                  <div key={c} className="bg-card border border-line rounded-xl px-4 py-3 text-sm text-ink flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" /> {c}
                  </div>
                ))}
              </div>
              <div className="bg-brand-dark text-white rounded-2xl p-6">
                <h4 className="flex items-center gap-2 font-display font-semibold mb-2">
                  <Globe size={18} className="text-accent" /> Complete Pan-India Coverage
                </h4>
                <p className="text-white/70 text-sm">
                  Marketplace seller services available across all states and union territories of India.
                </p>
              </div>
            </div>

            <div>
              <h3 className="flex items-center gap-2 font-display font-semibold text-ink mb-4">
                <Building2 size={18} className="text-accent" /> Who We Serve
              </h3>
              <p className="text-muted text-sm mb-4">Specialized services for your business type</p>
              <div className="space-y-4">
                {whoWeServe.map((w) => (
                  <div key={w.title} className="bg-card border border-line rounded-xl p-5 flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-brand-gold/10 flex items-center justify-center shrink-0">
                      <w.icon size={18} className="text-accent" />
                    </div>
                    <div>
                      <h4 className="font-display font-semibold text-ink mb-1">{w.title}</h4>
                      <p className="text-sm text-muted">{w.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section className="py-24 px-6 bg-page">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-ink">
              Frequently Asked <span className="text-gradient-gold">Questions</span>
            </h2>
            <p className="text-muted mt-3">Quick answers before you book your free consultation</p>
          </div>

          <div className="space-y-3">
            {faqs.map((f, i) => {
              const open = openFaq === i;
              return (
                <div key={f.q} className="bg-wash border border-line rounded-xl overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(open ? null : i)}
                    className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="font-display font-semibold text-ink text-sm">{f.q}</span>
                    <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.25 }}>
                      <ChevronDown size={18} className="text-accent shrink-0" />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-4 text-sm text-muted">{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= CONTACT ================= */}
      <section className="py-24 px-6 bg-wash">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-ink">
              Contact <span className="text-gradient-gold">Information</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-card border border-line rounded-2xl p-8 shadow-sm">
              <h3 className="font-display font-bold text-ink mb-6">Company Details</h3>
              <div className="space-y-5">
                <div className="flex items-start gap-3">
                  <Phone size={18} className="text-accent mt-0.5" />
                  <div>
                    <p className="text-xs text-muted">Phone</p>
                    <p className="text-ink font-medium">+91-9828160900</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail size={18} className="text-accent mt-0.5" />
                  <div>
                    <p className="text-xs text-muted">Email</p>
                    <p className="text-ink font-medium">mydigitalsetups@gmail.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Globe size={18} className="text-accent mt-0.5" />
                  <div>
                    <p className="text-xs text-muted">Website</p>
                    <p className="text-ink font-medium">www.mydigitalsetups.in</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin size={18} className="text-accent mt-0.5" />
                  <div>
                    <p className="text-xs text-muted">Coverage</p>
                    <p className="text-ink font-medium">Pan-India Service Coverage</p>
                  </div>
                </div>
              </div>
              <a
                href="https://wa.me/919828160900"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 flex items-center justify-center gap-2 bg-green-500 text-brand-dark py-3 rounded-xl font-semibold hover:bg-green-400 transition-colors"
              >
                <MessageCircle size={18} /> Chat with us on WhatsApp
              </a>
            </div>

            <div className="hero-gradient rounded-2xl p-8">
              <h3 className="font-display text-2xl font-bold text-white mb-3">Ready to Grow?</h3>
              <p className="text-white/70 text-sm mb-5">
                Let's scale your brand across every major marketplace in India. Get dedicated
                support and proven strategies for growth.
              </p>
              <ul className="space-y-2 text-sm text-white/80 mb-6">
                <li>• Amazon Account Management</li>
                <li>• Flipkart &amp; Meesho Seller Services</li>
                <li>• Product Listing Optimization</li>
                <li>• Brand Store Setup</li>
                <li>• Ad Campaign Management</li>
              </ul>
              <Link href="/contact-us" className="block text-center bg-card text-ink py-3 rounded-xl font-semibold hover:bg-brand-gold transition-colors mb-3">
                Start Your Journey
              </Link>
              <a
                href="mailto:mydigitalsetups@gmail.com"
                className="flex items-center justify-center gap-2 border border-white/30 text-white py-3 rounded-xl font-semibold hover:bg-white/10 transition-colors"
              >
                <Send size={16} /> Send Email
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
