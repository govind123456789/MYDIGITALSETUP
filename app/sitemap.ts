import { MetadataRoute } from "next";

const siteUrl = "https://mydigitalsetups.in";

const staticRoutes = [
  "",
  "/about",
  "/contact-us",
  "/pricing",
  "/health-score",
  "/pan-india",
  "/locations",
  "/services",
  "/services/amazon-global",
  "/services/amazon-india",
  "/services/bigbasket",
  "/services/blinkit",
  "/services/compliance",
  "/services/ebay-global",
  "/services/etsy-global",
  "/services/flipkart",
  "/services/jio-mart",
  "/services/meesho",
  "/services/myntra",
  "/services/nykaa",
  "/services/swiggy",
  "/services/zepto",
  "/privacy-policy",
  "/refund-and-return-policy",
  "/terms-condition",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return staticRoutes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route.startsWith("/services/") ? 0.8 : 0.6,
  }));
}
