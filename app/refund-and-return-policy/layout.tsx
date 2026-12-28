import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Refund & Return Policy",
  description:
    "My Digital Setups' refund and return policy for our e-commerce enablement and digital services.",
  alternates: { canonical: "/refund-and-return-policy" },
  openGraph: {
    title: "Refund & Return Policy | My Digital Setups",
    description:
      "My Digital Setups' refund and return policy for our e-commerce enablement and digital services.",
    url: "/refund-and-return-policy",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
