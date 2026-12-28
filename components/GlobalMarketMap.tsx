"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { MAP_HEIGHT, MAP_WIDTH, landPath, marketShapes } from "@/lib/worldMap";

type MarketCode = keyof typeof marketShapes;

// Edit this list to change labels. A new country also needs a shape in lib/worldMap.ts.
const markets: { code: MarketCode; name: string; label: string }[] = [
  { code: "IN", name: "India", label: "left-1/2 top-3 -translate-x-1/2" },
  { code: "US", name: "United States", label: "left-1/2 top-3 -translate-x-1/2" },
  { code: "CA", name: "Canada", label: "left-1/2 bottom-3 -translate-x-1/2" },
  { code: "UK", name: "UK", label: "left-1/2 bottom-3 -translate-x-1/2" },
  { code: "AE", name: "UAE", label: "right-3 top-1/2 -translate-y-1/2" },
  { code: "AU", name: "Australia", label: "left-1/2 top-3 -translate-x-1/2" },
];

const platforms = [
  { name: "Amazon Global", href: "/services/amazon-global" },
  { name: "eBay Global", href: "/services/ebay-global" },
  { name: "Etsy Global", href: "/services/etsy-global" },
];

const home = marketShapes.IN;

function routePath(code: MarketCode) {
  const to = marketShapes[code];
  const lift = Math.hypot(to.x - home.x, to.y - home.y) * 0.25;
  const midY = Math.max(8, (home.y + to.y) / 2 - lift);
  return `M${home.x} ${home.y} Q${(home.x + to.x) / 2} ${midY} ${to.x} ${to.y}`;
}

export default function GlobalMarketMap() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="py-24 px-6 bg-brand-dark text-white overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <span className="inline-block bg-brand-gold/10 border border-brand-gold/30 text-brand-gold text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
            Global Market
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-3">
            Helping Brands Sell Across <span className="text-gradient-gold">Global Marketplaces</span>
          </h2>
          <p className="text-white/70 max-w-xl mx-auto">
            Marketplaces we help you sell on, from India to buyers around the world.
          </p>
        </div>

        <div className="relative -mx-3 sm:mx-0">
          <svg
            viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
            className="block w-full h-auto"
            aria-hidden="true"
          >
            <path d={landPath} className="fill-white/5 stroke-white/30" strokeWidth={0.8} />
            {/* India is pin-only: the open map data does not follow the Survey of India boundary. */}
            {markets
              .filter((m) => m.code !== "IN")
              .map((m) => (
                <path
                  key={m.code}
                  d={marketShapes[m.code].path}
                  className="fill-brand-gold/25 stroke-brand-gold/70"
                  strokeWidth={0.8}
                />
              ))}
            {markets
              .filter((m) => m.code !== "IN")
              .map((m, i) => (
                <motion.path
                  key={m.code}
                  d={routePath(m.code)}
                  fill="none"
                  className="stroke-brand-goldLight"
                  strokeWidth={1.5}
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  whileInView={{ pathLength: 1, opacity: 0.8 }}
                  viewport={{ once: true }}
                  transition={reduceMotion ? { duration: 0 } : { duration: 1.2, delay: 0.2 + i * 0.15 }}
                />
              ))}
          </svg>

          <ul aria-label="Countries we help you sell in">
            {markets.map((m) => {
              const { x, y } = marketShapes[m.code];
              return (
                <li
                  key={m.code}
                  className="absolute w-0 h-0"
                  style={{ left: `${(x / MAP_WIDTH) * 100}%`, top: `${(y / MAP_HEIGHT) * 100}%` }}
                >
                  <span className="absolute -left-1 -top-1 w-2 h-2 sm:-left-1.5 sm:-top-1.5 sm:w-3 sm:h-3">
                    <span className="absolute inset-0 rounded-full bg-brand-gold motion-safe:animate-ping opacity-60" />
                    <span className="absolute inset-0 rounded-full bg-brand-gold ring-2 ring-brand-dark" />
                  </span>
                  <span
                    className={`absolute ${m.label} whitespace-nowrap rounded bg-brand-darker/80 px-1.5 py-0.5 text-[10px] sm:text-sm font-medium leading-tight`}
                  >
                    {m.name}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {platforms.map((p) => (
            <Link
              key={p.href}
              href={p.href}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold hover:border-brand-gold hover:text-brand-gold transition-colors"
            >
              {p.name} <ArrowRight size={14} />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
