"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import {
  ArrowLeft, ChevronRight, Zap, Package, TrendingUp, ShieldCheck,
  MapPin, Headphones, Clock, ShoppingCart, Truck, CheckCircle2, Star,
  ShoppingBasket, Apple, Carrot, Leaf, Milk,
} from "lucide-react";
import StatCounter from "@/components/StatCounter";

/* ---------- DATA ---------- */

// Fixed (non-random) positions so server + client markup match exactly — no hydration flicker.
const floatIcons = [
  { Icon: Apple, left: 8, top: 18, size: 22, duration: 6.5, delay: 0 },
  { Icon: Clock, left: 90, top: 24, size: 20, duration: 7.2, delay: 0.6 },
  { Icon: Carrot, left: 14, top: 74, size: 22, duration: 8, delay: 1.2 },
  { Icon: Truck, left: 86, top: 70, size: 24, duration: 6.8, delay: 0.3 },
  { Icon: Leaf, left: 50, top: 10, size: 18, duration: 7.6, delay: 1.6 },
  { Icon: Milk, left: 6, top: 46, size: 18, duration: 9, delay: 2 },
];

const heroLine1 = "Get Your Store Live on".split(" ");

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
  { value: 24, suffix: "h", label: "Average time to go live" },
  { value: 500, suffix: "+", label: "Sellers onboarded" },
  { value: 98, suffix: "%", label: "Order accuracy maintained" },
  { value: 10, suffix: "-min", label: "Delivery window supported" },
];

const whyBigBasket = [
  { icon: Zap, title: "Live in 24 Hours", desc: "Account, catalogue and dark-store mapping done fast — start accepting orders the next day." },
  { icon: Package, title: "Catalogue & Inventory Sync", desc: "Your SKUs listed correctly and kept in sync with your real stock, so nothing oversells." },
  { icon: TrendingUp, title: "Demand-Based Stocking", desc: "We flag fast-moving items by dark-store zone so you restock what's actually selling." },
  { icon: ShieldCheck, title: "Order Accuracy Monitoring", desc: "Regular audits on fulfilment and cancellations so your seller score stays healthy." },
  { icon: MapPin, title: "Dark-Store Zone Mapping", desc: "We map your catalogue to the right serviceable dark stores near your warehouse." },
  { icon: Headphones, title: "Dedicated Account Manager", desc: "One point of contact for catalogue changes, escalations and monthly reporting." },
];

const processSteps = [
  { num: 1, title: "Share your business details", desc: "GST, FSSAI (for food/grocery) and warehouse location — we handle the paperwork." },
  { num: 2, title: "We set up your seller account", desc: "Account creation, category approval and store branding, done for you." },
  { num: 3, title: "Catalogue goes live", desc: "SEO-friendly listings with images, pricing and inventory synced to your stock." },
  { num: 4, title: "You start accepting orders", desc: "Go live on 10-minute delivery with a dedicated manager watching performance." },
];

const faqs = [
  { q: "Do I need a physical dark-store partnership?", a: "No — Big Basket assigns your catalogue to their nearest fulfilment centre based on your warehouse's serviceable zone. We handle the mapping during onboarding." },
  { q: "Can I sell the same catalogue on Blinkit or Zepto too?", a: "Yes. We can replicate a synced catalogue across all quick-commerce platforms you're onboarded on, so pricing and stock stay consistent." },
  { q: "How is inventory kept in sync?", a: "We set up a stock-update routine (manual or via sheet/API depending on your scale) so listed quantity always reflects real stock." },
];

/* ---------- 3D MOCKUP CARD ---------- */

