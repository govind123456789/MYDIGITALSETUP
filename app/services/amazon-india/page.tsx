"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import {
  ArrowLeft, ChevronRight, Package, TrendingUp, ShieldCheck,
  BadgeCheck, Headphones, Truck, CheckCircle2, Star, FileText, Warehouse, IndianRupee,
} from "lucide-react";
import StatCounter from "@/components/StatCounter";

/* ---------- DATA ---------- */

const floatIcons = [
  { Icon: Truck, left: 8, top: 18, size: 22, duration: 6.5, delay: 0 },
  { Icon: IndianRupee, left: 90, top: 24, size: 20, duration: 7.2, delay: 0.6 },
  { Icon: Warehouse, left: 14, top: 74, size: 22, duration: 8, delay: 1.2 },
  { Icon: BadgeCheck, left: 86, top: 70, size: 22, duration: 6.8, delay: 0.3 },
  { Icon: Package, left: 50, top: 10, size: 18, duration: 7.6, delay: 1.6 },
];

const heroLine1 = "Launch Your Brand on".split(" ");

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
  { value: 48, suffix: "h", label: "Average time to go live" },
  { value: 300, suffix: "+", label: "Sellers onboarded" },
  { value: 97, suffix: "%", label: "Account health maintained" },
  { value: 25, suffix: "+", label: "Categories launched" },
];

const whyAmazonIndia = [
  { icon: FileText, title: "GST & Category Approval", desc: "GST registration checks, brand approval and gated category unlocks handled so your listings go live without rejections." },
  { icon: Package, title: "Catalogue & FBA Setup", desc: "SEO-optimized listings with Fulfilled by Amazon (FBA) configured so your products qualify for Prime delivery." },
  { icon: TrendingUp, title: "Ads & Ranking Support", desc: "Sponsored Products campaigns and keyword tuning to get your listings visible against competing brands." },
  { icon: ShieldCheck, title: "Account Health Monitoring", desc: "Regular audits on order defect rate and policy compliance so your account stays in good standing." },
  { icon: BadgeCheck, title: "Brand Registry Assistance", desc: "We help you enroll in Amazon Brand Registry for A+ content, storefronts and counterfeit protection." },
  { icon: Headphones, title: "Dedicated Account Manager", desc: "One point of contact for catalogue changes, escalations and monthly performance reporting." },
];

const processSteps = [
  { num: 1, title: "Share your business details", desc: "GST, brand documents and product category — we handle the seller account paperwork." },
  { num: 2, title: "We set up your seller account", desc: "Account creation, category approval and FBA enrollment, done for you end-to-end." },
  { num: 3, title: "Catalogue goes live", desc: "SEO-friendly listings with images, pricing and inventory synced to qualify for Prime badge." },
  { num: 4, title: "You start accepting orders", desc: "Go live on Amazon India with a dedicated manager watching account health and ad performance." },
];

const faqs = [
  { q: "Do I need a trademark to sell on Amazon India?", a: "Not to sell, but a registered or applied-for trademark is required for Brand Registry, which unlocks A+ content and stronger listing protection. We can guide you on this if you don't have one yet." },
  { q: "What's the difference between FBA and self-ship (Easy Ship)?", a: "FBA means Amazon stores and ships your inventory, qualifying you for the Prime badge. Easy Ship means you pack orders but Amazon handles pickup and delivery. We help you choose based on your catalogue and volume." },
  { q: "How long does category approval usually take?", a: "Ungated categories go live immediately after listing. Gated categories (like grocery, jewellery or supplements) can take a few days to a couple of weeks depending on documentation — we manage this process for you." },
];

/* ---------- 3D MOCKUP CARD ---------- */

