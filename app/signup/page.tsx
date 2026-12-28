"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";

const services = [
  "Website Development",
  "Amazon Account Management",
  "Flipkart Account Management",
  "Meesho Account Management",
  "Digital Marketing / SEO",
  "GST / Business Registration",
  "Other",
];

export default function SignupPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    businessName: "",
    interestedService: services[0],
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const res = await fetch("/api/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await res.json();
    setLoading(false);

    if (!res.ok) {
      setError(data.error || "Something went wrong.");
    } else {
      router.push("/login");
    }
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 pt-24 pb-12 bg-grid overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-[#0a0a0c]" />
      <motion.div
        animate={{ x: [0, -30, 0], y: [0, 20, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[-10%] right-[-10%] w-[26rem] h-[26rem] rounded-full bg-brand-gold/15 blur-[110px] -z-10"
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white/[0.03] border border-white/10 rounded-2xl p-8 backdrop-blur-sm"
      >
        <span className="text-brand-gold text-xs uppercase tracking-widest">Get started</span>
        <h1 className="font-display text-2xl font-semibold mt-2 mb-2">Create your account</h1>
        <p className="text-gray-400 text-sm mb-6">
          Join My Digital Setups and grow your business online.
        </p>

        {error && <p className="text-red-400 text-sm mb-4">{error}</p>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input name="name" placeholder="Full Name" required value={form.name} onChange={handleChange}
            className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-brand-gold transition-colors" />
          <input name="email" type="email" placeholder="Email" required value={form.email} onChange={handleChange}
            className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-brand-gold transition-colors" />
          <input name="phone" placeholder="Phone Number" required value={form.phone} onChange={handleChange}
            className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-brand-gold transition-colors" />
          <input name="businessName" placeholder="Business Name (optional)" value={form.businessName} onChange={handleChange}
            className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-brand-gold transition-colors" />
          <select name="interestedService" value={form.interestedService} onChange={handleChange}
            className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-brand-gold transition-colors">
            {services.map((s) => (
              <option key={s} value={s} className="bg-[#0a0a0c]">{s}</option>
            ))}
          </select>
          <input name="password" type="password" placeholder="Password" required value={form.password} onChange={handleChange}
            className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-brand-gold transition-colors" />

          <button type="submit" disabled={loading}
            className="w-full bg-brand-gold text-brand-dark font-semibold py-3 rounded-xl hover:shadow-[0_0_25px_rgba(212,175,55,0.35)] transition-shadow disabled:opacity-50">
            {loading ? "Creating account..." : "Sign Up"}
          </button>
        </form>

        <p className="text-sm text-gray-400 mt-6 text-center">
          Already have an account?{" "}
          <Link href="/login" className="text-brand-gold hover:underline">Log in</Link>
        </p>
      </motion.div>
    </section>
  );
}