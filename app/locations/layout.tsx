import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Locations",
  description:
    "Visit My Digital Setups at our offices in Meerut, Uttar Pradesh and Falna, Rajasthan, or connect with us remotely from anywhere in India.",
  alternates: { canonical: "/locations" },
  openGraph: {
    title: "Our Locations | My Digital Setups",
    description:
      "Visit My Digital Setups at our offices in Meerut, Uttar Pradesh and Falna, Rajasthan, or connect with us remotely from anywhere in India.",
    url: "/locations",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
