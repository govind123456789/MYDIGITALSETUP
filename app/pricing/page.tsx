"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, IndianRupee, DollarSign } from "lucide-react";
import ProfitCalculator from "@/components/ProfitCalculator";

/* ---------- DATA ---------- */

type Plan = {
  name: string;
  priceINR: number;
  priceUSD: number;
  tagline: string;
  features: string[];
  popular?: boolean;
};

const plans: Plan[] = [
  {
    name: "Startup",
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

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="relative font-display text-4xl md:text-5xl font-semibold text-white mb-3"
        >
          Account Management Services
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
            className={`relative flex items-center gap-1.5 px-5 py-2 rounded-lg text-sm font-semibold transition-colors z-10 ${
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
            <IndianRupee size={14} /> Indian Rupee
          </button>
          <button
            onClick={() => setCurrency("usd")}
            className={`relative flex items-center gap-1.5 px-5 py-2 rounded-lg text-sm font-semibold transition-colors z-10 ${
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
      <section className="py-20 md:py-28 px-6">
        <div className="max-w-[1400px] mx-auto grid gap-px bg-line border border-line rounded-2xl overflow-hidden sm:grid-cols-2 xl:grid-cols-5">
          {plans.map((plan) => (
            <div key={plan.name} className={`flex flex-col p-6 ${plan.popular ? "bg-night text-white" : "bg-card"}`}>
              <h2 className="flex items-center justify-between gap-2 font-display font-semibold text-xl">
                {plan.name}
                {plan.popular && <span className="text-sm font-medium text-brand-goldLight">Most popular</span>}
              </h2>
              <p className="mt-5 font-display text-4xl font-semibold">
                {currency === "inr" ? `₹${plan.priceINR.toLocaleString("en-IN")}` : `$${plan.priceUSD}`}
              </p>
              <p className="mt-1 text-sm text-muted">a month, {plan.tagline.charAt(0).toLowerCase() + plan.tagline.slice(1)}</p>

              <ul className="space-y-2.5 mt-7 mb-8 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm">
                    <Check size={16} className="text-accent mt-0.5 shrink-0" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <a
                href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                  `Hi, I'm interested in the ${plan.name} plan (${
                    currency === "inr" ? `₹${plan.priceINR}` : `$${plan.priceUSD}`
                  }/month). Please share more details.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className={`text-center rounded-lg py-3 font-semibold transition-colors ${
                  plan.popular ? "bg-brand-gold text-brand-dark hover:bg-brand-goldLight" : "border border-ink/25 hover:border-ink"
                }`}
              >
                Ask about {plan.name}
              </a>
            </div>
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
          className="font-display text-3xl md:text-4xl font-semibold text-white mb-6 max-w-xl mx-auto"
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
          className="bg-white text-ink px-8 py-3.5 rounded-lg font-semibold hover:bg-brand-gold transition-colors inline-block"
        >
          Talk to us
        </a>
      </section>
    </>
  );
}
