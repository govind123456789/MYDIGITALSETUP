"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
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
  "Website Development",
  "SEO / SMO",
  "Business Registration (GST/IEC/Trademark/MSME/FSSAI)",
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

  const mvX = useMotionValue(0);
  const mvY = useMotionValue(0);
  const formRotateX = useSpring(useTransform(mvY, [-0.5, 0.5], [5, -5]), { stiffness: 150, damping: 20 });
  const formRotateY = useSpring(useTransform(mvX, [-0.5, 0.5], [-5, 5]), { stiffness: 150, damping: 20 });

  function handleTiltMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    mvX.set((e.clientX - rect.left) / rect.width - 0.5);
    mvY.set((e.clientY - rect.top) / rect.height - 0.5);
  }
  function handleTiltLeave() {
    mvX.set(0);
    mvY.set(0);
  }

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
        <motion.span
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-block bg-white/10 border border-white/20 text-white text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-5"
        >
          Get In Touch
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="font-display text-4xl md:text-5xl font-bold text-white mb-4"
        >
          Let's Start Your <span className="text-gradient-gold">Growth Journey</span>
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
            className="flex items-center gap-2 bg-brand-gold text-brand-dark font-semibold px-5 py-3 rounded-full hover:bg-brand-goldLight transition-colors"
          >
            <Phone size={16} /> Call Now
          </a>
          <a
            href={`https://wa.me/919828160900?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-white/10 border border-white/20 text-white font-semibold px-5 py-3 rounded-full hover:bg-white/20 transition-colors"
          >
            <MessageCircle size={16} /> WhatsApp
          </a>
          <a
            href="mailto:mydigitalsetups@gmail.com"
            className="flex items-center gap-2 bg-white/10 border border-white/20 text-white font-semibold px-5 py-3 rounded-full hover:bg-white/20 transition-colors"
          >
            <Mail size={16} /> Email Us
          </a>
        </motion.div>
      </section>

      {/* ================= QUICK CONTACT INFO CARDS ================= */}
      <section className="py-16 px-6 bg-white border-b border-gray-100">
        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="text-center p-6 rounded-2xl border border-gray-100 shadow-sm">
            <Phone className="mx-auto text-brand-gold mb-3" size={26} />
            <h3 className="font-display font-semibold text-brand-dark mb-1">Phone / WhatsApp</h3>
            <p className="text-gray-500 text-sm">+91-9828160900</p>
            <p className="text-gray-500 text-sm">+91-7078588977</p>
          </div>
          <div className="text-center p-6 rounded-2xl border border-gray-100 shadow-sm">
            <Mail className="mx-auto text-brand-gold mb-3" size={26} />
            <h3 className="font-display font-semibold text-brand-dark mb-1">Email</h3>
            <p className="text-gray-500 text-sm">mydigitalsetups@gmail.com</p>
          </div>
          <div className="text-center p-6 rounded-2xl border border-gray-100 shadow-sm">
            <Clock className="mx-auto text-brand-gold mb-3" size={26} />
            <h3 className="font-display font-semibold text-brand-dark mb-1">Office Hours</h3>
            <p className="text-gray-500 text-sm">Mon–Sat, 10AM–7PM IST</p>
          </div>
        </div>
      </section>

      {/* ================= CONTACT FORM ================= */}
      <section className="relative py-28 px-6 bg-[#08090b] overflow-hidden">
        <motion.div
          animate={{ opacity: [0.25, 0.45, 0.25] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute w-[36rem] h-[36rem] rounded-full bg-brand-gold/10 blur-[140px] -top-40 -left-40 pointer-events-none"
        />
        <motion.div
          animate={{ opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute w-[30rem] h-[30rem] rounded-full bg-brand-goldLight/10 blur-[130px] -bottom-40 -right-20 pointer-events-none"
        />

        <div className="max-w-2xl mx-auto relative z-10">
          <div className="text-center mb-12">
            <span className="inline-block bg-white/5 border border-brand-gold/30 text-brand-goldLight text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
              Send Us Your Enquiry
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-3">
              Tell us about your <span className="text-gradient-gold">business</span>
            </h2>
            <p className="text-white/50">
              Fields marked with * are required. We'll get back to you within 24 hours.
            </p>
          </div>

          <motion.div
            onMouseMove={handleTiltMove}
            onMouseLeave={handleTiltLeave}
            style={{ rotateX: formRotateX, rotateY: formRotateY, transformPerspective: 1200 }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative rounded-[28px] p-[1px] bg-gradient-to-br from-brand-gold/50 via-white/10 to-transparent shadow-[0_30px_90px_-25px_rgba(0,0,0,0.85)]"
          >
            <div className="rounded-[27px] bg-[#111318]/95 backdrop-blur-xl px-6 py-8 md:px-10 md:py-10 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <FloatField icon={User} name="name" label="Full name*" required value={form.name} onChange={handleChange} />
                  <FloatField icon={Phone} name="phone" label="Mobile / WhatsApp*" required value={form.phone} onChange={handleChange} />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <FloatField icon={Mail} name="email" type="email" label="Email address*" required value={form.email} onChange={handleChange} />
                  <FloatField icon={Briefcase} name="businessName" label="Business / brand name" value={form.businessName} onChange={handleChange} />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <FloatField icon={MapPin} name="city" label="City" value={form.city} onChange={handleChange} />
                  <FloatSelect
                    icon={Layers}
                    name="interestedService"
                    label="Service interested in*"
                    required
                    value={form.interestedService}
                    onChange={handleChange}
                    options={services}
                    placeholder="Select a service*"
                  />
                </div>

                <FloatSelect
                  icon={MessageCircle}
                  name="preferredContact"
                  label="Preferred way to reach you"
                  value={form.preferredContact}
                  onChange={handleChange}
                  options={["No preference", "Phone call", "WhatsApp", "Email"]}
                />

                <FloatTextArea
                  icon={MessageSquare}
                  name="message"
                  label="How can we help?*"
                  required
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                />

                <motion.button
                  whileHover={{ scale: 1.02, boxShadow: "0 15px 40px -10px rgba(212,175,55,0.55)" }}
                  whileTap={{ scale: 0.97 }}
                  type="submit"
                  disabled={status === "sending"}
                  className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-brand-gold to-brand-goldLight text-brand-dark font-bold py-4 rounded-xl shadow-[0_10px_30px_-8px_rgba(212,175,55,0.5)] transition-all disabled:opacity-50"
                >
                  <Send size={16} />
                  {status === "sending" ? "Sending..." : "Submit enquiry"}
                </motion.button>

                {status === "sent" && (
                  <p className="text-green-400 text-sm text-center bg-green-500/10 border border-green-500/30 rounded-lg py-2.5">
                    Thanks! We'll get back to you soon. ✅
                  </p>
                )}
                {status === "error" && (
                  <p className="text-red-400 text-sm text-center bg-red-500/10 border border-red-500/30 rounded-lg py-2.5">
                    Something went wrong. Please try again.
                  </p>
                )}
              </form>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= OFFICES + MAPS ================= */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <span className="inline-block bg-brand-gold/10 text-brand-dark text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
              Find Us
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-brand-dark">
              Our <span className="text-gradient-gold">Offices</span>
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
                className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm"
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
                  <h3 className="font-display font-bold text-lg text-brand-dark mb-3">
                    {office.city}
                  </h3>
                  <p className="flex items-start gap-2 text-sm text-gray-600 mb-2">
                    <MapPin size={16} className="text-brand-gold mt-0.5 shrink-0" />{" "}
                    {office.address}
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
        </div>
      </section>

      {/* ================= PAN-INDIA NOTE ================= */}
      <section className="py-16 px-6 bg-white border-t border-gray-100">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-gray-500 max-w-3xl mx-auto">
            My Digital Setups provides Pan-India service for ecommerce, quick
            commerce, digital marketing, and business compliance. Strategy,
            execution, and reporting work smoothly through calls, WhatsApp,
            email, and a dedicated account manager. Call{" "}
            <a href="tel:+919828160900" className="text-brand-gold font-semibold">
              +91 9828160900
            </a>
            .
          </p>
          <Link
            href="/pan-india"
            className="inline-block mt-4 text-brand-gold font-semibold hover:opacity-80 transition-opacity"
          >
            Explore our Pan-India coverage →
          </Link>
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
              Quick <span className="text-gradient-gold">questions</span>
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
    </>
  );
}

/* ---------- PREMIUM FORM FIELD COMPONENTS ---------- */

function FloatField({
  icon: Icon,
  name,
  label,
  value,
  onChange,
  type = "text",
  required = false,
}: {
  icon: LucideIcon;
  name: string;
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  type?: string;
  required?: boolean;
}) {
  return (
    <div className="relative">
      <Icon size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-gold/70 pointer-events-none" />
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        value={value}
        onChange={onChange}
        placeholder=" "
        className="peer w-full bg-black/30 border border-white/10 rounded-xl pl-11 pr-4 pt-5 pb-2 text-white outline-none focus:border-brand-gold focus:shadow-[0_0_0_3px_rgba(212,175,55,0.15)] transition-all shadow-[inset_0_2px_6px_rgba(0,0,0,0.35)]"
      />
      <label
        htmlFor={name}
        className="absolute left-11 top-1/2 -translate-y-1/2 text-white/40 text-sm transition-all pointer-events-none peer-focus:top-3 peer-focus:translate-y-0 peer-focus:text-[11px] peer-focus:text-brand-gold peer-[:not(:placeholder-shown)]:top-3 peer-[:not(:placeholder-shown)]:translate-y-0 peer-[:not(:placeholder-shown)]:text-[11px] peer-[:not(:placeholder-shown)]:text-white/50"
      >
        {label}
      </label>
    </div>
  );
}

function FloatTextArea({
  icon: Icon,
  name,
  label,
  value,
  onChange,
  rows = 4,
  required = false,
}: {
  icon: LucideIcon;
  name: string;
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  rows?: number;
  required?: boolean;
}) {
  return (
    <div className="relative">
      <Icon size={16} className="absolute left-4 top-4 text-brand-gold/70 pointer-events-none" />
      <textarea
        id={name}
        name={name}
        required={required}
        rows={rows}
        value={value}
        onChange={onChange}
        placeholder=" "
        className="peer w-full bg-black/30 border border-white/10 rounded-xl pl-11 pr-4 pt-6 pb-2 text-white outline-none focus:border-brand-gold focus:shadow-[0_0_0_3px_rgba(212,175,55,0.15)] transition-all shadow-[inset_0_2px_6px_rgba(0,0,0,0.35)] resize-none"
      />
      <label
        htmlFor={name}
        className="absolute left-11 top-4 text-white/40 text-sm transition-all pointer-events-none peer-focus:top-2 peer-focus:text-[11px] peer-focus:text-brand-gold peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-[11px] peer-[:not(:placeholder-shown)]:text-white/50"
      >
        {label}
      </label>
    </div>
  );
}

function FloatSelect({
  icon: Icon,
  name,
  label,
  value,
  onChange,
  options,
  required = false,
  placeholder,
}: {
  icon: LucideIcon;
  name: string;
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  options: string[];
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-white/40 mb-2">
        <Icon size={13} className="text-brand-gold/70" /> {label}
      </label>
      <div className="relative">
        <select
          name={name}
          required={required}
          value={value}
          onChange={onChange}
          className="w-full appearance-none bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white/80 outline-none focus:border-brand-gold focus:shadow-[0_0_0_3px_rgba(212,175,55,0.15)] transition-all shadow-[inset_0_2px_6px_rgba(0,0,0,0.35)]"
        >
          {placeholder && (
            <option value="" className="bg-[#111318]">
              {placeholder}
            </option>
          )}
          {options.map((o) => (
            <option key={o} value={o} className="bg-[#111318]">
              {o}
            </option>
          ))}
        </select>
        <ChevronDown
          size={16}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-brand-gold/70 pointer-events-none"
        />
      </div>
    </div>
  );
}
