import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Etsy Global Seller Account Management",
  description:
    "Launch and grow your Etsy shop internationally with account setup and management by My Digital Setups.",
  alternates: { canonical: "/services/etsy-global" },
  openGraph: {
    title: "Etsy Global Seller Account Management | My Digital Setups",
    description:
      "Launch and grow your Etsy shop internationally with account setup and management by My Digital Setups.",
    url: "/services/etsy-global",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
