"use client";

// Infinite logo scroller — uses the `marquee` keyframe already defined in
// tailwind.config.ts (translateX 0% -> -50%). The track below renders the
// logo list twice back-to-back so the -50% loop point lines up perfectly
// and the scroll looks seamless instead of jumping.

const logos = [
  { src: "/images/logos/amazon.png", alt: "Amazon" },
  { src: "/images/logos/flipkart.png", alt: "Flipkart" },
  { src: "/images/logos/meesho.png", alt: "Meesho" },
  { src: "/images/logos/jiomart.png", alt: "JioMart" },
  { src: "/images/logos/ebay.png", alt: "eBay" },
  { src: "/images/logos/etsy.png", alt: "Etsy" },
];

export default function MarketplaceMarquee() {
  return (
    <section className="relative bg-white py-10 border-y border-gray-100 overflow-hidden">
      <p className="text-center text-xs uppercase tracking-widest text-gray-400 font-semibold mb-6">
        Trusted across every major marketplace
      </p>

      <div className="relative group">
        {/* edge fades so logos scroll in/out smoothly instead of a hard cut */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-20 md:w-28 bg-gradient-to-r from-white to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-20 md:w-28 bg-gradient-to-l from-white to-transparent z-10" />

        <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
          {/* first set */}
          <div className="flex items-center gap-16 pr-16 shrink-0">
            {logos.map((logo) => (
              <img
                key={logo.alt}
                src={logo.src}
                alt={logo.alt}
                className="h-8 md:h-10 w-auto object-contain grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
              />
            ))}
          </div>
          {/* duplicate set — required for the seamless 0% to -50% loop, hidden from a11y tree */}
          <div className="flex items-center gap-16 pr-16 shrink-0" aria-hidden="true">
            {logos.map((logo) => (
              <img
                key={`${logo.alt}-dup`}
                src={logo.src}
                alt=""
                className="h-8 md:h-10 w-auto object-contain grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}