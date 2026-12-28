// Questions, weights and advice for the free Seller Health Score.
// value: 1 = good, 0.5 = partly, 0 = needs work, null = not applicable (left out of the score).

export type Option = { label: string; value: number | null };
export type Question = {
  id: string;
  area: "Listings" | "Performance" | "Growth" | "Compliance";
  text: string;
  hint?: string;
  weight: number;
  options: Option[];
  fixTitle: string;
  fix: string;
};

export const questions: Question[] = [
  {
    id: "images",
    area: "Listings",
    text: "How many clear images do most of your products have?",
    weight: 10,
    options: [
      { label: "6 or more", value: 1 },
      { label: "3 to 5", value: 0.5 },
      { label: "1 or 2", value: 0 },
    ],
    fixTitle: "Add more product images",
    fix: "Aim for 6 or more: a clean main image, close-ups, size reference, product in use and what's in the box.",
  },
  {
    id: "titles",
    area: "Listings",
    text: "Are your titles and descriptions written around what buyers search for?",
    weight: 10,
    options: [
      { label: "Yes, using keyword research", value: 1 },
      { label: "Some of them", value: 0.5 },
      { label: "No or not sure", value: 0 },
    ],
    fixTitle: "Rewrite titles with buyer keywords",
    fix: "Start with your 10 best sellers. Put the product type, main feature and size early in the title.",
  },
  {
    id: "details",
    area: "Listings",
    text: "Are size, material, colour and other product details filled in?",
    hint: "Marketplaces use these fields for filters and search.",
    weight: 8,
    options: [
      { label: "Yes, for all products", value: 1 },
      { label: "For some products", value: 0.5 },
      { label: "No or not sure", value: 0 },
    ],
    fixTitle: "Complete the missing product details",
    fix: "Products with empty fields can drop out of buyer filters. Fill them in through the catalogue bulk-edit sheet.",
  },
  {
    id: "rating",
    area: "Performance",
    text: "What is the average rating of your main products?",
    weight: 10,
    options: [
      { label: "4.0 or higher", value: 1 },
      { label: "3.5 to 3.9", value: 0.5 },
      { label: "Below 3.5", value: 0 },
      { label: "No ratings yet", value: 0 },
    ],
    fixTitle: "Improve your ratings",
    fix: "Read your 1 to 3 star reviews, fix the most repeated complaint, and use only the marketplace's own review request tools.",
  },
  {
    id: "returns",
    area: "Performance",
    text: "Out of 100 orders, about how many are returned?",
    hint: "Fashion usually runs higher than other categories.",
    weight: 10,
    options: [
      { label: "Fewer than 10", value: 1 },
      { label: "10 to 20", value: 0.5 },
      { label: "More than 20", value: 0 },
      { label: "I don't track this", value: 0 },
    ],
    fixTitle: "Bring down returns",
    fix: "Download your returns report, group it by reason, and fix the top one first. Size charts and accurate photos often help.",
  },
  {
    id: "stock",
    area: "Performance",
    text: "How often do your best sellers go out of stock?",
    weight: 8,
    options: [
      { label: "Rarely", value: 1 },
      { label: "Sometimes", value: 0.5 },
      { label: "Often", value: 0 },
    ],
    fixTitle: "Keep best sellers in stock",
    fix: "Set a reorder level for your top products based on daily sales and supplier lead time.",
  },
  {
    id: "account",
    area: "Performance",
    text: "Do you have any warnings or blocked listings in your seller account?",
    weight: 12,
    options: [
      { label: "None", value: 1 },
      { label: "A few minor ones", value: 0.5 },
      { label: "Yes, or I haven't checked", value: 0 },
    ],
    fixTitle: "Clear account warnings",
    fix: "Open the account health page in your seller panel today. Unresolved warnings can lead to blocked listings or suspension.",
  },
  {
    id: "profit",
    area: "Growth",
    text: "Do you know your profit per order after fees, shipping, GST and returns?",
    weight: 10,
    options: [
      { label: "Yes, for each product", value: 1 },
      { label: "Roughly", value: 0.5 },
      { label: "No", value: 0 },
    ],
    fixTitle: "Work out your real profit per order",
    fix: "Use the free profit calculator on our Pricing page for your top products, then fix or stop the loss-making ones.",
  },
  {
    id: "ads",
    area: "Growth",
    text: "How do you manage marketplace ads?",
    weight: 7,
    options: [
      { label: "Run and review them every week", value: 1 },
      { label: "Run them but rarely check", value: 0.5 },
      { label: "No ads", value: 0 },
    ],
    fixTitle: "Run ads with a weekly review",
    fix: "Start small on products that already sell and have good ratings. Pause search terms that spend without orders.",
  },
  {
    id: "gst",
    area: "Compliance",
    text: "Is your GST registration active and are your returns filed on time?",
    weight: 8,
    options: [
      { label: "Yes", value: 1 },
      { label: "Registered, but filings are late", value: 0.5 },
      { label: "No or not sure", value: 0 },
    ],
    fixTitle: "Get GST in order",
    fix: "Check your registration and pending returns on the GST portal, or ask your accountant.",
  },
  {
    id: "licence",
    area: "Compliance",
    text: "Have you checked if your products need FSSAI, BIS or another licence?",
    hint: "For example, FSSAI applies to food. BIS applies to some electronics, toys and other notified products.",
    weight: 8,
    options: [
      { label: "Yes, and we have what's needed", value: 1 },
      { label: "Checked, but still pending", value: 0.5 },
      { label: "Not checked", value: 0 },
      { label: "Checked, none needed", value: null },
    ],
    fixTitle: "Check product licences",
    fix: "List your categories and confirm which need FSSAI, BIS or other approval before adding more stock.",
  },
  {
    id: "labels",
    area: "Compliance",
    text: "Do your packs show MRP, quantity, maker's details, origin and customer care?",
    weight: 7,
    options: [
      { label: "Yes, on every pack", value: 1 },
      { label: "On some packs", value: 0.5 },
      { label: "No or not sure", value: 0 },
    ],
    fixTitle: "Fix your pack labels",
    fix: "Compare one pack of each product with the label rules for its category, and correct it before the next print run.",
  },
];

/** answers[i] is the chosen option index for questions[i]. */
export function getResult(answers: number[]) {
  let earned = 0;
  let possible = 0;
  const areas = new Map<string, { earned: number; possible: number }>();
  const fixes: { question: Question; lost: number }[] = [];

  questions.forEach((q, i) => {
    const value = q.options[answers[i]].value;
    if (value === null) return;
    const got = q.weight * value;
    earned += got;
    possible += q.weight;
    const area = areas.get(q.area) ?? { earned: 0, possible: 0 };
    areas.set(q.area, { earned: area.earned + got, possible: area.possible + q.weight });
    if (value < 1) fixes.push({ question: q, lost: q.weight - got });
  });

  fixes.sort((a, b) => b.lost - a.lost);
  const score = Math.round((earned / possible) * 100);

  return {
    score,
    band: score >= 80 ? "Strong" : score >= 55 ? "Needs work" : "At risk",
    areas: Array.from(areas, ([name, a]) => ({
      name,
      percent: Math.round((a.earned / a.possible) * 100),
    })),
    fixes: fixes.map((f) => f.question),
  };
}
