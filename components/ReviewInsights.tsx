"use client";

import { useEffect, useRef, useState } from "react";
import { Copy, Printer, Upload } from "lucide-react";
import {
  MAX_REVIEWS,
  buildReport,
  decodeFile,
  hideContacts,
  parseInput,
  reviewsFromTable,
  type Columns,
  type Parsed,
  type Report,
  type Review,
} from "@/lib/reviewInsights";

const MAX_FILE_MB = 5;
const fieldClass =
  "mt-1 w-full bg-card border border-line rounded-lg px-4 py-3 text-ink focus:outline-none focus:border-brand-dark focus:ring-1 focus:ring-brand-dark";

const sample = `5 stars - Good quality steel, easy to clean. Worth the price.
1 star - Lid leaks. The box was also damaged when it came.
2 stars - Size is too small for office lunch. Looks bigger in the photo.
4 stars - Nice product but delivery was very late.
1 star - Leaked in my bag on the first day. Waste of money.
5 stars - Bahut accha quality hai, paisa vasool.
3 stars - Quality is good but size chota hai.
2 stars - One spoon missing. No reply from seller.
5 stars - Exactly as shown in the picture. Fast delivery.
1 star - Clip broke in 2 days. Do not buy.
4 stars - Easy to use and the kids love it.
2 stars - Smaller than expected, only one roti fits.`;

const percent = (n: number, total: number) => Math.round((n / total) * 100);
const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

function Quote({ review }: { review: Review }) {
  const text = hideContacts(review.text);
  return (
    <li className="border-l-2 border-line pl-3 text-sm text-muted break-words">
      “{text.length > 220 ? `${text.slice(0, 220).trimEnd()}…` : text}”
      {review.rating !== null && <span className="whitespace-nowrap"> ({plural(review.rating, "star")})</span>}
    </li>
  );
}

function summaryText(name: string, r: Report) {
  return [
    `Review insights${name ? `: ${name}` : ""}`,
    `${plural(r.total, "review")} read${r.average === null ? "" : `, average ${r.average.toFixed(1)} out of 5`}`,
    "",
    "Fix first:",
    ...r.complaints.slice(0, 3).flatMap((c, i) => [
      `${i + 1}. ${c.name} (${plural(c.complaints.length, "review")})`,
      `   Listing: ${c.listingFix}`,
      `   Product: ${c.productFix}`,
    ]),
    ...(r.praise.length
      ? ["", `Buyers like: ${r.praise.slice(0, 3).map((p) => `${p.name} (${p.praise.length})`).join(", ")}`]
      : []),
  ].join("\n");
}

