"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, ChevronDown, ChevronRight, Star } from "lucide-react";

/* ---------- DATA ---------- */

const regions = [
  {
    title: "Western Uttar Pradesh",
    desc: "Meerut office on Baghpat Road — local sellers and MSMEs across western UP trust us for marketplace launch and compliance.",
    areas: [
      { city: "Meerut", tags: ["Shyam Plaza Baghpat Road", "Abhay Khand", "Shastri Nagar", "Begum Bridge", "Delhi Road Meerut", "Modipuram", "Partapur"] },
      { city: "Modinagar", tags: ["Modinagar Industrial Area", "Modinagar Town", "NH-58 Modinagar"] },
      { city: "Baghpat", tags: ["Baghpat Town", "Baraut", "Khekra"] },
      { city: "Muzaffarnagar", tags: ["Muzaffarnagar City", "Civil Lines Muzaffarnagar"] },
      { city: "Bulandshahr", tags: ["Bulandshahr City", "Khurja"] },
    ],
  },
  {
    title: "Rajasthan",
    desc: "Rajasthan office in Vijay Nagar, Falna (Pali) — ecommerce and compliance support for sellers across Marwar and pan-Rajasthan.",
    areas: [
      { city: "Pali", tags: ["Falna", "Vijay Nagar Falna", "Pali City", "Sumerpur", "Rani"] },
      { city: "Jodhpur", tags: ["Jodhpur City", "Paota", "Sardarpura", "Basni"] },
      { city: "Udaipur", tags: ["Udaipur City", "Hiran Magri", "Fatehpura"] },
      { city: "Jaipur", tags: ["Malviya Nagar", "Vaishali Nagar", "Mansarovar", "C-Scheme", "Tonk Road"] },
      { city: "Ajmer", tags: ["Ajmer City", "Pushkar Road"] },
    ],
  },
  {
    title: "Delhi NCR",
    desc: "Remote-first coordination for Delhi NCR sellers — ecommerce, quick commerce, digital marketing, and business compliance.",
    areas: [
      { city: "Delhi", tags: ["New Delhi", "Connaught Place", "Karol Bagh", "Dwarka", "Rohini", "Laxmi Nagar"] },
      { city: "Noida", tags: ["Sector 62", "Sector 18", "Sector 137", "Noida Extension"] },
      { city: "Greater Noida", tags: ["Surajpur", "Alpha 1", "Knowledge Park"] },
      { city: "Gurugram", tags: ["DLF Phase 1", "Sohna Road", "Udyog Vihar", "Cyber City"] },
      { city: "Ghaziabad", tags: ["Indirapuram", "Vaishali", "Kaushambi"] },
      { city: "Faridabad", tags: ["Sector 15 Faridabad", "NIT Faridabad", "Old Faridabad"] },
    ],
  },
  {
    title: "Rest of Uttar Pradesh",
    desc: "Pan-UP coverage for ecommerce sellers, D2C brands, and MSMEs beyond western UP.",
    areas: [
      { city: "Lucknow", tags: ["Gomti Nagar", "Hazratganj", "Alambagh", "Indira Nagar Lucknow"] },
      { city: "Kanpur", tags: ["Swaroop Nagar", "Kakadeo", "Civil Lines Kanpur"] },
      { city: "Agra", tags: ["Sadar Bazaar Agra", "Dayal Bagh"] },
      { city: "Varanasi", tags: ["Sigra", "Lanka Varanasi"] },
      { city: "Prayagraj", tags: ["Civil Lines Prayagraj", "George Town"] },
    ],
  },
  {
    title: "Haryana",
    desc: "Remote onboarding and growth support for sellers and MSMEs across Haryana.",
    areas: [
      { city: "Panipat", tags: ["Panipat City", "Model Town Panipat"] },
      { city: "Karnal", tags: ["Karnal City", "Sector 13 Karnal"] },
      { city: "Rohtak", tags: ["Rohtak City", "Model Town Rohtak"] },
    ],
  },
  {
    title: "Bihar",
    desc: "Remote business growth support for Bihar — Amazon, Flipkart, digital marketing, and GST compliance via WhatsApp, calls, and monthly reports.",
    areas: [
      { city: "Patna", tags: ["Boring Road", "Bailey Road", "Kankarbagh", "Patliputra"] },
      { city: "Gaya", tags: ["Gaya City", "Bodh Gaya"] },
      { city: "Muzaffarpur", tags: ["Muzaffarpur City"] },
      { city: "Bhagalpur", tags: ["Bhagalpur City"] },
    ],
  },
];

