"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import ProfitCalculator from "@/components/ProfitCalculator";
import ClosingPanel from "@/components/page/ClosingPanel";
import PageHero from "@/components/page/PageHero";
import { primary, secondary, tile } from "@/components/page/styles";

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
      <PageHero title="Account management plans" intro="One monthly price. We run your seller accounts, you run your business." className="pb-52 md:pb-56">
        <div role="group" aria-label="Currency" className="inline-flex rounded-xl border border-ink/20 bg-ink/10 p-1">
          {(["inr", "usd"] as const).map((c) => (
            <button
              key={c}
              onClick={() => setCurrency(c)}
              aria-pressed={currency === c}
              className={`rounded-lg px-5 py-2.5 font-semibold transition-colors ${
                currency === c ? "bg-brand-gold text-brand-dark" : "text-ink hover:bg-ink/10"
              }`}
            >
              {c === "inr" ? "₹ Indian Rupee" : "$ US Dollars"}
            </button>
          ))}
        </div>
      </PageHero>

      <section className="relative -mt-36 px-4 sm:px-6 pb-20 md:pb-28">
        <div className="max-w-[88rem] mx-auto grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`flex flex-col p-6 sm:last:col-span-2 xl:last:col-span-1 ${
                plan.popular ? "rounded-2xl bg-night text-ink ring-2 ring-brand-gold shadow-lift" : `${tile} text-ink shadow-soft`
              }`}
            >
              <h2 className="flex items-center justify-between gap-2 font-display font-semibold text-xl">
                {plan.name}
                {plan.popular && <span className="text-sm font-medium text-accent">Most popular</span>}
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
                className={`text-center !px-3 !py-3 ${plan.popular ? primary : secondary}`}
              >
                Ask about {plan.name}
              </a>
            </div>
          ))}
        </div>
      </section>

      <ProfitCalculator />

      <ClosingPanel
        title="Not sure which plan fits?"
        text="Tell us your marketplace goals and we will recommend the right plan. No pressure, just honest advice."
        message="Hi, I need help choosing the right pricing plan for my business."
      />
    </>
  );
}
