"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import {
  ArrowLeft, ChevronRight, Globe2, Store, TrendingUp, Truck,
  BadgeCheck, MapPin, CheckCircle2, Star, FileText, IndianRupee, Zap,
} from "lucide-react";
import StatCounter from "@/components/StatCounter";

/* ---------- DATA ---------- */

const floatIcons = [
  { Icon: Store, left: 8, top: 20, size: 22, duration: 7, delay: 0 },
  { Icon: Truck, left: 90, top: 26, size: 22, duration: 7.6, delay: 0.5 },
  { Icon: BadgeCheck, left: 12, top: 72, size: 20, duration: 8.2, delay: 1 },
  { Icon: MapPin, left: 88, top: 68, size: 22, duration: 6.6, delay: 0.3 },
  { Icon: IndianRupee, left: 50, top: 10, size: 18, duration: 7.8, delay: 1.4 },
];

const heroLine1 = "Sell Across India's Retail Network on".split(" ");

const wordVariants = {
  hidden: { opacity: 0, y: 26, filter: "blur(9px)" },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { delay: 0.2 + i * 0.09, duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

const stats = [
  { value: 26, suffix: "Cr+", label: "JioMart registered customers" },
  { value: 4, suffix: "K+", label: "Cities & towns covered" },
  { value: 97, suffix: "%", label: "Catalogue approved on first submit" },
  { value: 3, suffix: "x", label: "Avg. reach via Reliance Retail network" },
];

const whyJioMart = [
  { icon: Store, title: "Seller Account & Catalogue Setup", desc: "GST-linked seller registration and category-mapped catalogue upload across grocery, fashion & electronics." },
  { icon: FileText, title: "Compliance & Documentation", desc: "GST, FSSAI (for grocery) and category-specific documentation handled so listings never get delayed." },
  { icon: MapPin, title: "Hyperlocal Fulfilment Mapping", desc: "We map your inventory to the right fulfilment model, leveraging Reliance's pan-India retail network." },
  { icon: BadgeCheck, title: "JioMart Partner Qualification", desc: "Packaging, dispatch time and quality benchmarks optimized to help you qualify as a preferred partner." },
  { icon: TrendingUp, title: "Festive Sale Planning", desc: "Inventory, pricing and visibility planned ahead of Republic Day, Independence Day and festive sales." },
  { icon: IndianRupee, title: "Dedicated Account Manager", desc: "One point of contact tracking account health, order flow and payout reconciliation every month." },
];

const processSteps = [
  { num: 1, title: "Share business & catalogue details", desc: "GST, brand documents and your product catalogue — we identify the right categories and fulfilment model." },
  { num: 2, title: "We set up your seller account", desc: "JioMart Partner registration, category approvals and bank account linking, handled end-to-end for you." },
  { num: 3, title: "Catalogue goes live, optimized", desc: "Titles, images and specifications structured for JioMart's search and hyperlocal discovery." },
  { num: 4, title: "You start receiving orders", desc: "Go live with a dedicated manager tracking account health, order flow and sale-event readiness." },
];

const faqs = [
  { q: "What categories can I sell in on JioMart?", a: "JioMart spans grocery, fresh produce, fashion, electronics and home essentials. We help you identify the right category and documentation for your product line." },
  { q: "Do I need a physical store to sell on JioMart?", a: "No. While JioMart connects to Reliance's retail network, independent sellers can onboard directly with a standard seller account — we handle the registration for you." },
  { q: "How is fulfilment handled on JioMart?", a: "Depending on your category, fulfilment can be self-shipped or routed through JioMart's hyperlocal network. We assess your inventory and location to recommend the best-fit model." },
];

/* ---------- 3D MOCKUP CARD ---------- */

function JioMartMockup() {
  const ref = useRef<HTMLDivElement>(null);
  const mvX = useMotionValue(0);
  const mvY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mvY, [-0.5, 0.5], [12, -12]), { stiffness: 120, damping: 14 });
  const rotateY = useSpring(useTransform(mvX, [-0.5, 0.5], [-14, 14]), { stiffness: 120, damping: 14 });

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    mvX.set((e.clientX - rect.left) / rect.width - 0.5);
    mvY.set((e.clientY - rect.top) / rect.height - 0.5);
  }
  function handleLeave() {
    mvX.set(0);
    mvY.set(0);
  }

  const markets = ["Grocery", "Fashion", "Electronics", "PAN India"];

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ perspective: 1200 }}
      className="relative w-full max-w-[280px] mx-auto"
    >
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="relative rounded-[2rem] border border-white/15 bg-[#15171c]/80 backdrop-blur-sm shadow-2xl p-4"
      >
        {/* screen header */}
        <div style={{ transform: "translateZ(30px)" }} className="flex items-center justify-between mb-4">
          <span className="w-2.5 h-2.5 rounded-full bg-[#0A4DA2]" />
          <span className="text-[11px] font-semibold text-white/70 tracking-wide">Partner Dashboard</span>
          <span className="w-2.5 h-2.5 rounded-full bg-[#FF6B00]" />
        </div>

        {/* marketplace pills */}
        <div style={{ transform: "translateZ(46px)" }} className="flex flex-wrap gap-1.5 mb-3">
          {markets.map((m) => (
            <span
              key={m}
              className="text-[10px] font-semibold text-[#8FB1FF] bg-[#0A4DA2]/15 border border-[#0A4DA2]/30 rounded-full px-2.5 py-1"
            >
              {m}
            </span>
          ))}
        </div>

        {/* order cards */}
        {[
          { icon: BadgeCheck, label: "Order · Verified", sub: "Packed · dispatched" },
          { icon: Truck, label: "Hyperlocal · Delivery", sub: "Out for delivery" },
        ].map((o, i) => (
          <div
            key={o.label}
            style={{ transform: `translateZ(${38 - i * 6}px)` }}
            className="flex items-center gap-3 bg-white/[0.06] border border-white/10 rounded-xl px-3 py-2.5 mb-2.5"
          >
            <div className="w-8 h-8 rounded-lg bg-[#FF6B00]/15 flex items-center justify-center shrink-0">
              <o.icon size={15} className="text-[#FF6B00]" />
            </div>
            <div className="text-left">
              <p className="text-[11px] font-semibold text-white">{o.label}</p>
              <p className="text-[10px] text-white/50">{o.sub}</p>
            </div>
          </div>
        ))}

        {/* sale readiness bar */}
        <div style={{ transform: "translateZ(34px)" }} className="bg-white/[0.06] border border-white/10 rounded-xl px-3 py-2.5">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[10px] text-white/60">Festive sale readiness</span>
            <span className="text-[10px] text-[#FF6B00] font-semibold">Live</span>
          </div>
          <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-[#0A4DA2] to-[#FF6B00]"
              initial={{ width: "0%" }}
              animate={{ width: "84%" }}
              transition={{ duration: 1.4, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>
        </div>

        {/* floating badge */}
        <motion.div
          style={{ transform: "translateZ(70px)" }}
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -right-4 -top-4 w-11 h-11 rounded-full bg-gradient-to-br from-[#0A4DA2] to-[#FF6B00] flex items-center justify-center shadow-lg"
        >
          <Store size={18} className="text-white" />
        </motion.div>
      </motion.div>

      <motion.div
        animate={{ scaleX: [1, 0.85, 1], opacity: [0.35, 0.2, 0.35] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="w-40 h-6 mx-auto mt-4 rounded-full bg-black/50 blur-xl"
      />
    </div>
  );
}

/* ---------- PAGE ---------- */

export default function JioMartPage() {
  return (
    <>
      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden px-6 pt-32 pb-28 bg-[#15171c]">
        <div className="absolute inset-0 -z-0 overflow-hidden pointer-events-none">
          <motion.div
            animate={{ scale: [1, 1.1, 1], opacity: [0.25, 0.4, 0.25] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute w-[30rem] h-[30rem] rounded-full bg-[#0A4DA2]/20 blur-[120px] top-[-10%] left-[-10%]"
          />
          <motion.div
            animate={{ scale: [1, 1.15, 1], opacity: [0.2, 0.35, 0.2] }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute w-[26rem] h-[26rem] rounded-full bg-[#FF6B00]/15 blur-[110px] bottom-[-15%] right-[-8%]"
          />

          {/* signature: storefront with hyperlocal signal rings */}
          <motion.svg
            viewBox="0 0 400 420"
            className="absolute w-[26rem] h-[28rem] right-[-3rem] bottom-[-2rem] drop-shadow-2xl"
            initial={{ rotate: -3 }}
            animate={{ rotate: [-3, 1, -3], y: [0, -10, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          >
            <defs>
              <radialGradient id="jiomartShine" cx="35%" cy="30%" r="75%">
                <stop offset="0%" stopColor="#4C8CE0" />
                <stop offset="100%" stopColor="#0A2E63" />
              </radialGradient>
            </defs>

            <ellipse cx="200" cy="392" rx="120" ry="16" fill="black" opacity="0.28" />

            {/* signal rings representing hyperlocal / network reach */}
            <circle cx="200" cy="230" r="60" fill="none" stroke="#FF6B00" strokeWidth="2.5" opacity="0.35" />
            <circle cx="200" cy="230" r="100" fill="none" stroke="#FF6B00" strokeWidth="2" opacity="0.22" />
            <circle cx="200" cy="230" r="140" fill="none" stroke="#FF6B00" strokeWidth="1.5" opacity="0.12" />

            {/* storefront body */}
            <rect x="140" y="220" width="120" height="100" rx="6" fill="url(#jiomartShine)" />
            <path d="M 132 220 L 268 220 L 254 176 Q 251 168 242 168 L 158 168 Q 149 168 146 176 Z" fill="#FF6B00" />
            <rect x="182" y="256" width="36" height="64" rx="3" fill="#0A2E63" opacity="0.85" />
            <rect x="150" y="236" width="26" height="26" rx="3" fill="#8FB1FF" opacity="0.8" />
            <rect x="224" y="236" width="26" height="26" rx="3" fill="#8FB1FF" opacity="0.8" />

            {/* connecting nodes representing delivery / retail hubs */}
            {[
              { x: 82, y: 230 },
              { x: 200, y: 90 },
              { x: 318, y: 230 },
              { x: 200, y: 370 },
            ].map((p, i) => (
              <circle key={i} cx={p.x} cy={p.y} r="6" fill="#FF6B00" />
            ))}
          </motion.svg>

          {floatIcons.map((f, i) => (
            <motion.div
              key={i}
              style={{ left: `${f.left}%`, top: `${f.top}%` }}
              className="absolute text-white/10"
              animate={{ y: [0, -16, 0], opacity: [0.08, 0.22, 0.08] }}
              transition={{ duration: f.duration, repeat: Infinity, ease: "easeInOut", delay: f.delay }}
            >
              <f.Icon size={f.size} />
            </motion.div>
          ))}
        </div>

        <div className="max-w-6xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2 text-sm text-white/50 mb-10"
          >
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight size={14} />
            <Link href="/services" className="hover:text-white transition-colors">Services</Link>
            <ChevronRight size={14} />
            <span className="text-[#8FB1FF]">JioMart</span>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <div>
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="inline-flex items-center gap-2 border border-[#0A4DA2]/30 bg-[#0A4DA2]/10 rounded-full px-4 py-1.5 text-sm text-[#8FB1FF] mb-7"
              >
                <span className="w-2 h-2 rounded-full bg-[#0A4DA2] animate-pulse" />
                Reliance's Fast-Growing Retail Marketplace
              </motion.div>

              <h1 className="font-display text-4xl md:text-[3.4rem] leading-[1.08] font-bold text-white mb-6">
                <span className="block">
                  {heroLine1.map((word, i) => (
                    <motion.span
                      key={word + i}
                      custom={i}
                      variants={wordVariants}
                      initial="hidden"
                      animate="visible"
                      className="inline-block mr-[0.28em]"
                    >
                      {word}
                    </motion.span>
                  ))}
                </span>
                <motion.span
                  initial={{ opacity: 0, y: 24, filter: "blur(9px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{ delay: 0.2 + heroLine1.length * 0.09 + 0.1, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                  className="block bg-gradient-to-r from-brand-goldLight via-[#8FB1FF] to-[#FF6B00] bg-clip-text text-transparent"
                >
                  JioMart
                </motion.span>
              </h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.05 }}
                className="text-white/70 text-lg max-w-lg mb-9"
              >
                From partner registration to hyperlocal fulfilment mapping and festive sale planning —
                we get your brand selling across JioMart and keep it running smoothly after.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 }}
                className="flex flex-wrap gap-4"
              >
                <Link
                  href="/contact-us"
                  className="group relative overflow-hidden bg-gradient-to-r from-brand-gold to-[#FF6B00] text-brand-dark px-7 py-3.5 rounded-full font-semibold inline-flex items-center gap-2"
                >
                  <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/50 to-transparent" />
                  <span className="relative">Get Onboarded →</span>
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 border border-white/25 text-white px-7 py-3.5 rounded-full font-semibold hover:bg-white/10 transition-colors"
                >
                  <ArrowLeft size={16} /> Back to Services
                </Link>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <JioMartMockup />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ================= STATS ================= */}
      <section className="py-16 px-6 bg-white border-b border-gray-100">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s) => (
            <StatCounter key={s.label} value={s.value} suffix={s.suffix} label={s.label} />
          ))}
        </div>
      </section>

      {/* ================= WHY JIOMART ================= */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="inline-block bg-[#0A4DA2]/10 text-[#0A2E63] text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
              Why Sell With Us
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-brand-dark">
              Built to get your brand <span className="text-gradient-gold">into every neighbourhood</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyJioMart.map((w, i) => (
              <TiltCard key={w.title} feature={w} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ================= PROCESS ================= */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <span className="inline-block bg-brand-gold/10 text-brand-dark text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
              Onboarding Process
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-brand-dark">
              Live on JioMart in <span className="text-gradient-gold">4 simple steps</span>
            </h2>
          </div>

          <div className="relative">
            <div className="hidden sm:block absolute left-[27px] top-3 bottom-3 w-px bg-gray-200" />
            <div className="space-y-10">
              {processSteps.map((s, i) => (
                <motion.div
                  key={s.num}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.12, duration: 0.5 }}
                  className="relative flex gap-6 items-start"
                >
                  <div className="relative z-10 w-14 h-14 shrink-0 rounded-full bg-brand-dark text-brand-gold font-display font-bold flex items-center justify-center">
                    {s.num}
                  </div>
                  <div className="pt-2">
                    <h3 className="font-display font-semibold text-lg text-brand-dark mb-1">{s.title}</h3>
                    <p className="text-gray-500">{s.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-14">
            <span className="inline-block bg-white border border-gray-200 text-brand-dark text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
              FAQs
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-brand-dark">
              Common <span className="text-gradient-gold">questions</span>
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((f, i) => (
              <motion.div
                key={f.q}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm"
              >
                <div className="flex items-start gap-3 mb-2">
                  <CheckCircle2 size={18} className="text-brand-gold shrink-0 mt-0.5" />
                  <h3 className="font-display font-semibold text-brand-dark">{f.q}</h3>
                </div>
                <p className="text-gray-500 text-sm pl-8">{f.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="py-24 px-6 bg-[#15171c] relative overflow-hidden">
        <motion.div
          animate={{ opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute w-[34rem] h-[34rem] rounded-full bg-[#0A4DA2]/20 blur-[130px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        />
        <div className="max-w-2xl mx-auto text-center relative z-10">
          <div className="flex justify-center gap-1 mb-5">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={16} className="text-brand-gold fill-brand-gold" />
            ))}
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to sell on <span className="bg-gradient-to-r from-brand-goldLight to-[#FF6B00] bg-clip-text text-transparent">JioMart</span>?
          </h2>
          <p className="text-white/60 mb-8">
            Tell us about your product and we&apos;ll take it from there.
          </p>
          <Link
            href="/contact-us"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-brand-gold to-[#FF6B00] text-brand-dark px-8 py-4 rounded-full font-semibold hover:shadow-[0_0_30px_rgba(252,128,25,0.35)] transition-shadow"
          >
            Start Onboarding →
          </Link>
        </div>
      </section>
    </>
  );
}

/* ---------- 3D TILT CARD (why-jiomart grid) ---------- */

function TiltCard({
  feature,
  index,
}: {
  feature: { icon: typeof Globe2; title: string; desc: string };
  index: number;
}) {
  const mvX = useMotionValue(0);
  const mvY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mvY, [-0.5, 0.5], [8, -8]), { stiffness: 150, damping: 16 });
  const rotateY = useSpring(useTransform(mvX, [-0.5, 0.5], [-8, 8]), { stiffness: 150, damping: 16 });

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    mvX.set((e.clientX - rect.left) / rect.width - 0.5);
    mvY.set((e.clientY - rect.top) / rect.height - 0.5);
  }
  function handleLeave() {
    mvX.set(0);
    mvY.set(0);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.5 }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ perspective: 800 }}
    >
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm h-full"
      >
        <div
          style={{ transform: "translateZ(24px)" }}
          className="w-11 h-11 rounded-xl bg-gradient-to-br from-brand-gold/20 to-[#0A4DA2]/20 flex items-center justify-center mb-4"
        >
          <feature.icon size={20} className="text-[#0A4DA2]" />
        </div>
        <h3 style={{ transform: "translateZ(16px)" }} className="font-display font-semibold text-brand-dark mb-2">
          {feature.title}
        </h3>
        <p style={{ transform: "translateZ(10px)" }} className="text-sm text-gray-500">
          {feature.desc}
        </p>
      </motion.div>
    </motion.div>
  );
}
