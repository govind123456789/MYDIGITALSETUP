import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blinkit Seller Onboarding & Quick-Commerce Management",
  description:
    "List your products on Blinkit and manage your quick-commerce account with My Digital Setups.",
  alternates: { canonical: "/services/blinkit" },
  openGraph: {
    title: "Blinkit Seller Onboarding & Quick-Commerce Management | My Digital Setups",
    description:
      "List your products on Blinkit and manage your quick-commerce account with My Digital Setups.",
    url: "/services/blinkit",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
