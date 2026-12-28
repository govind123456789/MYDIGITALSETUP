import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Swiggy Instamart Seller Onboarding",
  description:
    "Get your products onto Swiggy Instamart with seller onboarding and account management by My Digital Setups.",
  alternates: { canonical: "/services/swiggy" },
  openGraph: {
    title: "Swiggy Instamart Seller Onboarding | My Digital Setups",
    description:
      "Get your products onto Swiggy Instamart with seller onboarding and account management by My Digital Setups.",
    url: "/services/swiggy",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
