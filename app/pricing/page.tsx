"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, IndianRupee, DollarSign } from "lucide-react";
import ProfitCalculator from "@/components/ProfitCalculator";

/* ---------- DATA ---------- */

type Plan = {
  name: string;
  ribbon: string;
  ribbonColor: string;
  priceINR: number;
  priceUSD: number;
  tagline: string;
  features: string[];
  popular?: boolean;
};

const plans: Plan[] = [
  {
    name: "Startup",
    ribbon: "STARTUP",
    ribbonColor: "from-sky-500 to-blue-600",
    priceINR: 9999,
    priceUSD: 120,
    tagline: "For India Marketplace",
    features: [
      "Amazon.in, Flipkart, Meesho, Jiomart",
      "Marketplace: 3 Choice",
      "Listing: Up to 150 SKU",
      "Listing Optimization: 50 Listings",
      "Advertisement Optimization",
      "Keyword Optimization",
      "A/c Health Management",
      "Brand Protection",
      "FBA Upsell / FBF",
      "Easy Ship Prime Upsell",
      "Brand Approval / GTIN Exemption",
      "Plan of Action",
      "Amazon Local Shop",
      "Complete Account Management",
    ],
  },
  {
    name: "Silver",
    ribbon: "SILVER",
    ribbonColor: "from-amber-300 to-yellow-500",
    priceINR: 14999,
    priceUSD: 180,
    tagline: "For India Marketplace",
    features: [
      "Amazon, Flipkart, Meesho, Jiomart",
      "Marketplace: 3 Choice",
      "Listing: 300+ SKU",
      "Listing Optimization: 150 Listings",
      "Advertisement Optimization",
      "Keyword Optimization",
      "A/c Health Management",
      "Brand Protection",
      "FBA Upsell / FBF",
      "Easy Ship Prime Upsell",
      "Brand Approval / GTIN Exemption",
      "Plan of Action",
      "Amazon Local Shop",
      "F-Assured Smart Fulfillment (Flipkart)",
      "A+ Catalog: 5 A+ Pages",
      "Seller Flex",
      "Complete Account Management",
    ],
  },
  {
    name: "Gold",
    ribbon: "GOLD",
    ribbonColor: "from-emerald-400 to-green-600",
    priceINR: 24990,
    priceUSD: 299,
    tagline: "For India Marketplace",
    popular: true,
    features: [
      "Amazon, Walmart, eBay",
      "Marketplace: 3 Choice",
      "Listing: 150 SKU",
      "Listing Optimization: 50 Listings",
      "Advertisement Optimization",
      "A/c Health Management",
      "Brand Protection",
      "FBA Upsell",
      "Organic Promotions",
      "FBA Management",
      "Brand Approval / GTIN Exemption",
      "Plan of Action",
      "Sale Boost",
      "Amazon Local Shop",
      "A+ Catalog: 10 A+ Pages",
      "Complete Account Management",
    ],
  },
  {
    name: "Premium",
    ribbon: "PREMIUM",
    ribbonColor: "from-orange-400 to-orange-600",
    priceINR: 41500,
    priceUSD: 499,
    tagline: "For India Marketplace",
    features: [
      "Amazon, Walmart, eBay/Etsy",
      "Marketplace: 3 Choice",
      "Listing: 300 SKU",
      "Listing Optimization: 200 Listings",
      "Advertisement Optimization",
      "Keyword Optimization",
      "Organic Promotions",
      "A/c Health Management",
      "Brand Protection",
      "FBA Management",
      "Brand Approval / GTIN Exemption",
      "Plan of Action",
      "Amazon Local Shop",
      "A+ Catalog: 20 A+ Pages",
      "Sale Boost",
      "Complete Account Management",
    ],
  },
  {
    name: "Platinum",
    ribbon: "PLATINUM",
    ribbonColor: "from-rose-400 to-pink-600",
    priceINR: 82999,
    priceUSD: 999,
    tagline: "For India Marketplace",
    features: [
      "Amazon, Walmart, eBay/Etsy",
      "Marketplace: 3 Choice",
      "Listing: 1000 SKU",
      "Listing Optimization: 500 Listings",
      "Advertisement Optimization",
      "Organic & Inorganic Promotions",
      "Performance A/c Health Management",
      "Keyword Optimization",
      "Brand Protection",
      "FBA Upsell",
      "FBA Management",
      "Brand Approval / GTIN Exemption",
      "Plan of Action",
      "Amazon Brand Store",
      "A+ Catalog: 40 A+ Pages",
      "Sale Boost",
      "Complete Account Management",
    ],
  },
];

const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919828160900";

