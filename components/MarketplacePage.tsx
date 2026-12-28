import Link from "next/link";
import ClosingPanel from "@/components/page/ClosingPanel";
import PageHero from "@/components/page/PageHero";
import Questions from "@/components/page/Questions";
import { h2, primary, secondary, section, tile } from "@/components/page/styles";
import { marketplaces, type Marketplace, type MarketplaceSlug } from "@/lib/marketplaces";

/** One layout for every marketplace. The words live in lib/marketplaces.ts. */
export default function MarketplacePage({ slug }: { slug: MarketplaceSlug }) {
  const m: Marketplace = marketplaces[slug];

  return (
    <>
      <PageHero
        title={m.title}
        intro={m.intro}
        trail={[{ name: "Marketplaces", href: "/services#marketplaces" }]}
        here={m.name}
        aside={
        <div className="bg-card text-ink rounded-2xl shadow-lift p-7 sm:p-8">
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
        }
      >
        <Link href="/contact-us" className={primary}>
          Get onboarded
        </Link>
        <Link href="/pricing" className={secondary}>
          See plans
        </Link>
      </PageHero>

      <section className={section}>
        <div className="max-w-6xl mx-auto">
          <dl className="grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
            {m.stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse justify-end">
                <dt className="mt-1.5 text-muted">{s.label}</dt>
                <dd className="font-display text-4xl md:text-5xl font-semibold">{s.value}</dd>
              </div>
            ))}
          </dl>

          <h2 className={`${h2} mt-20 md:mt-28 max-w-3xl`}>{m.whyTitle}</h2>
          <ul className="mt-10 md:mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {m.why.map((w) => (
              <li key={w.title} className={`${tile} p-6 sm:p-7`}>
                <h3 className="font-display text-xl font-semibold leading-tight">{w.title}</h3>
                <p className="mt-2 text-muted">{w.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="bg-wash">
        <Questions faqs={m.faqs} />
      </div>

      <ClosingPanel
        title={`Ready to sell on ${m.name}?`}
        text="Tell us about your products. We will take it from there."
        button="Start onboarding"
        message={`Hi My Digital Setups! I want to sell on ${m.name}.`}
      />
    </>
  );
}
