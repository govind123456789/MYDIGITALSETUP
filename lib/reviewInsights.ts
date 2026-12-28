// Turns a seller's own reviews into a short list of what buyers complain about and praise.
// It is keyword matching (English, Hinglish and some Hindi), not AI: every count can be
// traced to a quoted review, and a person should read the result before a client sees it.
// Runs in the browser. Reviews are never sent to the server.

export const MAX_REVIEWS = 5000;

export type Review = { text: string; rating: number | null };
export type Table = { headers: string[]; rows: string[][] };
export type Columns = { text: number; rating: number; title: number }; // -1 = not used

type Theme = {
  id: string;
  name: string;
  topic?: RegExp; // mentions the subject, so the mood comes from the words around it
  bad: RegExp; // already a complaint on its own
  good?: RegExp; // already praise on its own
  listingFix: string;
  productFix: string;
};

// Whole-word match that also works for Hindi, where \b does not.
const words = (source: string) => new RegExp(`(?<![\\p{L}\\p{M}\\p{N}])(?:${source})(?![\\p{L}\\p{M}\\p{N}])`, "giu");

const themes: Theme[] = [
  {
    id: "quality",
    name: "Quality and durability",
    topic: words("quality|qualiti|material|fabric|cloth|kapda|stitch\\w*|finish\\w*|build|durability|zip|handle|क्वालिटी|कपडा"),
    bad: words("broke|broken|breaks|breaking|crack(?:ed|s)?|flimsy|tore|torn|ripped|fad(?:ed|es|ing)|came off|come off|fell apart|falling apart|peel(?:s|ed|ing)|rust(?:y|ed|ing)?|cheap(?:ly)? (?:quality|material|plastic|made|looking)|(?:looks?|feels?) (?:very |so )?cheap|toot (?:gaya|gayi|gya|gyi)|tut (?:gaya|gayi|gya|gyi)|phat (?:gaya|gayi|gya|gyi)|टूट\\p{M}*|फट\\p{M}*"),
    good: words("durable|sturdy|long[- ]lasting|well[- ]made|solid|strong|mazboot|majboot|मजबूत"),
    listingFix: "State the material, thickness or weight and care steps, and add a close-up photo.",
    productFix: "Inspect the current batch for the exact fault in the quotes and raise it with your supplier.",
  },
  {
    id: "size",
    name: "Size and fit",
    topic: words("sizes?|sizing|fits?|fitting|fitted|length|waist|साइज"),
    bad: words("(?:too|very|bahut|bohot) (?:small|big|tight|loose|large|short|bad[ai])|chh?ot[aie]|(?:small|bigg|larg|short|tight|long)er than|(?:does|did|do)(?:n't| not) fit|not fitting|size (?:issue|problem)\\w*|wrong size chart|runs? (?:small|large|big)|tight|loose|छोटा|छोटी"),
    good: words("fits? (?:me |him |her |us )?(?:well|perfect(?:ly)?|great|nicely)|perfect(?:ly)? (?:fit|size)|perfect fitting|true to size|(?:right|correct) size"),
    listingFix: "Add a size chart in cm, a photo with a scale or model height, and say if buyers should size up or down.",
    productFix: "Measure a few units of each size against your size chart.",
  },
  {
    id: "damage",
    name: "Packaging and damage",
    topic: words("packag(?:e|ing|ed)|packing|packed|box|पैकिंग|पैकेजिंग"),
    bad: words("damaged?|dent(?:s|ed)|leak(?:s|ed|ing|age)?|crushed|spill(?:ed|ing)|seal (?:was |is )?(?:broken|open|opened)|(?:arrived|received|recieved|came|reached|got)(?: \\p{L}+){0,3} (?:broken|cracked|torn|scratched)|(?:broken|cracked|torn) (?:item|product|piece|on arrival)"),
    good: words("well[- ]packed|(?:good|nice|great|safe|secure) (?:packing|packaging)|packed (?:well|nicely|safely|securely)"),
    listingFix: "Show what is in the box so buyers can spot a problem early.",
    productFix: "Add padding or a stronger box, drop-test it, and check damage by courier or warehouse.",
  },
  {
    id: "delivery",
    name: "Delivery",
    topic: words("deliver(?:y|ed|ing)?|shipping|shipment|courier|डिलीवरी|डिलिवरी"),
    bad: words("late|delay(?:s|ed)?|der se|(?:took|taken|after) (?:more than |over |almost )?(?:\\d+|two|three|four|five|many|several) (?:days|weeks)|(?:never|not|still not) (?:arrived|delivered|received)|(?:did|have)(?:n't| not) (?:yet )?(?:arrive|receive)d?|देर"),
    good: words("on time|before time|(?:fast|quick|early|prompt|timely) (?:delivery|shipping)|delivered (?:fast|quickly|early)|jaldi|samay par|जल्दी"),
    listingFix: "Check that the handling time in your account matches how fast you really dispatch.",
    productFix: "Compare late orders by courier and region, and use marketplace fulfilment where it is faster.",
  },
  {
    id: "mismatch",
    name: "Different from the listing",
    topic: words("photos?|pictures?|images?|description|colou?rs?|फोटो|रंग"),
    bad: words("not (?:at all )?as (?:described|shown|expected|per|advertised|in)|not (?:the )?same|not (?:like|matching)|mislead\\w*|(?:looks?|completely|totally|very|colou?r is|colou?r was) different|different (?:from|than|colou?r|product|to)|fake (?:pictures?|photos?|images?)|(?:does|did)(?:n't| not) match"),
    good: words("(?:exactly |same )?as (?:described|shown|expected|advertised|in the (?:picture|photo|image))|same as (?:the )?(?:shown|pictures?|photos?|images?|description)|exactly (?:like|the same)"),
    listingFix: "Replace edited photos with true-colour ones, and make the title, photos and description agree.",
    productFix: "Check that the stock being shipped is the same version shown in the photos.",
  },
  {
    id: "wrong",
    name: "Wrong or missing items",
    bad: words("missing|incomplete|wrong (?:item|product|size|colou?r|one|order|piece|model)|empty (?:box|packet|parcel)|(?:not|n't) (?:included|in the box|inside)|(?:used|old|second[- ]hand) (?:product|item|piece)|(?:only|sirf) (?:one|1|ek) (?:piece|pc|item|received|came|mila)|galat"),
    listingFix: "List every item and quantity in the pack in the first bullet and in one photo.",
    productFix: "Add a pack-out checklist and a barcode scan before sealing each order.",
  },
  {
    id: "working",
    name: "Does it work",
    topic: words("battery|charg(?:e|es|ing|er)|performance|sound|motor|works?|working|function\\w*|connect(?:s|ion|ivity)|बैटरी"),
    bad: words("(?:not|n't|stop(?:s|ped)?|never|nahi) (?:even )?(?:work(?:s|ed|ing)?|charg(?:e|ing)|start(?:ing)?|connect(?:ing)?|turn(?:ing)? on|switch(?:ing)? on)|defective|defect|faulty|dead|overheat(?:s|ed|ing)?|(?:kaam|chal|chalta) (?:nahi|nahin|nhi)|(?:nahi|nahin|nhi) (?:chal\\w*|kaam)|(?:khara+b|band) ho (?:gaya|gayi|gya|gyi)|(?:काम|चल|चलता) नहीं"),
    good: words("work(?:s|ed|ing) (?:very )?(?:well|great|fine|good|perfect(?:ly)?|properly|smoothly|as expected)"),
    listingFix: "State what it works with, its limits, and the warranty steps.",
    productFix: "Test units from the current batch and look at return reasons for this product.",
  },
  {
    id: "value",
    name: "Price and value",
    topic: words("price|pricing|value|money|cost|paisa|paise|कीमत|दाम|पैसे"),
    bad: words("overpriced|expensive|costly|waste of money|not worth|n't worth|mehe?nga|mahanga|paisa (?:barbaad|barbad|waste)|paise (?:barbaad|barbad|waste)|महंगा|पैसे बर्बाद"),
    good: words("worth|value for money|paisa vasool|paisa wasool|affordable|reasonable|cheap price|sasta|सस्ता"),
    listingFix: "Explain what the price includes, and compare your own pack sizes in one image.",
    productFix: "Check price against similar products, or test a smaller or bundled pack.",
  },
  {
    id: "comfort",
    name: "Smell and comfort",
    topic: words("comfort|skin|fragrance"),
    bad: words("(?<!(?:good|nice|great|lovely|pleasant|mild) )smell(?:s|y|ing)?(?! (?:is |was |so |very |really )?(?:good|nice|great|amazing|lovely|fresh|pleasant))|stink(?:s|y|ing)?|odou?r|itch(?:y|ing)?|rash(?:es)?|irritat\\w*|uncomfortable|badbu|बदबू|खुजली"),
    good: words("comfortable|comfy|soft|smells? (?:is |was |so |very |really )?(?:good|nice|great|amazing|lovely|fresh|pleasant)|(?:good|nice|great|lovely|pleasant) smell|aaramdayak|आरामदायक"),
    listingFix: "State the fabric or ingredients, and add wash or airing steps if they help.",
    productFix: "Check storage and the material batch. Treat skin reactions as urgent and pause that batch.",
  },
  {
    id: "service",
    name: "Returns and support",
    topic: words("customer (?:care|service|support)|seller|refund\\w*|replacement|warranty|after[- ]sales|return (?:policy|process|request|option)"),
    bad: words("no (?:refund|response|reply|replacement|return|support)|refus(?:ed|ing) (?:to |my )?(?:refund|replace|return)?|(?:refund|return|replacement)(?: \\p{L}+){0,2} (?:rejected|denied|declined|refused|pending)|not (?:refund|return|replac|respond|reply)\\w*|n't (?:refund|replace|respond|reply|respond)|rude"),
    good: words("(?:quick|easy|fast) (?:refund|return|replacement)|(?:helpful|responsive) (?:seller|support|service)"),
    listingFix: "Add the warranty period and how to claim it to the listing and a card in the pack.",
    productFix: "Reply to buyer messages within a day and track refunds that are still open.",
  },
  {
    id: "use",
    name: "Setup and ease of use",
    topic: words("instructions?|manual|install(?:s|ed|ing|ation)?|assembl(?:e|ed|y|ing)|setup|set up"),
    bad: words("(?:difficult|hard|tough) to (?:use|open|clean|install|assemble|fix|set|understand|operate|close|hold)|complicated|confusing|no (?:manual|instructions?|user guide)|without (?:manual|instructions?)"),
    good: words("easy to (?:use|open|clean|install|assemble|fix|set|understand|operate|carry|wash)|simple to use|user[- ]friendly|(?:opens?|cleans?|installs?|installed|works?|fits?|washes) easily"),
    listingFix: "Add a 3-step photo or short video that shows setup and use.",
    productFix: "Put a one-page guide in the pack, in Hindi and English, with a QR code to the video.",
  },
  {
    id: "genuine",
    name: "Doubts that it is genuine",
    topic: words("brand(?:ed)?"),
    bad: words("fake(?! (?:pictures?|photos?|images?))|duplicate|counterfeit|first copy|not (?:an? )?(?:original|genuine|authentic)|n't (?:original|genuine|authentic)|nakli|नकली"),
    good: words("original|genuine|authentic|asli|असली"),
    listingFix: "Show the brand label, batch code and warranty card, and use Brand Registry content if you have it.",
    productFix: "Keep supplier invoices ready, and check if another seller is on your listing.",
  },
];

