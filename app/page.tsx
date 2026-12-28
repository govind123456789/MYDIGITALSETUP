"use client";

import { useState, useEffect } from "react";
import { motion, useMotionValue, useTransform, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  TrendingUp, Headphones, MapPin, Globe, Target, BarChart3, ShieldCheck,
  ClipboardList, Store, FileText, Star, UserPlus, ListChecks, Crown,
  Package, Flame, Building2, Truck, Phone, Mail, MessageCircle, Send,
  Rocket, Users, Quote, ChevronDown, Award, CheckCircle2,
} from "lucide-react";
import MarketplaceMarquee from "@/components/MarketplaceMarquee";
import GlobalMarketMap from "@/components/GlobalMarketMap";

/* ---------- DATA ---------- */

// Fixed (not Math.random) positions so server + client render identically — avoids hydration flicker.
const heroParticles = [
  { left: 6, top: 22, size: 3, duration: 6.5, delay: 0 },
  { left: 16, top: 68, size: 2, duration: 8, delay: 1.1 },
  { left: 27, top: 38, size: 2.5, duration: 7.2, delay: 0.4 },
  { left: 38, top: 78, size: 2, duration: 9, delay: 2.3 },
  { left: 49, top: 18, size: 3, duration: 6.8, delay: 1.6 },
  { left: 61, top: 58, size: 2, duration: 7.6, delay: 0.8 },
  { left: 72, top: 30, size: 2.5, duration: 8.4, delay: 2.6 },
  { left: 83, top: 64, size: 2, duration: 6.2, delay: 0.3 },
  { left: 92, top: 34, size: 3, duration: 9.2, delay: 1.3 },
  { left: 11, top: 48, size: 2, duration: 7.4, delay: 2.9 },
];

const heroLine1 = "Scale Your Business on".split(" ");

