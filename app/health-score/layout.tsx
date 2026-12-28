import type { Metadata } from "next";

const title = "Free Seller Health Score";
const description =
  "Answer 12 quick questions about your Amazon, Flipkart or Meesho store and get a free score out of 100 with your top 3 fixes.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/health-score" },
  openGraph: {
    title: `${title} | My Digital Setups`,
    description,
    url: "/health-score",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
