import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing Plans",
  description:
    "Transparent, all-inclusive pricing for marketplace account management, website development, and business registration services. Use our free P&L calculator to estimate your marketplace profit.",
  alternates: { canonical: "/pricing" },
  openGraph: {
    title: "Pricing Plans | My Digital Setups",
    description:
      "Transparent, all-inclusive pricing for marketplace account management, website development, and business registration services. Use our free P&L calculator to estimate your marketplace profit.",
    url: "/pricing",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
