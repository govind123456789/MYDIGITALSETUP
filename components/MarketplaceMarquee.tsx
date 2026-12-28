"use client";

// Infinite logo scroller — uses the `marquee` keyframe already defined in
// tailwind.config.ts (translateX 0% -> -50%). The track below renders the
// logo list twice back-to-back so the -50% loop point lines up perfectly
// and the scroll looks seamless instead of jumping.

const logos = [
  { src: "/images/logos/amazon.png", alt: "Amazon", tile: "#161d26" },
  { src: "/images/logos/flipkart.png", alt: "Flipkart", tile: "#ffffff" },
  { src: "/images/logos/meesho.png", alt: "Meesho", tile: "#000000" },
  { src: "/images/logos/jiomart.png", alt: "JioMart", tile: "#ffffff" },
  { src: "/images/logos/ebay.png", alt: "eBay", tile: "#ffffff" },
  { src: "/images/logos/etsy.png", alt: "Etsy", tile: "#000000" },
];

export default function MarketplaceMarquee() {
  return (
    <section className="relative bg-nx-base py-10 border-y border-white/10 overflow-hidden">
      <p className="text-center text-xs uppercase tracking-widest text-zinc-400 font-semibold mb-6">
        Trusted across every major marketplace
      </p>

      <div className="relative group">
        {/* edge fades so logos scroll in/out smoothly instead of a hard cut */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-20 md:w-28 bg-gradient-to-r from-nx-base to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-20 md:w-28 bg-gradient-to-l from-nx-base to-transparent z-10" />

        <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
          {/* first set */}
          <div className="flex items-center gap-6 pr-6 shrink-0">
            {logos.map((logo) => (
              <img
                key={logo.alt}
                src={logo.src}
                style={{ backgroundColor: logo.tile }}
                alt={logo.alt}
                className="h-12 md:h-14 w-auto object-contain rounded-lg px-3 py-2 opacity-85 hover:opacity-100 transition-opacity duration-300"
              />
            ))}
          </div>
          {/* duplicate set — required for the seamless 0% to -50% loop, hidden from a11y tree */}
          <div className="flex items-center gap-6 pr-6 shrink-0" aria-hidden="true">
            {logos.map((logo) => (
              <img
                key={`${logo.alt}-dup`}
                src={logo.src}
                style={{ backgroundColor: logo.tile }}
                alt=""
                className="h-12 md:h-14 w-auto object-contain rounded-lg px-3 py-2 opacity-85 hover:opacity-100 transition-opacity duration-300"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}