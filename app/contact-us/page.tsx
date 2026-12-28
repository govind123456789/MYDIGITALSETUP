"use client";

import { useState } from "react";
import Link from "next/link";
import Offices from "@/components/page/Offices";
import PageHero from "@/components/page/PageHero";
import Questions from "@/components/page/Questions";
import { FormField, FormResult, FormSelect, FormTextArea } from "@/components/page/fields";
import { h2, h2Small, primary, secondary, section, tile } from "@/components/page/styles";
import { detailedServices } from "@/lib/services";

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
      <PageHero title="Tell us what you sell" intro="The first consultation is free, with no obligation. Our team responds within 24 hours.">
        <a href="tel:+919828160900" className={primary}>
          Call now
        </a>
        <a href={`https://wa.me/919828160900?text=${whatsappMessage}`} target="_blank" rel="noopener noreferrer" className={secondary}>
          WhatsApp us
        </a>
      </PageHero>

      <section className={section}>
        <div className="max-w-6xl mx-auto grid lg:grid-cols-[2fr_3fr] gap-12 lg:gap-16">
          <div>
            <h2 className={h2Small}>Tell us about your business</h2>
            <p className="mt-4 text-muted">Fields marked with * are required.</p>
            <dl className="mt-10 space-y-7">
              <div>
                <dt className="text-sm text-muted">Phone and WhatsApp</dt>
                <dd className="mt-1 font-display text-2xl font-semibold">
                  <a href="tel:+919828160900" className="block py-0.5 hover:text-accent">+91 98281 60900</a>
                  <a href="tel:+917078588977" className="block py-0.5 hover:text-accent">+91 70785 88977</a>
                </dd>
              </div>
              <div>
                <dt className="text-sm text-muted">Email</dt>
                <dd className="mt-1 text-lg font-semibold">
                  <a href="mailto:mydigitalsetups@gmail.com" className="hover:text-accent">mydigitalsetups@gmail.com</a>
                </dd>
              </div>
              <div>
                <dt className="text-sm text-muted">Office hours</dt>
                <dd className="mt-1 text-lg font-semibold">Mon to Sat, 10 AM to 7 PM IST</dd>
              </div>
            </dl>
          </div>
          <div className={`${tile} shadow-soft p-6 sm:p-10`}>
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

            <button type="submit" disabled={status === "sending"} className={`w-full disabled:opacity-60 ${primary}`}>
                {status === "sending" ? "Sending..." : "Submit enquiry"}
              </button>
              <FormResult status={status} />
            </form>
          </div>
        </div>
      </section>

      <section className={`${section} bg-wash`}>
        <div className="max-w-6xl mx-auto">
          <h2 className={h2}>Our offices</h2>
          <p className="mt-5 mb-10 md:mb-14 text-lg text-muted max-w-2xl">
            You do not need to visit. We work with sellers all over India by call, WhatsApp and email.{" "}
            <Link href="/pan-india" className="text-accent font-semibold hover:underline">
              See the cities we serve
            </Link>
          </p>
          <Offices />
        </div>
      </section>

      <Questions faqs={faqs} />
    </>
  );
}
