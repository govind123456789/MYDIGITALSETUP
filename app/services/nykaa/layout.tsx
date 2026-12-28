import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nykaa Seller Account Management",
  description:
    "Nykaa seller account management for beauty and personal care brands — listing, cataloging, and order management.",
  alternates: { canonical: "/services/nykaa" },
  openGraph: {
    title: "Nykaa Seller Account Management | My Digital Setups",
    description:
      "Nykaa seller account management for beauty and personal care brands — listing, cataloging, and order management.",
    url: "/services/nykaa",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
