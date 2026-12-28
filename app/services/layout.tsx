import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Explore all e-commerce services by My Digital Setups: Amazon, Flipkart, Meesho, Myntra, Nykaa account management, quick-commerce onboarding (Blinkit, Zepto, Swiggy Instamart, Big Basket), website development, SEO/SMO and business registrations.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Our Services | My Digital Setups",
    description:
      "Explore all e-commerce services by My Digital Setups: Amazon, Flipkart, Meesho, Myntra, Nykaa account management, quick-commerce onboarding (Blinkit, Zepto, Swiggy Instamart, Big Basket), website development, SEO/SMO and business registrations.",
    url: "/services",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