function AmazonIndiaMockup() {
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
          <span className="w-2.5 h-2.5 rounded-full bg-orange-400" />
          <span className="text-[11px] font-semibold text-white/70 tracking-wide">Amazon India Seller</span>
          <span className="w-2.5 h-2.5 rounded-full bg-brand-gold" />
        </div>

        {/* Prime badge pill */}
        <div style={{ transform: "translateZ(46px)" }} className="flex items-center gap-2 bg-orange-400/15 border border-orange-400/30 rounded-xl px-3 py-2 mb-3">
          <BadgeCheck size={14} className="text-orange-400" />
          <span className="text-[11px] text-orange-200 font-medium">Prime badge · FBA enabled</span>
        </div>

        {/* order cards */}
        {[
          { icon: Package, label: "Order #IN-2291", sub: "2 items · Packed" },
          { icon: Truck, label: "Order #IN-2292", sub: "1 item · Dispatched" },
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

        {/* account health bar */}
        <div style={{ transform: "translateZ(34px)" }} className="bg-white/[0.06] border border-white/10 rounded-xl px-3 py-2.5">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[10px] text-white/60">Account health</span>
            <span className="text-[10px] text-brand-gold font-semibold">Healthy</span>
          </div>
          <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-brand-gold to-orange-400"
              initial={{ width: "0%" }}
              animate={{ width: "91%" }}
              transition={{ duration: 1.4, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>
        </div>

        {/* floating rupee badge */}
        <motion.div
          style={{ transform: "translateZ(70px)" }}
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -right-4 -top-4 w-11 h-11 rounded-full bg-gradient-to-br from-brand-gold to-orange-400 flex items-center justify-center shadow-lg"
        >
          <IndianRupee size={18} className="text-brand-dark" />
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

export default function AmazonIndiaPage() {
  return (
    <>
      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden px-6 pt-32 pb-28 bg-[#15171c]">
        <div className="absolute inset-0 -z-0 overflow-hidden pointer-events-none">
          <motion.div
            animate={{ scale: [1, 1.1, 1], opacity: [0.25, 0.4, 0.25] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute w-[30rem] h-[30rem] rounded-full bg-orange-500/20 blur-[120px] top-[-10%] left-[-10%]"
          />
          <motion.div
            animate={{ scale: [1, 1.15, 1], opacity: [0.2, 0.35, 0.2] }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute w-[26rem] h-[26rem] rounded-full bg-brand-gold/15 blur-[110px] bottom-[-15%] right-[-8%]"
          />

          {/* signature: warehouse shelf with packages and a delivery arrow badge */}
          <motion.svg
            viewBox="0 0 400 420"
            className="absolute w-[26rem] h-[28rem] right-[-3rem] bottom-[-4rem] drop-shadow-2xl"
            initial={{ rotate: -3 }}
            animate={{ rotate: [-3, 1, -3], y: [0, -10, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          >
            <defs>
              <linearGradient id="shelfWood" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#E4B65A" />
                <stop offset="100%" stopColor="#B9812F" />
              </linearGradient>
              <linearGradient id="boxTan" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#E6C48C" />
                <stop offset="100%" stopColor="#C89A55" />
              </linearGradient>
            </defs>

            <ellipse cx="200" cy="392" rx="140" ry="16" fill="black" opacity="0.28" />

            {/* shelving frame */}
            <rect x="60" y="120" width="14" height="250" fill="#7A5A34" />
            <rect x="326" y="120" width="14" height="250" fill="#7A5A34" />
            <rect x="60" y="150" width="280" height="10" fill="url(#shelfWood)" />
            <rect x="60" y="250" width="280" height="10" fill="url(#shelfWood)" />
            <rect x="60" y="350" width="280" height="10" fill="url(#shelfWood)" />

            {/* boxes row 1 */}
            <g>
              <rect x="82" y="176" width="60" height="60" rx="4" fill="url(#boxTan)" />
              <path d="M 82 200 L 142 200 M 112 176 L 112 236" stroke="#7A5A34" strokeWidth="2.5" />
              <rect x="156" y="188" width="46" height="48" rx="4" fill="#7B5AC9" opacity="0.9" />
              <path d="M 156 206 L 202 206" stroke="#4B3789" strokeWidth="2.5" />
              <rect x="216" y="182" width="52" height="54" rx="4" fill="url(#boxTan)" />
              <path d="M 216 203 L 268 203 M 242 182 L 242 236" stroke="#7A5A34" strokeWidth="2.5" />
              <rect x="282" y="192" width="42" height="44" rx="4" fill="#4CA35A" opacity="0.9" />
            </g>

            {/* boxes row 2 */}
            <g>
              <rect x="90" y="272" width="52" height="54" rx="4" fill="#F0842A" opacity="0.92" />
              <path d="M 90 293 L 142 293" stroke="#9A501A" strokeWidth="2.5" />
              <rect x="160" y="266" width="60" height="60" rx="4" fill="url(#boxTan)" />
              <path d="M 160 290 L 220 290 M 190 266 L 190 326" stroke="#7A5A34" strokeWidth="2.5" />
              <rect x="234" y="278" width="46" height="48" rx="4" fill="#3E8E4F" opacity="0.9" />
              <rect x="292" y="270" width="34" height="56" rx="4" fill="url(#boxTan)" />
              <path d="M 292 292 L 326 292" stroke="#7A5A34" strokeWidth="2.5" />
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
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2 text-sm text-white/50 mb-10"
          >
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight size={14} />
            <Link href="/services" className="hover:text-white transition-colors">Services</Link>
            <ChevronRight size={14} />
            <span className="text-orange-400">Amazon India</span>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <div>
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="inline-flex items-center gap-2 border border-orange-400/30 bg-orange-400/10 rounded-full px-4 py-1.5 text-sm text-orange-300 mb-7"
              >
                <span className="w-2 h-2 rounded-full bg-orange-400 animate-pulse" />
                Marketplace Onboarding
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
                  className="block bg-gradient-to-r from-brand-goldLight via-orange-400 to-orange-400 bg-clip-text text-transparent"
                >
                  Amazon India
                </motion.span>
              </h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.05 }}
                className="text-white/70 text-lg max-w-lg mb-9"
              >
                From account setup to FBA, Brand Registry and account health — we get your
                catalogue live and Prime-eligible on India&apos;s biggest marketplace.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 }}
                className="flex flex-wrap gap-4"
              >
                <Link
                  href="/contact-us"
                  className="group relative overflow-hidden bg-gradient-to-r from-brand-gold to-orange-400 text-brand-dark px-7 py-3.5 rounded-full font-semibold inline-flex items-center gap-2"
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
              <AmazonIndiaMockup />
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

      {/* ================= WHY AMAZON INDIA ================= */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="inline-block bg-orange-400/10 text-orange-700 text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
              Why Go Live With Us
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-brand-dark">
              Built to get your catalogue <span className="text-gradient-gold">Prime-ready</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyAmazonIndia.map((w, i) => (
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
              Live on Amazon India in <span className="text-gradient-gold">4 simple steps</span>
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
          className="absolute w-[34rem] h-[34rem] rounded-full bg-orange-500/20 blur-[130px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        />
        <div className="max-w-2xl mx-auto text-center relative z-10">
          <div className="flex justify-center gap-1 mb-5">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={16} className="text-brand-gold fill-brand-gold" />
            ))}
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to sell on <span className="bg-gradient-to-r from-brand-goldLight to-orange-400 bg-clip-text text-transparent">Amazon India</span>?
          </h2>
          <p className="text-white/60 mb-8">
            Tell us about your catalogue and category — we&apos;ll take it from there.
          </p>
          <Link
            href="/contact-us"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-brand-gold to-orange-400 text-brand-dark px-8 py-4 rounded-full font-semibold hover:shadow-[0_0_30px_rgba(252,128,25,0.35)] transition-shadow"
          >
            Start Onboarding →
          </Link>
        </div>
      </section>
    </>
  );
}

/* ---------- 3D TILT CARD (why-amazon-india grid) ---------- */

function TiltCard({
  feature,
  index,
}: {
  feature: { icon: typeof Package; title: string; desc: string };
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
          className="w-11 h-11 rounded-xl bg-gradient-to-br from-brand-gold/20 to-orange-400/20 flex items-center justify-center mb-4"
        >
          <feature.icon size={20} className="text-orange-500" />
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