const offices = [
  {
    name: "Meerut Office",
    address: "Shyam Plaza, Baghpat Road, Meerut, UP — 250002",
    tag: "Serving Meerut & Western UP",
  },
  {
    name: "Rajasthan Office",
    address: "Vijay Nagar, Falna (Pali), Rajasthan — 306116",
    tag: "Serving Rajasthan & Western India",
  },
];

const faqs = [
  {
    q: "How do I make my business online from anywhere in India?",
    a: "Book a free strategy call — our team reviews your catalogue and category remotely, then sets up onboarding across the right marketplaces regardless of your city.",
  },
  {
    q: "Do you serve businesses outside Meerut and Rajasthan?",
    a: "Yes, we support sellers pan-India through remote coordination via calls, WhatsApp, email, and a dedicated account manager, backed by our two physical offices.",
  },
  {
    q: "How much does Pan-India onboarding cost?",
    a: "Pricing depends on the platforms and scope of work — check our Pricing page or book a free call for a plan tailored to your business.",
  },
  {
    q: "What platforms are covered under the Pan-India service?",
    a: "Amazon, Flipkart, Meesho, Myntra, and quick commerce platforms including Blinkit, Zepto, Swiggy Instamart, and Big Basket.",
  },
  {
    q: "How fast can a new seller get onboarded remotely?",
    a: "Once documents and catalogue are ready, most marketplace onboarding is completed within a few working days.",
  },
  {
    q: "Do you support GST and compliance work remotely?",
    a: "Yes, our compliance support — GST-aligned marketplace registration and reporting — is handled remotely for sellers across India.",
  },
  {
    q: "Is there a dedicated account manager for remote clients?",
    a: "Every client, regardless of location, gets a dedicated account manager and transparent monthly reporting.",
  },
  {
    q: "How do I get started?",
    a: "Call, WhatsApp, or fill the contact form below — our team will get back to you within 24 hours to plan the next steps.",
  },
];

/* ---------- PAGE ---------- */

