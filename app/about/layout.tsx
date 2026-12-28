import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about My Digital Setups — an e-commerce enablement agency based in Meerut (UP) and Falna (Rajasthan), helping Indian sellers grow across Amazon, Flipkart, Meesho, Myntra and more.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Us | My Digital Setups",
    description:
      "Learn about My Digital Setups — an e-commerce enablement agency based in Meerut (UP) and Falna (Rajasthan), helping Indian sellers grow across Amazon, Flipkart, Meesho, Myntra and more.",
    url: "/about",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
