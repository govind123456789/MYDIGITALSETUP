import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "BigBasket Seller Onboarding & Account Management",
  description:
    "Get your products listed and selling on BigBasket with My Digital Setups' seller onboarding and account management service.",
  alternates: { canonical: "/services/bigbasket" },
  openGraph: {
    title: "BigBasket Seller Onboarding & Account Management | My Digital Setups",
    description:
      "Get your products listed and selling on BigBasket with My Digital Setups' seller onboarding and account management service.",
    url: "/services/bigbasket",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
