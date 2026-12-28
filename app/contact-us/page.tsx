"use client";

import { useState } from "react";
import { detailedServices } from "@/lib/services";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  Send,
  Clock,
  MessageCircle,
  MessageSquare,
  CheckCircle2,
  User,
  Briefcase,
  Layers,
  ChevronDown,
  type LucideIcon,
} from "lucide-react";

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

const services = [
  "Amazon (India/Global)",
  "Flipkart",
  "Meesho",
  "Myntra",
  "Nykaa",
  "Jio Mart",
  "Blinkit",
  "Zepto",
  "Swiggy",
  "BigBasket",
  "eBay Global",
  "Etsy Global",
  ...detailedServices.map((s) => s.name),
  "Product compliance",
  "Monthly account management",
  "Multiple Services",
];

const faqs = [
  {
    q: "How fast will I get a response after submitting the form?",
    a: "Our team usually responds within 24 hours on working days. For urgent queries, call or WhatsApp us directly.",
  },
  {
    q: "Do I need to visit your office for onboarding?",
    a: "No. Most onboarding, listings, and account setup work is done remotely over call, WhatsApp, and email — wherever you're based in India.",
  },
  {
    q: "Can I get help for more than one marketplace at once?",
    a: "Yes. Select 'Multiple Services' in the form and describe your requirements — we'll put together a combined plan for all your platforms.",
  },
  {
    q: "Is the initial consultation free?",
    a: "Yes, the first consultation call to understand your business and suggest the right services is completely free.",
  },
];

const whatsappMessage = encodeURIComponent(
  "Hello My Digital Setups! I'm interested in growing my business online. Please share more details."
);

