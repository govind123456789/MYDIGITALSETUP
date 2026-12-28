import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pan-India E-Commerce Services",
  description:
    "My Digital Setups offers e-commerce account management, website development, and business registration services across India — remote onboarding with local support.",
  alternates: { canonical: "/pan-india" },
  openGraph: {
    title: "Pan-India E-Commerce Services | My Digital Setups",
    description:
      "My Digital Setups offers e-commerce account management, website development, and business registration services across India — remote onboarding with local support.",
    url: "/pan-india",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
