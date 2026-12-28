"use client";

import { useState } from "react";
import Offices from "@/components/page/Offices";
import PageHero from "@/components/page/PageHero";
import { FormField, FormResult, FormTextArea } from "@/components/page/fields";
import { h2Small, primary, section, tile } from "@/components/page/styles";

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
      <PageHero title="Our offices" intro="Visit us, call us, or send a message below. Our team responds within 24 hours." />

      <section className={section}>
        <div className="max-w-6xl mx-auto">
          <Offices />
        </div>
      </section>

      <section className={`${section} bg-wash`}>
        <div className="max-w-6xl mx-auto grid lg:grid-cols-[2fr_3fr] gap-10 lg:gap-16">
          <div>
            <h2 className={h2Small}>Send us a message</h2>
            <p className="mt-4 text-muted">
              Or email{" "}
              <a href="mailto:mydigitalsetups@gmail.com" className="text-accent font-semibold hover:underline">
                mydigitalsetups@gmail.com
              </a>
            </p>
          </div>
          <form onSubmit={handleSubmit} className={`${tile} shadow-soft space-y-5 p-6 sm:p-10`}>
            <FormField name="name" label="Your name" required value={form.name} onChange={handleChange} />
            <FormField name="phone" type="tel" label="Phone number" required value={form.phone} onChange={handleChange} />
            <FormField name="email" type="email" label="Email (optional)" value={form.email} onChange={handleChange} />
            <FormTextArea name="message" label="What do you need help with? (optional)" rows={4} value={form.message} onChange={handleChange} />
            <button type="submit" disabled={status === "sending"} className={`w-full disabled:opacity-60 ${primary}`}>
              {status === "sending" ? "Sending..." : "Send message"}
            </button>
            <FormResult status={status} />
          </form>
        </div>
      </section>
    </>
  );
}
