"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

const inputClass =
  "mt-1 w-full bg-card border border-line rounded-lg px-4 py-3 text-ink focus:outline-none focus:border-brand-dark focus:ring-1 focus:ring-brand-dark";

export default function ServiceEnquiry({ service, button }: { service: string; button: string }) {
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, source: "service", interestedService: service }),
      });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <p role="status" className="flex gap-3 text-ink">
        <CheckCircle2 size={22} className="text-green-700 dark:text-green-400 shrink-0" />
        <span>Thank you. We have your details and will contact you about {service}.</span>
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <label className="block text-sm font-medium">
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
      <label className="block text-sm font-medium">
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
      <label className="block text-sm font-medium">
        Where do you sell, and what do you need? (optional)
        <textarea
          className={inputClass}
          rows={3}
          maxLength={2000}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
        />
      </label>
      {status === "error" && (
        <p role="alert" className="text-sm text-red-700 dark:text-red-400">
          We couldn&apos;t send your details. Please try again, or call +91 98281 60900.
        </p>
      )}
      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full bg-brand-gold text-brand-dark px-6 py-3.5 rounded-lg font-semibold hover:bg-brand-goldLight transition-colors disabled:opacity-60"
      >
        {status === "sending" ? "Sending..." : button}
      </button>
      <p className="text-xs text-muted">
        We use your details to contact you about this request. See our{" "}
        <Link href="/privacy-policy" className="underline">
          Privacy Policy
        </Link>
        .
      </p>
    </form>
  );
}
