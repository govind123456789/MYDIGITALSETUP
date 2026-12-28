import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { serviceGroups } from "@/lib/services";

/** Every service, grouped by the job a seller needs done. */
export default function ServiceIndex() {
  return (
    <div className="divide-y divide-line border-y border-line">
      {serviceGroups.map((g) => (
        <section key={g.id} aria-labelledby={`group-${g.id}`} className="grid lg:grid-cols-[1fr_3fr] gap-x-10 gap-y-5 py-10">
          <div>
            <h3 id={`group-${g.id}`} className="font-display text-2xl font-semibold">
              {g.title}
            </h3>
            <p className="mt-1.5 text-muted">{g.intro}</p>
          </div>
          <ul className="grid sm:grid-cols-2 gap-3">
            {g.services.map((s) => (
              <li key={s.slug}>
                <Link
                  href={s.href}
                  className="group flex h-full flex-col bg-card border border-line rounded-lg p-5 hover:border-brand-dark transition-colors"
                >
                  <span className="flex items-start justify-between gap-3 font-semibold">
                    {s.name}
                    <ArrowRight size={18} className="shrink-0 mt-1 text-accent group-hover:translate-x-1 transition-transform" />
                  </span>
                  <span className="mt-1.5 text-sm text-muted">{s.short}</span>
                  <span className="mt-auto pt-3 text-sm font-medium">{s.charge}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
