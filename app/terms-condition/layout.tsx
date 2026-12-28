import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms and conditions for using My Digital Setups' website and services.",
  alternates: { canonical: "/terms-condition" },
  openGraph: {
    title: "Terms & Conditions | My Digital Setups",
    description:
      "Terms and conditions for using My Digital Setups' website and services.",
    url: "/terms-condition",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