export default function PanIndiaPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <>
      {/* ================= HERO ================= */}
      <section className="hero-gradient px-6 pt-32 pb-20">
        <div className="max-w-5xl mx-auto">
          <motion.span
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block bg-white/10 border border-brand-gold/40 text-brand-goldLight text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-6"
          >
            Pan-India business growth
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-display text-4xl md:text-6xl font-bold leading-tight max-w-3xl"
          >
            <span className="text-gradient-gold">Make Your Business Online</span>
            {" — "}
            <span className="text-white">Anywhere in India</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.25 }}
            className="text-white/70 max-w-xl mt-6"
          >
            My Digital Setups supports marketplace growth, quick commerce
            onboarding, digital marketing, and compliance for sellers across
            every state and major business hub in India.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="flex flex-wrap items-center gap-5 mt-8"
          >
            <Link
              href="/contact-us"
              className="bg-gradient-to-r from-brand-gold to-brand-goldLight text-brand-dark px-7 py-3.5 rounded-full font-semibold hover:shadow-[0_0_30px_rgba(212,175,55,0.35)] transition-shadow"
            >
              Free Local Consultation
            </Link>
            <p className="text-sm text-white/50 flex items-center gap-2">
              Home <ChevronRight size={14} /> <span className="text-brand-gold">Pan-India Service</span>
            </p>
          </motion.div>
        </div>
      </section>

      {/* ================= INTRO ================= */}
      <section className="py-20 px-6 bg-[#0d0e11] text-center">
        <span className="inline-block text-brand-gold text-xs font-semibold uppercase tracking-widest mb-4">
          Pan-India Service
        </span>
        <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
          One Growth Team — Wherever You Do Business in India
        </h2>
        <p className="text-white/60 max-w-2xl mx-auto">
          Remote-first coordination backed by our teams in Meerut and Rajasthan.
        </p>
      </section>

      {/* ================= COVERAGE REGIONS ================= */}
      <section className="py-20 px-6 bg-[#101114]">
        <div className="max-w-6xl mx-auto space-y-16">
          {regions.map((region, ri) => (
            <motion.div
              key={region.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: ri * 0.05 }}
            >
              <div className="flex items-center gap-2 mb-2">
                <MapPin size={18} className="text-brand-gold" />
                <h3 className="font-display text-xl md:text-2xl font-bold text-brand-gold">
                  {region.title}
                </h3>
              </div>
              <p className="text-white/60 max-w-3xl mb-6">{region.desc}</p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {region.areas.map((area) => (
                  <div
                    key={area.city}
                    className="bg-[#15171c] border border-white/10 rounded-xl p-5"
                  >
                    <h4 className="font-display font-semibold text-white mb-3">
                      {area.city}
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {area.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs text-white/70 bg-white/5 border border-white/10 rounded-full px-3 py-1"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================= OUR PHYSICAL OFFICES ================= */}
      <section className="py-20 px-6 bg-[#0d0e11]">
        <div className="max-w-4xl mx-auto">
          <h3 className="font-display text-xl font-bold text-white mb-6">
            Our Physical Offices
          </h3>
          <div className="space-y-4 mb-8">
            {offices.map((office) => (
              <div
                key={office.name}
                className="bg-[#15171c] border border-white/10 rounded-xl p-6"
              >
                <h4 className="font-display font-bold text-brand-gold mb-1">
                  {office.name}
                </h4>
                <p className="text-white/70 text-sm">{office.address}</p>
                <p className="text-white/40 text-sm mt-1">{office.tag}</p>
              </div>
            ))}
          </div>

          <p className="text-white/50 text-sm leading-relaxed">
            My Digital Setups is a pan-India marketplace management and
            business growth agency helping sellers go online across India.
            With offices in Meerut and Falna (Rajasthan), we serve ecommerce
            sellers, D2C brands, and MSMEs nationwide — Amazon, Flipkart,
            Meesho, Myntra, Blinkit, Zepto, and GST compliance. Whether you
            search &quot;how to sell online in India&quot;, &quot;digital
            marketing agency pan-India&quot;, or &quot;quick commerce
            onboarding&quot; — one coordinated team handles strategy,
            execution, and reporting. Call{" "}
            <a href="tel:+919828160900" className="text-brand-gold font-semibold">
              +91 9828160900
            </a>{" "}
            or email{" "}
            <a href="mailto:info@mydigitalsetups.in" className="text-brand-gold font-semibold">
              info@mydigitalsetups.in
            </a>
            .
          </p>
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-brand-dark mb-3">
              Pan-India Service FAQs
            </h2>
            <p className="text-gray-500">
              Clear answers for businesses working with us from anywhere in India
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((f, i) => (
              <motion.div
                key={f.q}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between gap-4 p-6 text-left"
                >
                  <h3 className="font-display font-semibold text-brand-dark">
                    {f.q}
                  </h3>
                  <ChevronDown
                    size={18}
                    className={`text-brand-gold shrink-0 transition-transform duration-200 ${
                      openFaq === i ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <p className="text-gray-500 text-sm px-6 pb-6">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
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
            Ready to Grow Anywhere in India?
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
