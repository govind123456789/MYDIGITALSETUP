"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SampleSheet from "@/components/SampleSheet";
import { getService, serviceGroups } from "@/lib/services";

// The example sheet shown with each group.
const sheets: Record<string, string> = {
  start: "account-audit",
  grow: "return-reduction",
  protect: "claims-recovery",
  team: "seller-training",
};

export default function ServiceExplorer() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(e: React.KeyboardEvent) {
    const last = serviceGroups.length - 1;
    const next = { ArrowRight: active === last ? 0 : active + 1, ArrowLeft: active === 0 ? last : active - 1, Home: 0, End: last }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <div>
      <div
        role="tablist"
        aria-label="Service groups"
        onKeyDown={onKeyDown}
        className="flex overflow-x-auto border-b border-line -mx-6 px-6 md:mx-0 md:px-0"
      >
        {serviceGroups.map((g, i) => (
          <button
            key={g.id}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            role="tab"
            id={`tab-${g.id}`}
            aria-controls={`panel-${g.id}`}
            aria-selected={i === active}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className={`shrink-0 mr-8 py-4 font-display text-lg font-semibold border-b-[3px] transition-colors focus-visible:-outline-offset-2 ${
              i === active ? "border-brand-green text-ink" : "border-transparent text-muted hover:text-ink"
            }`}
          >
            {g.title}
          </button>
        ))}
      </div>

      {serviceGroups.map((g, i) => {
        const example = getService(sheets[g.id]);
        return (
          <div
            key={g.id}
            role="tabpanel"
            id={`panel-${g.id}`}
            aria-labelledby={`tab-${g.id}`}
            hidden={i !== active}
            className={i === active ? "grid lg:grid-cols-[6fr_5fr] gap-12 lg:gap-16 pt-10" : undefined}
          >
            <div>
              <p className="text-lg text-muted">{g.intro}</p>
              <ul className="mt-6 divide-y divide-line border-y border-line">
                {g.services.map((s) => (
                  <li key={s.slug}>
                    <Link href={s.href} className="group grid sm:grid-cols-[1fr_auto] gap-x-6 gap-y-1 py-4">
                      <span className="font-semibold group-hover:text-accent transition-colors">{s.name}</span>
                      <span className="text-sm text-muted sm:text-right">{s.charge}</span>
                      <span className="text-sm text-muted sm:col-span-2 max-w-xl">{s.short}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            {example?.detail && (
              <div className="min-w-0 self-start lg:sticky lg:top-28 bg-wash rounded-2xl p-5 sm:p-8">
                <SampleSheet sheet={example.detail.sheet} />
                <Link href={example.href} className="group mt-6 inline-flex items-center gap-2 font-semibold text-accent">
                  {example.name}: how it works
                  <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
