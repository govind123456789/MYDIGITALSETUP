import Link from "next/link";
import ClosingPanel from "@/components/page/ClosingPanel";
import Offices from "@/components/page/Offices";
import PageHero from "@/components/page/PageHero";
import Questions from "@/components/page/Questions";
import { h2, primary, secondary, section, tile } from "@/components/page/styles";

const regions = [
  {
    title: "Western Uttar Pradesh",
    desc: "Meerut office on Baghpat Road — local sellers and MSMEs across western UP trust us for marketplace launch and compliance.",
    areas: [
      { city: "Meerut", tags: ["Shyam Plaza Baghpat Road", "Abhay Khand", "Shastri Nagar", "Begum Bridge", "Delhi Road Meerut", "Modipuram", "Partapur"] },
      { city: "Modinagar", tags: ["Modinagar Industrial Area", "Modinagar Town", "NH-58 Modinagar"] },
      { city: "Baghpat", tags: ["Baghpat Town", "Baraut", "Khekra"] },
      { city: "Muzaffarnagar", tags: ["Muzaffarnagar City", "Civil Lines Muzaffarnagar"] },
      { city: "Bulandshahr", tags: ["Bulandshahr City", "Khurja"] },
    ],
  },
  {
    title: "Rajasthan",
    desc: "Rajasthan office in Vijay Nagar, Falna (Pali) — ecommerce and compliance support for sellers across Marwar and pan-Rajasthan.",
    areas: [
      { city: "Pali", tags: ["Falna", "Vijay Nagar Falna", "Pali City", "Sumerpur", "Rani"] },
      { city: "Jodhpur", tags: ["Jodhpur City", "Paota", "Sardarpura", "Basni"] },
      { city: "Udaipur", tags: ["Udaipur City", "Hiran Magri", "Fatehpura"] },
      { city: "Jaipur", tags: ["Malviya Nagar", "Vaishali Nagar", "Mansarovar", "C-Scheme", "Tonk Road"] },
      { city: "Ajmer", tags: ["Ajmer City", "Pushkar Road"] },
    ],
  },
  {
    title: "Delhi NCR",
    desc: "Remote-first coordination for Delhi NCR sellers — ecommerce, quick commerce, digital marketing, and business compliance.",
    areas: [
      { city: "Delhi", tags: ["New Delhi", "Connaught Place", "Karol Bagh", "Dwarka", "Rohini", "Laxmi Nagar"] },
      { city: "Noida", tags: ["Sector 62", "Sector 18", "Sector 137", "Noida Extension"] },
      { city: "Greater Noida", tags: ["Surajpur", "Alpha 1", "Knowledge Park"] },
      { city: "Gurugram", tags: ["DLF Phase 1", "Sohna Road", "Udyog Vihar", "Cyber City"] },
      { city: "Ghaziabad", tags: ["Indirapuram", "Vaishali", "Kaushambi"] },
      { city: "Faridabad", tags: ["Sector 15 Faridabad", "NIT Faridabad", "Old Faridabad"] },
    ],
  },
  {
    title: "Rest of Uttar Pradesh",
    desc: "Pan-UP coverage for ecommerce sellers, D2C brands, and MSMEs beyond western UP.",
    areas: [
      { city: "Lucknow", tags: ["Gomti Nagar", "Hazratganj", "Alambagh", "Indira Nagar Lucknow"] },
      { city: "Kanpur", tags: ["Swaroop Nagar", "Kakadeo", "Civil Lines Kanpur"] },
      { city: "Agra", tags: ["Sadar Bazaar Agra", "Dayal Bagh"] },
      { city: "Varanasi", tags: ["Sigra", "Lanka Varanasi"] },
      { city: "Prayagraj", tags: ["Civil Lines Prayagraj", "George Town"] },
    ],
  },
  {
    title: "Haryana",
    desc: "Remote onboarding and growth support for sellers and MSMEs across Haryana.",
    areas: [
      { city: "Panipat", tags: ["Panipat City", "Model Town Panipat"] },
      { city: "Karnal", tags: ["Karnal City", "Sector 13 Karnal"] },
      { city: "Rohtak", tags: ["Rohtak City", "Model Town Rohtak"] },
    ],
  },
  {
    title: "Bihar",
    desc: "Remote business growth support for Bihar — Amazon, Flipkart, digital marketing, and GST compliance via WhatsApp, calls, and monthly reports.",
    areas: [
      { city: "Patna", tags: ["Boring Road", "Bailey Road", "Kankarbagh", "Patliputra"] },
      { city: "Gaya", tags: ["Gaya City", "Bodh Gaya"] },
      { city: "Muzaffarpur", tags: ["Muzaffarpur City"] },
      { city: "Bhagalpur", tags: ["Bhagalpur City"] },
    ],
  },
];

