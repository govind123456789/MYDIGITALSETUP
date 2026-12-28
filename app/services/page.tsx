import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import ServiceIndex from "@/components/ServiceIndex";
import ClosingPanel from "@/components/page/ClosingPanel";
import PageHero from "@/components/page/PageHero";
import { h2, primary, section, tileLink } from "@/components/page/styles";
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
      <PageHero
        title="Everything it takes to sell online, and get paid for it"
        intro="Pick one job or hand us the whole account. Every service page shows what you get, what we need and how we charge."
      >
        <Link href="/services/account-audit" className={primary}>
          Start with a free audit
        </Link>
      </PageHero>

      <section className={section}>
        <div className="max-w-6xl mx-auto">
          <h2 className={`${h2} mb-12 md:mb-16`}>What do you need done?</h2>
          <ServiceIndex />
        </div>
      </section>

      <section className={`${section} bg-wash`}>
        <div className="max-w-6xl mx-auto">
          <h2 className={h2}>Where do you want to sell?</h2>
          {platformGroups.map((g) => (
            <div key={g.id} id={g.id} className="mt-14 scroll-mt-28">
              <h3 className="font-display text-2xl font-semibold">{g.title}</h3>
              <p className="mt-1.5 text-muted max-w-2xl">{g.intro}</p>
              <ul className={`mt-6 grid sm:grid-cols-2 gap-4 ${g.items.length % 3 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
                {g.items.map((p) => (
                  <li key={p.href}>
                    <Link href={p.href} className={`${tileLink} flex h-full items-start justify-between gap-3 p-6`}>
                      <span>
                        <span className="block font-display text-xl font-semibold">{p.name}</span>
                        <span className="block mt-1.5 text-muted">{p.desc}</span>
                      </span>
                      <ArrowUpRight size={20} className="shrink-0 mt-1 text-muted group-hover:text-accent transition-colors" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <ClosingPanel
        title="Not sure where to start?"
        text="Tell us what you sell. We will suggest the first step, even if it is not a paid one."
      />
    </>
  );
}
