import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "eBay Global Selling Account Management",
  description:
    "Sell globally on eBay with account setup, listing, and management services from My Digital Setups.",
  alternates: { canonical: "/services/ebay-global" },
  openGraph: {
    title: "eBay Global Selling Account Management | My Digital Setups",
    description:
      "Sell globally on eBay with account setup, listing, and management services from My Digital Setups.",
    url: "/services/ebay-global",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
