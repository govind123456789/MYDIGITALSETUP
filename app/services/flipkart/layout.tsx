import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Flipkart Seller Account Management",
  description:
    "Complete Flipkart seller account management — listing, advertising, and order management services by My Digital Setups.",
  alternates: { canonical: "/services/flipkart" },
  openGraph: {
    title: "Flipkart Seller Account Management | My Digital Setups",
    description:
      "Complete Flipkart seller account management — listing, advertising, and order management services by My Digital Setups.",
    url: "/services/flipkart",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
