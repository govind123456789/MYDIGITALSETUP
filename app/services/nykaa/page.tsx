"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import {
  ArrowLeft, ChevronRight, Globe2, Sparkles, TrendingUp, Camera,
  BadgeCheck, ShieldCheck, CheckCircle2, Star, FileText, IndianRupee, Droplet,
} from "lucide-react";
import StatCounter from "@/components/StatCounter";

/* ---------- DATA ---------- */

const floatIcons = [
  { Icon: Sparkles, left: 8, top: 20, size: 22, duration: 7, delay: 0 },
  { Icon: Camera, left: 90, top: 26, size: 22, duration: 7.6, delay: 0.5 },
  { Icon: BadgeCheck, left: 12, top: 72, size: 20, duration: 8.2, delay: 1 },
  { Icon: Droplet, left: 88, top: 68, size: 22, duration: 6.6, delay: 0.3 },
  { Icon: IndianRupee, left: 50, top: 10, size: 18, duration: 7.8, delay: 1.4 },
];

const heroLine1 = "Put Your Beauty Brand in Front of".split(" ");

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
  { value: 3, suffix: "Cr+", label: "Monthly active Nykaa shoppers" },
  { value: 4, suffix: "K+", label: "Beauty & wellness brands listed" },
  { value: 98, suffix: "%", label: "Catalogue approved on first submit" },
  { value: 5, suffix: "x", label: "Avg. order spike during Pink Friday sale" },
];

const whyNykaa = [
  { icon: Sparkles, title: "Seller Account & Catalogue Setup", desc: "Brand-approved registration and ingredient-mapped catalogue upload done right the first time." },
  { icon: ShieldCheck, title: "Authenticity & Compliance", desc: "Product authenticity certificates, GST and cosmetics compliance handled so listings never get held up." },
  { icon: Camera, title: "Studio-Standard Photography", desc: "Swatch shots and packaging imagery matched to Nykaa's strict photography and background guidelines." },
  { icon: BadgeCheck, title: "Nykaa Luxe & Brand Boutique", desc: "We optimize ratings, authenticity checks and fulfilment to help your brand qualify for premium placements." },
  { icon: TrendingUp, title: "Pink Friday Sale Planning", desc: "Inventory, pricing and ad budgets planned ahead of Pink Friday and other major beauty sale events." },
  { icon: IndianRupee, title: "Dedicated Account Manager", desc: "One point of contact tracking account health, ad spend and payout reconciliation every month." },
];

const processSteps = [
  { num: 1, title: "Share brand & catalogue details", desc: "GST, brand authenticity documents and your product range — we identify the right category and compliance needs." },
  { num: 2, title: "We set up your seller account", desc: "Nykaa Brand Partner registration, authenticity verification and bank account linking, handled end-to-end for you." },
  { num: 3, title: "Catalogue goes live, optimized", desc: "Titles, swatch imagery and ingredient details structured for Nykaa's search and beauty filters." },
  { num: 4, title: "You start receiving orders", desc: "Go live with a dedicated manager tracking account health, ad performance and sale-event readiness." },
];

const faqs = [
  { q: "Does Nykaa require authenticity certification for beauty products?", a: "Yes, Nykaa verifies authenticity and safety compliance for cosmetics and wellness products. We help you prepare the right certificates so your brand clears verification without delays." },
  { q: "What is Nykaa Luxe / Brand Boutique?", a: "These are Nykaa's premium placements for verified, high-performing brands. We optimize your ratings, fulfilment and authenticity standing to help you qualify." },
  { q: "How do you prepare my catalogue for Pink Friday?", a: "We plan inventory levels, competitive pricing and promotional ad spend weeks in advance, so your listings are sale-ready for Pink Friday without stockouts or margin surprises." },
];

/* ---------- 3D MOCKUP CARD ---------- */

