import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Amazon Global Selling Account Management",
  description:
    "Expand internationally with Amazon Global Selling account setup, listing optimization, and end-to-end account management by My Digital Setups.",
  alternates: { canonical: "/services/amazon-global" },
  openGraph: {
    title: "Amazon Global Selling Account Management | My Digital Setups",
    description:
      "Expand internationally with Amazon Global Selling account setup, listing optimization, and end-to-end account management by My Digital Setups.",
    url: "/services/amazon-global",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