const wordVariants = {
  hidden: { opacity: 0, y: 28, filter: "blur(10px)" },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { delay: 0.25 + i * 0.09, duration: 0.65, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

const growthSteps = [
  { num: "01", title: "Consult", desc: "Free strategy call to map your growth plan" },
  { num: "02", title: "Grow", desc: "Onboarding, listings & campaigns go live" },
  { num: "03", title: "Succeed", desc: "Scale with data-driven optimization" },
];

const growthHighlights = [
  "Free strategy call — no obligation",
  "Dedicated account manager",
  "Weekly transparent reporting",
];

const trustBar = [
  { icon: MapPin, label: "Pan-India Service" },
  { icon: Award, label: "3+ Years Experience" },
  { icon: ListChecks, label: "20+ Services" },
  { icon: Headphones, label: "Dedicated Manager" },
];

const usp = [
  { icon: TrendingUp, title: "Proven ROI", desc: "Direct sales boost through optimized listings" },
  { icon: Headphones, title: "Expert Support", desc: "Dedicated account managers for your success" },
  { icon: MapPin, title: "India Focused", desc: "Deep understanding of every Indian marketplace" },
  { icon: Globe, title: "Pan India", desc: "Serving sellers across all major cities" },
];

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

const serviceCategories = [
  {
    icon: Store,
    name: "Amazon Seller Services",
    tagline: "Grow your brand on India's largest marketplace",
    services: [
      { icon: ShieldCheck, title: "Amazon Brand Registry", price: "₹2,250", desc: "Trademark-backed brand protection and enhanced visibility." },
      { icon: Store, title: "Brand Store Setup", price: "₹5,250", desc: "A professional storefront that boosts customer trust." },
      { icon: FileText, title: "A+ Listing (10 Listings)", price: "₹4,500", desc: "Keyword-rich A+ Content for better conversions and SEO." },
      { icon: Star, title: "Product Ratings (10)", price: "₹2,250", desc: "Genuine reviews that improve sales performance." },
    ],
  },
  {
    icon: Package,
    name: "Flipkart Seller Services",
    tagline: "Expand your reach on Flipkart",
    services: [
      { icon: UserPlus, title: "Account Creation", price: "₹2,250", desc: "Professional setup with GST, PAN & compliance checks." },
      { icon: ListChecks, title: "Product Listing", price: "₹2,250", desc: "50 SEO-optimized products with keyword mapping." },
      { icon: Crown, title: "Monthly Handling", price: "₹4,500", desc: "Complete account management & support." },
    ],
  },
  {
    icon: Package,
    name: "Meesho & Myntra Services",
    tagline: "Scale across social-commerce and fashion marketplaces",
    services: [
      { icon: UserPlus, title: "Seller Onboarding", price: "₹2,250", desc: "Registration and catalogue setup, done for you." },
      { icon: ListChecks, title: "Catalogue Management", price: "₹3,000", desc: "Ongoing listing updates and pricing optimization." },
      { icon: Headphones, title: "Dedicated Support", price: "₹4,500", desc: "A named account manager for day-to-day operations." },
    ],
  },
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
    price: "₹15999",
    note: "Best for consistent growth",
    features: ["Everything from 1-Month Plan", "Advanced keyword optimization", "Only for 3 Platfrom (Amazon, Meesho, Flipkart)", "Inventory management", "Ad campaign setup", "Account health monitoring"],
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
  // Mouse-driven parallax for the ambient orbs — subtle, desktop only in practice
  // since nothing moves until the pointer does.
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const orbAX = useTransform(mouseX, [-0.5, 0.5], [-24, 24]);
  const orbAY = useTransform(mouseY, [-0.5, 0.5], [-18, 18]);
  const orbBX = useTransform(mouseX, [-0.5, 0.5], [18, -18]);
  const orbBY = useTransform(mouseY, [-0.5, 0.5], [14, -14]);

  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const [activeStep, setActiveStep] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setActiveStep((s) => (s + 1) % growthSteps.length), 2200);
    return () => clearInterval(id);
  }, []);

  function handleHeroMouseMove(e: React.MouseEvent<HTMLElement>) {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - left) / width - 0.5);
    mouseY.set((e.clientY - top) / height - 0.5);
  }

  return (
    <>
      {/* ================= HERO (light) ================= */}
      <section
        onMouseMove={handleHeroMouseMove}
        className="relative bg-brand-darker px-6 pt-32 pb-24 overflow-hidden"
      >
        {/* ---------- Subtle light-theme background layer ---------- */}
        <div className="absolute inset-0 -z-0 overflow-hidden pointer-events-none">
          <motion.svg
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            transition={{ duration: 1.8, ease: "easeOut" }}
            className="absolute inset-0 w-full h-full"
          >
            <defs>
              <pattern id="heroGrid" width="56" height="56" patternUnits="userSpaceOnUse">
                <path d="M 56 0 L 0 0 0 56" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#heroGrid)" />
          </motion.svg>

          {/* signature element: a growth curve drawing itself, tracing the headline's promise */}
          <svg
            viewBox="0 0 800 300"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full opacity-60"
          >
            <defs>
              <linearGradient id="growthLine" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.05" />
                <stop offset="100%" stopColor="#D4AF37" stopOpacity="0.7" />
              </linearGradient>
            </defs>
            <motion.path
              d="M0,262 C120,256 160,204 226,192 C302,178 322,122 402,112 C482,100 522,62 602,50 C682,40 722,28 800,18"
              fill="none"
              stroke="url(#growthLine)"
              strokeWidth="2"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 2.4, ease: [0.16, 1, 0.3, 1], delay: 0.6 }}
            />
          </svg>

          {/* ambient gold orbs, drift + follow the pointer slightly */}
          <motion.div
            style={{ x: orbAX, y: orbAY }}
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute w-[28rem] h-[28rem] rounded-full bg-brand-gold/10 blur-[110px] top-[-12%] left-[-8%]"
          />
          <motion.div
            style={{ x: orbBX, y: orbBY }}
            animate={{ scale: [1, 1.12, 1] }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute w-[24rem] h-[24rem] rounded-full bg-brand-goldLight/20 blur-[100px] bottom-[-10%] right-[-6%]"
          />

          {/* floating particles */}
          {heroParticles.map((p, i) => (
            <motion.span
              key={i}
              style={{ left: `${p.left}%`, top: `${p.top}%`, width: p.size, height: p.size }}
              className="absolute rounded-full bg-brand-gold/60"
              animate={{ y: [0, -18, 0], opacity: [0.1, 0.5, 0.1] }}
              transition={{ duration: p.duration, repeat: Infinity, ease: "easeInOut", delay: p.delay }}
            />
          ))}
        </div>

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
            {/* ---------- Left: copy + CTAs ---------- */}
            <div className="lg:col-span-7 text-center lg:text-left">
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 border border-white/10 bg-white/5 rounded-full px-4 py-1.5 text-sm text-white mb-8"
              >
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                E-Commerce Growth Services Across India
              </motion.div>

              <h1 className="font-display text-4xl md:text-6xl font-bold leading-tight text-white mb-6">
                <span className="block">
                  {heroLine1.map((word, i) => (
                    <motion.span
                      key={word + i}
                      custom={i}
                      variants={wordVariants}
                      initial="hidden"
                      animate="visible"
                      className="inline-block mr-[0.28em] will-change-transform"
                    >
                      {word}
                    </motion.span>
                  ))}
                </span>
                <motion.span
                  initial={{ opacity: 0, y: 26, filter: "blur(10px)", backgroundPosition: "0% 50%" }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    filter: "blur(0px)",
                    backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                  }}
                  transition={{
                    opacity: { delay: 0.25 + heroLine1.length * 0.09 + 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] },
                    y: { delay: 0.25 + heroLine1.length * 0.09 + 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] },
                    filter: { delay: 0.25 + heroLine1.length * 0.09 + 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] },
                    backgroundPosition: {
                      delay: 0.25 + heroLine1.length * 0.09 + 0.9,
                      duration: 6,
                      repeat: Infinity,
                      ease: "linear",
                    },
                  }}
                  style={{ backgroundSize: "200% 100%" }}
                  className="block text-gradient-gold"
                >
                  Every Marketplace
                </motion.span>
              </h1>

              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }} className="text-gray-400 text-lg max-w-xl mx-auto lg:mx-0 mb-8">
                One partner. Complete growth. We help Indian sellers and D2C brands launch and scale
                across Amazon, Flipkart, Meesho, Myntra and more — with ROI-driven strategies,
                SEO-optimized listings, and end-to-end account management.
              </motion.p>

              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.25 }} className="flex justify-center lg:justify-start gap-4 flex-wrap mb-10">
                <Link
                  href="/contact-us"
                  className="group relative overflow-hidden bg-white text-brand-dark px-7 py-3.5 rounded-full font-semibold hover:bg-brand-gold transition-colors inline-flex items-center gap-2"
                >
                  <span className="relative">Get Free Consultation →</span>
                </Link>
                <a
                  href="https://wa.me/919828160900?text=Hi%20My%20Digital%20Setups!%20I'm%20interested%20in%20growing%20my%20business%20across%20marketplaces."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-white/20 text-white px-7 py-3.5 rounded-full font-semibold hover:bg-white/10 transition-colors inline-flex items-center gap-2"
                >
                  <MessageCircle size={18} className="text-green-500" /> WhatsApp Us Now
                </a>
              </motion.div>

              {/* trust bar */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.35 }}
                className="flex flex-wrap items-center justify-center lg:justify-start gap-x-8 gap-y-3 text-gray-400 text-sm"
              >
                {trustBar.map((t) => (
                  <span key={t.label} className="inline-flex items-center gap-2">
                    <t.icon size={16} className="text-brand-gold" /> {t.label}
                  </span>
                ))}
              </motion.div>
            </div>

            {/* ---------- Right: live growth architecture panel ---------- */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <div className="bg-white border border-gray-100 rounded-2xl shadow-xl shadow-brand-gold/5 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-display font-semibold text-brand-dark text-sm">Live growth architecture</h3>
                  <span className="inline-flex items-center gap-1.5 bg-green-50 text-green-600 text-[11px] font-semibold px-2.5 py-1 rounded-full">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" /> Strategy online
                  </span>
                </div>

                <div className="space-y-1 mb-6">
                  {growthSteps.map((s, i) => {
                    const active = i === activeStep;
                    return (
                      <div
                        key={s.num}
                        className={`flex items-center gap-4 rounded-xl px-3 py-3 transition-colors duration-500 ${
                          active ? "bg-brand-gold/10" : ""
                        }`}
                      >
                        <div
                          className={`w-9 h-9 shrink-0 rounded-full flex items-center justify-center font-display font-bold text-xs transition-colors duration-500 ${
                            active ? "bg-brand-dark text-brand-gold" : "bg-gray-100 text-gray-400"
                          }`}
                        >
                          {s.num}
                        </div>
                        <div>
                          <p className={`font-display font-semibold text-sm transition-colors duration-500 ${active ? "text-brand-dark" : "text-gray-400"}`}>
                            {s.title}
                          </p>
                          <p className="text-xs text-gray-400">{s.desc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="border-t border-gray-100 pt-5 space-y-3 mb-6">
                  {growthHighlights.map((h) => (
                    <div key={h} className="flex items-center gap-2 text-sm text-gray-600">
                      <CheckCircle2 size={16} className="text-brand-gold shrink-0" /> {h}
                    </div>
                  ))}
                </div>

                <a
                  href="tel:+919828160900"
                  className="flex items-center justify-between gap-3 bg-brand-dark text-white rounded-xl px-5 py-4 hover:bg-brand-gold hover:text-brand-dark transition-colors"
                >
                  <span className="text-sm font-semibold">Talk to an expert</span>
                  <span className="inline-flex items-center gap-2 font-display font-bold text-sm">
                    <Phone size={16} /> +91 9828160900
                  </span>
                </a>
              </div>
            </motion.div>
          </div>

          {/* USP cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mt-16">
            {usp.map((u, i) => (
              <motion.div
                key={u.title}
                initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -6, borderColor: "rgba(212,175,55,0.5)" }}
                className="bg-white/5 border border-white/10 rounded-2xl p-6"
              >
                <motion.div
                  animate={{ y: [0, -4, 0] }}
                  transition={{ duration: 3 + i * 0.4, repeat: Infinity, ease: "easeInOut" }}
                >
                  <u.icon className="mx-auto lg:mx-0 mb-3 text-brand-gold" size={26} />
                </motion.div>
                <h3 className="font-display font-semibold text-white text-sm mb-1 text-center lg:text-left">{u.title}</h3>
                <p className="text-gray-400 text-xs text-center lg:text-left">{u.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <MarketplaceMarquee />

      {/* ================= WHO WE HELP ================= */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <span className="inline-block bg-brand-gold/10 text-brand-dark text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
              Who We Help
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-brand-dark mb-3">
              Which <span className="text-gradient-gold">Business Are You?</span>
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto">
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
                className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm flex flex-col"
              >
                <div className="w-11 h-11 rounded-xl bg-brand-gold/10 flex items-center justify-center mb-4">
                  <w.icon size={20} className="text-brand-gold" />
                </div>
                <h3 className="font-display font-semibold text-brand-dark mb-2">{w.title}</h3>
                <p className="text-sm text-gray-500 mb-4 flex-1">{w.desc}</p>
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {w.tags.map((tag) => (
                    <span key={tag} className="bg-brand-gold/10 text-brand-dark text-[11px] font-medium px-2.5 py-1 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
                <Link href="/contact-us" className="text-brand-gold text-sm font-semibold hover:underline mt-auto">
                  {w.cta}
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= BY THE NUMBERS ================= */}
      <section className="py-20 px-6 bg-gray-50 border-y border-gray-100">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="inline-block bg-white border border-gray-200 text-brand-dark text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
              By The Numbers
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-brand-dark">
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
                className="text-center bg-white border border-gray-100 rounded-2xl py-8 px-4 shadow-sm"
              >
                <p className="font-display text-3xl md:text-4xl font-bold text-brand-gold mb-1">{s.value}</p>
                <p className="text-gray-500 text-sm">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= WHY CHOOSE US ================= */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <span className="inline-block bg-brand-gold/10 text-brand-dark text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
              Why Choose Us
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-brand-dark mb-3">
              Why Choose <span className="text-gradient-gold">My Digital Setups?</span>
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto">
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
                className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm"
              >
                <div className="w-11 h-11 rounded-xl bg-brand-gold/10 flex items-center justify-center mb-4">
                  <w.icon size={20} className="text-brand-gold" />
                </div>
                <h3 className="font-display font-semibold text-brand-dark mb-2">{w.title}</h3>
                <p className="text-sm text-gray-500">{w.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= SERVICES BY PLATFORM ================= */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="inline-block bg-white border border-gray-200 text-brand-dark text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
              Our Services
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-brand-dark">
              Comprehensive solutions for <span className="text-gradient-gold">every marketplace</span>
            </h2>
          </div>

          <div className="space-y-16">
            {serviceCategories.map((cat) => (
              <div key={cat.name}>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-11 h-11 rounded-xl bg-brand-gold/10 flex items-center justify-center">
                    <cat.icon size={20} className="text-brand-gold" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg text-brand-dark">{cat.name}</h3>
                    <p className="text-sm text-gray-500">{cat.tagline}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {cat.services.map((s) => (
                    <motion.div
                      key={s.title}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm flex flex-col"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="w-10 h-10 rounded-lg bg-brand-gold/10 flex items-center justify-center">
                          <s.icon size={18} className="text-brand-gold" />
                        </div>
                      </div>
                      <h4 className="font-display font-semibold text-brand-dark mb-1.5">{s.title}</h4>
                      <p className="text-sm text-gray-500 mb-4 flex-1">{s.desc}</p>
                      <Link href="/pricing" className="text-brand-gold text-sm font-semibold hover:underline inline-flex items-center gap-1">
                        Get Service →
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= COMPLIANCE + FREE HEALTH SCORE ================= */}
      <section className="px-6 pb-24 bg-gray-50">
        <p className="max-w-6xl mx-auto -mt-8 mb-12 text-center text-gray-600">
          Need FSSAI, BIS, EPR or pack label help?{" "}
          <Link href="/services/compliance" className="font-semibold text-brand-dark underline decoration-brand-gold underline-offset-4">
            See compliance services
          </Link>
        </p>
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
      <section className="py-24 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <span className="inline-block bg-brand-gold/10 text-brand-dark text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
              Quick Start Process
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-brand-dark">
              Get Started in <span className="text-gradient-gold">24 Hours</span>
            </h2>
            <p className="text-gray-500 mt-3">Simple process to begin your marketplace success journey</p>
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
                <div className="w-12 h-12 rounded-full bg-brand-dark text-brand-gold font-display font-bold flex items-center justify-center mx-auto mb-4">
                  {s.num}
                </div>
                <h3 className="font-display font-semibold text-brand-dark mb-2">{s.title}</h3>
                <p className="text-sm text-gray-500">{s.desc}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="hero-gradient rounded-2xl p-10 text-center"
          >
            <span className="inline-flex items-center gap-1.5 text-brand-gold text-xs font-semibold uppercase tracking-widest mb-4">
              Fast Track Your Success
            </span>
            <h3 className="font-display text-2xl md:text-3xl font-bold text-white mb-3">
              Our proven process ensures you start seeing results from day one
            </h3>
            <p className="text-white/70 mb-6 max-w-lg mx-auto">
              With dedicated support and expert guidance, your marketplace journey begins immediately.
            </p>
            <Link href="/contact-us" className="inline-block bg-white text-brand-dark px-7 py-3.5 rounded-full font-semibold hover:bg-brand-gold transition-colors">
              Start Your Journey →
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ================= PRICING ================= */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <span className="inline-block bg-white border border-gray-200 text-brand-dark text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
              Pricing
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-brand-dark">
              E-Commerce <span className="text-gradient-gold">Growth Plans</span>
            </h2>
            <p className="text-gray-500 mt-3">Choose the perfect plan for your business growth</p>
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
                    : "bg-white border border-gray-100 shadow-sm text-brand-dark"
                }`}
              >
                {p.tag && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-brand-gold text-brand-dark text-xs font-bold px-3 py-1 rounded-full">
                    {p.tag}
                  </span>
                )}
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 ${p.highlight ? "bg-white/10" : "bg-brand-gold/10"}`}>
                  <p.icon size={20} className="text-brand-gold" />
                </div>
                <h3 className="font-display font-bold text-lg mb-1">{p.name}</h3>
                <p className="font-display text-3xl font-bold mb-1">{p.price}</p>
                <p className={`text-sm mb-6 ${p.highlight ? "text-white/60" : "text-gray-500"}`}>{p.note}</p>
                <ul className="space-y-2.5 mb-6">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm">
                      <ShieldCheck size={16} className="text-brand-gold mt-0.5 shrink-0" />
                      <span className={p.highlight ? "text-white/80" : "text-gray-600"}>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact-us"
                  className={`block text-center py-3 rounded-xl font-semibold transition-colors ${
                    p.highlight ? "bg-white text-brand-dark hover:bg-brand-gold" : "bg-brand-dark text-white hover:bg-brand-gold hover:text-brand-dark"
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
      <section className="px-6 py-24 bg-gray-50">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 rounded-2xl overflow-hidden shadow-xl">
          <div className="bg-brand-dark text-white p-8">
            <span className="inline-flex items-center gap-1.5 text-brand-gold text-xs font-semibold uppercase tracking-widest mb-4">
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
          <div className="bg-gradient-to-br from-brand-dark to-[#3a2e0c] text-white p-8">
            <span className="inline-flex items-center gap-1.5 text-brand-gold text-xs font-semibold uppercase tracking-widest mb-4">
              <Star size={14} /> Special Offer
            </span>
            <h3 className="font-display text-2xl font-bold mb-3">Get 3 Months Premium at just</h3>
            <p className="text-4xl font-display font-bold text-brand-gold mb-3">₹33,750!</p>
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
      <section className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <span className="inline-block bg-brand-gold/10 text-brand-dark text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
              Client Results
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-brand-dark">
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
                className="bg-gray-50 border border-gray-100 rounded-2xl p-7 flex flex-col"
              >
                <Quote size={22} className="text-brand-gold mb-4" />
                <p className="text-sm text-gray-600 mb-6 flex-1">{t.quote}</p>
                <div>
                  <p className="font-display font-semibold text-brand-dark text-sm">{t.name}</p>
                  <p className="text-xs text-gray-400">{t.meta}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= GLOBAL MARKET ================= */}
      <GlobalMarketMap />

      {/* ================= LOCATIONS ================= */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <span className="inline-block bg-white border border-gray-200 text-brand-dark text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
              Service Locations
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-brand-dark">
              We proudly serve sellers <span className="text-gradient-gold">across India</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div>
              <h3 className="flex items-center gap-2 font-display font-semibold text-brand-dark mb-4">
                <MapPin size={18} className="text-brand-gold" /> Major Cities We Serve
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                {cities.map((c) => (
                  <div key={c} className="bg-white border border-gray-100 rounded-xl px-4 py-3 text-sm text-gray-700 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" /> {c}
                  </div>
                ))}
              </div>
              <div className="bg-brand-dark text-white rounded-2xl p-6">
                <h4 className="flex items-center gap-2 font-display font-semibold mb-2">
                  <Globe size={18} className="text-brand-gold" /> Complete Pan-India Coverage
                </h4>
                <p className="text-white/70 text-sm">
                  Marketplace seller services available across all states and union territories of India.
                </p>
              </div>
            </div>

            <div>
              <h3 className="flex items-center gap-2 font-display font-semibold text-brand-dark mb-4">
                <Building2 size={18} className="text-brand-gold" /> Who We Serve
              </h3>
              <p className="text-gray-500 text-sm mb-4">Specialized services for your business type</p>
              <div className="space-y-4">
                {whoWeServe.map((w) => (
                  <div key={w.title} className="bg-white border border-gray-100 rounded-xl p-5 flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-brand-gold/10 flex items-center justify-center shrink-0">
                      <w.icon size={18} className="text-brand-gold" />
                    </div>
                    <div>
                      <h4 className="font-display font-semibold text-brand-dark mb-1">{w.title}</h4>
                      <p className="text-sm text-gray-500">{w.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-14">
            <span className="inline-block bg-brand-gold/10 text-brand-dark text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
              FAQ
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-brand-dark">
              Frequently Asked <span className="text-gradient-gold">Questions</span>
            </h2>
            <p className="text-gray-500 mt-3">Quick answers before you book your free consultation</p>
          </div>

          <div className="space-y-3">
            {faqs.map((f, i) => {
              const open = openFaq === i;
              return (
                <div key={f.q} className="bg-gray-50 border border-gray-100 rounded-xl overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(open ? null : i)}
                    className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="font-display font-semibold text-brand-dark text-sm">{f.q}</span>
                    <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.25 }}>
                      <ChevronDown size={18} className="text-brand-gold shrink-0" />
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
                        <p className="px-5 pb-4 text-sm text-gray-500">{f.a}</p>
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
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <span className="inline-block bg-white border border-gray-200 text-brand-dark text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
              Contact
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-brand-dark">
              Contact <span className="text-gradient-gold">Information</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white border border-gray-100 rounded-2xl p-8 shadow-sm">
              <h3 className="font-display font-bold text-brand-dark mb-6">Company Details</h3>
              <div className="space-y-5">
                <div className="flex items-start gap-3">
                  <Phone size={18} className="text-brand-gold mt-0.5" />
                  <div>
                    <p className="text-xs text-gray-400">Phone</p>
                    <p className="text-brand-dark font-medium">+91-9828160900</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail size={18} className="text-brand-gold mt-0.5" />
                  <div>
                    <p className="text-xs text-gray-400">Email</p>
                    <p className="text-brand-dark font-medium">mydigitalsetups@gmail.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Globe size={18} className="text-brand-gold mt-0.5" />
                  <div>
                    <p className="text-xs text-gray-400">Website</p>
                    <p className="text-brand-dark font-medium">www.mydigitalsetups.in</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin size={18} className="text-brand-gold mt-0.5" />
                  <div>
                    <p className="text-xs text-gray-400">Coverage</p>
                    <p className="text-brand-dark font-medium">Pan-India Service Coverage</p>
                  </div>
                </div>
              </div>
              <a
                href="https://wa.me/919828160900"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 flex items-center justify-center gap-2 bg-green-500 text-white py-3 rounded-xl font-semibold hover:bg-green-600 transition-colors"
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
              <Link href="/contact-us" className="block text-center bg-white text-brand-dark py-3 rounded-xl font-semibold hover:bg-brand-gold transition-colors mb-3">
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
