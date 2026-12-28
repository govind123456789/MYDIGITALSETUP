import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Zepto Quick-Commerce Seller Onboarding",
  description:
    "List your products on Zepto and manage your quick-commerce seller account with My Digital Setups.",
  alternates: { canonical: "/services/zepto" },
  openGraph: {
    title: "Zepto Quick-Commerce Seller Onboarding | My Digital Setups",
    description:
      "List your products on Zepto and manage your quick-commerce seller account with My Digital Setups.",
    url: "/services/zepto",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
