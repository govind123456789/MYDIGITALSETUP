"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import {
  ArrowLeft, ChevronRight, Globe2, Package, TrendingUp, ShieldCheck,
  Languages, Headphones, Plane, Ship, CheckCircle2, Star, FileText, Landmark,
} from "lucide-react";
import StatCounter from "@/components/StatCounter";

/* ---------- DATA ---------- */

const floatIcons = [
  { Icon: Plane, left: 8, top: 20, size: 22, duration: 7, delay: 0 },
  { Icon: Ship, left: 90, top: 26, size: 22, duration: 7.6, delay: 0.5 },
  { Icon: Package, left: 12, top: 72, size: 20, duration: 8.2, delay: 1 },
  { Icon: Landmark, left: 88, top: 68, size: 22, duration: 6.6, delay: 0.3 },
  { Icon: Languages, left: 50, top: 10, size: 18, duration: 7.8, delay: 1.4 },
];

const heroLine1 = "Take Your Brand Global on".split(" ");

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
  { value: 12, suffix: "+", label: "Marketplaces we launch you on" },
  { value: 150, suffix: "+", label: "Global sellers onboarded" },
  { value: 99, suffix: "%", label: "Compliant listings on go-live" },
  { value: 5, suffix: "x", label: "Avg. reach vs domestic-only" },
];

const whyAmazonGlobal = [
  { icon: Globe2, title: "Multi-Marketplace Setup", desc: "US, UK, UAE, Canada, Australia and more — one catalogue, launched across the Amazon marketplaces that fit your product." },
  { icon: FileText, title: "Compliance & Documentation", desc: "GST/IEC, trademark, and category approval paperwork handled so your account never gets flagged or suspended." },
  { icon: Landmark, title: "International Payments Setup", desc: "Payoneer / Amazon Global Selling payment accounts configured so your export earnings land without friction." },
  { icon: Package, title: "FBA & Cross-Border Shipping", desc: "We set up Fulfilment by Amazon and export logistics so orders ship reliably to overseas customers." },
  { icon: Languages, title: "Localized Listings", desc: "Titles, bullet points and A+ content adapted for each target market's language and buyer search behaviour." },
  { icon: Headphones, title: "Dedicated Account Manager", desc: "One point of contact for account health, ad spend and monthly performance reporting across marketplaces." },
];

const processSteps = [
  { num: 1, title: "Share business & product details", desc: "GST, IEC code, brand documents and the marketplaces you want to enter — we handle the rest of the paperwork." },
  { num: 2, title: "We set up your Global Selling account", desc: "Amazon Global Selling account, category approvals and payment account (Payoneer) creation, done for you." },
  { num: 3, title: "Catalogue goes live, localized", desc: "Listings translated and optimized per marketplace, with FBA or export shipping configured." },
  { num: 4, title: "You start receiving international orders", desc: "Go live globally with a dedicated manager tracking account health and sales across every marketplace." },
];

const faqs = [
  { q: "Do I need a company registered outside India to sell globally?", a: "No — Amazon Global Selling lets Indian businesses with a valid GST and IEC code sell directly into international marketplaces. We handle the account setup under your existing entity." },
  { q: "How do international payments reach my bank account?", a: "Earnings are settled through a payment service like Payoneer into your Indian bank account after currency conversion. We set this account up as part of onboarding." },
  { q: "Can I start with just one marketplace like Amazon US?", a: "Yes. Most sellers start with one marketplace to validate demand, then we expand your catalogue to UK, UAE, Canada or others once it's performing." },
];

/* ---------- 3D MOCKUP CARD ---------- */