function NykaaMockup() {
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

  const markets = ["Skincare", "Makeup", "Haircare", "Wellness"];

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
          <span className="w-2.5 h-2.5 rounded-full bg-[#FC2779]" />
          <span className="text-[11px] font-semibold text-white/70 tracking-wide">Brand Partner Panel</span>
          <span className="w-2.5 h-2.5 rounded-full bg-brand-gold" />
        </div>

        {/* marketplace pills */}
        <div style={{ transform: "translateZ(46px)" }} className="flex flex-wrap gap-1.5 mb-3">
          {markets.map((m) => (
            <span
              key={m}
              className="text-[10px] font-semibold text-[#FF9CC4] bg-[#FC2779]/15 border border-[#FC2779]/30 rounded-full px-2.5 py-1"
            >
              {m}
            </span>
          ))}
        </div>

        {/* order cards */}
        {[
          { icon: ShieldCheck, label: "Order · Verified Authentic", sub: "Packed · dispatched" },
          { icon: Camera, label: "Shoot · Approved", sub: "Catalogue ready" },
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

        {/* sale readiness bar */}
        <div style={{ transform: "translateZ(34px)" }} className="bg-white/[0.06] border border-white/10 rounded-xl px-3 py-2.5">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[10px] text-white/60">Pink Friday readiness</span>
            <span className="text-[10px] text-brand-gold font-semibold">Live</span>
          </div>
          <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-[#FC2779] to-brand-gold"
              initial={{ width: "0%" }}
              animate={{ width: "92%" }}
              transition={{ duration: 1.4, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>
        </div>

        {/* floating badge */}
        <motion.div
          style={{ transform: "translateZ(70px)" }}
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -right-4 -top-4 w-11 h-11 rounded-full bg-gradient-to-br from-[#FC2779] to-brand-gold flex items-center justify-center shadow-lg"
        >
          <Sparkles size={18} className="text-white" />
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

export default function NykaaPage() {
  return (
    <>
      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden px-6 pt-32 pb-28 bg-[#15171c]">
        <div className="absolute inset-0 -z-0 overflow-hidden pointer-events-none">
          <motion.div
            animate={{ scale: [1, 1.1, 1], opacity: [0.25, 0.4, 0.25] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute w-[30rem] h-[30rem] rounded-full bg-[#FC2779]/20 blur-[120px] top-[-10%] left-[-10%]"
          />
          <motion.div
            animate={{ scale: [1, 1.15, 1], opacity: [0.2, 0.35, 0.2] }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute w-[26rem] h-[26rem] rounded-full bg-brand-gold/15 blur-[110px] bottom-[-15%] right-[-8%]"
          />

          {/* signature: perfume/cosmetic bottle with sparkle halo */}
          <motion.svg
            viewBox="0 0 400 420"
            className="absolute w-[26rem] h-[28rem] right-[-3rem] bottom-[-2rem] drop-shadow-2xl"
            initial={{ rotate: -3 }}
            animate={{ rotate: [-3, 1, -3], y: [0, -10, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          >
            <defs>
              <radialGradient id="nykaaShine" cx="35%" cy="30%" r="75%">
                <stop offset="0%" stopColor="#FF7AAE" />
                <stop offset="100%" stopColor="#8F0F45" />
              </radialGradient>
            </defs>

            <ellipse cx="200" cy="392" rx="110" ry="16" fill="black" opacity="0.28" />

            {/* bottle cap */}
            <rect x="182" y="120" width="36" height="30" rx="6" fill="#FFD37A" />
            <rect x="190" y="106" width="20" height="18" rx="4" fill="#FFD37A" opacity="0.85" />

            {/* bottle body */}
            <path
              d="M 170 150 L 230 150 L 240 200 Q 246 220 246 246 L 246 330 Q 246 344 232 344 L 168 344 Q 154 344 154 330 L 154 246 Q 154 220 160 200 Z"
              fill="url(#nykaaShine)"
            />
            <rect x="172" y="220" width="56" height="70" rx="6" fill="#8F0F45" opacity="0.35" />

            {/* sparkle halo */}
            {[
              { x: 96, y: 170, s: 1 },
              { x: 306, y: 200, s: 0.8 },
              { x: 108, y: 300, s: 0.7 },
              { x: 292, y: 320, s: 0.9 },
            ].map((p, i) => (
              <motion.g
                key={i}
                animate={{ opacity: [0.3, 1, 0.3], scale: [0.85, 1.05, 0.85] }}
                transition={{ duration: 2.4 + i * 0.3, repeat: Infinity, ease: "easeInOut", delay: i * 0.4 }}
                style={{ transformOrigin: `${p.x}px ${p.y}px` }}
              >
                <path
                  d={`M ${p.x} ${p.y - 14 * p.s} L ${p.x + 5 * p.s} ${p.y - 5 * p.s} L ${p.x + 14 * p.s} ${p.y} L ${p.x + 5 * p.s} ${p.y + 5 * p.s} L ${p.x} ${p.y + 14 * p.s} L ${p.x - 5 * p.s} ${p.y + 5 * p.s} L ${p.x - 14 * p.s} ${p.y} L ${p.x - 5 * p.s} ${p.y - 5 * p.s} Z`}
                  fill="#FFD37A"
                />
              </motion.g>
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
            <span className="text-[#FF9CC4]">Nykaa</span>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <div>
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="inline-flex items-center gap-2 border border-[#FC2779]/30 bg-[#FC2779]/10 rounded-full px-4 py-1.5 text-sm text-[#FF9CC4] mb-7"
              >
                <span className="w-2 h-2 rounded-full bg-[#FC2779] animate-pulse" />
                India's Leading Beauty & Wellness Marketplace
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
                  className="block bg-gradient-to-r from-brand-goldLight via-[#FF9CC4] to-[#FC2779] bg-clip-text text-transparent"
                >
                  Nykaa Shoppers
                </motion.span>
              </h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.05 }}
                className="text-white/70 text-lg max-w-lg mb-9"
              >
                From brand partner registration to authenticity verification and Pink Friday planning —
                we get your beauty brand selling across Nykaa and keep it running smoothly after.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 }}
                className="flex flex-wrap gap-4"
              >
                <Link
                  href="/contact-us"
                  className="group relative overflow-hidden bg-gradient-to-r from-brand-gold to-[#FC2779] text-brand-dark px-7 py-3.5 rounded-full font-semibold inline-flex items-center gap-2"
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
              <NykaaMockup />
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

      {/* ================= WHY NYKAA ================= */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="inline-block bg-[#FC2779]/10 text-[#8F0F45] text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
              Why Sell With Us
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-brand-dark">
              Built to get your brand <span className="text-gradient-gold">trusted in beauty</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyNykaa.map((w, i) => (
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
              Live on Nykaa in <span className="text-gradient-gold">4 simple steps</span>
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
          className="absolute w-[34rem] h-[34rem] rounded-full bg-[#FC2779]/20 blur-[130px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        />
        <div className="max-w-2xl mx-auto text-center relative z-10">
          <div className="flex justify-center gap-1 mb-5">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={16} className="text-brand-gold fill-brand-gold" />
            ))}
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to sell on <span className="bg-gradient-to-r from-brand-goldLight to-[#FC2779] bg-clip-text text-transparent">Nykaa</span>?
          </h2>
          <p className="text-white/60 mb-8">
            Tell us about your product and we&apos;ll take it from there.
          </p>
          <Link
            href="/contact-us"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-brand-gold to-[#FC2779] text-brand-dark px-8 py-4 rounded-full font-semibold hover:shadow-[0_0_30px_rgba(252,128,25,0.35)] transition-shadow"
          >
            Start Onboarding →
          </Link>
        </div>
      </section>
    </>
  );
}

/* ---------- 3D TILT CARD (why-nykaa grid) ---------- */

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
          className="w-11 h-11 rounded-xl bg-gradient-to-br from-brand-gold/20 to-[#FC2779]/20 flex items-center justify-center mb-4"
        >
          <feature.icon size={20} className="text-[#FC2779]" />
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
