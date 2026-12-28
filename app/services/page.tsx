"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  ShoppingBag, Store, Package, ShieldCheck, FileText, Star, UserPlus,
  ListChecks, Crown, Zap, Globe, Code, TrendingUp, FileCheck, Bot,
  Truck, ShoppingCart, Rocket,
} from "lucide-react";

/* ---------- DATA ---------- */

const marketplaceServices = [
  {
    icon: Store,
    name: "Amazon Seller Services",
    tagline: "Grow your brand on India's largest marketplace",
    services: [
      { icon: ShieldCheck, title: "Brand Registry", desc: "Trademark-backed brand protection and enhanced visibility." },
      { icon: Store, title: "Brand Store Setup", desc: "A professional storefront that boosts customer trust." },
      { icon: FileText, title: "A+ Listing", desc: "Keyword-rich A+ Content for better conversions and SEO." },
      { icon: Star, title: "Product Ratings & Reviews", desc: "Genuine feedback that improves sales performance." },
    ],
  },
  {
    icon: Package,
    name: "Flipkart Seller Services",
    tagline: "Expand your reach on Flipkart",
    services: [
      { icon: UserPlus, title: "Account Creation", desc: "Professional setup with GST, PAN & compliance checks." },
      { icon: ListChecks, title: "Product Listing", desc: "SEO-optimized products with keyword mapping." },
      { icon: Crown, title: "Monthly Handling", desc: "Complete account management & support." },
    ],
  },
  {
    icon: ShoppingBag,
    name: "Meesho, Myntra & Nykaa",
    tagline: "Social-commerce and fashion & beauty marketplaces",
    services: [
      { icon: UserPlus, title: "Seller Onboarding", desc: "Registration and catalogue setup, done for you." },
      { icon: ListChecks, title: "Catalogue Management", desc: "Ongoing listing updates and pricing optimization." },
      { icon: Crown, title: "Dedicated Support", desc: "A named account manager for day-to-day operations." },
    ],
  },
  {
    icon: Globe,
    name: "Etsy & eBay (Global Selling)",
    tagline: "Take your products to international buyers",
    services: [
      { icon: UserPlus, title: "Global Account Setup", desc: "Cross-border seller registration and payment setup." },
      { icon: ListChecks, title: "International Listings", desc: "Listings optimized for global search and buyers." },
      { icon: TrendingUp, title: "Growth Strategy", desc: "Pricing and promotion tuned for international markets." },
    ],
  },
];

const quickCommerce = [
  { icon: Zap, name: "Blinkit", desc: "Onboarding and catalogue management for 10-minute delivery.", href: "/services/blinkit" },
  { icon: Zap, name: "Zepto", desc: "Fast-track listing and inventory sync for Zepto sellers.", href: "/services/zepto" },
  { icon: ShoppingCart, name: "Swiggy Instamart", desc: "Complete seller account setup and order management.", href: "/services/swiggy" },
  { icon: Truck, name: "Big Basket", desc: "Catalogue onboarding and ongoing account handling.", href: "/services/bigbasket" },
];

const otherServices = [
  { icon: Code, title: "Website Development", desc: "Custom-coded, animated, fast-loading websites — no bloated page builders." },
  { icon: Rocket, title: "D2C Solutions", desc: "End-to-end setup for brands going direct-to-consumer." },
  { icon: TrendingUp, title: "Digital Marketing & SEO", desc: "SEO, SMO and ad campaigns that bring buyers, not just visitors." },
  { icon: Bot, title: "AI Product Listing", desc: "AI-generated, SEO-optimized listings published across platforms." },
  { icon: FileCheck, title: "GST & Business Registration", desc: "GST, IEC, Trademark, MSME and FSSAI — handled end-to-end." },
  { icon: ShieldCheck, title: "Product Compliance", desc: "FSSAI, BIS, EPR and pack label help for online sellers.", href: "/services/compliance" },
];

/* ---------- PAGE ---------- */