export default function PricingPage() {
  const [currency, setCurrency] = useState<"inr" | "usd">("inr");

  return (
    <>
      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden hero-gradient px-6 pt-32 pb-20 text-center">
        {/* floating glow orbs */}
        <motion.div
          className="absolute -top-20 -left-20 w-72 h-72 bg-brand-gold/20 rounded-full blur-3xl"
          animate={{ x: [0, 30, 0], y: [0, 20, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -bottom-24 -right-10 w-80 h-80 bg-purple-600/20 rounded-full blur-3xl"
          animate={{ x: [0, -25, 0], y: [0, -15, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        />

        <motion.span
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative inline-block bg-white/10 border border-white/20 text-white text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-5"
        >
          Simple, Transparent Pricing
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="relative font-display text-4xl md:text-5xl font-bold text-white mb-3"
        >
          Account Management <span className="text-gradient-gold">Services</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="relative text-white/70 mb-10"
        >
          Monthly Subscription
        </motion.p>

        {/* Currency toggle */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="relative inline-flex items-center bg-white/10 border border-white/20 rounded-full p-1"
        >
          <button
            onClick={() => setCurrency("inr")}
            className={`relative flex items-center gap-1.5 px-5 py-2 rounded-full text-sm font-semibold transition-colors z-10 ${
              currency === "inr" ? "text-brand-dark" : "text-white/70"
            }`}
          >
            {currency === "inr" && (
              <motion.span
                layoutId="currency-pill"
                className="absolute inset-0 bg-white rounded-full -z-10"
                transition={{ type: "spring", duration: 0.4 }}
              />
            )}
            <IndianRupee size={14} /> India Rupee
          </button>
          <button
            onClick={() => setCurrency("usd")}
            className={`relative flex items-center gap-1.5 px-5 py-2 rounded-full text-sm font-semibold transition-colors z-10 ${
              currency === "usd" ? "text-brand-dark" : "text-white/70"
            }`}
          >
            {currency === "usd" && (
              <motion.span
                layoutId="currency-pill"
                className="absolute inset-0 bg-white rounded-full -z-10"
                transition={{ type: "spring", duration: 0.4 }}
              />
            )}
            <DollarSign size={14} /> US Dollars
          </button>
        </motion.div>
      </section>

      {/* ================= PRICING CARDS ================= */}
      <section className="py-24 px-6 bg-brand-darker">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 items-start">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -10 }}
              className={`relative flex flex-col bg-[#12141a] border rounded-2xl p-6 overflow-hidden ${
                plan.popular
                  ? "border-brand-gold shadow-[0_0_35px_rgba(212,175,55,0.25)] lg:scale-105"
                  : "border-white/10"
              }`}
            >
              {plan.popular && (
                <motion.span
                  initial={{ opacity: 0, y: -8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="absolute top-0 left-1/2 -translate-x-1/2 bg-brand-gold text-brand-dark text-[10px] font-bold uppercase tracking-widest px-4 py-1 rounded-b-lg"
                >
                  Most Popular
                </motion.span>
              )}

              {/* corner ribbon */}
              <div
                className={`absolute top-0 right-0 w-28 h-28 overflow-hidden pointer-events-none`}
              >
                <div
                  className={`absolute top-[18px] right-[-34px] w-[140px] rotate-45 bg-gradient-to-r ${plan.ribbonColor} text-white text-[10px] font-bold uppercase tracking-widest text-center py-1 shadow-md`}
                >
                  {plan.ribbon}
                </div>
              </div>

              <h3 className="text-gray-300 font-display font-semibold text-lg mt-3">{plan.name}</h3>

              <div className="mt-2 mb-1">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={currency}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="font-display text-3xl font-bold text-white inline-block"
                  >
                    {currency === "inr" ? `₹${plan.priceINR.toLocaleString("en-IN")}` : `$${plan.priceUSD}`}
                  </motion.span>
                </AnimatePresence>
              </div>
              <p className="text-xs text-gray-500 mb-6">{plan.tagline}</p>

              <ul className="space-y-2.5 mb-8 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-[13px] text-gray-300 leading-snug">
                    <Check size={14} className="text-brand-gold mt-0.5 shrink-0" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                  `Hi, I'm interested in the ${plan.name} plan (${
                    currency === "inr" ? `₹${plan.priceINR}` : `$${plan.priceUSD}`
                  }/month). Please share more details.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className={`text-center border rounded-full py-2.5 text-xs font-bold uppercase tracking-widest transition-colors ${
                  plan.popular
                    ? "bg-brand-gold border-brand-gold text-brand-dark hover:bg-brand-goldLight"
                    : "border-white/20 text-white hover:bg-white hover:text-brand-dark"
                }`}
              >
                Send Message
              </motion.a>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================= PROFIT CALCULATOR ================= */}
      <ProfitCalculator />

      {/* ================= CTA ================= */}
      <section className="py-20 px-6 text-center hero-gradient">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display text-3xl md:text-4xl font-bold text-white mb-6 max-w-xl mx-auto"
        >
          Not sure which plan fits your business?
        </motion.h2>
        <p className="text-white/70 mb-8 max-w-lg mx-auto">
          Tell us your marketplace goals and we'll recommend the right plan — no pressure, just honest advice.
        </p>
        <a
          href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
            "Hi, I need help choosing the right pricing plan for my business."
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-white text-brand-dark px-8 py-3.5 rounded-full font-semibold hover:bg-brand-gold transition-colors inline-block"
        >
          Talk to Us →
        </a>
      </section>
    </>
  );
}
