"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import {
  ArrowLeft, ChevronRight, Globe2, Palette, Sparkles, Heart,
  Store, Brush, CheckCircle2, Star, FileText, Gift,
} from "lucide-react";
import StatCounter from "@/components/StatCounter";

/* ---------- DATA ---------- */

const floatIcons = [
  { Icon: Sparkles, left: 8, top: 20, size: 22, duration: 7, delay: 0 },
  { Icon: Gift, left: 90, top: 26, size: 22, duration: 7.6, delay: 0.5 },
  { Icon: Heart, left: 12, top: 72, size: 20, duration: 8.2, delay: 1 },
  { Icon: Brush, left: 88, top: 68, size: 22, duration: 6.6, delay: 0.3 },
  { Icon: Palette, left: 50, top: 10, size: 18, duration: 7.8, delay: 1.4 },
];

const heroLine1 = "Turn Your Craft Into a Global Brand on".split(" ");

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
  { value: 96, suffix: "M+", label: "Active Etsy buyers worldwide" },
  { value: 40, suffix: "+", label: "Countries actively browsing your niche" },
  { value: 97, suffix: "%", label: "Listings approved on first submit" },
  { value: 3, suffix: "x", label: "Avg. favorites growth in 90 days" },
];

const whyEtsyGlobal = [
  { icon: Store, title: "Storefront Setup & Branding", desc: "A cohesive shop banner, bio and policies built around your brand story so buyers trust you instantly." },
  { icon: FileText, title: "Etsy SEO & Listing Optimization", desc: "Titles, tags and attributes structured for Etsy search so your handmade or vintage pieces get discovered." },
  { icon: Sparkles, title: "Personalization & Variations", desc: "Custom order options, variations and processing-time settings configured so buyers can personalize with ease." },
  { icon: Gift, title: "Seasonal Campaign Planning", desc: "Listings and promoted-listing budgets timed around gifting seasons like holidays, weddings and Mother's Day." },
  { icon: Palette, title: "Photography & Visual Merchandising", desc: "Guidance on styling, lighting and mockups so your product photos match Etsy's craft-forward aesthetic." },
  { icon: Heart, title: "Dedicated Account Manager", desc: "One point of contact for shop health, reviews and monthly performance reporting as you scale globally." },
];

const processSteps = [
  { num: 1, title: "Share your craft & brand story", desc: "Product photos, materials and the story behind your work — we shape this into a shop that stands out." },
  { num: 2, title: "We set up your Etsy shop", desc: "Shop registration, banking, policies and branding configured so your storefront looks professional from day one." },
  { num: 3, title: "Listings go live, SEO-optimized", desc: "Titles, tags and attributes tuned for Etsy search, with pricing and shipping profiles set per destination." },
  { num: 4, title: "You start receiving global orders", desc: "Go live worldwide with a dedicated manager tracking favorites, reviews and sales across seasons." },
];

const faqs = [
  { q: "Do I need to be a registered business to sell on Etsy?", a: "Not necessarily — many Etsy sellers start as individual makers. We help you choose the right seller type and set up GST/tax details correctly for your situation." },
  { q: "Can Etsy work for non-handmade products too?", a: "Etsy also supports vintage items (20+ years old) and craft supplies alongside handmade goods. We'll help you position your catalogue in the category that fits best." },
  { q: "How do you help during slow, non-seasonal months?", a: "We plan promoted listings and refresh keywords ahead of gifting seasons, and use off-season time to expand your catalogue and improve older listings' SEO." },
];

/* ---------- 3D MOCKUP CARD ---------- */