const positive = words("good|great|nice|excellent|amazing|awesome|love[ds]?|lovely|best|perfect(?:ly)?|happy|satisfied|superb|fantastic|fine|beautiful|recommend(?:ed)?|premium|smooth|fast|quick|ac+h+[aei]|badh?iya|mast|zabardast|sahi|theek|thik|अच्छ\\p{M}|बढिया|शानदार|सही");
const negative = words("bad|poor|worst|worse|terrible|horrible|pathetic|useless|waste|disappoint\\w*|awful|issues?|problems?|complaints?|hate[ds]?|unhappy|weak|low|cheap|slow|khara+b|beka+r|ghatiya|faltu|ganda|gandi|खराब|बेकार|घटिया|गंदा");
const warnings = words("(?:do not|don't|dont|never|please don't) (?:buy|purchase|order|waste)|mat (?:lo|lena|kharid\\w*|khareed\\w*)|मत (?:लो|लेना|खरीद\\p{M}*)");
const negatorBefore = /(?:^|[^\p{L}])(?:not|no|never|nothing|without|isnt|wasnt|dont|doesnt|didnt|\p{L}+n't)(?:\s+\S+){0,2}\s*$/iu;
const negatorAfter = /^\s*(?:\S+\s+){0,1}(?:nahi|nahin|nhi|nahi+|नहीं)(?![\p{L}\p{M}])/iu;

/** +1, -1, or 0 when the words are absent or contradict each other. */
function mood(clause: string, pattern: RegExp, sign: 1 | -1) {
  let total = 0;
  for (const m of clause.matchAll(pattern)) {
    const flipped =
      negatorBefore.test(clause.slice(0, m.index)) || negatorAfter.test(clause.slice(m.index + m[0].length));
    total += flipped ? -sign : sign;
  }
  return Math.sign(total);
}

const tidy = (s: string) => s.replace(/[\u2018\u2019\u02bc]/g, "'").replace(/\u093c/g, "").replace(/\s+/g, " ").trim();
const normalise = (s: string) => tidy(s.normalize("NFD").replace(/\u093c/g, "").normalize("NFC"));

const splitClauses = (text: string) =>
  normalise(text)
    .split(/(?<!\d)[.,]|[.,](?!\d)|[!?;।\n]+|(?:^|\s)(?:but|however|although|though|lekin|magar|लेकिन|मगर)(?=\s)/iu)
    .map((c) => c.trim())
    .filter(Boolean);

/** Theme id -> set of moods found in one review. */
export function readReview({ text, rating }: Review) {
  const found = new Map<string, Set<1 | -1>>();
  const ratingMood = rating === null ? 0 : rating <= 2 ? -1 : rating >= 4 ? 1 : 0;
  let unhappy = false;

  for (const clause of splitClauses(text)) {
    const warned = clause.search(warnings) >= 0;
    const general = warned ? -1 : Math.sign(mood(clause, positive, 1) + mood(clause, negative, -1));
    if (general < 0) unhappy = true;
    const arrivedBroken = clause.search(themes[2].bad) >= 0;

    for (const t of themes) {
      if (t.id === "quality" && arrivedBroken) continue; // count transit damage once
      let result = mood(clause, t.bad, -1);
      if (!result && t.good) result = mood(clause, t.good, 1);
      if (!result && t.topic && clause.search(t.topic) >= 0) result = general || ratingMood;
      if (!result) continue;
      if (result < 0) unhappy = true;
      const set = found.get(t.id) ?? new Set<1 | -1>();
      set.add(result as 1 | -1);
      found.set(t.id, set);
    }
  }
  return { found, unhappy: unhappy || ratingMood < 0 };
}

/** Hide phone numbers, emails and links before a review is quoted. */
export const hideContacts = (s: string) =>
  s
    .replace(/\s+/g, " ")
    .trim()
    .replace(/[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g, "[email]")
    .replace(/(?:https?:\/\/|www\.)\S+/gi, "[link]")
    .replace(/\+?\d(?:[\s-]?\d){9,13}/g, "[number]");

export function buildReport(reviews: Review[]) {
  const rated = reviews.filter((r) => r.rating !== null);
  const stats = themes.map((t) => ({
    id: t.id,
    name: t.name,
    listingFix: t.listingFix,
    productFix: t.productFix,
    complaints: [] as Review[],
    praise: [] as Review[],
  }));
  const unsorted: Review[] = [];

  for (const review of reviews) {
    const { found, unhappy } = readReview(review);
    let complained = false;
    for (const s of stats) {
      const moods = found.get(s.id);
      if (moods?.has(-1)) {
        s.complaints.push(review);
        complained = true;
      }
      if (moods?.has(1)) s.praise.push(review);
    }
    if (unhappy && !complained) unsorted.push(review);
  }

  const lowFirst = (a: Review, b: Review) => (a.rating ?? 3) - (b.rating ?? 3);
  return {
    total: reviews.length,
    rated: rated.length,
    average: rated.length ? rated.reduce((n, r) => n + r.rating!, 0) / rated.length : null,
    stars: [5, 4, 3, 2, 1].map((star) => ({
      star,
      count: rated.filter((r) => Math.round(r.rating!) === star).length,
    })),
    complaints: stats
      .filter((s) => s.complaints.length)
      .sort((a, b) => b.complaints.length - a.complaints.length)
      .map((s) => ({ ...s, complaints: [...s.complaints].sort(lowFirst) })),
    praise: stats.filter((s) => s.praise.length).sort((a, b) => b.praise.length - a.praise.length),
    unsorted: unsorted.sort(lowFirst),
  };
}
export type Report = ReturnType<typeof buildReport>;

/* ---------- Reading pasted text and files ---------- */

export function parseRating(value: string): number | null {
  const v = value.trim();
  if (/^[★⭐☆\uFE0F\s]+$/u.test(v)) {
    const n = (v.match(/[★⭐]/gu) ?? []).length;
    return n >= 1 && n <= 5 ? n : null;
  }
  const m = v.match(/^([1-5](?:\.\d+)?)\s*(?:(?:\/|out of)\s*5(?:\.0)?)?\s*(?:stars?|★|⭐)?$/iu);
  return m && Number(m[1]) <= 5 ? Number(m[1]) : null;
}

export function parseTable(input: string): string[][] {
  const text = input.replace(/^\uFEFF/, "");
  // Pick the separator from the first record, ignoring anything in quotes.
  const first = text.replace(/"(?:[^"]|"")*"/g, "").split(/\r?\n/).find((l) => l.trim()) ?? "";
  const sep = [",", "\t", ";"].sort((a, b) => first.split(b).length - first.split(a).length)[0];
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c !== '"') cell += c;
      else if (text[i + 1] === '"') {
        cell += '"';
        i++;
      } else quoted = false;
    } else if (c === '"' && !cell.trim()) {
      quoted = true;
      cell = "";
    } else if (c === sep) {
      row.push(cell);
      cell = "";
    } else if (c === "\n") {
      row.push(cell);
      rows.push(row);
      row = [];
      cell = "";
    } else if (c !== "\r") cell += c;
  }
  row.push(cell);
  rows.push(row);
  return rows.filter((r) => r.some((x) => x.trim()));
}