function BigBasketMockup() {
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
          <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
          <span className="text-[11px] font-semibold text-white/70 tracking-wide">Quick Commerce Seller</span>
          <span className="w-2.5 h-2.5 rounded-full bg-brand-gold" />
        </div>

        {/* delivery ETA pill */}
        <div style={{ transform: "translateZ(46px)" }} className="flex items-center gap-2 bg-green-400/15 border border-green-400/30 rounded-xl px-3 py-2 mb-3">
          <Clock size={14} className="text-green-500" />
          <span className="text-[11px] text-green-200 font-medium">Delivering in 9 mins</span>
        </div>

        {/* order cards */}
        {[
          { icon: Package, label: "Order #A1042", sub: "3 items · Packed" },
          { icon: ShoppingCart, label: "Order #A1043", sub: "1 item · Picking" },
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

        {/* stock sync bar */}
        <div style={{ transform: "translateZ(34px)" }} className="bg-white/[0.06] border border-white/10 rounded-xl px-3 py-2.5">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[10px] text-white/60">Inventory synced</span>
            <span className="text-[10px] text-brand-gold font-semibold">Live</span>
          </div>
          <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-brand-gold to-green-400"
              initial={{ width: "0%" }}
              animate={{ width: "86%" }}
              transition={{ duration: 1.4, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>
        </div>

        {/* floating map pin badge, popped out in Z-space for depth */}
        <motion.div
          style={{ transform: "translateZ(70px)" }}
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -right-4 -top-4 w-11 h-11 rounded-full bg-gradient-to-br from-brand-gold to-green-400 flex items-center justify-center shadow-lg"
        >
          <MapPin size={18} className="text-brand-dark" />
        </motion.div>
      </motion.div>

      {/* ground shadow that breathes with the float animation */}
      <motion.div
        animate={{ scaleX: [1, 0.85, 1], opacity: [0.35, 0.2, 0.35] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="w-40 h-6 mx-auto mt-4 rounded-full bg-black/50 blur-xl"
      />
    </div>
  );
}

/* ---------- PAGE ---------- */

export default function BigBasketPage() {
  return (
    <>
      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden px-6 pt-32 pb-28 bg-[#15171c]">
        {/* ambient background */}
        <div className="absolute inset-0 -z-0 overflow-hidden pointer-events-none">
          <motion.div
            animate={{ scale: [1, 1.1, 1], opacity: [0.25, 0.4, 0.25] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute w-[30rem] h-[30rem] rounded-full bg-green-500/20 blur-[120px] top-[-10%] left-[-10%]"
          />
          <motion.div
            animate={{ scale: [1, 1.15, 1], opacity: [0.2, 0.35, 0.2] }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute w-[26rem] h-[26rem] rounded-full bg-brand-gold/15 blur-[110px] bottom-[-15%] right-[-8%]"
          />

          {/* signature: colorful illustrated basket overflowing with fresh produce */}
          <motion.svg
            viewBox="0 0 400 420"
            className="absolute w-[26rem] h-[28rem] right-[-3rem] bottom-[-4rem] drop-shadow-2xl"
            initial={{ rotate: -3 }}
            animate={{ rotate: [-3, 1, -3], y: [0, -10, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          >
            <defs>
              <linearGradient id="basketWeave" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#E4B65A" />
                <stop offset="100%" stopColor="#B9812F" />
              </linearGradient>
              <radialGradient id="appleShine" cx="35%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#FF8A7A" />
                <stop offset="100%" stopColor="#E0403A" />
              </radialGradient>
              <radialGradient id="orangeShine" cx="35%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#FFC069" />
                <stop offset="100%" stopColor="#F5941F" />
              </radialGradient>
            </defs>

            {/* soft ground shadow */}
            <ellipse cx="200" cy="392" rx="140" ry="16" fill="black" opacity="0.28" />

            {/* basket handle */}
            <path
              d="M 120 190 C 120 110, 280 110, 280 190"
              stroke="#8A5A22"
              strokeWidth="11"
              fill="none"
              strokeLinecap="round"
            />

            {/* basket body */}
            <path d="M 66 198 L 334 198 L 294 372 L 106 372 Z" fill="url(#basketWeave)" />
            {/* woven texture rows */}
            {[228, 258, 288, 318, 348].map((y) => {
              const inset = (y - 198) * 0.26;
              return (
                <path
                  key={y}
                  d={`M ${66 + inset} ${y} L ${334 - inset} ${y}`}
                  stroke="#8A5A22"
                  strokeWidth="3.5"
                  opacity="0.55"
                />
              );
            })}
            {/* rim */}
            <ellipse cx="200" cy="198" rx="134" ry="14" fill="#C99340" />
            <ellipse cx="200" cy="196" rx="128" ry="11" fill="#DCA950" />

            {/* leafy greens peeking at the back */}
            <path d="M 95 205 Q 70 165 110 150 Q 120 190 95 205 Z" fill="#3E8E4F" />
            <path d="M 305 205 Q 335 160 300 145 Q 288 190 305 205 Z" fill="#4CA35A" />
            <path d="M 150 190 Q 135 145 175 135 Q 180 175 150 190 Z" fill="#5BAE63" />

            {/* orange */}
            <circle cx="248" cy="176" r="30" fill="url(#orangeShine)" />
            <ellipse cx="238" cy="164" rx="9" ry="5" fill="white" opacity="0.35" />

            {/* apple */}
            <circle cx="188" cy="168" r="32" fill="url(#appleShine)" />
            <ellipse cx="176" cy="154" rx="10" ry="6" fill="white" opacity="0.4" />
            <path d="M 188 138 Q 184 122 196 116" stroke="#7A4A20" strokeWidth="4" fill="none" strokeLinecap="round" />
            <path d="M 194 122 Q 210 116 216 128 Q 202 132 194 122 Z" fill="#4CA35A" />

            {/* carrots */}
            <g transform="translate(140,205) rotate(-18)">
              <path d="M 0 0 L 14 0 L 7 46 Z" fill="#F0842A" />
              <path d="M 5 -4 Q -6 -16 -14 -8" stroke="#4CA35A" strokeWidth="4" fill="none" strokeLinecap="round" />
              <path d="M 9 -4 Q 7 -20 15 -22" stroke="#3E8E4F" strokeWidth="4" fill="none" strokeLinecap="round" />
              <path d="M 12 -4 Q 22 -14 28 -6" stroke="#5BAE63" strokeWidth="4" fill="none" strokeLinecap="round" />
            </g>

            {/* grapes cluster */}
            <g fill="#7B5AC9">
              <circle cx="218" cy="200" r="9" />
              <circle cx="230" cy="208" r="9" />
              <circle cx="212" cy="212" r="9" />
              <circle cx="224" cy="220" r="9" />
              <circle cx="236" cy="224" r="9" />
            </g>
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
          {/* breadcrumb */}
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2 text-sm text-white/50 mb-10"
          >
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight size={14} />
            <Link href="/services" className="hover:text-white transition-colors">Services</Link>
            <ChevronRight size={14} />
            <span className="text-green-500">Big Basket</span>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <div>
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="inline-flex items-center gap-2 border border-green-400/30 bg-green-400/10 rounded-full px-4 py-1.5 text-sm text-green-500 mb-7"
              >
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                Quick Commerce Onboarding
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
                  className="block bg-gradient-to-r from-brand-goldLight via-green-500 to-green-500 bg-clip-text text-transparent"
                >
                  Big Basket
                </motion.span>
              </h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.05 }}
                className="text-white/70 text-lg max-w-lg mb-9"
              >
                From account setup to catalogue sync and dark-store mapping — we get your
                brand live on 10-minute delivery, and keep it running smoothly after.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 }}
                className="flex flex-wrap gap-4"
              >
                <Link
                  href="/contact-us"
                  className="group relative overflow-hidden bg-gradient-to-r from-brand-gold to-green-400 text-brand-dark px-7 py-3.5 rounded-full font-semibold inline-flex items-center gap-2"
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
              <BigBasketMockup />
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

      {/* ================= WHY INSTAMART ================= */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="inline-block bg-green-400/10 text-green-700 text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
              Why Go Live With Us
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-brand-dark">
              Built for the pace of <span className="text-gradient-gold">10-minute delivery</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyBigBasket.map((w, i) => (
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
              Live on Big Basket in <span className="text-gradient-gold">4 simple steps</span>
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
          className="absolute w-[34rem] h-[34rem] rounded-full bg-green-500/20 blur-[130px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        />
        <div className="max-w-2xl mx-auto text-center relative z-10">
          <div className="flex justify-center gap-1 mb-5">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={16} className="text-brand-gold fill-brand-gold" />
            ))}
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to sell on <span className="bg-gradient-to-r from-brand-goldLight to-green-400 bg-clip-text text-transparent">Big Basket</span>?
          </h2>
          <p className="text-white/60 mb-8">
            Tell us about your catalogue and warehouse location — we'll take it from there.
          </p>
          <Link
            href="/contact-us"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-brand-gold to-green-400 text-brand-dark px-8 py-4 rounded-full font-semibold hover:shadow-[0_0_30px_rgba(252,128,25,0.35)] transition-shadow"
          >
            Start Onboarding →
          </Link>
        </div>
      </section>
    </>
  );
}

/* ---------- 3D TILT CARD (why-instamart grid) ---------- */

function TiltCard({
  feature,
  index,
}: {
  feature: { icon: typeof Zap; title: string; desc: string };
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
          className="w-11 h-11 rounded-xl bg-gradient-to-br from-brand-gold/20 to-green-400/20 flex items-center justify-center mb-4"
        >
          <feature.icon size={20} className="text-green-500" />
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
