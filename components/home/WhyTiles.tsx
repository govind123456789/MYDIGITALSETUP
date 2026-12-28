import { h2, tile } from "@/components/page/styles";
import InView from "./InView";
import { SmallParcel } from "./Parcel";

const draw =
  "[stroke-dasharray:1] [stroke-dashoffset:1] group-data-[in=true]/in:[stroke-dashoffset:0] transition-[stroke-dashoffset] duration-[1400ms] ease-out";
const grow = "transition-transform duration-1000 ease-[cubic-bezier(.2,.8,.2,1)]";

// Where each name sits at the end of its line.
const nodes = [
  { name: "Amazon", x: 62, y: 128 },
  { name: "Flipkart", x: 118, y: 62 },
  { name: "Meesho", x: 196, y: 24 },
  { name: "JioMart", x: 284, y: 24 },
  { name: "eBay", x: 362, y: 62 },
  { name: "Etsy", x: 418, y: 128 },
];

function Fan() {
  return (
    <InView>
      <svg viewBox="0 0 480 400" className="w-full">
        {nodes.map((n, i) => (
          <g key={n.name}>
            <path
              d={`M240 310C240 220 ${n.x} ${n.y + 110} ${n.x} ${n.y + 18}`}
              fill="none"
              strokeWidth="2"
              pathLength={1}
              className={`stroke-brand-gold ${draw}`}
              style={{ transitionDelay: `${i * 90}ms` }}
            />
            <g
              className="opacity-0 group-data-[in=true]/in:opacity-100 transition-opacity duration-500"
              style={{ transitionDelay: `${600 + i * 90}ms` }}
            >
              <circle cx={n.x} cy={n.y + 14} r="5" className="fill-brand-goldLight" />
              <text x={n.x} y={n.y - 2} textAnchor="middle" fontSize="19" className="fill-ink font-semibold">
                {n.name}
              </text>
            </g>
          </g>
        ))}
        <g transform="translate(240 330) scale(1.150)">
          <SmallParcel />
        </g>
      </svg>
    </InView>
  );
}

function Rings() {
  return (
    <InView className="relative h-56 md:h-full min-h-48">
      <svg viewBox="-100 -100 200 200" className="absolute inset-0 m-auto h-full w-full max-w-64">
        {[92, 68, 44].map((r, i) => (
          <circle
            key={r}
            r={r}
            fill="none"
            strokeWidth="1.500"
            strokeDasharray={`${r * 1.7} ${r * 0.4}`}
            className="stroke-brand-gold animate-[spin_40s_linear_infinite] [.still_&]:[animation-play-state:paused]"
            style={{ animationDirection: i % 2 ? "reverse" : "normal", opacity: 0.4 + i * 0.25 }}
          />
        ))}
        <g transform="scale(.52)">
          <SmallParcel />
        </g>
      </svg>
    </InView>
  );
}

function Title({ title, text }: { title: string; text: string }) {
  return (
    <>
      <h3 className="font-display text-xl sm:text-2xl font-semibold leading-tight">{title}</h3>
      <p className="mt-2 text-muted max-w-md">{text}</p>
    </>
  );
}

