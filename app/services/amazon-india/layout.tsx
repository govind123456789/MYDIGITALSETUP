import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Amazon India Seller Account Management",
  description:
    "Complete Amazon India seller account management — listing optimization, advertising, order management and account health monitoring.",
  alternates: { canonical: "/services/amazon-india" },
  openGraph: {
    title: "Amazon India Seller Account Management | My Digital Setups",
    description:
      "Complete Amazon India seller account management — listing optimization, advertising, order management and account health monitoring.",
    url: "/services/amazon-india",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