function AmazonGlobalMockup() {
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

  const markets = ["US", "UK", "UAE", "CA"];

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
          <span className="w-2.5 h-2.5 rounded-full bg-sky-400" />
          <span className="text-[11px] font-semibold text-white/70 tracking-wide">Global Selling Account</span>
          <span className="w-2.5 h-2.5 rounded-full bg-brand-gold" />
        </div>

        {/* marketplace pills */}
        <div style={{ transform: "translateZ(46px)" }} className="flex flex-wrap gap-1.5 mb-3">
          {markets.map((m) => (
            <span
              key={m}
              className="text-[10px] font-semibold text-sky-200 bg-sky-400/15 border border-sky-400/30 rounded-full px-2.5 py-1"
            >
              {m}
            </span>
          ))}
        </div>

        {/* order cards */}
        {[
          { icon: Package, label: "Order · Amazon US", sub: "Shipped via FBA" },
          { icon: Plane, label: "Order · Amazon UK", sub: "In transit · export" },
        ].map((o, i) => (
          <div
            key={o.label}
            style={{ transform: `translateZ(${38 - i * 6}px)` }}
            className="flex items-center gap-3 bg-white/[0.06] border border-white/10 rounded-xl px-3 py-2.5 mb-2.5"
          >
            <div className="w-8 h-8 rounded-lg bg-brand-gold/15 flex items-center justify-center shrink-0">
              <o.icon size={15} className="text-brand-gold" />
            </div>
            <div className="text-left">
              <p className="text-[11px] font-semibold text-white">{o.label}</p>
              <p className="text-[10px] text-white/50">{o.sub}</p>
            </div>
          </div>
        ))}

        {/* payout sync bar */}
        <div style={{ transform: "translateZ(34px)" }} className="bg-white/[0.06] border border-white/10 rounded-xl px-3 py-2.5">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[10px] text-white/60">Payoneer settlement</span>
            <span className="text-[10px] text-brand-gold font-semibold">Live</span>
          </div>
          <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-brand-gold to-sky-400"
              initial={{ width: "0%" }}
              animate={{ width: "82%" }}
              transition={{ duration: 1.4, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>
        </div>

        {/* floating globe badge */}
        <motion.div
          style={{ transform: "translateZ(70px)" }}
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -right-4 -top-4 w-11 h-11 rounded-full bg-gradient-to-br from-brand-gold to-sky-400 flex items-center justify-center shadow-lg"
        >
          <Globe2 size={18} className="text-brand-dark" />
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

export default function AmazonGlobalPage() {
  return (
    <>
      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden px-6 pt-32 pb-28 bg-[#15171c]">
        <div className="absolute inset-0 -z-0 overflow-hidden pointer-events-none">
          <motion.div
            animate={{ scale: [1, 1.1, 1], opacity: [0.25, 0.4, 0.25] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute w-[30rem] h-[30rem] rounded-full bg-sky-500/20 blur-[120px] top-[-10%] left-[-10%]"
          />
          <motion.div
            animate={{ scale: [1, 1.15, 1], opacity: [0.2, 0.35, 0.2] }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute w-[26rem] h-[26rem] rounded-full bg-brand-gold/15 blur-[110px] bottom-[-15%] right-[-8%]"
          />

          {/* signature: rotating globe with orbit ring and connecting nodes */}
          <motion.svg
            viewBox="0 0 400 420"
            className="absolute w-[26rem] h-[28rem] right-[-3rem] bottom-[-2rem] drop-shadow-2xl"
            initial={{ rotate: -3 }}
            animate={{ rotate: [-3, 1, -3], y: [0, -10, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          >
            <defs>
              <radialGradient id="globeShine" cx="35%" cy="30%" r="75%">
                <stop offset="0%" stopColor="#5EC8FF" />
                <stop offset="100%" stopColor="#1B6FB8" />
              </radialGradient>
            </defs>

            <ellipse cx="200" cy="392" rx="120" ry="16" fill="black" opacity="0.28" />

            {/* orbit ring */}
            <ellipse cx="200" cy="210" rx="168" ry="46" fill="none" stroke="#D4AF37" strokeWidth="2.5" opacity="0.4" />

            {/* globe */}
            <circle cx="200" cy="210" r="118" fill="url(#globeShine)" />
            <ellipse cx="200" cy="210" rx="118" ry="34" fill="none" stroke="#EAF6FF" strokeWidth="2" opacity="0.5" />
            <ellipse cx="200" cy="210" rx="118" ry="80" fill="none" stroke="#EAF6FF" strokeWidth="2" opacity="0.35" />
            <path d="M 82 210 Q 200 150 318 210" stroke="#EAF6FF" strokeWidth="2" opacity="0.35" fill="none" />
            <path d="M 82 210 Q 200 270 318 210" stroke="#EAF6FF" strokeWidth="2" opacity="0.35" fill="none" />
            <path d="M 200 92 L 200 328" stroke="#EAF6FF" strokeWidth="2" opacity="0.35" />

            {/* landmass blobs */}
            <path d="M 140 160 Q 170 145 190 165 Q 175 190 150 185 Q 130 178 140 160 Z" fill="#3E8E4F" opacity="0.85" />
            <path d="M 230 250 Q 265 240 275 265 Q 255 285 235 278 Q 220 265 230 250 Z" fill="#4CA35A" opacity="0.85" />
            <path d="M 175 235 Q 200 225 215 245 Q 200 260 180 255 Z" fill="#5BAE63" opacity="0.85" />

            {/* connecting nodes */}
            {[
              { x: 82, y: 210 },
              { x: 200, y: 92 },
              { x: 318, y: 210 },
              { x: 200, y: 328 },
            ].map((p, i) => (
              <circle key={i} cx={p.x} cy={p.y} r="6" fill="#D4AF37" />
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
            <span className="text-sky-400">Amazon Global</span>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <div>
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="inline-flex items-center gap-2 border border-sky-400/30 bg-sky-400/10 rounded-full px-4 py-1.5 text-sm text-sky-300 mb-7"
              >
                <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
                Cross-Border Marketplace Onboarding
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
                  className="block bg-gradient-to-r from-brand-goldLight via-sky-400 to-sky-400 bg-clip-text text-transparent"
                >
                  Amazon Global
                </motion.span>
              </h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.05 }}
                className="text-white/70 text-lg max-w-lg mb-9"
              >
                From account setup to compliance, FBA and localized listings — we get your
                brand exporting to Amazon US, UK, UAE and beyond, and keep it running smoothly after.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 }}
                className="flex flex-wrap gap-4"
              >
                <Link
                  href="/contact-us"
                  className="group relative overflow-hidden bg-gradient-to-r from-brand-gold to-sky-400 text-brand-dark px-7 py-3.5 rounded-full font-semibold inline-flex items-center gap-2"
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
              <AmazonGlobalMockup />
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

      {/* ================= WHY AMAZON GLOBAL ================= */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="inline-block bg-sky-400/10 text-sky-700 text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
              Why Go Global With Us
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-brand-dark">
              Built to get your brand <span className="text-gradient-gold">selling worldwide</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyAmazonGlobal.map((w, i) => (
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
              Live on Amazon Global in <span className="text-gradient-gold">4 simple steps</span>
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
          className="absolute w-[34rem] h-[34rem] rounded-full bg-sky-500/20 blur-[130px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        />
        <div className="max-w-2xl mx-auto text-center relative z-10">
          <div className="flex justify-center gap-1 mb-5">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={16} className="text-brand-gold fill-brand-gold" />
            ))}
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to sell on <span className="bg-gradient-to-r from-brand-goldLight to-sky-400 bg-clip-text text-transparent">Amazon Global</span>?
          </h2>
          <p className="text-white/60 mb-8">
            Tell us about your product and target markets — we&apos;ll take it from there.
          </p>
          <Link
            href="/contact-us"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-brand-gold to-sky-400 text-brand-dark px-8 py-4 rounded-full font-semibold hover:shadow-[0_0_30px_rgba(252,128,25,0.35)] transition-shadow"
          >
            Start Onboarding →
          </Link>
        </div>
      </section>
    </>
  );
}

/* ---------- 3D TILT CARD (why-amazon-global grid) ---------- */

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
          className="w-11 h-11 rounded-xl bg-gradient-to-br from-brand-gold/20 to-sky-400/20 flex items-center justify-center mb-4"
        >
          <feature.icon size={20} className="text-sky-500" />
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
