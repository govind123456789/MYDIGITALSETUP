const logos = [
  { file: "amazon", name: "Amazon", tile: "#161d26" },
  { file: "flipkart", name: "Flipkart", tile: "#ffffff" },
  { file: "meesho", name: "Meesho", tile: "#000000" },
  { file: "jiomart", name: "JioMart", tile: "#ffffff" },
  { file: "ebay", name: "eBay", tile: "#ffffff" },
  { file: "etsy", name: "Etsy", tile: "#000000" },
];

export default function MarketplaceLogos({ count }: { count: number }) {
  return (
    <section className="px-4 sm:px-6">
      <div className="max-w-6xl mx-auto pt-10 sm:pt-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <p className="font-medium text-muted lg:max-w-[13rem]">We set up and manage {count} marketplaces, including</p>
        <ul className="grid grid-cols-3 sm:grid-cols-6 gap-3 lg:w-[46rem]">
          {logos.map((l) => (
            <li
              key={l.file}
              className="grid place-items-center h-16 rounded-lg border border-line px-3 overflow-hidden"
              style={{ backgroundColor: l.tile }}
            >
              <img src={`/images/logos/${l.file}.png`} alt={l.name} className={`max-h-10 max-w-full object-contain ${l.file === "etsy" ? "scale-[2.2]" : ""}`} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