/** Why sellers choose us, and the numbers under it. */
export default function WhyTiles({ marketplaceCount }: { marketplaceCount: number }) {
  const stats = [
    {
      value: "3+ years",
      label: "Of online experience",
      visual: (
        <span className="flex items-end gap-[3%] h-6">
          {Array.from({ length: 13 }, (_, i) => (
            <span
              key={i}
              className={`w-0.5 origin-bottom scale-y-0 group-data-[in=true]/in:scale-y-100 ${grow} ${i % 4 ? "h-3 bg-muted" : "h-6 bg-brand-gold"}`}
              style={{ transitionDelay: `${i * 60}ms` }}
            />
          ))}
        </span>
      ),
    },
    {
      value: `${marketplaceCount}`,
      label: "Marketplaces we work with",
      visual: (
        <span className="flex flex-wrap items-center gap-2 h-6">
          {Array.from({ length: marketplaceCount }, (_, i) => (
            <span
              key={i}
              className={`w-2 h-2 rounded-full bg-brand-gold scale-0 group-data-[in=true]/in:scale-100 ${grow}`}
              style={{ transitionDelay: `${i * 70}ms` }}
            />
          ))}
        </span>
      ),
    },
    {
      value: "100+",
      label: "Sellers served across India",
      visual: (
        <span className="flex items-center h-6">
          <span className={`h-2 w-full rounded-full bg-gradient-to-r from-brand-gold to-brand-goldLight origin-left scale-x-0 group-data-[in=true]/in:scale-x-100 ${grow}`} />
        </span>
      ),
    },
    {
      value: "24 hours",
      label: "To start onboarding",
      visual: (
        <svg viewBox="0 0 60 30" className="h-6">
          <path d="M4 28A26 26 0 0 1 56 28" fill="none" strokeWidth="4" strokeLinecap="round" className="stroke-line" />
          <path d="M4 28A26 26 0 0 1 56 28" fill="none" strokeWidth="4" strokeLinecap="round" pathLength={1} className={`stroke-brand-gold ${draw}`} />
        </svg>
      ),
    },
  ];

  return (
    <section className="px-4 sm:px-6 py-20 md:py-28 bg-wash">
      <div className="max-w-6xl mx-auto">
        <h2 className={`${h2} max-w-3xl`}>One team that answers for it all</h2>
        <div className="mt-10 md:mt-14 grid md:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1fr] gap-4 sm:gap-5">
          <div className="rounded-2xl bg-night text-ink p-6 sm:p-8 md:col-span-2 lg:col-span-1 lg:row-span-2 flex flex-col">
            <Title title="One catalogue, every marketplace" text="Accounts, listings, ads, orders, returns and payments under one team." />
            <div className="mt-auto pt-8 w-full max-w-lg mx-auto">
              <Fan />
            </div>
          </div>
          <div className={`${tile} p-6 sm:p-7 flex flex-col`}>
            <Title title="Work built around your category" text="Fees, rules and buyers differ by product, so the plan does too." />
            <ul className="mt-auto pt-8 flex flex-wrap gap-2 text-sm font-medium">
              {["New sellers", "Existing sellers", "D2C brands", "High-volume sellers"].map((c) => (
                <li key={c} className="rounded-lg bg-wash px-3 py-2">{c}</li>
              ))}
            </ul>
          </div>
          <div className={`${tile} p-6 sm:p-7 flex flex-col`}>
            <Title title="Weekly reports" text="What we did, what changed, and what we will do next." />
            <InView className="mt-auto pt-8">
              <svg viewBox="0 0 300 90" className="w-full">
                <path d="M4 80C40 76 54 58 88 60S140 70 168 46S230 34 296 10" fill="none" strokeWidth="3" strokeLinecap="round" pathLength={1} className={`stroke-brand-gold ${draw}`} />
              </svg>
            </InView>
          </div>
          <div className={`${tile} p-6 sm:p-7 md:col-span-2 grid md:grid-cols-[3fr_2fr] gap-6 items-center`}>
            <div>
              <Title title="One account manager" text="One person for strategy, daily work, reports and problems." />
            </div>
            <Rings />
          </div>
        </div>

        <dl className="mt-4 sm:mt-5 rounded-2xl bg-night text-ink grid grid-cols-2 lg:grid-cols-4 gap-px overflow-hidden">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col p-5 sm:p-7 shadow-[0_0_0_1px_rgb(var(--line))]">
              <InView className="order-first mb-8">{s.visual}</InView>
              <dt className="order-last mt-1 text-sm text-muted">{s.label}</dt>
              <dd className="font-display text-3xl sm:text-4xl font-semibold whitespace-nowrap">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
