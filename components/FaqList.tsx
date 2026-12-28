import { Plus } from "lucide-react";

export default function FaqList({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {faqs.map((f) => (
        <details key={f.q} className="group">
          <summary className="flex items-start justify-between gap-6 py-5 cursor-pointer list-none [&::-webkit-details-marker]:hidden font-semibold text-lg">
            {f.q}
            <Plus size={20} className="shrink-0 mt-1 text-accent transition-transform group-open:rotate-45" />
          </summary>
          <p className="pb-6 pr-10 text-muted max-w-prose">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
