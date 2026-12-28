import PageHero from "./PageHero";

/** One layout for the privacy, terms and refund pages. */
export default function LegalPage({
  title,
  sections,
  note,
}: {
  title: string;
  sections: { title: string; body: string[] }[];
  note: string;
}) {
  return (
    <>
      <PageHero title={title} intro="Last updated: July 2026" />
      <div className="px-4 sm:px-6 py-16 md:py-24">
        <div className="max-w-6xl mx-auto divide-y divide-line">
          {sections.map((s) => (
            <section key={s.title} className="grid lg:grid-cols-[1fr_2fr] gap-x-14 gap-y-4 py-9 first:pt-0">
              <h2 className="font-display text-xl md:text-2xl font-semibold leading-tight">{s.title}</h2>
              <div className="space-y-4 text-muted leading-relaxed max-w-prose">
                {s.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
        <p className="max-w-6xl mx-auto mt-4 rounded-2xl bg-wash p-6 sm:p-7 text-ink">{note}</p>
      </div>
    </>
  );
}
