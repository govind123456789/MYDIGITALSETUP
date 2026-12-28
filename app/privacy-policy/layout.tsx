import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Read My Digital Setups' privacy policy to understand how we collect, use, and protect your personal information.",
  alternates: { canonical: "/privacy-policy" },
  openGraph: {
    title: "Privacy Policy | My Digital Setups",
    description:
      "Read My Digital Setups' privacy policy to understand how we collect, use, and protect your personal information.",
    url: "/privacy-policy",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
