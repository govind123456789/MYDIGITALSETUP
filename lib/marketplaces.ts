import { marketplaceCount } from "./platforms";

// Text for the marketplace pages at /services/<slug>. Layout: components/MarketplacePage.tsx.
type Point = { title: string; desc: string };

export type Marketplace = {
  name: string;
  title: string;
  intro: string;
  stats: { value: string; label: string }[];
  whyTitle: string;
  why: Point[];
  steps: Point[];
  faqs: { q: string; a: string }[];
};

export const marketplaces = {
  "amazon-india": {
    name: "Amazon India",
    title: "Launch your brand on Amazon India",
    intro: "From account setup to FBA, Brand Registry and account health, we get your catalogue live and Prime-eligible on India’s biggest marketplace.",
    stats: [
      { value: "48h", label: "Average time to go live" },
      { value: "100+", label: "Sellers served across India" },
      { value: "97%", label: "Account health maintained" },
      { value: "25+", label: "Categories launched" },
    ],
    whyTitle: "Get your catalogue Prime-ready",
    why: [
      { title: "GST & Category Approval", desc: "GST registration checks, brand approval and gated category unlocks handled so your listings go live without rejections." },
      { title: "Catalogue & FBA Setup", desc: "SEO-optimized listings with Fulfilled by Amazon (FBA) configured so your products qualify for Prime delivery." },
      { title: "Ads & Ranking Support", desc: "Sponsored Products campaigns and keyword tuning to get your listings visible against competing brands." },
      { title: "Account Health Monitoring", desc: "Regular audits on order defect rate and policy compliance so your account stays in good standing." },
      { title: "Brand Registry Assistance", desc: "We help you enroll in Amazon Brand Registry for A+ content, storefronts and counterfeit protection." },
      { title: "Dedicated Account Manager", desc: "One point of contact for catalogue changes, escalations and monthly performance reporting." },
    ],
    steps: [
      { title: "Share your business details", desc: "GST, brand documents and product category — we handle the seller account paperwork." },
      { title: "We set up your seller account", desc: "Account creation, category approval and FBA enrollment, done for you end-to-end." },
      { title: "Catalogue goes live", desc: "SEO-friendly listings with images, pricing and inventory synced to qualify for Prime badge." },
      { title: "You start accepting orders", desc: "Go live on Amazon India with a dedicated manager watching account health and ad performance." },
    ],
    faqs: [
      { q: "Do I need a trademark to sell on Amazon India?", a: "Not to sell, but a registered or applied-for trademark is required for Brand Registry, which unlocks A+ content and stronger listing protection. We can guide you on this if you don't have one yet." },
      { q: "What's the difference between FBA and self-ship (Easy Ship)?", a: "FBA means Amazon stores and ships your inventory, qualifying you for the Prime badge. Easy Ship means you pack orders but Amazon handles pickup and delivery. We help you choose based on your catalogue and volume." },
      { q: "How long does category approval usually take?", a: "Ungated categories go live immediately after listing. Gated categories (like grocery, jewellery or supplements) can take a few days to a couple of weeks depending on documentation — we manage this process for you." },
    ],
  },
  "flipkart": {
    name: "Flipkart",
    title: "Reach 45 crore Indian shoppers on Flipkart",
    intro: "From seller registration to Assured qualification and Big Billion Days planning, we get your brand selling across Flipkart and keep it running smoothly after.",
    stats: [
      { value: "45Cr+", label: "Registered Flipkart customers" },
      { value: "21K+", label: "Pin codes covered by delivery" },
      { value: "98%", label: "Catalogue approved on first submit" },
      { value: "6x", label: "Avg. order spike during sale events" },
    ],
    whyTitle: "Sell across India",
    why: [
      { title: "Seller Account & Catalogue Setup", desc: "GST-linked seller registration, category approvals and bulk catalogue upload done right the first time." },
      { title: "Compliance & Documentation", desc: "GST, brand approval and category-specific documentation handled so listings never get suspended." },
      { title: "Flipkart Assured Qualification", desc: "We optimize fulfilment and packaging standards to help your listings qualify for the trusted Assured badge." },
      { title: "FBF & Fulfilment Setup", desc: "Fulfilment by Flipkart configured for faster delivery promises and better search ranking on your listings." },
      { title: "Big Billion Days Planning", desc: "Inventory, pricing and ad budgets planned ahead of Big Billion Days and other major sale events." },
      { title: "Dedicated Account Manager", desc: "One point of contact tracking account health, ad spend and payout reconciliation every month." },
    ],
    steps: [
      { title: "Share business & catalogue details", desc: "GST, brand documents and your product catalogue — we identify the right categories and fulfilment model." },
      { title: "We set up your seller account", desc: "Flipkart seller registration, category approvals and bank account linking, handled end-to-end for you." },
      { title: "Catalogue goes live, optimized", desc: "Titles, images and specifications structured for Flipkart's search and Assured qualification." },
      { title: "You start receiving orders", desc: "Go live with a dedicated manager tracking account health, ad performance and sale-event readiness." },
    ],
    faqs: [
      { q: "Do I need a separate GST for every state to sell on Flipkart?", a: "You need GST registration in the states where you hold inventory or ship from. We help you understand exactly which registrations your fulfilment model requires." },
      { q: "What is Flipkart Assured and how do I qualify?", a: "Assured is Flipkart's trust badge for sellers with reliable packaging, fast dispatch and low return rates. We optimize your operations against these benchmarks to help you qualify." },
      { q: "How do you prepare my catalogue for Big Billion Days?", a: "We plan inventory levels, competitive pricing and promotional ad spend weeks in advance, so your listings are sale-ready without stockouts or margin surprises." },
    ],
  },
  "meesho": {
    name: "Meesho",
    title: "Reach Bharat’s reseller network on Meesho",
    intro: "From supplier registration to Meesho Mall qualification and sale-event planning, we get your catalogue selling across Meesho’s reseller network and keep it running smoothly after.",
    stats: [
      { value: "14Cr+", label: "Registered Meesho customers" },
      { value: "5K+", label: "Tier 2 & Tier 3 towns reached" },
      { value: "97%", label: "Catalogue approved on first submit" },
      { value: "4x", label: "Avg. order spike during sale events" },
    ],
    whyTitle: "Get your brand into every home",
    why: [
      { title: "Seller Account & Catalogue Setup", desc: "Zero-commission-friendly registration and bulk catalogue upload optimized for Meesho's price-sensitive buyers." },
      { title: "Compliance & Documentation", desc: "GST, bank account linking and category-specific documentation handled so listings never get suspended." },
      { title: "Reseller Network Optimization", desc: "Product titles and pricing structured to travel well across the reseller-sharing ecosystem." },
      { title: "Meesho Mall Qualification", desc: "We optimize quality checks and fulfilment standards to help your brand qualify for the trusted Meesho Mall badge." },
      { title: "Sale Event Planning", desc: "Inventory, pricing and ad budgets planned ahead of Maha Indian Sale and other major sale events." },
      { title: "Dedicated Account Manager", desc: "One point of contact tracking account health, order flow and payout reconciliation every month." },
    ],
    steps: [
      { title: "Share business & catalogue details", desc: "GST, bank details and your product catalogue — we identify the right categories and pricing strategy." },
      { title: "We set up your seller account", desc: "Meesho Supplier Panel registration, catalogue upload and bank account linking, handled end-to-end for you." },
      { title: "Catalogue goes live, optimized", desc: "Titles, images and pricing structured for Meesho's search algorithm and reseller network." },
      { title: "You start receiving orders", desc: "Go live with a dedicated manager tracking account health, ad performance and sale-event readiness." },
    ],
    faqs: [
      { q: "Does Meesho charge commission on every sale?", a: "Meesho's fee structure varies by category and has changed over time. We keep your pricing strategy updated against the current fee slabs so your margins stay healthy." },
      { q: "What is Meesho Mall and how do I qualify?", a: "Meesho Mall is the platform's trust badge for verified, quality-checked brands. We optimize your catalogue and fulfilment standards to help you qualify." },
      { q: "How do you prepare my catalogue for Meesho's sale events?", a: "We plan inventory levels, competitive pricing and promotional visibility weeks in advance, so your listings are sale-ready for Maha Indian Sale and similar events without stockouts." },
    ],
  },
  "myntra": {
    name: "Myntra",
    title: "Get your fashion brand noticed on Myntra",
    intro: "From seller registration to studio-standard shoots and EORS sale planning, we get your fashion brand selling across Myntra and keep it running smoothly after.",
    stats: [
      { value: "10Cr+", label: "Monthly active Myntra shoppers" },
      { value: "8K+", label: "Brands selling on the platform" },
      { value: "96%", label: "Catalogue approved on first submit" },
      { value: "5x", label: "Avg. order spike during EORS sale" },
    ],
    whyTitle: "Stand out in fashion",
    why: [
      { title: "Seller Account & Catalogue Setup", desc: "Brand-approved seller registration and size-chart-mapped catalogue upload done right the first time." },
      { title: "Studio-Standard Photography", desc: "Model shoots and image specs matched to Myntra's strict photography and background guidelines." },
      { title: "Compliance & Documentation", desc: "GST, brand approval and category-specific documentation handled so listings never get rejected." },
      { title: "Myntra Fashion Superstar Qualification", desc: "We optimize ratings, returns and fulfilment to help your brand qualify for Myntra's top-seller programs." },
      { title: "EORS Sale Planning", desc: "Inventory, pricing and ad budgets planned ahead of End of Reason Sale and other major fashion events." },
      { title: "Dedicated Account Manager", desc: "One point of contact tracking account health, ad spend and payout reconciliation every month." },
    ],
    steps: [
      { title: "Share brand & catalogue details", desc: "GST, brand documents and your product range — we identify the right category and size-chart format." },
      { title: "We set up your seller account", desc: "Myntra Partner Portal registration, brand approval and bank account linking, handled end-to-end for you." },
      { title: "Catalogue goes live, optimized", desc: "Titles, model imagery and size specifications structured for Myntra's search and style filters." },
      { title: "You start receiving orders", desc: "Go live with a dedicated manager tracking account health, ad performance and sale-event readiness." },
    ],
    faqs: [
      { q: "What are Myntra's photography requirements?", a: "Myntra expects model or ghost-mannequin shots on a specific background with defined angles per category. We coordinate shoots that match these specs so your catalogue isn't rejected." },
      { q: "What is Myntra Fashion Superstar and how do I qualify?", a: "It's Myntra's recognition program for top-performing sellers based on ratings, fulfilment speed and returns. We optimize your operations against these benchmarks to help you qualify." },
      { q: "How do you prepare my catalogue for EORS?", a: "We plan inventory levels, competitive pricing and promotional ad spend weeks in advance, so your listings are sale-ready for the End of Reason Sale without stockouts or margin surprises." },
    ],
  },
  "nykaa": {
    name: "Nykaa",
    title: "Put your beauty brand in front of Nykaa shoppers",
    intro: "From brand partner registration to authenticity verification and Pink Friday planning, we get your beauty brand selling across Nykaa and keep it running smoothly after.",
    stats: [
      { value: "3Cr+", label: "Monthly active Nykaa shoppers" },
      { value: "4K+", label: "Beauty & wellness brands listed" },
      { value: "98%", label: "Catalogue approved on first submit" },
      { value: "5x", label: "Avg. order spike during Pink Friday sale" },
    ],
    whyTitle: "Build trust in beauty",
    why: [
      { title: "Seller Account & Catalogue Setup", desc: "Brand-approved registration and ingredient-mapped catalogue upload done right the first time." },
      { title: "Authenticity & Compliance", desc: "Product authenticity certificates, GST and cosmetics compliance handled so listings never get held up." },
      { title: "Studio-Standard Photography", desc: "Swatch shots and packaging imagery matched to Nykaa's strict photography and background guidelines." },
      { title: "Nykaa Luxe & Brand Boutique", desc: "We optimize ratings, authenticity checks and fulfilment to help your brand qualify for premium placements." },
      { title: "Pink Friday Sale Planning", desc: "Inventory, pricing and ad budgets planned ahead of Pink Friday and other major beauty sale events." },
      { title: "Dedicated Account Manager", desc: "One point of contact tracking account health, ad spend and payout reconciliation every month." },
    ],
    steps: [
      { title: "Share brand & catalogue details", desc: "GST, brand authenticity documents and your product range — we identify the right category and compliance needs." },
      { title: "We set up your seller account", desc: "Nykaa Brand Partner registration, authenticity verification and bank account linking, handled end-to-end for you." },
      { title: "Catalogue goes live, optimized", desc: "Titles, swatch imagery and ingredient details structured for Nykaa's search and beauty filters." },
      { title: "You start receiving orders", desc: "Go live with a dedicated manager tracking account health, ad performance and sale-event readiness." },
    ],
    faqs: [
      { q: "Does Nykaa require authenticity certification for beauty products?", a: "Yes, Nykaa verifies authenticity and safety compliance for cosmetics and wellness products. We help you prepare the right certificates so your brand clears verification without delays." },
      { q: "What is Nykaa Luxe / Brand Boutique?", a: "These are Nykaa's premium placements for verified, high-performing brands. We optimize your ratings, fulfilment and authenticity standing to help you qualify." },
      { q: "How do you prepare my catalogue for Pink Friday?", a: "We plan inventory levels, competitive pricing and promotional ad spend weeks in advance, so your listings are sale-ready for Pink Friday without stockouts or margin surprises." },
    ],
  },
  "jio-mart": {
    name: "JioMart",
    title: "Sell across India’s retail network on JioMart",
    intro: "From partner registration to hyperlocal fulfilment mapping and festive sale planning, we get your brand selling across JioMart and keep it running smoothly after.",
    stats: [
      { value: "26Cr+", label: "JioMart registered customers" },
      { value: "4K+", label: "Cities & towns covered" },
      { value: "97%", label: "Catalogue approved on first submit" },
      { value: "3x", label: "Avg. reach via Reliance Retail network" },
    ],
    whyTitle: "Get your brand into every neighbourhood",
    why: [
      { title: "Seller Account & Catalogue Setup", desc: "GST-linked seller registration and category-mapped catalogue upload across grocery, fashion & electronics." },
      { title: "Compliance & Documentation", desc: "GST, FSSAI (for grocery) and category-specific documentation handled so listings never get delayed." },
      { title: "Hyperlocal Fulfilment Mapping", desc: "We map your inventory to the right fulfilment model, leveraging Reliance's pan-India retail network." },
      { title: "JioMart Partner Qualification", desc: "Packaging, dispatch time and quality benchmarks optimized to help you qualify as a preferred partner." },
      { title: "Festive Sale Planning", desc: "Inventory, pricing and visibility planned ahead of Republic Day, Independence Day and festive sales." },
      { title: "Dedicated Account Manager", desc: "One point of contact tracking account health, order flow and payout reconciliation every month." },
    ],
    steps: [
      { title: "Share business & catalogue details", desc: "GST, brand documents and your product catalogue — we identify the right categories and fulfilment model." },
      { title: "We set up your seller account", desc: "JioMart Partner registration, category approvals and bank account linking, handled end-to-end for you." },
      { title: "Catalogue goes live, optimized", desc: "Titles, images and specifications structured for JioMart's search and hyperlocal discovery." },
      { title: "You start receiving orders", desc: "Go live with a dedicated manager tracking account health, order flow and sale-event readiness." },
    ],
    faqs: [
      { q: "What categories can I sell in on JioMart?", a: "JioMart spans grocery, fresh produce, fashion, electronics and home essentials. We help you identify the right category and documentation for your product line." },
      { q: "Do I need a physical store to sell on JioMart?", a: "No. While JioMart connects to Reliance's retail network, independent sellers can onboard directly with a standard seller account — we handle the registration for you." },
      { q: "How is fulfilment handled on JioMart?", a: "Depending on your category, fulfilment can be self-shipped or routed through JioMart's hyperlocal network. We assess your inventory and location to recommend the best-fit model." },
    ],
  },
  "blinkit": {
    name: "Blinkit",
    title: "Get your store live on Blinkit",
    intro: "From account setup to catalogue sync and dark-store mapping, we get your brand live on 10-minute delivery, and keep it running smoothly after.",
    stats: [
      { value: "24h", label: "Average time to go live" },
      { value: "100+", label: "Sellers served across India" },
      { value: "98%", label: "Order accuracy maintained" },
      { value: "10-min", label: "Delivery window supported" },
    ],
    whyTitle: "Built for the pace of 10-minute delivery",
    why: [
      { title: "Live in 24 Hours", desc: "Account, catalogue and dark-store mapping done fast — start accepting orders the next day." },
      { title: "Catalogue & Inventory Sync", desc: "Your SKUs listed correctly and kept in sync with your real stock, so nothing oversells." },
      { title: "Demand-Based Stocking", desc: "We flag fast-moving items by dark-store zone so you restock what's actually selling." },
      { title: "Order Accuracy Monitoring", desc: "Regular audits on fulfilment and cancellations so your seller score stays healthy." },
      { title: "Dark-Store Zone Mapping", desc: "We map your catalogue to the right serviceable dark stores near your warehouse." },
      { title: "Dedicated Account Manager", desc: "One point of contact for catalogue changes, escalations and monthly reporting." },
    ],
    steps: [
      { title: "Share your business details", desc: "GST, FSSAI (for food/grocery) and warehouse location — we handle the paperwork." },
      { title: "We set up your seller account", desc: "Account creation, category approval and store branding, done for you." },
      { title: "Catalogue goes live", desc: "SEO-friendly listings with images, pricing and inventory synced to your stock." },
      { title: "You start accepting orders", desc: "Go live on 10-minute delivery with a dedicated manager watching performance." },
    ],
    faqs: [
      { q: "Do I need a physical dark-store partnership?", a: "No — Blinkit assigns your catalogue to their nearest dark store based on your warehouse's serviceable zone. We handle the mapping during onboarding." },
      { q: "Can I sell the same catalogue on Swiggy Instamart or Zepto too?", a: "Yes. We can replicate a synced catalogue across all quick-commerce platforms you're onboarded on, so pricing and stock stay consistent." },
      { q: "How is inventory kept in sync?", a: "We set up a stock-update routine (manual or via sheet/API depending on your scale) so listed quantity always reflects real stock." },
    ],
  },
  "zepto": {
    name: "Zepto",
    title: "Get your store live on Zepto",
    intro: "From account setup to catalogue sync and dark-store mapping, we get your brand live on 10-minute delivery, and keep it running smoothly after.",
    stats: [
      { value: "24h", label: "Average time to go live" },
      { value: "100+", label: "Sellers served across India" },
      { value: "98%", label: "Order accuracy maintained" },
      { value: "10-min", label: "Delivery window supported" },
    ],
    whyTitle: "Built for the pace of 10-minute delivery",
    why: [
      { title: "Live in 24 Hours", desc: "Account, catalogue and dark-store mapping done fast — start accepting orders the next day." },
      { title: "Catalogue & Inventory Sync", desc: "Your SKUs listed correctly and kept in sync with your real stock, so nothing oversells." },
      { title: "Demand-Based Stocking", desc: "We flag fast-moving items by dark-store zone so you restock what's actually selling." },
      { title: "Order Accuracy Monitoring", desc: "Regular audits on fulfilment and cancellations so your seller score stays healthy." },
      { title: "Dark-Store Zone Mapping", desc: "We map your catalogue to the right serviceable dark stores near your warehouse." },
      { title: "Dedicated Account Manager", desc: "One point of contact for catalogue changes, escalations and monthly reporting." },
    ],
    steps: [
      { title: "Share your business details", desc: "GST, FSSAI (for food/grocery) and warehouse location — we handle the paperwork." },
      { title: "We set up your seller account", desc: "Account creation, category approval and store branding, done for you." },
      { title: "Catalogue goes live", desc: "SEO-friendly listings with images, pricing and inventory synced to your stock." },
      { title: "You start accepting orders", desc: "Go live on 10-minute delivery with a dedicated manager watching performance." },
    ],
    faqs: [
      { q: "Do I need a physical dark-store partnership?", a: "No — Zepto assigns your catalogue to their nearest dark store based on your warehouse's serviceable zone. We handle the mapping during onboarding." },
      { q: "Can I sell the same catalogue on Swiggy Instamart or Blinkit too?", a: "Yes. We can replicate a synced catalogue across all quick-commerce platforms you're onboarded on, so pricing and stock stay consistent." },
      { q: "How is inventory kept in sync?", a: "We set up a stock-update routine (manual or via sheet/API depending on your scale) so listed quantity always reflects real stock." },
    ],
  },
  "swiggy": {
    name: "Swiggy Instamart",
    title: "Get your store live on Swiggy Instamart",
    intro: "From account setup to catalogue sync and dark-store mapping, we get your brand live on 10-minute delivery, and keep it running smoothly after.",
    stats: [
      { value: "24h", label: "Average time to go live" },
      { value: "100+", label: "Sellers served across India" },
      { value: "98%", label: "Order accuracy maintained" },
      { value: "10-min", label: "Delivery window supported" },
    ],
    whyTitle: "Built for the pace of 10-minute delivery",
    why: [
      { title: "Live in 24 Hours", desc: "Account, catalogue and dark-store mapping done fast — start accepting orders the next day." },
      { title: "Catalogue & Inventory Sync", desc: "Your SKUs listed correctly and kept in sync with your real stock, so nothing oversells." },
      { title: "Demand-Based Stocking", desc: "We flag fast-moving items by dark-store zone so you restock what's actually selling." },
      { title: "Order Accuracy Monitoring", desc: "Regular audits on fulfilment and cancellations so your seller score stays healthy." },
      { title: "Dark-Store Zone Mapping", desc: "We map your catalogue to the right serviceable dark stores near your warehouse." },
      { title: "Dedicated Account Manager", desc: "One point of contact for catalogue changes, escalations and monthly reporting." },
    ],
    steps: [
      { title: "Share your business details", desc: "GST, FSSAI (for food/grocery) and warehouse location — we handle the paperwork." },
      { title: "We set up your seller account", desc: "Account creation, category approval and store branding, done for you." },
      { title: "Catalogue goes live", desc: "SEO-friendly listings with images, pricing and inventory synced to your stock." },
      { title: "You start accepting orders", desc: "Go live on 10-minute delivery with a dedicated manager watching performance." },
    ],
    faqs: [
      { q: "Do I need a physical dark-store partnership?", a: "No — Swiggy Instamart assigns your catalogue to their nearest dark store based on your warehouse's serviceable zone. We handle the mapping during onboarding." },
      { q: "Can I sell the same catalogue on Blinkit or Zepto too?", a: "Yes. We can replicate a synced catalogue across all quick-commerce platforms you're onboarded on, so pricing and stock stay consistent." },
      { q: "How is inventory kept in sync?", a: "We set up a stock-update routine (manual or via sheet/API depending on your scale) so listed quantity always reflects real stock." },
    ],
  },
  "bigbasket": {
    name: "BigBasket",
    title: "Get your store live on BigBasket",
    intro: "From account setup to catalogue sync and dark-store mapping, we get your brand live on 10-minute delivery, and keep it running smoothly after.",
    stats: [
      { value: "24h", label: "Average time to go live" },
      { value: "100+", label: "Sellers served across India" },
      { value: "98%", label: "Order accuracy maintained" },
      { value: "10-min", label: "Delivery window supported" },
    ],
    whyTitle: "Built for the pace of 10-minute delivery",
    why: [
      { title: "Live in 24 Hours", desc: "Account, catalogue and dark-store mapping done fast — start accepting orders the next day." },
      { title: "Catalogue & Inventory Sync", desc: "Your SKUs listed correctly and kept in sync with your real stock, so nothing oversells." },
      { title: "Demand-Based Stocking", desc: "We flag fast-moving items by dark-store zone so you restock what's actually selling." },
      { title: "Order Accuracy Monitoring", desc: "Regular audits on fulfilment and cancellations so your seller score stays healthy." },
      { title: "Dark-Store Zone Mapping", desc: "We map your catalogue to the right serviceable dark stores near your warehouse." },
      { title: "Dedicated Account Manager", desc: "One point of contact for catalogue changes, escalations and monthly reporting." },
    ],
    steps: [
      { title: "Share your business details", desc: "GST, FSSAI (for food/grocery) and warehouse location — we handle the paperwork." },
      { title: "We set up your seller account", desc: "Account creation, category approval and store branding, done for you." },
      { title: "Catalogue goes live", desc: "SEO-friendly listings with images, pricing and inventory synced to your stock." },
      { title: "You start accepting orders", desc: "Go live on 10-minute delivery with a dedicated manager watching performance." },
    ],
    faqs: [
      { q: "Do I need a physical dark-store partnership?", a: "No — Big Basket assigns your catalogue to their nearest fulfilment centre based on your warehouse's serviceable zone. We handle the mapping during onboarding." },
      { q: "Can I sell the same catalogue on Blinkit or Zepto too?", a: "Yes. We can replicate a synced catalogue across all quick-commerce platforms you're onboarded on, so pricing and stock stay consistent." },
      { q: "How is inventory kept in sync?", a: "We set up a stock-update routine (manual or via sheet/API depending on your scale) so listed quantity always reflects real stock." },
    ],
  },
  "amazon-global": {
    name: "Amazon Global",
    title: "Take your brand global on Amazon",
    intro: "From account setup to compliance, FBA and localized listings, we get your brand exporting to Amazon US, UK, UAE and beyond, and keep it running smoothly after.",
    stats: [
      { value: `${marketplaceCount}`, label: "Marketplaces we work with" },
      { value: "100+", label: "Sellers served across India" },
      { value: "99%", label: "Compliant listings on go-live" },
      { value: "5x", label: "Avg. reach vs domestic-only" },
    ],
    whyTitle: "Get your brand selling worldwide",
    why: [
      { title: "Multi-Marketplace Setup", desc: "US, UK, UAE, Canada, Australia and more — one catalogue, launched across the Amazon marketplaces that fit your product." },
      { title: "Compliance & Documentation", desc: "GST/IEC, trademark, and category approval paperwork handled so your account never gets flagged or suspended." },
      { title: "International Payments Setup", desc: "Payoneer / Amazon Global Selling payment accounts configured so your export earnings land without friction." },
      { title: "FBA & Cross-Border Shipping", desc: "We set up Fulfilment by Amazon and export logistics so orders ship reliably to overseas customers." },
      { title: "Localized Listings", desc: "Titles, bullet points and A+ content adapted for each target market's language and buyer search behaviour." },
      { title: "Dedicated Account Manager", desc: "One point of contact for account health, ad spend and monthly performance reporting across marketplaces." },
    ],
    steps: [
      { title: "Share business & product details", desc: "GST, IEC code, brand documents and the marketplaces you want to enter — we handle the rest of the paperwork." },
      { title: "We set up your Global Selling account", desc: "Amazon Global Selling account, category approvals and payment account (Payoneer) creation, done for you." },
      { title: "Catalogue goes live, localized", desc: "Listings translated and optimized per marketplace, with FBA or export shipping configured." },
      { title: "You start receiving international orders", desc: "Go live globally with a dedicated manager tracking account health and sales across every marketplace." },
    ],
    faqs: [
      { q: "Do I need a company registered outside India to sell globally?", a: "No — Amazon Global Selling lets Indian businesses with a valid GST and IEC code sell directly into international marketplaces. We handle the account setup under your existing entity." },
      { q: "How do international payments reach my bank account?", a: "Earnings are settled through a payment service like Payoneer into your Indian bank account after currency conversion. We set this account up as part of onboarding." },
      { q: "Can I start with just one marketplace like Amazon US?", a: "Yes. Most sellers start with one marketplace to validate demand, then we expand your catalogue to UK, UAE, Canada or others once it's performing." },
    ],
  },
  "etsy-global": {
    name: "Etsy",
    title: "Turn your craft into a global brand on Etsy",
    intro: "From shop setup to SEO-optimized listings and seasonal campaigns, we get your handmade, vintage or craft brand selling to buyers across the US, UK and Europe.",
    stats: [
      { value: "96M+", label: "Active Etsy buyers worldwide" },
      { value: "40+", label: "Countries actively browsing your niche" },
      { value: "97%", label: "Listings approved on first submit" },
      { value: "3x", label: "Avg. favorites growth in 90 days" },
    ],
    whyTitle: "Get your craft selling worldwide",
    why: [
      { title: "Storefront Setup & Branding", desc: "A cohesive shop banner, bio and policies built around your brand story so buyers trust you instantly." },
      { title: "Etsy SEO & Listing Optimization", desc: "Titles, tags and attributes structured for Etsy search so your handmade or vintage pieces get discovered." },
      { title: "Personalization & Variations", desc: "Custom order options, variations and processing-time settings configured so buyers can personalize with ease." },
      { title: "Seasonal Campaign Planning", desc: "Listings and promoted-listing budgets timed around gifting seasons like holidays, weddings and Mother's Day." },
      { title: "Photography & Visual Merchandising", desc: "Guidance on styling, lighting and mockups so your product photos match Etsy's craft-forward aesthetic." },
      { title: "Dedicated Account Manager", desc: "One point of contact for shop health, reviews and monthly performance reporting as you scale globally." },
    ],
    steps: [
      { title: "Share your craft & brand story", desc: "Product photos, materials and the story behind your work — we shape this into a shop that stands out." },
      { title: "We set up your Etsy shop", desc: "Shop registration, banking, policies and branding configured so your storefront looks professional from day one." },
      { title: "Listings go live, SEO-optimized", desc: "Titles, tags and attributes tuned for Etsy search, with pricing and shipping profiles set per destination." },
      { title: "You start receiving global orders", desc: "Go live worldwide with a dedicated manager tracking favorites, reviews and sales across seasons." },
    ],
    faqs: [
      { q: "Do I need to be a registered business to sell on Etsy?", a: "Not necessarily — many Etsy sellers start as individual makers. We help you choose the right seller type and set up GST/tax details correctly for your situation." },
      { q: "Can Etsy work for non-handmade products too?", a: "Etsy also supports vintage items (20+ years old) and craft supplies alongside handmade goods. We'll help you position your catalogue in the category that fits best." },
      { q: "How do you help during slow, non-seasonal months?", a: "We plan promoted listings and refresh keywords ahead of gifting seasons, and use off-season time to expand your catalogue and improve older listings' SEO." },
    ],
  },
  "ebay-global": {
    name: "eBay",
    title: "Sell to 130 million buyers on eBay",
    intro: "From account setup to seller-rating protection and cross-border shipping, we get your brand selling on eBay US, UK, Germany and beyond, and keep it running smoothly after.",
    stats: [
      { value: "130M+", label: "Active eBay buyers worldwide" },
      { value: "190+", label: "Countries you can sell into" },
      { value: "98%", label: "Listings approved on first submit" },
      { value: "4x", label: "Avg. reach vs single-market selling" },
    ],
    whyTitle: "Get your brand selling worldwide",
    why: [
      { title: "Global Storefront Setup", desc: "Your eBay Global Selling account configured to list once and reach buyers across the US, UK, Europe and Australia." },
      { title: "Compliance & Documentation", desc: "GST/IEC, category approvals and eBay policy checks handled so your account stays in good standing from day one." },
      { title: "Seller Rating Protection", desc: "We monitor feedback, defect rate and case resolution so your Top Rated Seller status is never at risk." },
      { title: "Auction & Fixed-Price Listings", desc: "Both listing formats set up and optimized — auction-style for demand testing, fixed price for steady sales." },
      { title: "Cross-Border Shipping Setup", desc: "International shipping templates and eBay's Global Shipping Program configured so returns and duties stay hassle-free." },
      { title: "Dedicated Account Manager", desc: "One point of contact tracking listing health, sell-through rate and monthly performance across marketplaces." },
    ],
    steps: [
      { title: "Share business & catalogue details", desc: "GST, IEC code and product catalogue — we assess the best eBay categories and formats for your products." },
      { title: "We set up your Global Selling account", desc: "eBay seller account, category approvals and payout account creation, done end-to-end for you." },
      { title: "Listings go live, optimized", desc: "Titles, item specifics and pricing structured per eBay's search algorithm, in auction and fixed-price formats." },
      { title: "You start receiving global orders", desc: "Go live worldwide with a dedicated manager tracking seller rating, sell-through and sales across regions." },
    ],
    faqs: [
      { q: "Do I need a US or UK entity to sell on eBay internationally?", a: "No — eBay's Global Selling programme lets Indian sellers with a valid GST and IEC code list directly into international eBay sites. We set this up under your existing entity." },
      { q: "How is my seller rating protected while scaling fast?", a: "We track defect rate, late shipment rate and case resolution weekly, and flag any listing or fulfilment issue before it affects your Top Rated Seller badge." },
      { q: "Can I run auction-style listings alongside fixed-price ones?", a: "Yes. We typically test new products with auction-style listings to gauge demand, then move proven items to fixed-price for consistent, scalable sales." },
    ],
  },
} satisfies Record<string, Marketplace>;

export type MarketplaceSlug = keyof typeof marketplaces;
