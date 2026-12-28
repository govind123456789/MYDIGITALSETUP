import type { Sheet } from "@/lib/services";

const looksLikeAmount = (v: string) => /^…?[−-]?₹?[\d,]+$/.test(v);

/** A page from the paperwork a client gets. Always labelled as an example. */
export default function SampleSheet({ sheet }: { sheet: Sheet }) {
  return (
    <figure className="bg-white rounded-xl shadow-2xl shadow-brand-darker/20 border border-line overflow-hidden">
      <figcaption className="flex items-start justify-between gap-4 px-5 pt-5 pb-3">
        <span className="font-display font-semibold text-ink">{sheet.title}</span>
        <span className="shrink-0 text-xs font-medium text-muted border border-line rounded px-2 py-0.5">Example</span>
      </figcaption>
      <div className="overflow-x-auto" tabIndex={0} role="region" aria-label={sheet.title}>
        <table className="w-full text-sm text-left">
          <thead>
            <tr className="border-y border-line text-muted">
              {sheet.columns.map((c) => (
                <th key={c} scope="col" className="px-3 first:pl-5 last:pr-5 py-2 font-medium">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sheet.rows.map((row, i) => (
              <tr
                key={row.join()}
                className={`border-b border-line align-top ${sheet.flag?.includes(i) ? "bg-brand-amber/20 animate-flag" : ""}`}
                style={{ animationDelay: `${0.5 + i * 0.25}s` }}
              >
                {row.map((cell, j) => (
                  <td
                    key={j}
                    className={`px-3 first:pl-5 last:pr-5 py-3 text-ink ${looksLikeAmount(cell) ? "font-mono whitespace-nowrap" : ""}`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {sheet.total && <p className="px-5 py-4 font-display font-semibold text-ink">{sheet.total}</p>}
    </figure>
  );
}
