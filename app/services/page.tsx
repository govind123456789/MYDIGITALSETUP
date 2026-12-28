import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ServiceIndex from "@/components/ServiceIndex";
import { platformGroups } from "@/lib/platforms";

const description =
  "Marketplace setup, photos, ads, payment reconciliation, claims, GST filing, compliance and training for online sellers in India.";

export const metadata: Metadata = {
  title: "Services for Online Sellers",
  description,
  alternates: { canonical: "/services" },
  openGraph: { title: "Services for Online Sellers | My Digital Setups", description, url: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <section className="hero-gradient px-6 pt-32 pb-20">
        <div className="max-w-6xl mx-auto">
          <h1 className="font-display text-4xl md:text-5xl font-semibold text-white max-w-3xl leading-[1.08]">
            Everything it takes to sell online, and get paid for it
          </h1>
          <p className="mt-5 text-lg text-white/80 max-w-xl">
            Pick one job or hand us the whole account. Every service page shows what you get, what we need and how we charge.
          </p>
          <Link
            href="/services/account-audit"
            className="mt-8 inline-block bg-brand-gold text-brand-dark px-7 py-3.5 rounded-lg font-semibold hover:bg-brand-goldLight transition-colors"
          >
            Start with a free audit
          </Link>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-display text-3xl md:text-4xl font-semibold mb-10">What do you need done?</h2>
          <ServiceIndex />
        </div>
      </section>

      <section className="px-6 py-20 bg-wash">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-display text-3xl md:text-4xl font-semibold">Where do you want to sell?</h2>
          {platformGroups.map((g) => (
            <div key={g.id} id={g.id} className="mt-12 scroll-mt-28">
              <h3 className="font-display text-2xl font-semibold">{g.title}</h3>
              <p className="mt-1.5 text-muted max-w-2xl">{g.intro}</p>
              <ul className="mt-5 grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {g.items.map((p) => (
                  <li key={p.href}>
                    <Link
                      href={p.href}
                      className="group flex h-full items-start justify-between gap-3 bg-card border border-line rounded-lg p-5 hover:border-brand-dark transition-colors"
                    >
                      <span>
                        <span className="block font-semibold">{p.name}</span>
                        <span className="block mt-1 text-sm text-muted">{p.desc}</span>
                      </span>
                      <ArrowRight size={18} className="shrink-0 mt-1 text-accent group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-3xl font-semibold">Not sure where to start?</h2>
            <p className="mt-2 text-muted">Tell us what you sell. We will suggest the first step, even if it is not a paid one.</p>
          </div>
          <Link
            href="/contact-us"
            className="shrink-0 text-center bg-brand-dark text-white px-7 py-3.5 rounded-lg font-semibold hover:bg-brand-darker transition-colors"
          >
            Talk to us
          </Link>
        </div>
      </section>
    </>
  );
}
