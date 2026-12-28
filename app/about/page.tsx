"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  CheckCircle2,
  Target,
  Eye,
  Gem,
} from "lucide-react";
import StatCounter from "@/components/StatCounter";

/* ---------- DATA ---------- */

const offices = [
  {
    city: "Meerut Office",
    tag: "Serving Meerut & Western UP",
    address: "Shyam Plaza, Baghpat Road, Meerut, U.P. – 250002",
    phone: "+91-7078588977",
    mapQuery: "Shyam Plaza, Baghpat Road, Meerut, Uttar Pradesh 250002",
  },
  {
    city: "Rajasthan Office",
    tag: "Serving Rajasthan & Western India",
    address: "Falna (Pali), Rajasthan – 306116",
    phone: "+91-9828160900",
    mapQuery: "Falna, Pali, Rajasthan 306116",
  },
];

const team = [
  { initial: "A", name: "Anuj", role: "Business Consultant" },
  { initial: "M", name: "Mohit", role: "Web Developer" },
  { initial: "R", name: "Rishabh", role: "Ecommerce Manager" },
  { initial: "R", name: "Rajesh", role: "Account & Tax Manager" },
  { initial: "R", name: "Rahul", role: "Quick Commerce Expert" },
];

const deliverables = [
  {
    title: "Marketplace Launch & Scale",
    desc: "End-to-end onboarding, catalog, and growth management for sellers on Amazon, Flipkart, Meesho, and Myntra.",
  },
  {
    title: "Quick Commerce Expansion",
    desc: "Blinkit, Zepto, Swiggy Instamart, and Big Basket onboarding with catalog, pricing, and dark-store readiness.",
  },
  {
    title: "Account Management & Ads",
    desc: "Day-to-day order, inventory, and ad management so sellers can focus on their product, not the panel.",
  },
  {
    title: "Compliance & Reporting",
    desc: "GST-aligned marketplace compliance with transparent monthly reporting and a dedicated account manager.",
  },
];

const faqs = [
  {
    q: "What does My Digital Setups do?",
    a: "We manage seller accounts end-to-end across marketplaces like Amazon, Flipkart, Meesho, and Myntra, along with quick commerce platforms such as Blinkit, Zepto, Swiggy Instamart, and Big Basket.",
  },
  {
    q: "Do you work with new sellers who haven't launched yet?",
    a: "Yes — we handle onboarding from scratch, including catalog setup and account activation, as well as growth for existing sellers.",
  },
  {
    q: "Does My Digital Setups serve businesses outside Meerut and Rajasthan?",
    a: "Yes, we work with sellers across India remotely, with our two offices in Meerut (UP) and Falna (Rajasthan) as our operational bases.",
  },
  {
    q: "What makes My Digital Setups different from other agencies?",
    a: "One team owns your entire marketplace presence — catalog, ads, compliance, and reporting — instead of juggling separate vendors for each.",
  },
  {
    q: "How do I get started?",
    a: "Book a free strategy call and our team will review your catalogue and category to recommend the right platforms and plan.",
  },
];

/* ---------- PAGE ---------- */

