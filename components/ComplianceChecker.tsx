"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, MessageCircle } from "lucide-react";
import { getChecks, productTypes, type ProductId } from "@/lib/compliance";

const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919828160900";
const inputClass =
  "mt-1 w-full border border-gray-300 rounded-xl px-4 py-3 text-brand-dark focus:outline-none focus:border-brand-dark focus:ring-1 focus:ring-brand-dark";
const choiceClass =
  "flex items-center gap-3 border border-gray-200 rounded-xl px-4 py-3 text-sm font-medium text-brand-dark cursor-pointer hover:border-brand-gold has-[:checked]:border-brand-gold has-[:checked]:bg-brand-gold/10";

export default function ComplianceChecker() {
  const [products, setProducts] = useState<ProductId[]>([]);
  const [ownBrand, setOwnBrand] = useState(false);
  const [imports, setImports] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const checks = getChecks(products, ownBrand, imports);
  const summary = [
    products.length
      ? `Products: ${productTypes.filter((p) => products.includes(p.id)).map((p) => p.label).join("; ")}`
      : "",
    ownBrand ? "Sells under own brand" : "",
    imports ? "Imports products" : "",
    checks.length ? `To check: ${checks.map((c) => c.title).join(", ")}` : "",
  ]
    .filter(Boolean)
    .join(" | ");

  function toggle(id: ProductId) {
    setProducts((prev) => (prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          phone: form.phone,
          source: "compliance",
          interestedService: "Compliance services",
          message: [form.message.trim(), summary].filter(Boolean).join(" | "),
        }),
      });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    `Hi My Digital Setups! I need help with product compliance.${summary ? ` ${summary}` : ""}`
  )}`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
      <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-6 sm:p-8">
        <fieldset>
          <legend className="font-display text-lg font-bold text-brand-dark mb-4">What do you sell?</legend>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {productTypes.map((p) => (
              <label key={p.id} className={choiceClass}>
                <input
                  type="checkbox"
                  className="w-4 h-4 shrink-0 accent-brand-dark"
                  checked={products.includes(p.id)}
                  onChange={() => toggle(p.id)}
                />
                {p.label}
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset className="mt-8">
          <legend className="font-display text-lg font-bold text-brand-dark mb-4">Do any of these apply?</legend>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className={choiceClass}>
              <input
                type="checkbox"
                className="w-4 h-4 shrink-0 accent-brand-dark"
                checked={ownBrand}
                onChange={(e) => setOwnBrand(e.target.checked)}
              />
              I sell under my own brand
            </label>
            <label className={choiceClass}>
              <input
                type="checkbox"
                className="w-4 h-4 shrink-0 accent-brand-dark"
                checked={imports}
                onChange={(e) => setImports(e.target.checked)}
              />
              I import products
            </label>
          </div>
        </fieldset>

        <div className="mt-8 border-t border-gray-100 pt-6" aria-live="polite">
          <h3 className="font-display text-lg font-bold text-brand-dark mb-4">What to check</h3>
          {checks.length === 0 ? (
            <p className="text-sm text-gray-600">Choose at least one product type to see your list.</p>
          ) : (
            <ul className="space-y-4">
              {checks.map((c) => (
                <li key={c.title} className="flex gap-3">
                  <CheckCircle2 size={20} className="text-brand-gold shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-brand-dark">{c.title}</p>
                    <p className="text-sm text-gray-600 mt-0.5">{c.why}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-6 sm:p-8">
        <h3 className="font-display text-lg font-bold text-brand-dark">Ask us to confirm it</h3>
        {status === "sent" ? (
          <p role="status" className="flex gap-3 text-brand-dark mt-4">
            <CheckCircle2 size={22} className="text-green-600 shrink-0" />
            <span>Thank you. We have your details and will contact you about what your products need.</span>
          </p>
        ) : (
          <form onSubmit={handleSubmit}>
            <p className="text-sm text-gray-600 mt-1 mb-5">
              We&apos;ll check your exact products, then send you a quote before any work starts. Your
              choices are included with this form.
            </p>
            <div className="space-y-4">
              <label className="block text-sm font-medium text-gray-700">
                Name
                <input
                  className={inputClass}
                  required
                  pattern=".*\S.*"
                  maxLength={200}
                  autoComplete="name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </label>
              <label className="block text-sm font-medium text-gray-700">
                Phone or WhatsApp number
                <input
                  className={inputClass}
                  type="tel"
                  required
                  pattern="[+]?[0-9 ]{10,16}"
                  title="Enter a number with at least 10 digits"
                  autoComplete="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
              </label>
              <label className="block text-sm font-medium text-gray-700">
                Your products (optional)
                <textarea
                  className={inputClass}
                  rows={3}
                  maxLength={2000}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
              </label>
            </div>
            {status === "error" && (
              <p role="alert" className="text-sm text-red-700 mt-4">
                We couldn&apos;t send your details. Please try again, or message us on WhatsApp below.
              </p>
            )}
            <button
              type="submit"
              disabled={status === "sending"}
              className="w-full mt-5 bg-brand-gold text-brand-dark px-6 py-3.5 rounded-xl font-semibold hover:bg-brand-goldLight transition-colors disabled:opacity-60"
            >
              {status === "sending" ? "Sending..." : "Check my products"}
            </button>
            <p className="text-xs text-gray-600 mt-3">
              We use your details to contact you about this request. See our{" "}
              <Link href="/privacy-policy" className="underline">
                Privacy Policy
              </Link>
              .
            </p>
          </form>
        )}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 flex items-center justify-center gap-2 border border-gray-300 text-brand-dark px-5 py-3 rounded-xl font-semibold hover:border-brand-dark"
        >
          <MessageCircle size={18} className="text-green-600" /> Ask on WhatsApp
        </a>
      </div>
    </div>
  );
}
