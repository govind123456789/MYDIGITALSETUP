import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check } from "lucide-react";
import SampleSheet from "@/components/SampleSheet";
import ServiceEnquiry from "@/components/ServiceEnquiry";
import PageHero from "@/components/page/PageHero";
import Questions from "@/components/page/Questions";
import Steps from "@/components/page/Steps";
import { h2Small, primary, section, tile, tileLink } from "@/components/page/styles";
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
      <PageHero
        title={d.title}
        intro={d.intro}
        trail={[{ name: "Services", href: "/services" }]}
        here={service.name}
        aside={<SampleSheet sheet={d.sheet} />}
      >
        <a href="#enquire" className={`${primary} mr-3`}>
          {button}
        </a>
        <p>
          <span className="text-muted">Charged: </span>
          {service.charge}
        </p>
      </PageHero>

      <section className={section}>
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-[1fr_2fr] gap-6 lg:gap-14">
            <h2 className={h2Small}>Why it matters</h2>
            <p className="text-xl md:text-2xl leading-relaxed max-w-3xl">{d.problem}</p>
          </div>
          <div className="mt-20 md:mt-28 grid lg:grid-cols-[1fr_2fr] gap-8 lg:gap-14">
            <h2 className={h2Small}>What you get</h2>
            <ul className="grid sm:grid-cols-2 gap-4">
              {d.includes.map((x) => (
                <li key={x} className={`${tile} flex gap-3 p-5`}>
                  <Check size={20} strokeWidth={2.5} className="text-accent shrink-0 mt-0.5" />
                  {x}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className={`${section} bg-wash`}>
        <div className="max-w-6xl mx-auto">
          <h2 className={`${h2Small} mb-10 md:mb-12`}>How it works</h2>
          <Steps steps={d.steps} />
        </div>
      </section>

      <section id="enquire" className="px-4 sm:px-6 pt-20 md:pt-28 scroll-mt-10">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-16">
          <div className="space-y-12">
            <div>
              <h2 className={h2Small}>What we need from you</h2>
              <ul className="mt-5 list-disc pl-5 space-y-2 text-muted marker:text-accent">
                {d.need.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className={h2Small}>How we charge</h2>
              <p className="mt-5 text-muted max-w-prose">{d.chargeNote}</p>
            </div>
          </div>
          <div className={`${tile} shadow-soft p-6 sm:p-9 self-start`}>
            <h2 className="font-display text-2xl font-semibold mb-5">{button}</h2>
            <ServiceEnquiry service={service.name} button={button} />
          </div>
        </div>
      </section>

      <Questions faqs={d.faqs} />

      <section className={`${section} bg-wash`}>
        <div className="max-w-6xl mx-auto">
          <h2 className={h2Small}>Works well with</h2>
          <ul className="mt-8 grid md:grid-cols-3 gap-4 sm:gap-5">
            {d.related.map(getService).map(
              (r) =>
                r && (
                  <li key={r.slug}>
                    <Link href={r.href} className={`${tileLink} flex h-full items-start justify-between gap-3 p-6`}>
                      <span>
                        <span className="block font-display text-xl font-semibold leading-tight">{r.name}</span>
                        <span className="mt-2 block text-muted">{r.short}</span>
                      </span>
                      <ArrowUpRight size={20} className="shrink-0 mt-0.5 text-muted group-hover:text-accent transition-colors" />
                    </Link>
                  </li>
                )
            )}
          </ul>
        </div>
      </section>
    </>
  );
}
