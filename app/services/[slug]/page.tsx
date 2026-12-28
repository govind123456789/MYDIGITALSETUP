import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ChevronRight } from "lucide-react";
import SampleSheet from "@/components/SampleSheet";
import ServiceEnquiry from "@/components/ServiceEnquiry";
import { detailedServices, getService } from "@/lib/services";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => detailedServices.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getService((await params).slug);
  if (!s) return {};
  return {
    title: s.name,
    description: s.short,
    alternates: { canonical: s.href },
    openGraph: { title: `${s.name} | My Digital Setups`, description: s.short, url: s.href },
  };
}

export default async function ServicePage({ params }: Props) {
  const service = getService((await params).slug);
  if (!service?.detail) notFound();
  const d = service.detail;
  const button = service.slug === "account-audit" ? "Request my free audit" : "Ask for a quote";

  return (
    <>
      <section className="hero-gradient px-6 pt-32 pb-24">
        <div className="max-w-6xl mx-auto">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-muted mb-10">
            <Link href="/" className="hover:text-white">Home</Link>
            <ChevronRight size={14} />
            <Link href="/services" className="hover:text-white">Services</Link>
            <ChevronRight size={14} />
            <span className="text-white" aria-current="page">{service.name}</span>
          </nav>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="font-display text-4xl md:text-5xl font-semibold leading-[1.08] text-white">{d.title}</h1>
              <p className="mt-5 text-lg text-white/80 max-w-xl">{d.intro}</p>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                <a
                  href="#enquire"
                  className="bg-brand-gold text-brand-dark px-7 py-3.5 rounded-lg font-semibold hover:bg-brand-goldLight transition-colors"
                >
                  {button}
                </a>
                <p className="text-white">
                  <span className="text-muted">Charged: </span>
                  {service.charge}
                </p>
              </div>
            </div>
            <div className="min-w-0">
              <SampleSheet sheet={d.sheet} />
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-[2fr_3fr] gap-12">
          <div>
            <h2 className="font-display text-2xl md:text-3xl font-semibold">Why it matters</h2>
            <p className="mt-4 text-muted leading-relaxed max-w-prose">{d.problem}</p>
          </div>
          <div>
            <h2 className="font-display text-2xl md:text-3xl font-semibold">What you get</h2>
            <ul className="mt-4 divide-y divide-line border-y border-line">
              {d.includes.map((x) => (
                <li key={x} className="flex gap-3 py-3.5">
                  <Check size={20} className="text-green-700 dark:text-green-400 shrink-0 mt-0.5" />
                  {x}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 bg-wash">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-display text-2xl md:text-3xl font-semibold">How it works</h2>
          <ol className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
            {d.steps.map((s, i) => (
              <li key={s.title} className="border-t-4 border-brand-dark pt-4">
                <h3 className="font-display font-semibold text-lg">
                  {i + 1}. {s.title}
                </h3>
                <p className="mt-1.5 text-muted">{s.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="enquire" className="px-6 py-20 scroll-mt-16">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12">
          <div className="space-y-10">
            <div>
              <h2 className="font-display text-2xl font-semibold">What we need from you</h2>
              <ul className="mt-4 list-disc pl-5 space-y-2 text-muted">
                {d.need.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-display text-2xl font-semibold">How we charge</h2>
              <p className="mt-4 text-muted max-w-prose">{d.chargeNote}</p>
            </div>
            <div>
              <h2 className="font-display text-2xl font-semibold">Common questions</h2>
              <dl className="mt-4 space-y-5">
                {d.faqs.map((f) => (
                  <div key={f.q}>
                    <dt className="font-semibold">{f.q}</dt>
                    <dd className="mt-1 text-muted max-w-prose">{f.a}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
          <div className="bg-card border border-line rounded-xl p-6 sm:p-8 self-start">
            <h2 className="font-display text-2xl font-semibold mb-5">{button}</h2>
            <ServiceEnquiry service={service.name} button={button} />
          </div>
        </div>
      </section>

      <section className="px-6 pb-24">
        <div className="max-w-6xl mx-auto border-t border-line pt-10">
          <h2 className="font-display text-xl font-semibold">Works well with</h2>
          <ul className="mt-5 grid md:grid-cols-3 gap-6">
            {d.related.map(getService).map(
              (r) =>
                r && (
                  <li key={r.slug}>
                    <Link href={r.href} className="font-semibold underline decoration-brand-gold decoration-2 underline-offset-4 hover:text-accent">
                      {r.name}
                    </Link>
                    <p className="mt-1.5 text-sm text-muted">{r.short}</p>
                  </li>
                )
            )}
          </ul>
        </div>
      </section>
    </>
  );
}
