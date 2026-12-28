"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Send } from "lucide-react";

/* ---------- DATA ---------- */

const offices = [
  {
    city: "Meerut, Uttar Pradesh",
    address: "Shyam Plaza, Baghpat Road, Meerut, U.P. – 250002",
    phone: "+91-7078588977",
    mapQuery: "Shyam Plaza, Baghpat Road, Meerut, Uttar Pradesh 250002",
  },
  {
    city: "Falna, Rajasthan",
    address: "Falna (Pali), Rajasthan – 306116",
    phone: "+91-9828160900",
    mapQuery: "Falna, Pali, Rajasthan 306116",
  },
];

/* ---------- PAGE ---------- */

export default function LocationsPage() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, source: "locations-page" }),
      });

      if (res.ok) {
        setStatus("sent");
        setForm({ name: "", phone: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <>
      {/* ================= HERO ================= */}
      <section className="hero-gradient px-6 pt-32 pb-20 text-center">
        <motion.span
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-block bg-white/10 border border-white/20 text-white text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-5"
        >
          Find Us
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="font-display text-4xl md:text-5xl font-bold text-white mb-4"
        >
          Our <span className="text-gradient-gold">Office Locations</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25 }}
          className="text-white/70 max-w-xl mx-auto"
        >
          Visit us, call us, or drop a message below — our team responds within 24 hours.
        </motion.p>
      </section>

      {/* ================= OFFICES + MAPS ================= */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
          {offices.map((office, i) => (
            <motion.div
              key={office.city}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm"
            >
              <iframe
                title={`Map - ${office.city}`}
                src={`https://www.google.com/maps?q=${encodeURIComponent(office.mapQuery)}&output=embed`}
                width="100%"
                height="260"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full border-0"
              />
              <div className="p-6">
                <h3 className="font-display font-bold text-lg text-brand-dark mb-3">{office.city}</h3>
                <p className="flex items-start gap-2 text-sm text-gray-600 mb-2">
                  <MapPin size={16} className="text-brand-gold mt-0.5 shrink-0" /> {office.address}
                </p>
                <a
                  href={`tel:${office.phone}`}
                  className="flex items-center gap-2 text-sm text-gray-600 hover:text-brand-gold transition-colors"
                >
                  <Phone size={16} className="text-brand-gold shrink-0" /> {office.phone}
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================= CONTACT FORM ================= */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-10">
            <span className="inline-block bg-brand-gold/10 text-brand-dark text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
              Get In Touch
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-brand-dark mb-3">
              Send us a <span className="text-gradient-gold">message</span>
            </h2>
            <p className="text-gray-500">
              Fill the form below and our team will get back to you within 24 hours.
            </p>
          </div>

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-4 bg-white border border-gray-100 rounded-2xl p-8 shadow-sm"
          >
            <input
              name="name"
              placeholder="Your Name"
              required
              value={form.name}
              onChange={handleChange}
              className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-brand-gold transition-colors"
            />
            <input
              name="phone"
              placeholder="Phone Number"
              required
              value={form.phone}
              onChange={handleChange}
              className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-brand-gold transition-colors"
            />
            <input
              name="email"
              type="email"
              placeholder="Email (optional)"
              value={form.email}
              onChange={handleChange}
              className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-brand-gold transition-colors"
            />
            <textarea
              name="message"
              placeholder="Tell us what you need help with..."
              rows={4}
              value={form.message}
              onChange={handleChange}
              className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-brand-gold transition-colors"
            />

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={status === "sending"}
              className="w-full flex items-center justify-center gap-2 bg-brand-dark text-white font-semibold py-3 rounded-lg hover:bg-brand-gold hover:text-brand-dark transition-colors disabled:opacity-50"
            >
              <Send size={16} />
              {status === "sending" ? "Sending..." : "Send Message"}
            </motion.button>

            {status === "sent" && (
              <p className="text-green-600 text-sm text-center">Thanks! We'll get back to you soon. ✅</p>
            )}
            {status === "error" && (
              <p className="text-red-500 text-sm text-center">Something went wrong. Please try again.</p>
            )}
          </motion.form>

          <div className="flex items-center justify-center gap-2 text-sm text-gray-500 mt-6">
            <Mail size={16} className="text-brand-gold" /> mydigitalsetups@gmail.com
          </div>
        </div>
      </section>
    </>
  );
}
