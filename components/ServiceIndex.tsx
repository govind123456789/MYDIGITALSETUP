import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { tileLink } from "@/components/page/styles";
import { serviceGroups } from "@/lib/services";

/** Every service, grouped by the job a seller needs done. */
export default function ServiceIndex() {
  return (
    <div className="space-y-16 md:space-y-20">
      {serviceGroups.map((g) => (
        <section key={g.id} aria-labelledby={`group-${g.id}`} className="grid lg:grid-cols-[1fr_3fr] gap-x-10 gap-y-6">
          <div>
            <h3 id={`group-${g.id}`} className="font-display text-2xl font-semibold">
              {g.title}
            </h3>
            <p className="mt-1.5 text-muted">{g.intro}</p>
          </div>
          <ul className="grid sm:grid-cols-2 gap-4">
            {g.services.map((s) => (
              <li key={s.slug} className="sm:last:odd:col-span-2">
                <Link
                  href={s.href}
                  className={`${tileLink} flex h-full flex-col p-6 sm:p-7`}
                >
                  <span className="flex items-start justify-between gap-3 font-display text-xl font-semibold leading-tight">
                    {s.name}
                    <ArrowUpRight size={20} className="shrink-0 mt-0.5 text-muted group-hover:text-accent transition-colors" />
                  </span>
                  <span className="mt-2 text-muted max-w-md">{s.short}</span>
                  <span className="mt-auto pt-6 text-sm font-semibold">{s.charge}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
