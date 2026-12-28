import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with My Digital Setups for Amazon, Flipkart, Meesho account management, website development, GST registration and more. Offices in Meerut (UP) and Falna (Rajasthan).",
  alternates: { canonical: "/contact-us" },
  openGraph: {
    title: "Contact Us | My Digital Setups",
    description:
      "Get in touch with My Digital Setups for Amazon, Flipkart, Meesho account management, website development, GST registration and more. Offices in Meerut (UP) and Falna (Rajasthan).",
    url: "/contact-us",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