export default function ServicesPage() {
  return (
    <>
      {/* ================= HERO BANNER ================= */}
      <section className="hero-gradient px-6 pt-32 pb-20 text-center">
        <motion.span
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-block bg-white/10 border border-white/20 text-white text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-5"
        >
          What We Offer
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="font-display text-4xl md:text-5xl font-bold text-white mb-4"
        >
          Everything you need to <span className="text-gradient-gold">sell online</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25 }}
          className="text-white/70 max-w-xl mx-auto"
        >
          From marketplace account management to websites, quick commerce and business
          registration — one agency, every service your e-commerce business needs.
        </motion.p>
      </section>

      {/* ================= MARKETPLACE SERVICES ================= */}
      <section id="marketplace-services" className="py-24 px-6 bg-white scroll-mt-24">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="inline-block bg-brand-gold/10 text-brand-dark text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
              Marketplace Services
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-brand-dark">
              Sell on every <span className="text-gradient-gold">major platform</span>
            </h2>
          </div>

          <div className="space-y-16">
            {marketplaceServices.map((cat) => (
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
                      whileHover={{ y: -6 }}
                      className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm"
                    >
                      <div className="w-10 h-10 rounded-lg bg-brand-gold/10 flex items-center justify-center mb-4">
                        <s.icon size={18} className="text-brand-gold" />
                      </div>
                      <h4 className="font-display font-semibold text-brand-dark mb-1.5">{s.title}</h4>
                      <p className="text-sm text-gray-500 mb-4">{s.desc}</p>
                      <Link href="/contact-us" className="text-brand-gold text-sm font-semibold hover:underline">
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

      {/* ================= QUICK COMMERCE ================= */}
      <section id="quick-commerce" className="py-24 px-6 bg-gray-50 scroll-mt-24">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <span className="inline-block bg-white border border-gray-200 text-brand-dark text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
              Quick Commerce
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-brand-dark">
              Onboarding for <span className="text-gradient-gold">10-minute delivery</span> platforms
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {quickCommerce.map((q) => {
              const card = (
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -6 }}
                  className={`bg-white border border-gray-100 rounded-2xl p-6 shadow-sm text-center h-full ${q.href ? "cursor-pointer hover:shadow-md transition-shadow" : ""}`}
                >
                  <div className="w-12 h-12 rounded-xl bg-brand-gold/10 flex items-center justify-center mx-auto mb-4">
                    <q.icon size={22} className="text-brand-gold" />
                  </div>
                  <h4 className="font-display font-semibold text-brand-dark mb-1.5">{q.name}</h4>
                  <p className="text-sm text-gray-500">{q.desc}</p>
                </motion.div>
              );

              return q.href ? (
                <Link href={q.href} key={q.name} className="block h-full">
                  {card}
                </Link>
              ) : (
                <div key={q.name}>{card}</div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= OTHER SERVICES ================= */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <span className="inline-block bg-brand-gold/10 text-brand-dark text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
              Beyond Marketplaces
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-brand-dark">
              Full-stack <span className="text-gradient-gold">e-commerce support</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherServices.map((s) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ y: -6 }}
                className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm"
              >
                <div className="w-11 h-11 rounded-xl bg-brand-gold/10 flex items-center justify-center mb-4">
                  <s.icon size={20} className="text-brand-gold" />
                </div>
                <h3 className="font-display font-semibold text-brand-dark mb-2">{s.title}</h3>
                <p className="text-sm text-gray-500">{s.desc}</p>
                {"href" in s && s.href && (
                  <Link href={s.href} className="inline-block mt-4 text-brand-gold text-sm font-semibold hover:underline">
                    See details →
                  </Link>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="py-20 px-6 text-center hero-gradient">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display text-3xl md:text-4xl font-bold text-white mb-6 max-w-xl mx-auto"
        >
          Not sure which service you need?
        </motion.h2>
        <p className="text-white/70 mb-8 max-w-lg mx-auto">
          Tell us about your business and we'll recommend the right starting point.
        </p>
        <Link
          href="/contact-us"
          className="bg-white text-brand-dark px-8 py-3.5 rounded-full font-semibold hover:bg-brand-gold transition-colors inline-block"
        >
          Talk to Us →
        </Link>
      </section>
    </>
  );
}
