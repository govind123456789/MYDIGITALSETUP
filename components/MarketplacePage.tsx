import Link from "next/link";
import { ChevronRight } from "lucide-react";
import FaqList from "@/components/FaqList";
import { marketplaces, type Marketplace, type MarketplaceSlug } from "@/lib/marketplaces";

/** One layout for every marketplace. The words live in lib/marketplaces.ts. */
export default function MarketplacePage({ slug }: { slug: MarketplaceSlug }) {
  const m: Marketplace = marketplaces[slug];

  return (
    <>
      <section className="hero-gradient px-6 pt-32 pb-20 lg:pb-24">
        <div className="max-w-6xl mx-auto">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-muted mb-10">
            <Link href="/" className="hover:text-white">Home</Link>
            <ChevronRight size={14} />
            <Link href="/services#marketplaces" className="hover:text-white">Marketplaces</Link>
            <ChevronRight size={14} />
            <span className="text-white" aria-current="page">{m.name}</span>
          </nav>
          <div className="grid lg:grid-cols-[6fr_5fr] gap-12 lg:gap-16 items-center">
            <div>
              {m.logo && m.logo !== "etsy" && (
                <span className="inline-flex items-center h-14 px-4 mb-7 rounded-lg bg-white">
                  <img src={`/images/logos/${m.logo}.png`} alt={m.name} className="h-9 w-auto max-w-[8rem] object-contain" />
                </span>
              )}
              <h1 className="font-display text-4xl md:text-[3.5rem] font-semibold leading-[1.05] text-white">{m.title}</h1>
              <p className="mt-6 text-lg text-white/80 max-w-xl">{m.intro}</p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link
                  href="/contact-us"
                  className="bg-brand-green text-brand-dark px-7 py-3.5 rounded-lg font-semibold hover:bg-brand-mint transition-colors"
                >
                  Get onboarded
                </Link>
                <Link
                  href="/pricing"
                  className="border border-white/30 text-white px-7 py-3.5 rounded-lg font-semibold hover:bg-white/10 transition-colors"
                >
                  See plans
                </Link>
              </div>
            </div>
            <div className="bg-white rounded-xl p-7 sm:p-8">
              <h2 className="font-display text-xl font-semibold text-ink">From paperwork to first order</h2>
              <ol className="mt-6">
                {m.steps.map((s, i) => (
                  <li key={s.title} className="group relative flex gap-4 pb-6 last:pb-0">
                    <span className="absolute left-4 top-8 bottom-0 w-px bg-line group-last:hidden" aria-hidden="true" />
                    <span className="grid place-items-center w-8 h-8 shrink-0 rounded-full bg-wash text-ink text-sm font-semibold">
                      {i + 1}
                    </span>
                    <div className="pt-1">
                      <h3 className="font-semibold text-ink">{s.title}</h3>
                      <p className="mt-1 text-sm text-muted">{s.desc}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 border-b border-line">
        <dl className="max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-8 py-12">
          {m.stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse justify-end">
              <dt className="mt-1 text-sm text-muted">{s.label}</dt>
              <dd className="font-display text-4xl font-semibold">{s.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="px-6 py-20 md:py-28">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-display text-3xl md:text-[2.6rem] leading-tight font-semibold max-w-2xl">{m.whyTitle}</h2>
          <ul className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
            {m.why.map((w) => (
              <li key={w.title} className="border-t border-ink/80 pt-5">
                <h3 className="font-display text-lg font-semibold">{w.title}</h3>
                <p className="mt-2 text-muted">{w.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="px-6 py-20 md:py-28 bg-wash">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-[1fr_2fr] gap-10">
          <h2 className="font-display text-3xl md:text-[2.6rem] leading-tight font-semibold">Common questions</h2>
          <FaqList faqs={m.faqs} />
        </div>
      </section>

      <section className="px-6 py-20 bg-night">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-white">Ready to sell on {m.name}?</h2>
            <p className="mt-3 text-white/80">Tell us about your products. We will take it from there.</p>
          </div>
          <Link
            href="/contact-us"
            className="shrink-0 text-center bg-brand-green text-brand-dark px-7 py-3.5 rounded-lg font-semibold hover:bg-brand-mint transition-colors"
          >
            Start onboarding
          </Link>
        </div>
      </section>
    </>
  );
}
