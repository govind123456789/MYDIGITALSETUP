"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, MessageCircle, Phone, RotateCcw } from "lucide-react";
import { getResult, questions } from "@/lib/healthScore";

const platforms = ["Amazon", "Flipkart", "Meesho", "Myntra", "Quick commerce", "Other"];
const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919828160900";

const optionClass =
  "w-full text-left border border-white/10 rounded-xl px-5 py-4 text-zinc-50 font-medium hover:border-brand-gold hover:bg-brand-gold/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-gold transition-colors";
const inputClass =
  "w-full bg-nx-base border border-white/20 rounded-xl px-4 py-3 text-zinc-50 focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold";

export default function HealthScorePage() {
  const [platform, setPlatform] = useState("");
  const [answers, setAnswers] = useState<number[]>([]);
  const [form, setForm] = useState({ name: "", phone: "", businessName: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const headingRef = useRef<HTMLHeadingElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  const step = platform ? answers.length + 1 : 0; // 0 = platform, 1..n = questions
  const done = answers.length === questions.length;
  const question = questions[answers.length];
  const result = done ? getResult(answers) : null;

  // Each step replaces the last one, so move focus (and the view, if needed) to the new heading.
  useEffect(() => {
    if (!started.current) return;
    headingRef.current?.focus({ preventScroll: true });
    if ((cardRef.current?.getBoundingClientRect().top ?? 0) < 80) {
      cardRef.current?.scrollIntoView({ block: "start" });
    }
  }, [step]);

  function choosePlatform(p: string) {
    started.current = true;
    setPlatform(p);
  }

  function goBack() {
    if (answers.length) setAnswers(answers.slice(0, -1));
    else setPlatform("");
  }

  function restart() {
    setAnswers([]);
    setPlatform("");
    setStatus("idle");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!result || status === "sending") return;
    setStatus("sending");
    const answerText = questions
      .map((q, i) => `${q.text} ${q.options[answers[i]].label}`)
      .join(" | ");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          source: "health-score",
          interestedService: `Seller Health Score (${platform})`,
          message: `Score: ${result.score}/100 (${result.band}) | ${answerText}`,
        }),
      });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  const whatsappUrl = result
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
        `Hi My Digital Setups! My ${platform} Seller Health Score is ${result.score}/100.${
          result.fixes.length
            ? ` I'd like help with: ${result.fixes.slice(0, 3).map((f) => f.fixTitle).join(", ")}.`
            : " I'd like to talk about growing further."
        }`
      )}`
    : "";
  const visibleFixes = result ? (status === "sent" ? result.fixes : result.fixes.slice(0, 3)) : [];
  const hiddenCount = result ? result.fixes.length - visibleFixes.length : 0;

  return (
    <>
      <section className="hero-gradient px-6 pt-32 pb-28 text-center">
        <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
          Free Seller Health Score
        </h1>
        <p className="text-white/80 max-w-xl mx-auto">
          Answer {questions.length} quick questions about your store. Get a score out of 100 and the
          top 3 things to fix.
        </p>
      </section>

      <section className="px-4 sm:px-6 pb-12 -mt-14">
        <div
          ref={cardRef}
          className="max-w-2xl mx-auto bg-nx-card border border-white/10 rounded-2xl shadow-xl p-6 sm:p-10 scroll-mt-24"
        >
          {!done && (
            <>
              <div className="flex items-center justify-between text-sm text-zinc-400 mb-3 min-h-6">
                {step > 0 ? (
                  <button
                    type="button"
                    onClick={goBack}
                    className="inline-flex items-center gap-1.5 font-medium hover:text-brand-dark"
                  >
                    <ArrowLeft size={16} /> Back
                  </button>
                ) : (
                  <span />
                )}
                <span>{step === 0 ? "Let's start" : `Question ${step} of ${questions.length}`}</span>
              </div>
              <div className="h-1.5 rounded-full bg-white/10 mb-8" aria-hidden="true">
                <div
                  className="h-full rounded-full bg-brand-gold transition-[width] duration-300"
                  style={{ width: `${(answers.length / questions.length) * 100}%` }}
                />
              </div>

              <h2
                ref={headingRef}
                tabIndex={-1}
                className="font-display text-xl sm:text-2xl font-bold text-zinc-50 focus:outline-none"
              >
                {step === 0 ? "Where do you sell the most?" : question.text}
              </h2>
              {step > 0 && question.hint && (
                <p className="text-sm text-zinc-400 mt-2">{question.hint}</p>
              )}

              {step === 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6">
                  {platforms.map((p) => (
                    <button key={p} type="button" onClick={() => choosePlatform(p)} className={optionClass}>
                      {p}
                    </button>
                  ))}
                </div>
              ) : (
                <div className="space-y-3 mt-6">
                  {question.options.map((o, i) => (
                    <button
                      key={`${question.id}-${i}`}
                      type="button"
                      onClick={() => setAnswers([...answers, i])}
                      className={optionClass}
                    >
                      {o.label}
                    </button>
                  ))}
                </div>
              )}
            </>
          )}

          {result && (
            <>
              <div className="text-center">
                <h2
                  ref={headingRef}
                  tabIndex={-1}
                  className="font-display text-xl font-bold text-zinc-50 focus:outline-none"
                >
                  Your {platform === "Other" ? "store" : platform} health score
                </h2>
                <p className="font-display font-bold text-zinc-50 mt-3">
                  <span className="text-7xl">{result.score}</span>
                  <span className="text-2xl text-zinc-400">/100</span>
                </p>
                <p
                  className={`inline-block mt-3 px-4 py-1.5 rounded-full text-sm font-semibold ${
                    result.band === "Strong"
                      ? "bg-green-500/15 text-green-300"
                      : result.band === "Needs work"
                      ? "bg-amber-500/15 text-amber-300"
                      : "bg-red-500/15 text-red-300"
                  }`}
                >
                  {result.band}
                </p>
              </div>

              <dl className="mt-8 space-y-3">
                {result.areas.map((a) => (
                  <div key={a.name} className="flex items-center gap-4 text-sm">
                    <dt className="w-24 shrink-0 text-zinc-200">{a.name}</dt>
                    <dd className="flex-1 flex items-center gap-3">
                      <span className="flex-1 h-2 rounded-full bg-white/10" aria-hidden="true">
                        <span
                          className="block h-full rounded-full bg-brand-gold"
                          style={{ width: `${a.percent}%` }}
                        />
                      </span>
                      <span className="w-10 text-right font-semibold text-zinc-50">{a.percent}%</span>
                    </dd>
                  </div>
                ))}
              </dl>

              <h3 className="font-display text-lg font-bold text-zinc-50 mt-10 mb-4">
                {result.fixes.length === 0
                  ? "Nothing urgent to fix"
                  : status === "sent"
                  ? "Your full fix list, most important first"
                  : result.fixes.length > 3
                  ? "Fix these 3 first"
                  : "Fix these first"}
              </h3>
              {result.fixes.length === 0 && (
                <p className="text-zinc-400">
                  You gave the best answer to every question. The next step is growth: more
                  marketplaces, better ads and new products.
                </p>
              )}
              <ol className="space-y-5">
                {visibleFixes.map((f, i) => (
                  <li key={f.id} className="flex gap-4">
                    <span className="w-7 h-7 shrink-0 rounded-full bg-nx-raised text-white text-sm font-semibold flex items-center justify-center">
                      {i + 1}
                    </span>
                    <div>
                      <p className="font-semibold text-zinc-50">{f.fixTitle}</p>
                      <p className="text-sm text-zinc-400 mt-1">{f.fix}</p>
                      {(f.id === "licence" || f.id === "labels") && (
                        <Link
                          href="/services/compliance"
                          className="inline-block mt-1 text-sm font-semibold text-zinc-50 underline decoration-brand-gold underline-offset-4"
                        >
                          See how we can help
                        </Link>
                      )}
                    </div>
                  </li>
                ))}
              </ol>

              <div className="mt-10 bg-nx-card border border-white/10 rounded-2xl p-6">
                {status === "sent" ? (
                  <p role="status" className="flex gap-3 text-zinc-50">
                    <CheckCircle2 size={22} className="text-green-400 shrink-0" />
                    <span>Thank you. We have your score and will contact you about your next steps.</span>
                  </p>
                ) : (
                  <form onSubmit={handleSubmit}>
                    <h3 className="font-display text-lg font-bold text-zinc-50">
                      {hiddenCount > 0
                        ? `See ${hiddenCount} more ${hiddenCount === 1 ? "fix" : "fixes"}`
                        : "Talk through your score"}
                    </h3>
                    <p className="text-sm text-zinc-400 mt-1 mb-5">
                      {hiddenCount > 0
                        ? "Your full list opens here straight away, and our team will call or WhatsApp you to help."
                        : "Leave your number and our team will call or WhatsApp you."}
                    </p>
                    <div className="space-y-4">
                      <label className="block text-sm font-medium text-zinc-200">
                        Name
                        <input
                          className={`${inputClass} mt-1`}
                          required
                          pattern=".*\S.*"
                          maxLength={200}
                          autoComplete="name"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                        />
                      </label>
                      <label className="block text-sm font-medium text-zinc-200">
                        Phone or WhatsApp number
                        <input
                          className={`${inputClass} mt-1`}
                          type="tel"
                          required
                          pattern="[+]?[0-9 ]{10,16}"
                          title="Enter a number with at least 10 digits"
                          autoComplete="tel"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        />
                      </label>
                      <label className="block text-sm font-medium text-zinc-200">
                        Store name (optional)
                        <input
                          className={`${inputClass} mt-1`}
                          maxLength={200}
                          autoComplete="organization"
                          value={form.businessName}
                          onChange={(e) => setForm({ ...form, businessName: e.target.value })}
                        />
                      </label>
                    </div>
                    {status === "error" && (
                      <p role="alert" className="text-sm text-red-400 mt-4">
                        We couldn&apos;t save your details. Please try again, or send us your score on
                        WhatsApp below.
                      </p>
                    )}
                    <button
                      type="submit"
                      disabled={status === "sending"}
                      className="w-full mt-5 bg-brand-gold text-brand-dark px-6 py-3.5 rounded-xl font-semibold hover:bg-brand-goldLight transition-colors disabled:opacity-60"
                    >
                      {status === "sending"
                        ? "Sending..."
                        : hiddenCount > 0
                        ? "Show my full list"
                        : "Request a call"}
                    </button>
                    <p className="text-xs text-zinc-400 mt-3">
                      We use your number and answers only to contact you about your store. See our{" "}
                      <Link href="/privacy-policy" className="underline">
                        Privacy Policy
                      </Link>
                      .
                    </p>
                  </form>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 border border-white/20 text-zinc-50 px-5 py-3 rounded-xl font-semibold hover:border-brand-gold"
                >
                  <MessageCircle size={18} className="text-green-400" /> Send on WhatsApp
                </a>
                <a
                  href="tel:+919828160900"
                  className="inline-flex items-center justify-center gap-2 border border-white/20 text-zinc-50 px-5 py-3 rounded-xl font-semibold hover:border-brand-gold"
                >
                  <Phone size={18} /> Call us
                </a>
              </div>
              <button
                type="button"
                onClick={restart}
                className="mt-6 mx-auto flex items-center gap-2 text-sm font-medium text-zinc-400 hover:text-brand-dark"
              >
                <RotateCcw size={15} /> Start again
              </button>
            </>
          )}
        </div>
        <p className="max-w-2xl mx-auto text-xs text-zinc-400 text-center mt-5">
          This score is a guide based only on your answers. It is not legal or tax advice, and it is
          not linked to any marketplace&apos;s own account rating.
        </p>
      </section>
    </>
  );
}
