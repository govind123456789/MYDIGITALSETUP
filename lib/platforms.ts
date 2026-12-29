export const platformGroups = [
  {
    id: "marketplaces",
    title: "Marketplaces in India",
    intro: "Account opening, catalogue, ads and daily handling.",
    items: [
      { name: "Amazon India", href: "/services/amazon-india", desc: "FBA, Brand Registry, A+ content and ads." },
      { name: "Flipkart", href: "/services/flipkart", desc: "Account opening, listings and monthly handling." },
      { name: "Meesho", href: "/services/meesho", desc: "Catalogue and pricing for value buyers." },
      { name: "Myntra", href: "/services/myntra", desc: "Fashion catalogue and size charts." },
      { name: "Nykaa", href: "/services/nykaa", desc: "Beauty and personal care listings." },
      { name: "JioMart", href: "/services/jio-mart", desc: "Seller account and product catalogue." },
    ],
  },
  {
    id: "quick-commerce",
    title: "Quick commerce",
    intro: "For products that can be delivered in minutes. These platforms choose who they stock, so approval is not automatic.",
    items: [
      { name: "Blinkit", href: "/services/blinkit", desc: "Seller application and catalogue." },
      { name: "Zepto", href: "/services/zepto", desc: "Onboarding, listings and stock updates." },
      { name: "Swiggy Instamart", href: "/services/swiggy", desc: "Account setup and order handling." },
      { name: "BigBasket", href: "/services/bigbasket", desc: "Supplier onboarding and catalogue." },
    ],
  },
  {
    id: "global",
    title: "Global selling",
    intro: "Sell from India to buyers abroad. You need an IEC first, and we can arrange it.",
    items: [
      { name: "Amazon Global", href: "/services/amazon-global", desc: "US, UK, UAE and other Amazon stores." },
      { name: "Etsy", href: "/services/etsy-global", desc: "Handmade, craft and home products." },
      { name: "eBay", href: "/services/ebay-global", desc: "International listings and shipping." },
    ],
  },
];

/** Shown on the homepage, About and Amazon Global pages. */
export const marketplaceCount = platformGroups.flatMap((g) => g.items).length;