/* ---------- PAGE ---------- */

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    businessName: "",
    city: "",
    interestedService: "",
    preferredContact: "No preference",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, source: "contact-form" }),
      });

      if (res.ok) {
        setStatus("sent");
        setForm({
          name: "",
          phone: "",
          email: "",
          businessName: "",
          city: "",
          interestedService: "",
          preferredContact: "No preference",
          message: "",
        });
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
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="font-display text-4xl md:text-5xl font-semibold text-white mb-4"
        >
          Tell us what you sell
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25 }}
          className="text-white/70 max-w-xl mx-auto mb-8"
        >
          Free consultation, no obligation. Call, WhatsApp, or fill the form below —
          our team responds within 24 hours.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href="tel:+919828160900"
            className="flex items-center gap-2 bg-brand-gold text-brand-dark font-semibold px-5 py-3 rounded-lg hover:bg-brand-goldLight transition-colors"
          >
            <Phone size={16} /> Call Now
          </a>
          <a
            href={`https://wa.me/919828160900?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-white/10 border border-white/20 text-white font-semibold px-5 py-3 rounded-lg hover:bg-white/20 transition-colors"
          >
            <MessageCircle size={16} /> WhatsApp
          </a>
          <a
            href="mailto:mydigitalsetups@gmail.com"
            className="flex items-center gap-2 bg-white/10 border border-white/20 text-white font-semibold px-5 py-3 rounded-lg hover:bg-white/20 transition-colors"
          >
            <Mail size={16} /> Email Us
          </a>
        </motion.div>
      </section>

      {/* ================= QUICK CONTACT INFO CARDS ================= */}
      <section className="py-16 px-6 bg-page border-b border-line">
        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="text-center p-6 rounded-2xl border border-line">
            <Phone className="mx-auto text-accent mb-3" size={26} />
            <h3 className="font-display font-semibold text-ink mb-1">Phone / WhatsApp</h3>
            <p className="text-muted text-sm">+91-9828160900</p>
            <p className="text-muted text-sm">+91-7078588977</p>
          </div>
          <div className="text-center p-6 rounded-2xl border border-line">
            <Mail className="mx-auto text-accent mb-3" size={26} />
            <h3 className="font-display font-semibold text-ink mb-1">Email</h3>
            <p className="text-muted text-sm">mydigitalsetups@gmail.com</p>
          </div>
          <div className="text-center p-6 rounded-2xl border border-line">
            <Clock className="mx-auto text-accent mb-3" size={26} />
            <h3 className="font-display font-semibold text-ink mb-1">Office Hours</h3>
            <p className="text-muted text-sm">Mon–Sat, 10AM–7PM IST</p>
          </div>
        </div>
      </section>

      {/* ================= CONTACT FORM ================= */}
      <section className="py-20 md:py-28 px-6 bg-wash">

        <div className="max-w-2xl mx-auto relative z-10">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-semibold mb-3">
              Tell us about your business
            </h2>
            <p className="text-muted">
              Fields marked with * are required. We'll get back to you within 24 hours.
            </p>
          </div>

          <div className="bg-card border border-line rounded-2xl p-6 md:p-10">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <FormField name="name" label="Full name*" required value={form.name} onChange={handleChange} />
                  <FormField name="phone" label="Mobile / WhatsApp*" required value={form.phone} onChange={handleChange} />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <FormField name="email" type="email" label="Email address*" required value={form.email} onChange={handleChange} />
                  <FormField name="businessName" label="Business / brand name" value={form.businessName} onChange={handleChange} />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <FormField name="city" label="City" value={form.city} onChange={handleChange} />
                  <FormSelect
                    name="interestedService"
                    label="Service interested in*"
                    required
                    value={form.interestedService}
                    onChange={handleChange}
                    options={services}
                    placeholder="Select a service"
                  />
                </div>

                <FormSelect
                  name="preferredContact"
                  label="Preferred way to reach you"
                  value={form.preferredContact}
                  onChange={handleChange}
                  options={["No preference", "Phone call", "WhatsApp", "Email"]}
                />

                <FormTextArea
                  name="message"
                  label="How can we help?*"
                  required
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                />

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="w-full flex items-center justify-center gap-2 bg-brand-dark text-white font-semibold py-4 rounded-lg hover:bg-brand-darker transition-colors disabled:opacity-60"
                >
                  <Send size={16} />
                  {status === "sending" ? "Sending..." : "Submit enquiry"}
                </button>

                {status === "sent" && (
                  <p role="status" className="text-green-700 dark:text-green-400 text-center bg-green-500/10 border border-green-500/40 rounded-lg py-2.5">
                    Thanks! We'll get back to you soon.
                  </p>
                )}
                {status === "error" && (
                  <p role="alert" className="text-red-700 dark:text-red-400 text-center bg-red-500/10 border border-red-500/40 rounded-lg py-2.5">
                    Something went wrong. Please try again.
                  </p>
                )}
              </form>
          </div>
        </div>
      </section>

      {/* ================= OFFICES + MAPS ================= */}
      <section className="py-24 px-6 bg-page">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-ink">
              Our Offices
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {offices.map((office, i) => (
              <motion.div
                key={office.city}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-card border border-line rounded-2xl overflow-hidden"
              >
                <iframe
                  title={`Map - ${office.city}`}
                  src={`https://www.google.com/maps?q=${encodeURIComponent(
                    office.mapQuery
                  )}&output=embed`}
                  width="100%"
                  height="260"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full border-0"
                />
                <div className="p-6">
                  <h3 className="font-display font-semibold text-lg text-ink mb-3">
                    {office.city}
                  </h3>
                  <p className="flex items-start gap-2 text-sm text-muted mb-2">
                    <MapPin size={16} className="text-accent mt-0.5 shrink-0" />{" "}
                    {office.address}
                  </p>
                  <a
                    href={`tel:${office.phone}`}
                    className="flex items-center gap-2 text-sm text-muted hover:text-accent transition-colors"
                  >
                    <Phone size={16} className="text-accent shrink-0" /> {office.phone}
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= PAN-INDIA NOTE ================= */}
      <section className="py-16 px-6 bg-page border-t border-line">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-muted max-w-3xl mx-auto">
            My Digital Setups provides Pan-India service for ecommerce, quick
            commerce, digital marketing, and business compliance. Strategy,
            execution, and reporting work smoothly through calls, WhatsApp,
            email, and a dedicated account manager. Call{" "}
            <a href="tel:+919828160900" className="text-accent font-semibold">
              +91 9828160900
            </a>
            .
          </p>
          <Link
            href="/pan-india"
            className="inline-block mt-4 text-accent font-semibold hover:opacity-80 transition-opacity"
          >
            Explore our Pan-India coverage →
          </Link>
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section className="py-24 px-6 bg-wash">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-ink">
              Quick questions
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
    </>
  );
}

/* ---------- FORM FIELDS ---------- */

const fieldClass =
  "mt-1.5 w-full bg-card border border-ink/25 rounded-lg px-4 py-3 text-ink outline-none focus:border-brand-dark focus:ring-1 focus:ring-brand-dark";

type FieldProps<E> = {
  name: string;
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<E>) => void;
  required?: boolean;
};

function FormField({ label, type = "text", ...input }: FieldProps<HTMLInputElement> & { type?: string }) {
  return (
    <label className="block font-medium">
      {label}
      <input type={type} className={fieldClass} {...input} />
    </label>
  );
}

function FormTextArea({ label, ...input }: FieldProps<HTMLTextAreaElement> & { rows?: number }) {
  return (
    <label className="block font-medium">
      {label}
      <textarea className={fieldClass} {...input} />
    </label>
  );
}

function FormSelect({
  label,
  options,
  placeholder,
  ...input
}: FieldProps<HTMLSelectElement> & { options: string[]; placeholder?: string }) {
  return (
    <label className="block font-medium">
      {label}
      <select className={fieldClass} {...input}>
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </label>
  );
}
