"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  CheckCircle2,
  Star,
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
        <div className="max-w-6xl mx-auto">
          <motion.span
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block bg-white/10 border border-brand-gold/40 text-brand-goldLight text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-6"
          >
            About us
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-display text-4xl md:text-6xl font-bold text-white leading-tight max-w-3xl"
          >
            We Don&apos;t Just Market Brands —{" "}
            <span className="text-gradient-gold">We Build Businesses</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.25 }}
            className="text-white/70 max-w-xl mt-6"
          >
            My Digital Setups began with hands-on marketplace operations work in
            Meerut &amp; Falna. Today we manage seller growth across Amazon,
            Flipkart, Meesho, Myntra, and leading quick commerce platforms — from
            two dedicated offices in North &amp; West India.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="mt-14 bg-[#0d0e11] border border-white/10 rounded-2xl p-6 max-w-md ml-auto"
          >
            <div className="space-y-3">
              {offices.map((office) => (
                <div key={office.city} className="flex items-center gap-3">
                  <span className="w-2.5 h-2.5 rounded-full bg-brand-gold shrink-0" />
                  <span className="text-sm font-semibold text-white">
                    {office.city}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= OUR STORY ================= */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="border border-gray-100 rounded-2xl p-8 md:p-10 shadow-sm"
          >
            <h2 className="font-display text-2xl md:text-3xl font-bold text-brand-dark mb-6">
              Our Story
            </h2>
            <div className="space-y-5 text-gray-600 leading-relaxed">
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
                Our motto is simple: <strong className="text-brand-dark">CONSULT · GROW · SUCCEED</strong>.
                Every engagement starts with a free strategy call and includes a
                dedicated account manager throughout.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= MISSION / VISION / VALUES ================= */}
      <section className="py-24 px-6 bg-gray-50">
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
                className="bg-white border border-gray-100 rounded-2xl p-8 text-center shadow-sm"
              >
                <item.icon className="text-brand-gold mx-auto mb-4" size={28} />
                <h3 className="font-display font-bold text-brand-dark mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-500">{item.text}</p>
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
      <section className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-brand-dark text-center mb-14">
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
                className="border border-gray-100 rounded-2xl overflow-hidden shadow-sm"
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
                  <h3 className="font-display font-bold text-lg text-brand-dark mb-1">
                    {office.city}
                  </h3>
                  <p className="text-xs font-semibold text-brand-gold mb-3">
                    {office.tag}
                  </p>
                  <p className="flex items-start gap-2 text-sm text-gray-600 mb-2">
                    <MapPin size={16} className="text-brand-gold mt-0.5 shrink-0" />
                    {office.address}
                  </p>
                  <a
                    href={`tel:${office.phone}`}
                    className="flex items-center gap-2 text-sm text-gray-600 hover:text-brand-gold transition-colors"
                  >
                    <Phone size={16} className="text-brand-gold shrink-0" />
                    {office.phone}
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= OUR TEAM ================= */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto text-center">
          <span className="inline-block text-brand-gold text-xs font-semibold uppercase tracking-widest mb-4">
            Our Team
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-brand-dark mb-3">
            The People Behind Your Growth
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto mb-14">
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
                className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm"
              >
                <div className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center bg-gradient-to-br from-brand-gold to-brand-goldLight text-brand-dark font-display font-bold text-xl">
                  {member.initial}
                </div>
                <h3 className="font-display font-bold text-brand-dark">
                  {member.name}
                </h3>
                <p className="text-xs text-gray-500 mt-1">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= WHAT WE DELIVER ================= */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <span className="inline-block text-brand-gold text-xs font-semibold uppercase tracking-widest mb-4">
              Our Work
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-brand-dark mb-3">
              What We Deliver for Clients
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto">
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
                className="border border-gray-100 rounded-2xl p-8 shadow-sm"
              >
                <h3 className="font-display font-bold text-lg text-brand-dark mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-500 text-sm">{item.desc}</p>
              </motion.div>
            ))}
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
              Frequently Asked <span className="text-gradient-gold">Questions</span>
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
          className="absolute w-[34rem] h-[34rem] rounded-full bg-brand-gold/20 blur-[130px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        />
        <div className="max-w-2xl mx-auto text-center relative z-10">
          <div className="flex justify-center gap-1 mb-5">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={16} className="text-brand-gold fill-brand-gold" />
            ))}
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
            Join Our Growing Sellers
          </h2>
          <p className="text-white/60 mb-8">
            Book your free strategy call today. No obligation.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="tel:+919828160900"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-brand-gold to-brand-goldLight text-brand-dark px-8 py-4 rounded-full font-semibold hover:shadow-[0_0_30px_rgba(212,175,55,0.35)] transition-shadow"
            >
              Call +91 9828160900
            </a>
            <a
              href="https://wa.me/919828160900?text=Hi%20My%20Digital%20Setups!%20I'm%20interested%20in%20growing%20my%20business%20across%20marketplaces."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-green-500 text-white px-8 py-4 rounded-full font-semibold hover:bg-green-600 transition-colors"
            >
              WhatsApp Now
            </a>
            <Link
              href="/contact-us"
              className="inline-flex items-center gap-2 border border-white/20 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/10 transition-colors"
            >
              Fill Contact Form ↓
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
