import Link from "next/link";
import { ArrowUpRight, Check, Image as ImageIcon, ShoppingBag } from "lucide-react";
import InView from "./InView";

const grow = "transition-transform duration-1000 ease-[cubic-bezier(.2,.8,.2,1)]";

function Tile({
  href,
  title,
  text,
  className = "",
  children,
}: {
  href: string;
  title: string;
  text: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={`group relative flex flex-col text-ink rounded-2xl border border-line p-6 sm:p-7 overflow-hidden transition-shadow duration-300 hover:shadow-lift ${className}`}
    >
      <span className="flex items-start justify-between gap-4">
        <span className="font-display text-xl sm:text-2xl font-semibold leading-tight">{title}</span>
        <ArrowUpRight
          size={22}
          className="shrink-0 mt-0.5 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
        />
      </span>
      <span className="mt-2 text-muted max-w-md">{text}</span>
      <span className="mt-auto pt-8 block">{children}</span>
    </Link>
  );
}

const weeks = [
  [62, 62], [70, 58], [66, 66], [82, 71], [76, 76], [90, 68], [84, 84], [96, 96],
];

function Payouts() {
  return (
    <InView>
      <div className="flex items-end gap-2 sm:gap-3 h-44">
        {weeks.map(([due, paid], i) => (
          <div key={i} className="relative flex-1 h-full flex items-end">
            <div
              className={`relative w-full rounded-t-md overflow-hidden bg-brand-amber origin-bottom scale-y-0 group-data-[in=true]/in:scale-y-100 ${grow}`}
              style={{ height: `${due}%`, transitionDelay: `${i * 60}ms` }}
            >
              <div className="absolute inset-x-0 bottom-0 bg-brand-dark dark:!bg-brand-green" style={{ height: `${(paid / due) * 100}%` }} />
            </div>
          </div>
        ))}
      </div>
      <p className="mt-3 border-t border-line pt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted">
        <span className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-sm bg-brand-dark dark:!bg-brand-green" /> Paid to you
        </span>
        <span className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-sm bg-brand-amber" /> Missing
        </span>
      </p>
    </InView>
  );
}

function Listing() {
  return (
    <InView className="rounded-xl bg-wash p-5 flex gap-5 items-center">
      <div className="grid place-items-center w-28 sm:w-36 h-48 shrink-0 rounded-lg bg-card border border-line text-muted">
        <ImageIcon size={40} strokeWidth={1.5} />
      </div>
      <div className="flex-1 min-w-0">
        {["White background", "Size chart", "Search words in title"].map((t, i) => (
          <p
            key={t}
            className="flex items-center gap-2 py-2 text-ink opacity-30 group-data-[in=true]/in:opacity-100 transition-opacity duration-500"
            style={{ transitionDelay: `${300 + i * 300}ms` }}
          >
            <Check size={15} strokeWidth={3} className="shrink-0 text-accent" /> {t}
          </p>
        ))}
        <span className="mt-4 block h-1.5 rounded-full bg-line overflow-hidden">
          <span className={`block h-full rounded-full bg-brand-green origin-left scale-x-[.3] group-data-[in=true]/in:scale-x-[.95] ${grow}`} />
        </span>
      </div>
    </InView>
  );
}

function Returns() {
  const reasons = [
    ["Size and fit", 46],
    ["Looks different", 27],
    ["Arrived damaged", 15],
  ] as const;
  return (
    <InView className="space-y-3 text-sm">
      {reasons.map(([label, share], i) => (
        <div key={label}>
          <p className="flex justify-between text-ink">
            {label} <span className="font-mono text-muted">{share}%</span>
          </p>
          <span className="mt-1.5 block h-2 rounded-full bg-wash overflow-hidden">
            <span
              className={`block h-full rounded-full bg-brand-amber origin-left scale-x-0 group-data-[in=true]/in:scale-x-100 ${grow}`}
              style={{ width: `${share * 2}%`, transitionDelay: `${i * 120}ms` }}
            />
          </span>
        </div>
      ))}
    </InView>
  );
}

function Papers() {
  return (
    <InView className="grid grid-cols-2 gap-2 text-sm font-medium">
      {["GST", "Trademark", "FSSAI", "IEC"].map((name, i) => (
        <span key={name} className="flex items-center justify-between rounded-lg bg-wash px-3 py-3 text-ink">
          {name}
          <span
            className={`grid place-items-center w-5 h-5 rounded-full bg-brand-green text-brand-dark scale-0 group-data-[in=true]/in:scale-100 ${grow}`}
            style={{ transitionDelay: `${200 + i * 200}ms` }}
          >
            <Check size={12} strokeWidth={4} />
          </span>
        </span>
      ))}
    </InView>
  );
}

