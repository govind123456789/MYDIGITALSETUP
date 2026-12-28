import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Myntra Seller Account Management",
  description:
    "Myntra seller account management for fashion brands — listing, cataloging, and order management by My Digital Setups.",
  alternates: { canonical: "/services/myntra" },
  openGraph: {
    title: "Myntra Seller Account Management | My Digital Setups",
    description:
      "Myntra seller account management for fashion brands — listing, cataloging, and order management by My Digital Setups.",
    url: "/services/myntra",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
