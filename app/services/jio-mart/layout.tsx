import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "JioMart Seller Onboarding & Account Management",
  description:
    "Get onboarded and manage your JioMart seller account with My Digital Setups.",
  alternates: { canonical: "/services/jio-mart" },
  openGraph: {
    title: "JioMart Seller Onboarding & Account Management | My Digital Setups",
    description:
      "Get onboarded and manage your JioMart seller account with My Digital Setups.",
    url: "/services/jio-mart",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