export default function ReviewInsights() {
  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const [parsed, setParsed] = useState<Parsed | null>(null); // set when a file or a pasted table is read
  const [columns, setColumns] = useState<Columns>({ text: -1, rating: -1, title: -1 });
  const [fileName, setFileName] = useState("");
  const [error, setError] = useState("");
  const [report, setReport] = useState<Report | null>(null);
  const [isSample, setIsSample] = useState(false);
  const [dropped, setDropped] = useState(0);
  const [copied, setCopied] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  const fileInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (report) heading.current?.focus();
  }, [report]);

  function clearFile() {
    setParsed(null);
    setFileName("");
    if (fileInput.current) fileInput.current.value = "";
  }

  async function readFile(file: File | undefined) {
    if (!file) return;
    setError("");
    setText("");
    clearFile();
    if (!/\.(csv|tsv|txt)$/i.test(file.name)) {
      setError("Please choose a CSV or text file. In Excel, use Save As and pick CSV.");
      return;
    }
    if (file.size > MAX_FILE_MB * 1024 * 1024) {
      setError(`This file is over ${MAX_FILE_MB} MB. Please split it, for example by month.`);
      return;
    }
    try {
      const result = parseInput(decodeFile(await file.arrayBuffer()), !/\.txt$/i.test(file.name));
      setParsed(result);
      if (result.kind === "table") setColumns(result.columns);
      setFileName(file.name);
    } catch {
      setError("We could not read this file. Please save it as CSV and try again.");
    }
  }

  function makeReport(source: Parsed, cols: Columns, asSample = false) {
    const all = source.kind === "table" ? reviewsFromTable(source.table, cols) : source.reviews;
    if (!all.length) {
      setError("No reviews found. Check the file, or the column you chose for the review text.");
      return;
    }
    setError("");
    setCopied("");
    setIsSample(asSample);
    setDropped(Math.max(0, all.length - MAX_REVIEWS));
    setReport(buildReport(all.slice(0, MAX_REVIEWS)));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (parsed) return makeReport(parsed, columns);
    if (!text.trim()) {
      setError("Paste some reviews or choose a file first.");
      return;
    }
    const result = parseInput(text);
    if (result.kind === "table") {
      setParsed(result); // so the columns can be checked if the report looks wrong
      setColumns(result.columns);
    }
    makeReport(result, result.kind === "table" ? result.columns : columns);
  }

  async function copy() {
    if (!report) return;
    try {
      await navigator.clipboard.writeText(summaryText(name.trim(), report));
      setCopied("Summary copied");
    } catch {
      setCopied("Copying is blocked in this browser. Use Print instead.");
    }
  }

  if (report) {
    const top = Math.max(1, ...report.stars.map((s) => s.count));
    return (
      <div>
        <div className="no-print flex flex-wrap items-center gap-3 mb-6">
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 bg-brand-dark text-white px-5 py-3 rounded-lg font-semibold hover:bg-brand-darker"
          >
            <Printer size={18} /> Print or save as PDF
          </button>
          <button
            onClick={copy}
            className="inline-flex items-center gap-2 bg-card border border-line px-5 py-3 rounded-lg font-semibold hover:border-brand-dark"
          >
            <Copy size={18} /> Copy summary
          </button>
          <button onClick={() => setReport(null)} className="px-3 py-3 font-semibold underline underline-offset-4">
            Back to reviews
          </button>
          <span role="status" className="text-sm text-muted">{copied}</span>
        </div>

        <article className="bg-card border border-line rounded-xl p-6 sm:p-10 print:border-0 print:p-0">
          <h2 ref={heading} tabIndex={-1} className="font-display text-3xl font-semibold focus:outline-none break-words scroll-mt-28">
            {isSample ? "Sample report: steel lunch box" : name.trim() || "Your review report"}
          </h2>
          <p className="mt-2 text-muted">
            {plural(report.total, "review")} read
            {report.average !== null && `, average ${report.average.toFixed(1)} out of 5`}
            {report.rated > 0 && report.rated < report.total && ` (${report.rated} with a rating)`}.
          </p>
          {dropped > 0 && (
            <p className="mt-2 font-medium">
              Only the first {MAX_REVIEWS.toLocaleString("en-IN")} reviews were read. {dropped.toLocaleString("en-IN")} were left out.
            </p>
          )}
          {report.total < 30 && (
            <p className="mt-4 bg-wash rounded-lg px-4 py-3 text-sm">
              This is a small number of reviews, so treat the counts as a hint, not a trend.
            </p>
          )}

          {report.rated > 0 && (
            <ul className="mt-8 max-w-md space-y-1.5" aria-label="Reviews by star rating">
              {report.stars.map((s) => (
                <li key={s.star} className="grid grid-cols-[4rem_1fr_3rem] items-center gap-3 text-sm">
                  <span>{plural(s.star, "star")}</span>
                  <span className="h-3 bg-wash rounded-sm overflow-hidden" aria-hidden="true">
                    <span
                      className={`block h-full ${s.star <= 2 ? "bg-red-700" : "bg-brand-dark"}`}
                      style={{ width: `${(s.count / top) * 100}%` }}
                    />
                  </span>
                  <span className="font-mono text-right">{s.count}</span>
                </li>
              ))}
            </ul>
          )}

          <h3 className="font-display text-2xl font-semibold mt-12">What to fix, most common first</h3>
          {report.complaints.length === 0 ? (
            <p className="mt-3 text-muted">We found no complaints we could sort into a topic.</p>
          ) : (
            <ol className="mt-4 divide-y divide-line border-y border-line">
              {report.complaints.map((c, i) => (
                <li key={c.id} className="py-6 break-inside-avoid">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <h4 className="font-display text-lg font-semibold">
                      {i + 1}. {c.name}
                    </h4>
                    <p className="text-sm">
                      {plural(c.complaints.length, "review")} ({percent(c.complaints.length, report.total)}%)
                    </p>
                  </div>
                  <ul className="mt-3 space-y-2">
                    {c.complaints.slice(0, 3).map((r, k) => (
                      <Quote key={k} review={r} />
                    ))}
                  </ul>
                  <dl className="mt-4 grid sm:grid-cols-2 gap-4 text-sm">
                    <div>
                      <dt className="font-semibold">Fix in the listing</dt>
                      <dd className="mt-0.5 text-muted">{c.listingFix}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold">Fix in the product or process</dt>
                      <dd className="mt-0.5 text-muted">{c.productFix}</dd>
                    </div>
                  </dl>
                </li>
              ))}
            </ol>
          )}

          {report.praise.length > 0 && (
            <>
              <h3 className="font-display text-2xl font-semibold mt-12">What buyers like</h3>
              <p className="mt-2 text-muted">Say these things early in your title, bullets and photos.</p>
              <ul className="mt-4 divide-y divide-line border-y border-line">
                {report.praise.slice(0, 5).map((p) => (
                  <li key={p.id} className="py-4 break-inside-avoid">
                    <p className="font-semibold">
                      {p.name} <span className="font-normal text-sm">({plural(p.praise.length, "review")})</span>
                    </p>
                    <ul className="mt-2">
                      <Quote review={p.praise[0]} />
                    </ul>
                  </li>
                ))}
              </ul>
            </>
          )}

          {report.unsorted.length > 0 && (
            <>
              <h3 className="font-display text-2xl font-semibold mt-12">Read these yourself</h3>
              <p className="mt-2 text-muted">
                {plural(report.unsorted.length, "unhappy review")} did not fit a topic
                {report.unsorted.length > 10 && ". The first 10 are below"}.
              </p>
              <ul className="mt-4 space-y-2">
                {report.unsorted.slice(0, 10).map((r, k) => (
                  <Quote key={k} review={r} />
                ))}
              </ul>
            </>
          )}

          <p className="mt-12 border-t border-line pt-5 text-sm text-muted">
            How this works: reviews are sorted by the words they use, and one review can count under more than one topic.
            Sarcasm and unusual spelling can be missed, so check the quotes before you act on a number. Prepared with My
            Digital Setups.
          </p>
        </article>
      </div>
    );
  }

  const table = parsed?.kind === "table" ? parsed.table : null;
  const options = table?.headers.map((h, i) => (
    <option key={i} value={i}>
      {h || `Column ${i + 1}`}
    </option>
  ));

  return (
    <form onSubmit={handleSubmit} className="bg-card border border-line rounded-xl p-6 sm:p-10 space-y-7">
      <label className="block font-medium">
        Product or store name (optional)
        <input className={fieldClass} maxLength={100} value={name} onChange={(e) => setName(e.target.value)} />
      </label>

      <div>
        <label className="block font-medium">
          Paste reviews, one per line
          <textarea
            className={fieldClass}
            rows={8}
            value={text}
            placeholder={"2 stars - Size is too small\n5 stars - Good quality, fast delivery"}
            onChange={(e) => {
              setText(e.target.value);
              clearFile();
            }}
          />
        </label>
        <p className="mt-2 text-sm text-muted">
          Start a line with the rating if you have it. For reviews with several lines, leave a blank line between them.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <label className="inline-flex items-center gap-2 border border-line rounded-lg px-5 py-3 font-semibold cursor-pointer hover:border-brand-dark focus-within:ring-2 focus-within:ring-brand-dark">
          <Upload size={18} /> Or choose a CSV file
          <input
            ref={fileInput}
            type="file"
            accept=".csv,.tsv,.txt"
            className="sr-only"
            onChange={(e) => readFile(e.target.files?.[0])}
          />
        </label>
        {fileName && <span className="text-sm break-all">{fileName}</span>}
      </div>

      {table && (
        <fieldset className="border-t border-line pt-6">
          <legend className="sr-only">Check the columns</legend>
          <p className="font-medium">
            Check the columns. {plural(table.rows.length, "row")} found.
          </p>
          <div className="mt-3 grid sm:grid-cols-3 gap-4">
            {(
              [
                ["text", "Review text", false],
                ["rating", "Star rating", true],
                ["title", "Review title", true],
              ] as const
            ).map(([key, label, optional]) => (
              <label key={key} className="block text-sm font-medium">
                {label}
                <select
                  className={fieldClass}
                  value={columns[key]}
                  onChange={(e) => setColumns({ ...columns, [key]: Number(e.target.value) })}
                >
                  {optional && <option value={-1}>Not in this file</option>}
                  {options}
                </select>
              </label>
            ))}
          </div>
        </fieldset>
      )}

      {error && (
        <p role="alert" className="text-red-700 dark:text-red-400">
          {error}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          className="bg-brand-gold text-brand-dark px-7 py-3.5 rounded-lg font-semibold hover:bg-brand-goldLight transition-colors"
        >
          Make the report
        </button>
        <button
          type="button"
          onClick={() => makeReport(parseInput(sample), columns, true)}
          className="font-semibold underline underline-offset-4"
        >
          See a sample report
        </button>
      </div>
    </form>
  );
}