function EtsyGlobalMockup() {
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

  const markets = ["US", "UK", "DE", "FR"];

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
          <span className="w-2.5 h-2.5 rounded-full bg-[#F1641E]" />
          <span className="text-[11px] font-semibold text-white/70 tracking-wide">Etsy Shop Dashboard</span>
          <span className="w-2.5 h-2.5 rounded-full bg-brand-gold" />
        </div>

        {/* marketplace pills */}
        <div style={{ transform: "translateZ(46px)" }} className="flex flex-wrap gap-1.5 mb-3">
          {markets.map((m) => (
            <span
              key={m}
              className="text-[10px] font-semibold text-[#FFAE8C] bg-[#F1641E]/15 border border-[#F1641E]/30 rounded-full px-2.5 py-1"
            >
              {m}
            </span>
          ))}
        </div>

        {/* order cards */}
        {[
          { icon: Gift, label: "Order · Personalized", sub: "Wrapped for gifting" },
          { icon: Heart, label: "5 new favorites", sub: "Handmade collection" },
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

        {/* shop rating bar */}
        <div style={{ transform: "translateZ(34px)" }} className="bg-white/[0.06] border border-white/10 rounded-xl px-3 py-2.5">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[10px] text-white/60">Shop star rating</span>
            <span className="text-[10px] text-brand-gold font-semibold">4.9 / 5</span>
          </div>
          <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-brand-gold to-[#F1641E]"
              initial={{ width: "0%" }}
              animate={{ width: "97%" }}
              transition={{ duration: 1.4, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>
        </div>

        {/* floating badge */}
        <motion.div
          style={{ transform: "translateZ(70px)" }}
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -right-4 -top-4 w-11 h-11 rounded-full bg-gradient-to-br from-brand-gold to-[#F1641E] flex items-center justify-center shadow-lg"
        >
          <Sparkles size={18} className="text-brand-dark" />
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

export default function EtsyGlobalPage() {
  return (
    <>
      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden px-6 pt-32 pb-28 bg-[#15171c]">
        <div className="absolute inset-0 -z-0 overflow-hidden pointer-events-none">
          <motion.div
            animate={{ scale: [1, 1.1, 1], opacity: [0.25, 0.4, 0.25] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute w-[30rem] h-[30rem] rounded-full bg-[#F1641E]/20 blur-[120px] top-[-10%] left-[-10%]"
          />
          <motion.div
            animate={{ scale: [1, 1.15, 1], opacity: [0.2, 0.35, 0.2] }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute w-[26rem] h-[26rem] rounded-full bg-brand-gold/15 blur-[110px] bottom-[-15%] right-[-8%]"
          />

          {/* signature: gift box with ribbon and orbiting sparkle ring */}
          <motion.svg
            viewBox="0 0 400 420"
            className="absolute w-[26rem] h-[28rem] right-[-3rem] bottom-[-2rem] drop-shadow-2xl"
            initial={{ rotate: -3 }}
            animate={{ rotate: [-3, 1, -3], y: [0, -10, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          >
            <defs>
              <radialGradient id="etsyShine" cx="35%" cy="30%" r="75%">
                <stop offset="0%" stopColor="#FF9A5C" />
                <stop offset="100%" stopColor="#C2450F" />
              </radialGradient>
            </defs>

            <ellipse cx="200" cy="392" rx="120" ry="16" fill="black" opacity="0.28" />

            {/* orbit ring */}
            <ellipse cx="200" cy="230" rx="168" ry="46" fill="none" stroke="#D4AF37" strokeWidth="2.5" opacity="0.4" />

            {/* gift box */}
            <rect x="130" y="190" width="140" height="110" rx="10" fill="url(#etsyShine)" />
            <rect x="130" y="190" width="140" height="26" fill="#C2450F" opacity="0.5" />
            <rect x="188" y="190" width="24" height="110" fill="#D4AF37" opacity="0.85" />
            <rect x="130" y="226" width="140" height="20" fill="#D4AF37" opacity="0.85" />

            {/* bow */}
            <path d="M 200 190 Q 172 158 150 176 Q 156 202 200 190 Z" fill="#D4AF37" />
            <path d="M 200 190 Q 228 158 250 176 Q 244 202 200 190 Z" fill="#D4AF37" />
            <circle cx="200" cy="190" r="9" fill="#F5D061" />

            {/* connecting nodes representing marketplaces */}
            {[
              { x: 82, y: 230 },
              { x: 200, y: 112 },
              { x: 318, y: 230 },
              { x: 200, y: 348 },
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
            <span className="text-[#FF9A5C]">Etsy Global</span>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <div>
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="inline-flex items-center gap-2 border border-[#F1641E]/30 bg-[#F1641E]/10 rounded-full px-4 py-1.5 text-sm text-[#FF9A5C] mb-7"
              >
                <span className="w-2 h-2 rounded-full bg-[#F1641E] animate-pulse" />
                Handmade & Craft Marketplace Onboarding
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
                  className="block bg-gradient-to-r from-brand-goldLight via-[#FF9A5C] to-[#FF9A5C] bg-clip-text text-transparent"
                >
                  Etsy
                </motion.span>
              </h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.05 }}
                className="text-white/70 text-lg max-w-lg mb-9"
              >
                From shop setup to SEO-optimized listings and seasonal campaigns — we get your
                handmade, vintage or craft brand selling to buyers across the US, UK and Europe.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 }}
                className="flex flex-wrap gap-4"
              >
                <Link
                  href="/contact-us"
                  className="group relative overflow-hidden bg-gradient-to-r from-brand-gold to-[#FF9A5C] text-brand-dark px-7 py-3.5 rounded-full font-semibold inline-flex items-center gap-2"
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
              <EtsyGlobalMockup />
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

      {/* ================= WHY ETSY GLOBAL ================= */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="inline-block bg-[#F1641E]/10 text-[#C2450F] text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
              Why Go Global With Us
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-brand-dark">
              Built to get your craft <span className="text-gradient-gold">selling worldwide</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyEtsyGlobal.map((w, i) => (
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
              Live on Etsy Global in <span className="text-gradient-gold">4 simple steps</span>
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
          className="absolute w-[34rem] h-[34rem] rounded-full bg-[#F1641E]/20 blur-[130px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        />
        <div className="max-w-2xl mx-auto text-center relative z-10">
          <div className="flex justify-center gap-1 mb-5">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={16} className="text-brand-gold fill-brand-gold" />
            ))}
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to sell on <span className="bg-gradient-to-r from-brand-goldLight to-[#FF9A5C] bg-clip-text text-transparent">Etsy Global</span>?
          </h2>
          <p className="text-white/60 mb-8">
            Tell us about your craft and target markets — we&apos;ll take it from there.
          </p>
          <Link
            href="/contact-us"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-brand-gold to-[#FF9A5C] text-brand-dark px-8 py-4 rounded-full font-semibold hover:shadow-[0_0_30px_rgba(252,128,25,0.35)] transition-shadow"
          >
            Start Onboarding →
          </Link>
        </div>
      </section>
    </>
  );
}

/* ---------- 3D TILT CARD (why-etsy-global grid) ---------- */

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
          className="w-11 h-11 rounded-xl bg-gradient-to-br from-brand-gold/20 to-[#F1641E]/20 flex items-center justify-center mb-4"
        >
          <feature.icon size={20} className="text-[#F1641E]" />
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