export default function AboutPage() {
  return (
    <>
      {/* ================= HERO ================= */}
      <section className="hero-gradient relative px-6 pt-32 pb-24 overflow-hidden">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-[3fr_2fr] gap-12 lg:gap-20 items-end">
          <div>
            <h1 className="font-display text-4xl md:text-6xl font-semibold text-white leading-[1.05]">
              We don&apos;t just market brands. We build businesses.
            </h1>
            <p className="text-lg text-white/80 max-w-xl mt-6">
              My Digital Setups began with hands-on marketplace work in Meerut and Falna. Today we manage seller growth
              across Amazon, Flipkart, Meesho, Myntra and the leading quick commerce platforms.
            </p>
          </div>
          <ul className="divide-y divide-line border-y border-line">
            {offices.map((office) => (
              <li key={office.city} className="py-5">
                <p className="font-display text-lg font-semibold text-white">{office.city}</p>
                <p className="mt-1 text-white/80">{office.address}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ================= OUR STORY ================= */}
      <section className="py-24 px-6 bg-page">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="border border-line rounded-2xl p-8 md:p-10"
          >
            <h2 className="font-display text-2xl md:text-3xl font-semibold text-ink mb-6">
              Our Story
            </h2>
            <div className="space-y-5 text-muted leading-relaxed">
              <p>
                We saw Indian sellers struggle with fragmented vendors — one
                agency for ads, another for the marketplace panel, a CA for
                GST, and no one owning the full picture. My Digital Setups was
                built to fix that.
              </p>
              <p>
                With focused marketplace operations experience, we help sellers
                list, launch, and scale across Amazon, Flipkart, Meesho, Myntra,
                and quick commerce platforms — from Meerut, Uttar Pradesh to
                Falna, Rajasthan.
              </p>
              <p>
                Our motto is simple: <strong className="text-ink">CONSULT · GROW · SUCCEED</strong>.
                Every engagement starts with a free strategy call and includes a
                dedicated account manager throughout.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= MISSION / VISION / VALUES ================= */}
      <section className="py-24 px-6 bg-wash">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
            {[
              {
                icon: Target,
                title: "Mission",
                text: "Consult smarter, grow faster, succeed sustainably",
              },
              {
                icon: Eye,
                title: "Vision",
                text: "A trusted marketplace & quick commerce growth partner for Indian sellers",
              },
              {
                icon: Gem,
                title: "Values",
                text: "Transparency · Results · Client-first · Compliance",
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card border border-line rounded-2xl p-8 text-center"
              >
                <item.icon className="text-accent mx-auto mb-4" size={28} />
                <h3 className="font-display font-semibold text-ink mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-muted">{item.text}</p>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <StatCounter value={9} suffix="+" label="Marketplaces Managed" />
            <StatCounter value={4} label="Quick Commerce Platforms" />
            <StatCounter value={2} label="Office Locations" />
            <StatCounter value={5} label="Dedicated Team Members" />
          </div>
        </div>
      </section>

      {/* ================= OUR OFFICES ================= */}
      <section className="py-24 px-6 bg-page">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-ink text-center mb-14">
            Our Offices
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-4xl mx-auto">
            {offices.map((office, i) => (
              <motion.div
                key={office.city}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="border border-line rounded-2xl overflow-hidden"
              >
                <iframe
                  title={`Map - ${office.city}`}
                  src={`https://www.google.com/maps?q=${encodeURIComponent(office.mapQuery)}&output=embed`}
                  width="100%"
                  height="220"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full border-0"
                />
                <div className="p-6">
                  <h3 className="font-display font-semibold text-lg text-ink mb-1">
                    {office.city}
                  </h3>
                  <p className="text-xs font-semibold text-accent mb-3">
                    {office.tag}
                  </p>
                  <p className="flex items-start gap-2 text-sm text-muted mb-2">
                    <MapPin size={16} className="text-accent mt-0.5 shrink-0" />
                    {office.address}
                  </p>
                  <a
                    href={`tel:${office.phone}`}
                    className="flex items-center gap-2 text-sm text-muted hover:text-accent transition-colors"
                  >
                    <Phone size={16} className="text-accent shrink-0" />
                    {office.phone}
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= OUR TEAM ================= */}
      <section className="py-24 px-6 bg-wash">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-ink mb-3">
            The People Behind Your Growth
          </h2>
          <p className="text-muted max-w-xl mx-auto mb-14">
            Dedicated specialists across ecommerce, quick commerce, web, and
            compliance
          </p>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {team.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-card border border-line rounded-2xl p-6"
              >
                <div className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center bg-wash text-brand-dark font-display font-semibold text-xl">
                  {member.initial}
                </div>
                <h3 className="font-display font-semibold text-ink">
                  {member.name}
                </h3>
                <p className="text-xs text-muted mt-1">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= WHAT WE DELIVER ================= */}
      <section className="py-24 px-6 bg-page">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-ink mb-3">
              What We Deliver for Clients
            </h2>
            <p className="text-muted max-w-xl mx-auto">
              Real outcomes across marketplaces, quick commerce, and compliance
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {deliverables.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="border border-line rounded-2xl p-8"
              >
                <h3 className="font-display font-semibold text-lg text-ink mb-3">
                  {item.title}
                </h3>
                <p className="text-muted text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section className="py-24 px-6 bg-wash">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-ink">
              Frequently Asked Questions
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
                className="bg-card border border-line rounded-2xl p-6"
              >
                <div className="flex items-start gap-3 mb-2">
                  <CheckCircle2 size={18} className="text-accent shrink-0 mt-0.5" />
                  <h3 className="font-display font-semibold text-ink">{f.q}</h3>
                </div>
                <p className="text-muted text-sm pl-8">{f.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="py-24 px-6 bg-night relative overflow-hidden">
        <div className="max-w-2xl mx-auto text-center relative z-10">
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-white mb-4">
            Join Our Growing Sellers
          </h2>
          <p className="text-white/60 mb-8">
            Book your free strategy call today. No obligation.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="tel:+919828160900"
              className="inline-flex items-center gap-2 bg-brand-green hover:bg-brand-mint text-brand-dark px-8 py-4 rounded-lg font-semibold"
            >
              Call +91 9828160900
            </a>
            <a
              href="https://wa.me/919828160900?text=Hi%20My%20Digital%20Setups!%20I'm%20interested%20in%20growing%20my%20business%20across%20marketplaces."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-white/30 text-white px-8 py-4 rounded-lg font-semibold hover:bg-white/10 transition-colors"
            >
              WhatsApp Now
            </a>
            <Link
              href="/contact-us"
              className="inline-flex items-center gap-2 border border-white/20 text-white px-8 py-4 rounded-lg font-semibold hover:bg-white/10 transition-colors"
            >
              Fill Contact Form ↓
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