const faqs = [
  {
    q: "How do I make my business online from anywhere in India?",
    a: "Book a free strategy call — our team reviews your catalogue and category remotely, then sets up onboarding across the right marketplaces regardless of your city.",
  },
  {
    q: "Do you serve businesses outside Meerut and Rajasthan?",
    a: "Yes, we support sellers pan-India through remote coordination via calls, WhatsApp, email, and a dedicated account manager, backed by our two physical offices.",
  },
  {
    q: "How much does Pan-India onboarding cost?",
    a: "Pricing depends on the platforms and scope of work — check our Pricing page or book a free call for a plan tailored to your business.",
  },
  {
    q: "What platforms are covered under the Pan-India service?",
    a: "Amazon, Flipkart, Meesho, Myntra, and quick commerce platforms including Blinkit, Zepto, Swiggy Instamart, and Big Basket.",
  },
  {
    q: "How fast can a new seller get onboarded remotely?",
    a: "Once documents and catalogue are ready, most marketplace onboarding is completed within a few working days.",
  },
  {
    q: "Do you support GST and compliance work remotely?",
    a: "Yes, our compliance support — GST-aligned marketplace registration and reporting — is handled remotely for sellers across India.",
  },
  {
    q: "Is there a dedicated account manager for remote clients?",
    a: "Every client, regardless of location, gets a dedicated account manager and transparent monthly reporting.",
  },
  {
    q: "How do I get started?",
    a: "Call, WhatsApp, or fill the contact form — our team will get back to you within 24 hours to plan the next steps.",
  },
];

export default function PanIndiaPage() {
  return (
    <>
      <PageHero
        title="Take your business online from anywhere in India"
        intro="Marketplace growth, quick commerce onboarding, digital marketing and compliance for sellers in every state and major business hub."
      >
        <Link href="/contact-us" className={primary}>
          Free local consultation
        </Link>
        <a href="tel:+919828160900" className={secondary}>
          Call +91 98281 60900
        </a>
      </PageHero>

      <section className={section}>
        <div className="max-w-6xl mx-auto">
          <h2 className={`${h2} max-w-3xl`}>One team, wherever you do business</h2>
          <p className="mt-5 text-lg text-muted max-w-2xl">
            We work by call, WhatsApp and email, backed by our teams in Meerut and Rajasthan.
          </p>
          <div className="mt-16 md:mt-20 space-y-16 md:space-y-20">
            {regions.map((r) => (
              <section key={r.title} className="grid lg:grid-cols-[1fr_3fr] gap-x-10 gap-y-6">
                <div>
                  <h3 className="font-display text-2xl font-semibold leading-tight">{r.title}</h3>
                  <p className="mt-2 text-muted">{r.desc}</p>
                </div>
                <ul className="grid sm:grid-cols-2 gap-4">
                  {r.areas.map((a) => (
                    <li key={a.city} className={`${tile} p-6 sm:last:odd:col-span-2`}>
                      <h4 className="font-display text-xl font-semibold">{a.city}</h4>
                      <p className="mt-2 text-muted">{a.tags.join(", ")}</p>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </section>

      <section className={`${section} bg-wash`}>
        <div className="max-w-6xl mx-auto">
          <h2 className={`${h2} mb-10 md:mb-14`}>Our offices</h2>
          <Offices />
          <p className="mt-10 text-muted max-w-3xl">
            My Digital Setups is a pan-India marketplace management and business growth agency. We help ecommerce sellers,
            D2C brands and MSMEs with Amazon, Flipkart, Meesho, Myntra, Blinkit, Zepto and GST compliance. Email{" "}
            <a href="mailto:info@mydigitalsetups.in" className="text-accent font-semibold hover:underline">
              info@mydigitalsetups.in
            </a>
            .
          </p>
        </div>
      </section>

      <Questions faqs={faqs} />

      <ClosingPanel
        title="Ready to grow, anywhere in India?"
        text="Book your free strategy call today. No obligation."
        button="Book a free call"
      />
    </>
  );
}
