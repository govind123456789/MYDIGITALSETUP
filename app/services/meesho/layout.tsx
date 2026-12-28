import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Meesho Seller Account Management & Auto Listing",
  description:
    "Meesho seller account management including AI-powered auto product listing, order management, and account optimization.",
  alternates: { canonical: "/services/meesho" },
  openGraph: {
    title: "Meesho Seller Account Management & Auto Listing | My Digital Setups",
    description:
      "Meesho seller account management including AI-powered auto product listing, order management, and account optimization.",
    url: "/services/meesho",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
