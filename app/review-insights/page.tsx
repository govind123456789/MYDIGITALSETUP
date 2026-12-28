import type { Metadata } from "next";
import ReviewInsights from "@/components/ReviewInsights";

// Pilot: shared by link with a few clients. Left out of the menu, sitemap and search results.
export const metadata: Metadata = {
  title: "Review Insights (pilot)",
  description: "See what buyers complain about most, and what to fix first.",
  alternates: { canonical: "/review-insights" },
  robots: { index: false, follow: false },
};

export default function ReviewInsightsPage() {
  return (
    <>
      <section className="no-print hero-gradient px-6 pt-32 pb-20">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-display text-[2.6rem] sm:text-6xl font-semibold leading-[1.02] text-white">
            See what your buyers keep complaining about
          </h1>
          <p className="mt-5 text-lg text-white/80 max-w-xl">
            Add your reviews and get a short report: what to fix first, what buyers like, and the reviews behind every number.
          </p>
        </div>
      </section>
      <section className="px-6 py-14 print:p-0">
        <div className="max-w-4xl mx-auto">
          <div className="no-print mb-8 grid sm:grid-cols-2 gap-x-10 gap-y-4 text-muted">
            <p>
              <strong className="text-ink">Your reviews stay on this device.</strong> The report is made in your browser.
              Nothing is uploaded or saved.
            </p>
            <p>
              <strong className="text-ink">Use only your own reviews.</strong> Export them from your seller account. Do not
              copy other sellers&apos; reviews with scraping tools, because marketplaces do not allow it.
            </p>
          </div>
          <ReviewInsights />
        </div>
      </section>
    </>
  );
}
