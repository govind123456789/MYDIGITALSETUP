// Every service on the site. Services with a `detail` get a page at /services/<slug>;
// the others link to a page that already exists. Example sheets use made-up figures.

export type Sheet = { title: string; columns: string[]; rows: string[][]; total?: string; flag?: number[] };
export type ServiceDetail = {
  title: string;
  intro: string;
  problem: string;
  includes: string[];
  need: string[];
  steps: { title: string; desc: string }[];
  sheet: Sheet;
  chargeNote: string;
  faqs: { q: string; a: string }[];
  related: string[];
};
export type Service = { slug: string; name: string; short: string; charge: string; href: string; detail?: ServiceDetail };
export type ServiceGroup = { id: string; title: string; intro: string; services: Service[] };

const page = (slug: string) => `/services/${slug}`;

export const serviceGroups: ServiceGroup[] = [
  {
    id: "start",
    title: "Start selling",
    intro: "Get registered, approved and live.",
    services: [
      {
        slug: "account-audit",
        name: "Free account audit",
        short: "We check your listings, ads, fees and account health, and tell you what to fix first.",
        charge: "Free",
        href: page("account-audit"),
        detail: {
          title: "Find out what is holding your store back",
          intro: "A person looks through your seller account and gives you a short list of fixes, in order of importance.",
          problem:
            "Most accounts have a few problems costing them sales every day: a suppressed listing, an ad spending on the wrong searches, a fee set in the wrong category. They are easy to miss when you are busy packing orders.",
          includes: [
            "Your 10 best-selling listings: title, photos, details and search terms",
            "Ads: what you spend, what it brings back, and searches that waste money",
            "Fees: whether products sit in the right category and weight slab",
            "Account health: warnings, late dispatch, cancellations and return rate",
            "A short call to go through the findings",
          ],
          need: [
            "Limited user access to your account, or screenshots and reports if you prefer",
            "Your 5 most important products",
            "Rough cost price for those products, if you want us to look at profit",
          ],
          steps: [
            { title: "Tell us where you sell", desc: "Send the form below. We confirm what we need by phone or WhatsApp." },
            { title: "Give limited access", desc: "Add us as a user with view access. Never send us your password or OTP." },
            { title: "We check the account", desc: "Listings, ads, fees and health, against each marketplace's own reports." },
            { title: "You get the list", desc: "Fix it yourself or ask us to. There is no obligation either way." },
          ],
          sheet: {
            title: "Audit findings",
            columns: ["Finding", "Where", "Do this", "Priority"],
            rows: [
              ["2 listings hidden: main photo rejected", "Listings", "Replace with white-background photos", "High"],
              ["31% of ad spend on searches with no sale", "Ads", "Block 14 search terms", "High"],
              ["Lunch box charged in a heavier slab", "Fees", "Request a re-weigh", "Medium"],
              ["No size chart on 6 kurtas", "Returns", "Add a chart in cm", "Medium"],
            ],
            flag: [0, 1],
          },
          chargeNote: "The audit is free. If you want us to make the fixes, you get a written quote first.",
          faqs: [
            { q: "Is it really free?", a: "Yes. We offer it because some sellers go on to work with us. You keep the findings whether you do or not." },
            { q: "Is this the same as the Seller Health Score?", a: "No. The Health Score is a 12-question check you do yourself in a few minutes. In the audit, a person looks at your real account." },
          ],
          related: ["payment-reconciliation", "return-reduction", "product-photography"],
        },
      },
      { slug: "marketplaces", name: "Marketplace account setup", short: "Amazon, Flipkart, Meesho, Myntra, Nykaa and JioMart, from registration to first listing.", charge: "Per platform", href: "/services#marketplaces" },
      { slug: "quick-commerce", name: "Quick commerce onboarding", short: "Get your products onto Blinkit, Zepto, Instamart and BigBasket.", charge: "Per platform", href: "/services#quick-commerce" },
      { slug: "global", name: "Global selling", short: "Reach buyers abroad through Etsy, eBay and Amazon Global.", charge: "Per platform", href: "/services#global" },
      {
        slug: "business-registration",
        name: "GST, trademark, FSSAI and IEC",
        short: "The registrations you need before a marketplace will approve you.",
        charge: "Per registration",
        href: page("business-registration"),
        detail: {
          title: "Get the registrations you need to sell",
          intro: "GST, trademark, FSSAI, IEC and Udyam (MSME) applications, prepared and filed for you.",
          problem:
            "Applications are often held up by small things: an address proof that does not match, the wrong business type, or a brand name someone else already owns. We check those before filing.",
          includes: [
            "GST registration, needed by most online sellers",
            "Trademark search and application, also used for Amazon Brand Registry",
            "FSSAI registration or licence for food products",
            "IEC (Import Export Code) for selling or buying abroad",
            "Udyam registration for small businesses",
            "Replies to questions from the department while the application is open",
          ],
          need: [
            "PAN and Aadhaar of the owner or partners",
            "Address proof for the business: electricity bill, rent agreement or owner's consent",
            "Bank account proof",
            "Your brand name and logo, for a trademark",
          ],
          steps: [
            { title: "We tell you what you need", desc: "Based on what you sell and where. You may not need all of them." },
            { title: "You send documents", desc: "We check that names and addresses match before anything is filed." },
            { title: "You approve, we file", desc: "You see the application and the government fee first." },
            { title: "We follow it through", desc: "You get updates until there is a decision." },
          ],
          sheet: {
            title: "Which registration, and why",
            columns: ["Registration", "You need it if", "Used for"],
            rows: [
              ["GST", "You sell taxable goods online", "Seller accounts, tax invoices"],
              ["Trademark", "You sell under your own brand", "Brand Registry, stopping copies"],
              ["FSSAI", "You sell food, drinks or supplements", "Food category approval"],
              ["IEC", "You import or export", "Etsy, eBay, Amazon Global"],
              ["Udyam", "You run a micro, small or medium business", "MSME benefits and schemes"],
            ],
          },
          chargeNote: "One fee per registration. Government fees are shown separately, and you see both before we file.",
          faqs: [
            { q: "Can you guarantee approval?", a: "No. The government department decides. We make sure the application is complete and correct." },
            { q: "Do you also handle BIS and EPR?", a: "Yes. Those depend on your exact products, so they have their own page: Product compliance." },
          ],
          related: ["compliance", "gst-filing", "global"],
        },
      },
      { slug: "compliance", name: "Product compliance", short: "Check if your products need BIS, EPR, FSSAI or label changes.", charge: "Per application", href: "/services/compliance" },
    ],
  },
  {
    id: "grow",
    title: "Sell more",
    intro: "Better listings, more buyers, fewer returns.",
    services: [
      {
        slug: "product-photography",
        name: "Product photos and video",
        short: "Photo shoots, model shots, infographics and short videos made to marketplace rules.",
        charge: "Per product",
        href: page("product-photography"),
        detail: {
          title: "Photos that show buyers what they will get",
          intro: "White-background photos, model shots, infographics and short videos, sized for each marketplace.",
          problem:
            "Online, the photo does the job of a shop assistant. If it does not show the size, the texture and what is in the box, buyers scroll past, or they buy and send it back.",
          includes: [
            "White-background main photo that meets marketplace rules",
            "Close-ups of material, finish and labels",
            "Model or in-use shots, where they help",
            "Infographics: size in cm, what is in the box, how to use it",
            "Short product videos for listings, Reels and Shorts",
            "Files named and sized for each marketplace",
          ],
          need: [
            "One clean, unused sample of each product and colour",
            "The packaging and everything that comes in the box",
            "Correct measurements and materials",
            "Photos or brands whose style you like",
          ],
          steps: [
            { title: "Agree the shot list", desc: "You approve every shot before we start." },
            { title: "Send samples", desc: "By courier, or we plan a visit for large items." },
            { title: "Shoot and edit", desc: "Colours are matched to the real product, not made brighter." },
            { title: "Review and upload", desc: "You check the photos, then we can add them to your listings." },
          ],
          sheet: {
            title: "Shot list: steel lunch box, 3 compartments",
            columns: ["#", "Shot", "What it answers"],
            rows: [
              ["1", "Front, white background", "What is it?"],
              ["2", "Open, food inside", "How much does it hold?"],
              ["3", "Beside a hand and a ruler, in cm", "How big is it?"],
              ["4", "Close-up of lid and seal", "Will it leak?"],
              ["5", "Everything in the box", "What do I get?"],
              ["6", "20-second video: open, fill, close", "Is it easy to use?"],
            ],
          },
          chargeNote: "Priced per product, based on the number of shots, models and videos. You approve the quote with the shot list.",
          faqs: [
            { q: "Do you use AI images?", a: "Only for backgrounds or drafts, and only if you agree. The product itself is always photographed, so buyers get what they see." },
            { q: "Do I get the original files?", a: "Yes. The final edited photos and videos are yours to use anywhere." },
          ],
          related: ["return-reduction", "account-audit", "digital-marketing"],
        },
      },
      {
        slug: "return-reduction",
        name: "Return reduction",
        short: "Find out why items come back, then fix size charts, photos and packaging.",
        charge: "Monthly add-on",
        href: page("return-reduction"),
        detail: {
          title: "Find out why products come back, and fix it",
          intro: "We read your return reasons and reviews every month, then change what is causing them.",
          problem:
            "A return can cost you shipping both ways, the packaging, and sometimes the product. Many returns start with the listing: the wrong size chart, a colour that looks different, or a weak box.",
          includes: [
            "Return reasons sorted by product, size and region",
            "Reviews sorted by what buyers complain about",
            "Size charts rebuilt in cm from real measurements",
            "Photos and descriptions corrected where they mislead",
            "Packaging changes for products that arrive damaged",
            "A monthly comparison: returns before and after each change",
          ],
          need: [
            "Return reports from your seller accounts",
            "A sample of the products returned most",
            "Someone who can approve listing and packaging changes",
          ],
          steps: [
            { title: "Measure", desc: "We work out your return rate and cost for each product." },
            { title: "Find the cause", desc: "We compare return reasons with reviews, photos and the product itself." },
            { title: "Fix the worst first", desc: "We start with the few products behind most of the cost." },
            { title: "Check it worked", desc: "Next month's numbers show what to keep and what to change again." },
          ],
          sheet: {
            title: "Returns by cause: cotton kurta, last 30 days",
            columns: ["Reason", "Returns", "Likely cause", "Fix"],
            rows: [
              ["Too small", "38", "Chart shows body size, not garment size", "New chart in cm"],
              ["Colour different", "17", "Photo edited too bright", "Reshoot in daylight"],
              ["Damaged", "6", "Thin courier bag", "Thicker bag"],
              ["Changed mind", "9", "Not in our control", "None"],
            ],
            total: "70 returns, 61 with a cause we can work on",
            flag: [0, 1],
          },
          chargeNote: "A monthly add-on to account management, or on its own. The price depends on how many products we track.",
          faqs: [
            { q: "Can you stop returns completely?", a: "No. Some buyers change their mind, and some orders are refused at the door. We work on the causes that can be fixed." },
            { q: "Can I see what my reviews say first?", a: "Yes. Ask us for a review insights report during the pilot. It sorts your own reviews into complaints and praise." },
          ],
          related: ["product-photography", "claims-recovery", "account-audit"],
        },
      },
      {
        slug: "digital-marketing",
        name: "Digital marketing and SEO",
        short: "Search, social and paid ads that bring buyers to your store or listings.",
        charge: "Monthly",
        href: page("digital-marketing"),
        detail: {
          title: "Bring more of the right buyers to your products",
          intro: "Search, social media and paid ads for your website and your marketplace listings.",
          problem:
            "Clicks are easy to buy. What matters is whether the money you spend on ads comes back as profit, after fees and returns. We plan and report on that.",
          includes: [
            "Google search work: page titles, content, speed and technical fixes",
            "Google, Instagram and Facebook ads",
            "Marketplace ads on Amazon, Flipkart and Meesho",
            "Social media posts and a monthly content plan",
            "Tracking that shows which ad led to which order",
            "A monthly report with spend, sales and what changes next",
          ],
          need: [
            "Access to your ad accounts and website analytics",
            "Your profit margin on main products, so ads stay profitable",
            "A monthly ad budget, paid directly to the ad platform",
          ],
          steps: [
            { title: "Set the limit", desc: "We work out the most you can spend to win an order and still make money." },
            { title: "Fix the basics", desc: "Listings, pages and tracking come first. Ads cannot rescue a weak page." },
            { title: "Start small", desc: "We test a few audiences and searches before raising the budget." },
            { title: "Move money to what works", desc: "Ads are reviewed every week and reported every month." },
          ],
          sheet: {
            title: "Ad report: one month",
            columns: ["Campaign", "Spent", "Sales", "Decision"],
            rows: [
              ["Search: steel lunch box", "₹8,200", "₹49,600", "Raise budget"],
              ["Instagram: office lunch video", "₹5,000", "₹18,900", "Keep testing"],
              ["Search: tiffin box price", "₹3,400", "₹2,100", "Stop"],
            ],
            total: "₹16,600 spent, ₹70,600 in sales",
            flag: [2],
          },
          chargeNote: "A monthly fee for our work. The ad budget is separate and goes directly from you to the platform.",
          faqs: [
            { q: "How soon will I see results?", a: "Ads can show results within weeks. Search rankings usually take months. We do not promise a position on Google, and nobody honestly can." },
            { q: "Who owns the ad accounts?", a: "You do. If you stop working with us, the accounts and their history stay with you." },
          ],
          related: ["website-d2c", "product-photography", "whatsapp-store"],
        },
      },
      {
        slug: "website-d2c",
        name: "Website and D2C setup",
        short: "Your own online store, with payments, shipping and tracking connected.",
        charge: "Per project",
        href: page("website-d2c"),
        detail: {
          title: "Your own store, where the customer is yours",
          intro: "We design and build your website, then connect payments, shipping and order tracking.",
          problem:
            "On a marketplace, you pay a fee on every order and learn little about the buyer. Your own store takes more work to bring people to, but the customer list and the margin are yours.",
          includes: [
            "Design and build, tested first on phones",
            "Product pages with photos, sizes, reviews and stock",
            "UPI, card and cash on delivery through a payment gateway",
            "Courier connection, with labels and tracking messages",
            "Policy pages, invoices and basic search setup",
            "Training so your team can add products and handle orders",
          ],
          need: [
            "Your brand name, logo and domain, or we help you get them",
            "Product list with prices, photos and stock",
            "Business documents for the payment gateway",
            "Your return and shipping rules",
          ],
          steps: [
            { title: "Plan the store", desc: "Pages, products, payments and couriers, agreed in writing." },
            { title: "Approve the design", desc: "You see the main pages on a phone before we build the rest." },
            { title: "Build and test", desc: "We place real test orders, including a refund and a return." },
            { title: "Go live", desc: "We watch the first orders with you and fix what comes up." },
          ],
          sheet: {
            title: "Launch checklist",
            columns: ["Check", "How we test it", "Status"],
            rows: [
              ["UPI and card payment", "Real ₹1 order on two phones", "Done"],
              ["Cash on delivery limit", "Order above and below the limit", "Done"],
              ["Refund", "Cancel a paid order", "Done"],
              ["Courier label", "Print and scan a test label", "To do"],
              ["Page speed", "Load on a slow mobile connection", "To do"],
            ],
          },
          chargeNote: "One quote for the project. Domain, hosting, gateway and courier charges are listed separately, because you pay those companies directly.",
          faqs: [
            { q: "Should I leave marketplaces?", a: "Usually not. Many brands keep both: marketplaces for new buyers, their own store for repeat orders." },
            { q: "Will I be able to change things myself?", a: "Yes. Products, prices, photos and offers can be changed by your team, and we show you how." },
          ],
          related: ["digital-marketing", "whatsapp-store", "business-registration"],
        },
      },
      {
        slug: "whatsapp-store",
        name: "WhatsApp store",
        short: "A catalogue, order updates and repeat-buyer messages on WhatsApp.",
        charge: "Setup + monthly",
        href: page("whatsapp-store"),
        detail: {
          title: "Let customers browse, ask and reorder on WhatsApp",
          intro: "We set up your catalogue, replies and order updates, then help you bring buyers back.",
          problem:
            "Your customers already message you there. Without a catalogue and saved replies, every order means typing the same prices, photos and tracking numbers again.",
          includes: [
            "WhatsApp Business profile and product catalogue",
            "Saved replies for price, size, delivery and returns",
            "Order, dispatch and delivery updates",
            "Reorder reminders and offers for buyers who agreed to get them",
            "Labels so your team can see new, paid and pending orders",
            "A monthly count of messages, orders and opt-outs",
          ],
          need: [
            "A phone number to use for the business",
            "Product photos, prices and stock",
            "A customer list, only of people who agreed to messages",
          ],
          steps: [
            { title: "Set up the profile", desc: "Name, hours, address, catalogue and payment details." },
            { title: "Write the replies", desc: "In Hindi, English or both, in the way you talk to customers." },
            { title: "Connect orders", desc: "Automatic updates need WhatsApp's paid business service. We tell you if it is worth it." },
            { title: "Bring buyers back", desc: "Few messages, sent at the right time, with an easy way to stop them." },
          ],
          sheet: {
            title: "Messages one customer gets",
            columns: ["When", "Message"],
            rows: [
              ["Order placed", "Thank you, Priya. Your order for 2 lunch boxes is confirmed. Total ₹1,198."],
              ["Dispatched", "Your parcel is on its way. Track it here: [link]"],
              ["2 days after delivery", "Did everything arrive safely? Reply here if anything is wrong."],
              ["60 days later", "Need another one? Reply YES to reorder, or STOP to end these messages."],
            ],
          },
          chargeNote: "A one-time setup fee, then a monthly fee. If you use automatic messages, WhatsApp's own charges are extra and shown separately.",
          faqs: [
            { q: "Can you message everyone who ever bought from me?", a: "Only people who agreed to it. Messaging others can get your number blocked, and marketplaces do not allow you to use their buyers' details for marketing." },
            { q: "Do I need the paid WhatsApp service?", a: "Not to begin with. The free Business app is enough for many small sellers." },
          ],
          related: ["website-d2c", "digital-marketing", "seller-training"],
        },
      },
    ],
  },
  {
    id: "protect",
    title: "Protect your money",
    intro: "Make sure every order is paid, and paid correctly.",
    services: [
      {
        slug: "payment-reconciliation",
        name: "Payment reconciliation",
        short: "We match every payout to its orders and find wrong fees and missing payments.",
        charge: "Monthly",
        href: page("payment-reconciliation"),
        detail: {
          title: "Know that every order was paid correctly",
          intro: "Each month we match marketplace payouts to your orders, one by one, and list what does not add up.",
          problem:
            "A payout is one amount covering hundreds of orders, less commission, shipping, tax, ads and returns. If one order is missing or charged at the wrong rate, the total still looks normal.",
          includes: [
            "Every order matched to its payment, across all your marketplaces",
            "Orders delivered but not paid",
            "Commission, weight and shipping charged above the rate card",
            "Refunds taken where the product never came back",
            "Tax collected (TCS and TDS) listed for your accountant",
            "One monthly summary, with the full order list behind it",
          ],
          need: [
            "Order, payment and return reports, or view access to download them",
            "Your product list with weights and sizes",
            "Your current rate card, if you have a special one",
          ],
          steps: [
            { title: "Collect the reports", desc: "Orders, settlements, returns and fees for the month." },
            { title: "Match each order", desc: "What you should have been paid, against what arrived." },
            { title: "Check the differences", desc: "A person reviews each one, because some have a good reason." },
            { title: "Send the summary", desc: "You see the amount, the proof and the last date to raise it." },
          ],
          sheet: {
            title: "Orders that do not add up",
            columns: ["Order", "Should be", "Paid", "Difference", "Why"],
            rows: [
              ["…4471", "₹612", "₹0", "₹612", "Delivered, not paid"],
              ["…4488", "₹540", "₹463", "₹77", "Charged as 1 kg, weighs 480 g"],
              ["…4502", "₹705", "₹705", "₹0", "Matches"],
              ["…4519", "₹0", "−₹389", "₹389", "Refunded, item not returned"],
            ],
            total: "₹1,078 to raise with the marketplace",
            flag: [0, 1, 3],
          },
          chargeNote: "A monthly fee based on your number of orders and marketplaces.",
          faqs: [
            { q: "Will you also get the money back?", a: "That is our claims recovery service. You can use our list to raise claims yourself, or ask us to do it." },
            { q: "Can you check past months?", a: "Yes, if the reports are still available. Claims have time limits that differ by marketplace, so older amounts may not be recoverable." },
          ],
          related: ["claims-recovery", "gst-filing", "account-audit"],
        },
      },
      {
        slug: "claims-recovery",
        name: "Claims recovery",
        short: "We file claims for lost, damaged or wrongly returned items.",
        charge: "% of money recovered",
        href: page("claims-recovery"),
        detail: {
          title: "Claim back money for lost and damaged stock",
          intro: "We find claims you can make, prepare the proof, file them and follow up until they are closed.",
          problem:
            "Parcels get lost, stock is damaged in warehouses, and some returns come back empty or with a different product. Marketplaces have a claims process, but each one has its own proof and deadline.",
          includes: [
            "Lost and damaged parcels and warehouse stock",
            "Returns that never arrived, came back empty or were swapped",
            "Weight and fee disputes",
            "Photos, invoices and tracking put together for each claim",
            "Follow-up, and a second try when a claim is wrongly rejected",
            "A log showing the status of every claim",
          ],
          need: [
            "User access that allows support cases",
            "Purchase invoices for the products claimed",
            "Packing and return-opening videos, if you record them",
          ],
          steps: [
            { title: "Find claims", desc: "We go through orders, returns and stock reports." },
            { title: "Gather proof", desc: "We tell you exactly what is missing, for example one photo or invoice." },
            { title: "File and follow up", desc: "Each claim goes through the marketplace's own process." },
            { title: "You get paid", desc: "The marketplace pays you directly. We invoice our share after that." },
          ],
          sheet: {
            title: "Claims log",
            columns: ["Claim", "Amount", "Proof", "Status"],
            rows: [
              ["Parcel lost in transit", "₹899", "Tracking, invoice", "Paid"],
              ["Return came back empty", "₹1,450", "Opening video", "Filed"],
              ["3 units damaged in warehouse", "₹2,100", "Stock report, invoice", "Filed"],
              ["Wrong product returned", "₹640", "Photo missing", "Waiting for you"],
            ],
            total: "₹899 recovered, ₹3,550 being reviewed",
            flag: [3],
          },
          chargeNote: "A percentage of money actually recovered, agreed in writing before we start. If nothing is recovered, you pay nothing.",
          faqs: [
            { q: "Do you guarantee a refund?", a: "No. The marketplace decides. We only file claims that are true and can be proved, because false claims put your account at risk." },
            { q: "How do I improve my chances?", a: "Record a short video when you pack costly items and when you open returns. It is often the proof that settles a claim." },
          ],
          related: ["payment-reconciliation", "return-reduction", "account-reinstatement"],
        },
      },
      {
        slug: "gst-filing",
        name: "GST filing for sellers",
        short: "Monthly returns and marketplace tax credits, filed by our CA partner.",
        charge: "Monthly",
        href: page("gst-filing"),
        detail: {
          title: "GST returns that match your marketplace sales",
          intro: "We prepare your sales data from every marketplace. A chartered accountant (CA) partner reviews it and files your returns.",
          problem:
            "Marketplaces report your sales to the GST department. If your return shows a different figure, you can get a notice. You can also miss credit for tax the marketplace already collected.",
          includes: [
            "Sales, returns and credit notes combined from all marketplaces",
            "GSTR-1 and GSTR-3B prepared and filed",
            "Credit for tax collected by marketplaces (TCS)",
            "Purchase credit checked against GSTR-2B",
            "Reminders before each due date",
            "Help with replies to routine GST notices, through the CA",
          ],
          need: [
            "GST number and portal access, given to the CA",
            "Marketplace tax reports, or access to download them",
            "Purchase and expense invoices for the month",
          ],
          steps: [
            { title: "Collect", desc: "We pull marketplace tax reports and ask for your purchase bills." },
            { title: "Match", desc: "Marketplace figures, your books and the GST portal are compared." },
            { title: "Approve", desc: "You see the tax due and credit used before anything is filed." },
            { title: "File", desc: "The CA files the return and you get the acknowledgement." },
          ],
          sheet: {
            title: "Monthly summary for approval",
            columns: ["Item", "Amount"],
            rows: [
              ["Taxable sales, 3 marketplaces", "₹4,82,000"],
              ["Less: returns and cancellations", "₹61,500"],
              ["GST on sales at 18%", "₹75,690"],
              ["Less: purchase credit", "₹52,300"],
              ["Less: tax already collected by marketplaces", "₹2,103"],
            ],
            total: "₹21,287 to pay",
          },
          chargeNote: "A monthly fee based on your number of marketplaces and invoices. Late fees or tax owed to the government are separate.",
          faqs: [
            { q: "Who is responsible for the filing?", a: "Our CA partner reviews and files it. You approve the figures first, and you remain the taxpayer." },
            { q: "Can you file returns I missed?", a: "Yes. We first tell you what is pending and the late fees, then file in order." },
          ],
          related: ["payment-reconciliation", "business-registration", "seller-training"],
        },
      },
      {
        slug: "account-reinstatement",
        name: "Account reinstatement",
        short: "Appeals for suspended accounts and blocked listings.",
        charge: "Per case",
        href: page("account-reinstatement"),
        detail: {
          title: "Account suspended or listing blocked? Start here",
          intro: "We find the real reason, fix it with you, and write an appeal backed by proof.",
          problem:
            "Many appeals fail because they are sent quickly and say only that it will not happen again. Marketplaces want to know what went wrong, what you have fixed, and what stops it from happening again.",
          includes: [
            "Reading the notice and your account history to find the cause",
            "A list of documents needed, such as invoices or brand authorisation",
            "An appeal with the cause, the fix and how you will prevent it",
            "Follow-up questions from the marketplace answered",
            "Blocked listings corrected and sent for review",
            "A prevention checklist once it is resolved",
          ],
          need: [
            "The full notice, and any appeals already sent",
            "Supplier invoices for the products involved",
            "The honest story, even if a mistake was made",
          ],
          steps: [
            { title: "Stop and send us the notice", desc: "Do not open a new account or send repeated appeals. Both can make it harder." },
            { title: "We review the case", desc: "We tell you honestly whether it is worth appealing." },
            { title: "Fix, then appeal", desc: "The problem is corrected first, so the appeal is true." },
            { title: "Follow up", desc: "We answer questions and escalate through official routes." },
          ],
          sheet: {
            title: "Appeal plan: late dispatch suspension",
            columns: ["Part", "What it says", "Proof"],
            rows: [
              ["Cause", "Orders doubled during a sale and 41 went out late", "Dispatch report"],
              ["Fixed", "All late orders delivered or refunded", "Tracking list"],
              ["Prevention", "Daily order limit and a second packer on sale days", "Staff rota, settings"],
            ],
          },
          chargeNote: "A fixed fee per case, agreed after we review the notice. We say so if we think an appeal is unlikely to work.",
          faqs: [
            { q: "Can you guarantee my account comes back?", a: "No, and be careful of anyone who does. The marketplace decides. We give you the strongest honest appeal." },
            { q: "Can I just open a new account?", a: "Marketplaces usually link and suspend new accounts opened to avoid a suspension. Resolve the first one." },
          ],
          related: ["account-audit", "claims-recovery", "compliance"],
        },
      },
    ],
  },
  {
    id: "team",
    title: "Run it with your team",
    intro: "Hand it over to us, or learn to do it yourself.",
    services: [
      { slug: "account-management", name: "Monthly account management", short: "Listings, orders, ads and reports handled by one account manager.", charge: "Monthly plans", href: "/pricing" },
      {
        slug: "seller-training",
        name: "Seller training",
        short: "Practical classes that teach you or your staff to run the account.",
        charge: "Per batch",
        href: page("seller-training"),
        detail: {
          title: "Learn to run your seller account yourself",
          intro: "Practical training for owners and staff, using your own account and products.",
          problem:
            "If one person knows how everything works, the business stops when they are away. Training gives your team the same way of listing, dispatching and checking payments.",
          includes: [
            "Listing products correctly, with good titles and photos",
            "Orders, packing, labels and returns",
            "Reading a payment report and spotting wrong fees",
            "Running simple ads without overspending",
            "Account health: what causes warnings and how to avoid them",
            "Checklists and recordings to keep",
          ],
          need: [
            "A laptop and internet for each learner",
            "A working seller account, or we help you open one",
            "The jobs your staff do now, so we can focus on them",
          ],
          steps: [
            { title: "Choose the topics", desc: "We leave out what your team already knows." },
            { title: "Learn by doing", desc: "Each person completes real tasks in the session." },
            { title: "Practise", desc: "Your team does the work for a few days and notes questions." },
            { title: "Review", desc: "We check the work and go over what went wrong." },
          ],
          sheet: {
            title: "Example batch: 5 sessions, Hindi and English",
            columns: ["Session", "You will do this"],
            rows: [
              ["1. Listings", "Add 3 of your products from start to finish"],
              ["2. Orders and returns", "Process an order, print a label, receive a return"],
              ["3. Payments", "Match 10 orders to a payout"],
              ["4. Ads", "Set up one campaign with a daily limit"],
              ["5. Health check", "Fix the open warnings in your account"],
            ],
          },
          chargeNote: "One price per batch, not per person, up to an agreed group size. Online, or at your office if we can reach you.",
          faqs: [
            { q: "Is it suitable for beginners?", a: "Yes. Tell us if you are starting from zero, and we begin with registration and documents." },
            { q: "Do you give a certificate or job guarantee?", a: "No. This is practical training to run your own store." },
          ],
          related: ["account-audit", "payment-reconciliation", "website-d2c"],
        },
      },
    ],
  },
];

export const allServices = serviceGroups.flatMap((g) => g.services);
export const detailedServices = allServices.filter((s): s is Service & { detail: ServiceDetail } => !!s.detail);
export const getService = (slug: string) => allServices.find((s) => s.slug === slug);