const skipHeader = /\b(id|date|time|url|link|status|count|response|reply|name|author|by|asin|sku|image|photo)\b/i;
const clean = (h: string) => h.replace(/([a-z])([A-Z])/g, "$1 $2").replace(/[_-]+/g, " ").trim();

function findColumns(headers: string[]): Columns {
  const h = headers.map(clean);
  const find = (re: RegExp, taken: number[] = []) =>
    h.findIndex((x, i) => re.test(x) && !skipHeader.test(x) && !taken.includes(i));
  const rating = find(/\b(ratings?|stars?|star rating)\b/i);
  const title = find(/^(?!.*\b(product|item)\b).*\b(title|headline|heading|summary|subject)\b/i);
  let text = find(/\b(body|text|content|comments?|description|feedback)\b/i, [rating, title]);
  if (text < 0) text = find(/\breviews?\b/i, [rating, title]);
  return { text, rating, title };
}

export type Parsed =
  | { kind: "table"; table: Table; columns: Columns }
  | { kind: "text"; reviews: Review[] };

export function parseInput(input: string, isCsvFile = false): Parsed {
  const rows = parseTable(input);
  const headers = (rows[0] ?? []).map((h) => h.trim());
  // Column names are short. A review that happens to contain a comma is not a header.
  const headerLike = headers.length > 1 && headers.every((h) => h.length <= 40);
  const found = headerLike ? findColumns(headers) : { text: -1, rating: -1, title: -1 };
  // Pasted text needs clearer proof that the first line is a header, e.g. a rating column.
  const sure =
    isCsvFile ||
    found.rating >= 0 ||
    headers.some((h) => /^((customer|buyer) )?(reviews?|comments?|feedback)( (text|body|content))?$|^(text|body|content)$/i.test(clean(h)));
  const columns = sure ? found : { text: -1, rating: -1, title: -1 };
  const single = isCsvFile && headers.length === 1 && /^(reviews?|comments?|feedback|review text|text)$/i.test(clean(headers[0]));

  if (columns.text >= 0 && rows.length > 1) return { kind: "table", table: { headers, rows: rows.slice(1) }, columns };
  if (single) return { kind: "table", table: { headers, rows: rows.slice(1) }, columns: { text: 0, rating: -1, title: -1 } };

  if (isCsvFile && rows.length) {
    // No header we know: use the wordiest column, and one that only holds 1 to 5 as the rating.
    const width = Math.max(...rows.map((r) => r.length));
    const body = rows.slice(1);
    const cols = Array.from({ length: width }, (_, i) => i);
    const size = (i: number) => rows.reduce((n, r) => n + (r[i] ?? "").trim().length, 0);
    const text = cols.reduce((best, i) => (size(i) > size(best) ? i : best), 0);
    const rating = cols.findIndex(
      (i) => i !== text && body.some((r) => r[i]?.trim()) && body.every((r) => !r[i]?.trim() || parseRating(r[i]) !== null)
    );
    const hasHeader = rating >= 0 && parseRating(rows[0][rating] ?? "") === null;
    return {
      kind: "table",
      table: {
        headers: cols.map((i) => (hasHeader && rows[0][i]?.trim()) || `Column ${i + 1}`),
        rows: hasHeader ? body : rows,
      },
      columns: { text, rating, title: -1 },
    };
  }

  const plain = input.replace(/^\uFEFF/, "").replace(/\r/g, "").trim();
  const blocks = /\n\s*\n/.test(plain) ? plain.split(/\n\s*\n+/) : plain.split("\n");
  const start = /^\s*(?:rating\s*:?\s*)?((?:[1-5](?:\.\d)?\s*(?:\/\s*5|out of 5(?: stars)?|stars?|★|⭐))|(?:[★⭐]\uFE0F?){1,5}☆*)(?![\p{L}\p{N}])\s*[-–:|,.]*\s*/iu;
  return {
    kind: "text",
    reviews: blocks
      .map((b) => {
        const m = b.match(start);
        const rating = m ? parseRating(m[1]) : null;
        return { text: (rating === null ? b : b.slice(m![0].length)).trim(), rating };
      })
      .filter((r) => r.text),
  };
}

export function reviewsFromTable(table: Table, c: Columns): Review[] {
  return table.rows
    .map((r) => {
      const title = c.title >= 0 ? (r[c.title] ?? "").trim() : "";
      const body = (r[c.text] ?? "").trim();
      const text = title && body && !body.startsWith(title) ? `${title.replace(/[.!?]+$/, "")}. ${body}` : body || title;
      return { text, rating: c.rating >= 0 ? parseRating(r[c.rating] ?? "") : null };
    })
    .filter((r) => r.text);
}

/** Excel on Windows often saves CSV files in an older text format or UTF-16. */
export function decodeFile(buffer: ArrayBuffer) {
  const b = new Uint8Array(buffer);
  if (b[0] === 0xff && b[1] === 0xfe) return new TextDecoder("utf-16le").decode(b);
  try {
    return new TextDecoder("utf-8", { fatal: true }).decode(b);
  } catch {
    return new TextDecoder("windows-1252").decode(b);
  }
}