function Health() {
  return (
    <InView className="flex items-center gap-5">
      <svg viewBox="0 0 100 100" className="w-28 h-28 -rotate-90">
        <circle cx="50" cy="50" r="42" fill="none" strokeWidth="10" className="stroke-white/15" />
        <circle
          cx="50"
          cy="50"
          r="42"
          fill="none"
          strokeWidth="10"
          strokeLinecap="round"
          pathLength={100}
          strokeDasharray="100 200"
          className="stroke-brand-green [stroke-dashoffset:100] group-data-[in=true]/in:[stroke-dashoffset:28] transition-[stroke-dashoffset] duration-[1400ms] ease-out"
        />
      </svg>
      <p className="text-ink">
        <span className="block font-display text-4xl font-semibold">72</span>
        <span className="text-sm text-muted">out of 100, with 3 fixes to make first</span>
      </p>
    </InView>
  );
}

function Ads() {
  const line = "M0 92C40 88 60 80 95 78S150 60 190 54S250 30 300 14";
  return (
    <InView>
      <svg viewBox="0 0 300 100" className="w-full h-36 overflow-visible" preserveAspectRatio="none">
        <path d={`${line}V100H0z`} className="fill-brand-green/15 opacity-0 group-data-[in=true]/in:opacity-100 transition-opacity duration-1000 delay-700" />
        <path
          d={line}
          fill="none"
          strokeWidth="3"
          vectorEffect="non-scaling-stroke"
          className="stroke-brand-green [clip-path:inset(-10%_100%_-10%_0)] group-data-[in=true]/in:[clip-path:inset(-10%_-2%_-10%_0)] transition-[clip-path] duration-[1400ms] ease-out"
        />
        <path d="M0 60C60 62 120 58 180 63S260 60 300 62" fill="none" strokeWidth="2" strokeDasharray="5 5" vectorEffect="non-scaling-stroke" className="stroke-muted" />
      </svg>
      <p className="mt-3 flex gap-5 text-sm text-muted">
        <span className="flex items-center gap-2">
          <span className="w-4 h-[3px] rounded bg-brand-green" /> Sales
        </span>
        <span className="flex items-center gap-2">
          <span className="w-4 border-t-2 border-dashed border-muted" /> Ad spend
        </span>
      </p>
    </InView>
  );
}

function Store() {
  return (
    <InView className="grid sm:grid-cols-[1.4fr_1fr] gap-4 items-end">
      <div className="rounded-t-xl border border-b-0 border-line bg-wash -mb-7">
        <p className="flex items-center gap-1.5 px-3 py-2.5 border-b border-line">
          {[0, 1, 2].map((i) => (
            <span key={i} className="w-2 h-2 rounded-full bg-line" />
          ))}
          <span className="ml-2 rounded bg-card px-2 py-0.5 text-xs text-muted">yourbrand.in</span>
        </p>
        <div className="grid grid-cols-3 gap-2 p-3">
          {["₹499", "₹799", "₹1,299"].map((price) => (
            <span key={price} className="rounded-lg bg-card p-2">
              <span className="grid place-items-center h-16 rounded bg-wash text-muted">
                <ShoppingBag size={20} strokeWidth={1.5} />
              </span>
              <span className="mt-1.5 block font-mono text-xs text-ink">{price}</span>
            </span>
          ))}
        </div>
      </div>
      <div className="hidden sm:block space-y-2 text-sm text-ink">
        <p className="w-fit rounded-xl rounded-bl-sm bg-wash px-3 py-2">Do you have this in blue?</p>
        <p
          className={`ml-auto w-fit rounded-xl rounded-br-sm bg-brand-green text-brand-dark px-3 py-2 origin-bottom-right scale-0 group-data-[in=true]/in:scale-100 delay-500 ${grow}`}
        >
          Yes, size M and L. Shall I book it?
        </p>
      </div>
    </InView>
  );
}

export default function ServiceTiles() {
  return (
    <div className="grid gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-12">
      <Tile
        href="/services/payment-reconciliation"
        title="Payment reconciliation"
        text="We match every order with what you were paid, and claim back what is missing."
        className="bg-card lg:col-span-7 md:col-span-2"
      >
        <Payouts />
      </Tile>
      <Tile
        href="/services/product-photography"
        title="Listings, photos and video"
        text="Pictures and words that get found, and get the click."
        className="bg-card lg:col-span-5"
      >
        <Listing />
      </Tile>
      <Tile href="/services/account-audit" title="Free account audit" text="See what is holding your store back." className="bg-night lg:col-span-4">
        <Health />
      </Tile>
      <Tile href="/services/return-reduction" title="Return reduction" text="Find why buyers send it back, then fix the listing." className="bg-card lg:col-span-4">
        <Returns />
      </Tile>
      <Tile
        href="/services/business-registration"
        title="Registrations"
        text="The papers you need before a marketplace says yes."
        className="bg-card lg:col-span-4"
      >
        <Papers />
      </Tile>
      <Tile href="/services/digital-marketing" title="Ads and SEO" text="More sales from the same budget." className="bg-card lg:col-span-5">
        <Ads />
      </Tile>
      <Tile
        href="/services/website-d2c"
        title="Your own store, and WhatsApp"
        text="Sell direct, and keep the customer."
        className="bg-card lg:col-span-7 md:col-span-2"
      >
        <Store />
      </Tile>
    </div>
  );
}
