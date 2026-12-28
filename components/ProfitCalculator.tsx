"use client";

import { useState, useMemo, useEffect } from "react";
import { motion } from "framer-motion";
import { Calculator } from "lucide-react";

/* ============================================================
   MY DIGITAL SETUPS — Premium P&L Analytics Calculator
   Converted from custom HTML/CSS/JS widget into a React component.
   Presets = approx industry averages (referral %, shipping ₹,
   closing fee ₹, GST % on platform fees) per marketplace + category.
   ============================================================ */

type Preset = { referral: number; ship: number; closing: number; gst: number };
type PlatformKey = "meesho" | "flipkart" | "amazon";

const SW_PRESETS: Record<
  PlatformKey,
  { label: string; whatsapp: string; categories: Record<string, Preset> }
> = {
  meesho: {
    label: "Meesho",
    whatsapp: "919828160900",
    categories: {
      "Electronics": { referral: 5.1, ship: 50, closing: 25, gst: 18 },
      "Mobile & Accessories": { referral: 4.2, ship: 45, closing: 22, gst: 18 },
      "Computers & IT": { referral: 5.1, ship: 55, closing: 27, gst: 18 },
      "TV & Home Entertainment": { referral: 6.0, ship: 65, closing: 32, gst: 18 },
      "Home Appliances": { referral: 6.8, ship: 70, closing: 32, gst: 18 },
      "Kitchen Appliances": { referral: 7.6, ship: 55, closing: 27, gst: 18 },
      "Fashion": { referral: 10.2, ship: 38, closing: 17, gst: 18 },
      "Men's Clothing": { referral: 9.3, ship: 38, closing: 17, gst: 18 },
      "Women's Clothing": { referral: 10.2, ship: 38, closing: 17, gst: 18 },
      "Kids & Baby Clothing": { referral: 9.3, ship: 35, closing: 15, gst: 18 },
      "Footwear": { referral: 10.2, ship: 43, closing: 19, gst: 18 },
      "Watches": { referral: 8.5, ship: 35, closing: 17, gst: 18 },
      "Bags & Luggage": { referral: 9.3, ship: 43, closing: 19, gst: 18 },
      "Jewellery": { referral: 6.8, ship: 33, closing: 15, gst: 18 },
      "Beauty & Personal Care": { referral: 8.5, ship: 37, closing: 17, gst: 18 },
      "Health & Wellness": { referral: 7.6, ship: 40, closing: 19, gst: 18 },
      "Grocery & Gourmet Foods": { referral: 6.0, ship: 35, closing: 15, gst: 18 },
      "Beverages": { referral: 6.0, ship: 35, closing: 15, gst: 18 },
      "Home & Kitchen": { referral: 9.3, ship: 50, closing: 22, gst: 18 },
      "Home Decor": { referral: 10.2, ship: 45, closing: 21, gst: 18 },
      "Furniture": { referral: 8.5, ship: 85, closing: 42, gst: 18 },
      "Cleaning & Household": { referral: 7.6, ship: 40, closing: 17, gst: 18 },
      "Baby Care": { referral: 8.5, ship: 37, closing: 17, gst: 18 },
      "Toys & Games": { referral: 9.3, ship: 45, closing: 21, gst: 18 },
      "Sports & Fitness": { referral: 8.5, ship: 50, closing: 23, gst: 18 },
      "Automotive": { referral: 7.6, ship: 55, closing: 25, gst: 18 },
      "Books": { referral: 6.8, ship: 33, closing: 15, gst: 18 },
      "Stationery & Office Supplies": { referral: 7.6, ship: 33, closing: 15, gst: 18 },
      "Pet Supplies": { referral: 8.5, ship: 40, closing: 19, gst: 18 },
      "Garden & Outdoor": { referral: 8.5, ship: 50, closing: 23, gst: 18 },
      "Tools & Hardware": { referral: 7.6, ship: 53, closing: 25, gst: 18 },
      "Industrial Supplies": { referral: 6.8, ship: 60, closing: 29, gst: 18 },
      "Electrical Supplies": { referral: 6.8, ship: 50, closing: 23, gst: 18 },
      "Building & Construction Materials": { referral: 6.0, ship: 75, closing: 37, gst: 18 },
      "Safety & Security Products": { referral: 7.6, ship: 45, closing: 21, gst: 18 },
      "Packaging Materials": { referral: 6.8, ship: 45, closing: 21, gst: 18 },
      "Medical Supplies": { referral: 6.8, ship: 43, closing: 19, gst: 18 },
      "Laboratory Supplies": { referral: 6.8, ship: 45, closing: 21, gst: 18 },
      "Religious & Spiritual Products": { referral: 10.2, ship: 33, closing: 15, gst: 18 },
      "Musical Instruments": { referral: 9.3, ship: 60, closing: 29, gst: 18 },
      "Arts, Crafts & Sewing": { referral: 10.2, ship: 37, closing: 17, gst: 18 },
      "Handmade Products": { referral: 11.0, ship: 35, closing: 15, gst: 18 },
      "Gifts & Personalized Products": { referral: 11.0, ship: 35, closing: 15, gst: 18 },
      "Hospitality & Restaurant Supplies": { referral: 7.6, ship: 55, closing: 25, gst: 18 },
      "Agriculture & Farming": { referral: 6.8, ship: 60, closing: 27, gst: 18 },
      "Raw Materials": { referral: 6.0, ship: 65, closing: 29, gst: 18 },
      "Chemicals": { referral: 6.8, ship: 60, closing: 27, gst: 18 },
      "School Supplies": { referral: 7.6, ship: 33, closing: 15, gst: 18 },
      "Travel Accessories": { referral: 9.3, ship: 40, closing: 19, gst: 18 },
      "Gaming": { referral: 6.0, ship: 50, closing: 23, gst: 18 },
      "Smart Devices & IoT": { referral: 6.0, ship: 50, closing: 23, gst: 18 },
      "Solar & Renewable Energy Products": { referral: 5.1, ship: 85, closing: 42, gst: 18 },
      "E-commerce Seller Supplies": { referral: 7.6, ship: 40, closing: 19, gst: 18 },
      "Business & Commercial Equipment": { referral: 6.8, ship: 70, closing: 33, gst: 18 },
      "Printing & Advertising Materials": { referral: 7.6, ship: 45, closing: 21, gst: 18 },
      "Event & Party Supplies": { referral: 10.2, ship: 37, closing: 17, gst: 18 },
      "Luxury Products": { referral: 6.8, ship: 45, closing: 21, gst: 18 },
      "Collectibles & Hobby Products": { referral: 10.2, ship: 37, closing: 17, gst: 18 },
      "Digital Products": { referral: 4.2, ship: 0, closing: 2, gst: 18 },
      "Other": { referral: 8.5, ship: 40, closing: 19, gst: 18 },
    },
  },
  flipkart: {
    label: "Flipkart",
    whatsapp: "919828160900",
    categories: {
      "Electronics": { referral: 6.0, ship: 55, closing: 28, gst: 18 },
      "Mobile & Accessories": { referral: 5.0, ship: 50, closing: 25, gst: 18 },
      "Computers & IT": { referral: 6.0, ship: 60, closing: 30, gst: 18 },
      "TV & Home Entertainment": { referral: 7.0, ship: 70, closing: 35, gst: 18 },
      "Home Appliances": { referral: 8.0, ship: 75, closing: 35, gst: 18 },
      "Kitchen Appliances": { referral: 9.0, ship: 60, closing: 30, gst: 18 },
      "Fashion": { referral: 12.0, ship: 43, closing: 20, gst: 18 },
      "Men's Clothing": { referral: 11.0, ship: 43, closing: 20, gst: 18 },
      "Women's Clothing": { referral: 12.0, ship: 43, closing: 20, gst: 18 },
      "Kids & Baby Clothing": { referral: 11.0, ship: 40, closing: 18, gst: 18 },
      "Footwear": { referral: 12.0, ship: 48, closing: 22, gst: 18 },
      "Watches": { referral: 10.0, ship: 40, closing: 20, gst: 18 },
      "Bags & Luggage": { referral: 11.0, ship: 48, closing: 22, gst: 18 },
      "Jewellery": { referral: 8.0, ship: 38, closing: 18, gst: 18 },
      "Beauty & Personal Care": { referral: 10.0, ship: 42, closing: 20, gst: 18 },
      "Health & Wellness": { referral: 9.0, ship: 45, closing: 22, gst: 18 },
      "Grocery & Gourmet Foods": { referral: 7.0, ship: 40, closing: 18, gst: 18 },
      "Beverages": { referral: 7.0, ship: 40, closing: 18, gst: 18 },
      "Home & Kitchen": { referral: 11.0, ship: 55, closing: 25, gst: 18 },
      "Home Decor": { referral: 12.0, ship: 50, closing: 24, gst: 18 },
      "Furniture": { referral: 10.0, ship: 90, closing: 45, gst: 18 },
      "Cleaning & Household": { referral: 9.0, ship: 45, closing: 20, gst: 18 },
      "Baby Care": { referral: 10.0, ship: 42, closing: 20, gst: 18 },
      "Toys & Games": { referral: 11.0, ship: 50, closing: 24, gst: 18 },
      "Sports & Fitness": { referral: 10.0, ship: 55, closing: 26, gst: 18 },
      "Automotive": { referral: 9.0, ship: 60, closing: 28, gst: 18 },
      "Books": { referral: 8.0, ship: 38, closing: 18, gst: 18 },
      "Stationery & Office Supplies": { referral: 9.0, ship: 38, closing: 18, gst: 18 },
      "Pet Supplies": { referral: 10.0, ship: 45, closing: 22, gst: 18 },
      "Garden & Outdoor": { referral: 10.0, ship: 55, closing: 26, gst: 18 },
      "Tools & Hardware": { referral: 9.0, ship: 58, closing: 28, gst: 18 },
      "Industrial Supplies": { referral: 8.0, ship: 65, closing: 32, gst: 18 },
      "Electrical Supplies": { referral: 8.0, ship: 55, closing: 26, gst: 18 },
      "Building & Construction Materials": { referral: 7.0, ship: 80, closing: 40, gst: 18 },
      "Safety & Security Products": { referral: 9.0, ship: 50, closing: 24, gst: 18 },
      "Packaging Materials": { referral: 8.0, ship: 50, closing: 24, gst: 18 },
      "Medical Supplies": { referral: 8.0, ship: 48, closing: 22, gst: 18 },
      "Laboratory Supplies": { referral: 8.0, ship: 50, closing: 24, gst: 18 },
      "Religious & Spiritual Products": { referral: 12.0, ship: 38, closing: 18, gst: 18 },
      "Musical Instruments": { referral: 11.0, ship: 65, closing: 32, gst: 18 },
      "Arts, Crafts & Sewing": { referral: 12.0, ship: 42, closing: 20, gst: 18 },
      "Handmade Products": { referral: 13.0, ship: 40, closing: 18, gst: 18 },
      "Gifts & Personalized Products": { referral: 13.0, ship: 40, closing: 18, gst: 18 },
      "Hospitality & Restaurant Supplies": { referral: 9.0, ship: 60, closing: 28, gst: 18 },
      "Agriculture & Farming": { referral: 8.0, ship: 65, closing: 30, gst: 18 },
      "Raw Materials": { referral: 7.0, ship: 70, closing: 32, gst: 18 },
      "Chemicals": { referral: 8.0, ship: 65, closing: 30, gst: 18 },
      "School Supplies": { referral: 9.0, ship: 38, closing: 18, gst: 18 },
      "Travel Accessories": { referral: 11.0, ship: 45, closing: 22, gst: 18 },
      "Gaming": { referral: 7.0, ship: 55, closing: 26, gst: 18 },
      "Smart Devices & IoT": { referral: 7.0, ship: 55, closing: 26, gst: 18 },
      "Solar & Renewable Energy Products": { referral: 6.0, ship: 90, closing: 45, gst: 18 },
      "E-commerce Seller Supplies": { referral: 9.0, ship: 45, closing: 22, gst: 18 },
      "Business & Commercial Equipment": { referral: 8.0, ship: 75, closing: 36, gst: 18 },
      "Printing & Advertising Materials": { referral: 9.0, ship: 50, closing: 24, gst: 18 },
      "Event & Party Supplies": { referral: 12.0, ship: 42, closing: 20, gst: 18 },
      "Luxury Products": { referral: 8.0, ship: 50, closing: 24, gst: 18 },
      "Collectibles & Hobby Products": { referral: 12.0, ship: 42, closing: 20, gst: 18 },
      "Digital Products": { referral: 5.0, ship: 0, closing: 5, gst: 18 },
      "Other": { referral: 10.0, ship: 45, closing: 22, gst: 18 },
    },
  },
  amazon: {
    label: "Amazon",
    whatsapp: "919828160900",
    categories: {
      "Electronics": { referral: 6.5, ship: 60, closing: 32, gst: 18 },
      "Mobile & Accessories": { referral: 5.4, ship: 55, closing: 29, gst: 18 },
      "Computers & IT": { referral: 6.5, ship: 65, closing: 34, gst: 18 },
      "TV & Home Entertainment": { referral: 7.6, ship: 75, closing: 39, gst: 18 },
      "Home Appliances": { referral: 8.6, ship: 80, closing: 39, gst: 18 },
      "Kitchen Appliances": { referral: 9.7, ship: 65, closing: 34, gst: 18 },
      "Fashion": { referral: 13.0, ship: 48, closing: 24, gst: 18 },
      "Men's Clothing": { referral: 11.9, ship: 48, closing: 24, gst: 18 },
      "Women's Clothing": { referral: 13.0, ship: 48, closing: 24, gst: 18 },
      "Kids & Baby Clothing": { referral: 11.9, ship: 45, closing: 22, gst: 18 },
      "Footwear": { referral: 13.0, ship: 53, closing: 26, gst: 18 },
      "Watches": { referral: 10.8, ship: 45, closing: 24, gst: 18 },
      "Bags & Luggage": { referral: 11.9, ship: 53, closing: 26, gst: 18 },
      "Jewellery": { referral: 8.6, ship: 43, closing: 22, gst: 18 },
      "Beauty & Personal Care": { referral: 10.8, ship: 47, closing: 24, gst: 18 },
      "Health & Wellness": { referral: 9.7, ship: 50, closing: 26, gst: 18 },
      "Grocery & Gourmet Foods": { referral: 7.6, ship: 45, closing: 22, gst: 18 },
      "Beverages": { referral: 7.6, ship: 45, closing: 22, gst: 18 },
      "Home & Kitchen": { referral: 11.9, ship: 60, closing: 29, gst: 18 },
      "Home Decor": { referral: 13.0, ship: 55, closing: 28, gst: 18 },
      "Furniture": { referral: 10.8, ship: 95, closing: 49, gst: 18 },
      "Cleaning & Household": { referral: 9.7, ship: 50, closing: 24, gst: 18 },
      "Baby Care": { referral: 10.8, ship: 47, closing: 24, gst: 18 },
      "Toys & Games": { referral: 11.9, ship: 55, closing: 28, gst: 18 },
      "Sports & Fitness": { referral: 10.8, ship: 60, closing: 30, gst: 18 },
      "Automotive": { referral: 9.7, ship: 65, closing: 32, gst: 18 },
      "Books": { referral: 8.6, ship: 43, closing: 22, gst: 18 },
      "Stationery & Office Supplies": { referral: 9.7, ship: 43, closing: 22, gst: 18 },
      "Pet Supplies": { referral: 10.8, ship: 50, closing: 26, gst: 18 },
      "Garden & Outdoor": { referral: 10.8, ship: 60, closing: 30, gst: 18 },
      "Tools & Hardware": { referral: 9.7, ship: 63, closing: 32, gst: 18 },
      "Industrial Supplies": { referral: 8.6, ship: 70, closing: 36, gst: 18 },
      "Electrical Supplies": { referral: 8.6, ship: 60, closing: 30, gst: 18 },
      "Building & Construction Materials": { referral: 7.6, ship: 85, closing: 44, gst: 18 },
      "Safety & Security Products": { referral: 9.7, ship: 55, closing: 28, gst: 18 },
      "Packaging Materials": { referral: 8.6, ship: 55, closing: 28, gst: 18 },
      "Medical Supplies": { referral: 8.6, ship: 53, closing: 26, gst: 18 },
      "Laboratory Supplies": { referral: 8.6, ship: 55, closing: 28, gst: 18 },
      "Religious & Spiritual Products": { referral: 13.0, ship: 43, closing: 22, gst: 18 },
      "Musical Instruments": { referral: 11.9, ship: 70, closing: 36, gst: 18 },
      "Arts, Crafts & Sewing": { referral: 13.0, ship: 47, closing: 24, gst: 18 },
      "Handmade Products": { referral: 14.0, ship: 45, closing: 22, gst: 18 },
      "Gifts & Personalized Products": { referral: 14.0, ship: 45, closing: 22, gst: 18 },
      "Hospitality & Restaurant Supplies": { referral: 9.7, ship: 65, closing: 32, gst: 18 },
      "Agriculture & Farming": { referral: 8.6, ship: 70, closing: 34, gst: 18 },
      "Raw Materials": { referral: 7.6, ship: 75, closing: 36, gst: 18 },
      "Chemicals": { referral: 8.6, ship: 70, closing: 34, gst: 18 },
      "School Supplies": { referral: 9.7, ship: 43, closing: 22, gst: 18 },
      "Travel Accessories": { referral: 11.9, ship: 50, closing: 26, gst: 18 },
      "Gaming": { referral: 7.6, ship: 60, closing: 30, gst: 18 },
      "Smart Devices & IoT": { referral: 7.6, ship: 60, closing: 30, gst: 18 },
      "Solar & Renewable Energy Products": { referral: 6.5, ship: 95, closing: 49, gst: 18 },
      "E-commerce Seller Supplies": { referral: 9.7, ship: 50, closing: 26, gst: 18 },
      "Business & Commercial Equipment": { referral: 8.6, ship: 80, closing: 40, gst: 18 },
      "Printing & Advertising Materials": { referral: 9.7, ship: 55, closing: 28, gst: 18 },
      "Event & Party Supplies": { referral: 13.0, ship: 47, closing: 24, gst: 18 },
      "Luxury Products": { referral: 8.6, ship: 55, closing: 28, gst: 18 },
      "Collectibles & Hobby Products": { referral: 13.0, ship: 47, closing: 24, gst: 18 },
      "Digital Products": { referral: 5.4, ship: 5, closing: 9, gst: 18 },
      "Other": { referral: 10.8, ship: 50, closing: 26, gst: 18 },
    },
  },
};

export default function ProfitCalculator() {
  const [platform, setPlatform] = useState<PlatformKey>("meesho");
  const [category, setCategory] = useState<string>(
    Object.keys(SW_PRESETS.meesho.categories)[0]
  );

  const [sellingPrice, setSellingPrice] = useState(1000);
  const [productCost, setProductCost] = useState(400);
  const [pkgCost, setPkgCost] = useState(15);
  const [productGst, setProductGst] = useState(18);

  const [referralRate, setReferralRate] = useState(
    SW_PRESETS.meesho.categories[Object.keys(SW_PRESETS.meesho.categories)[0]].referral
  );
  const [shippingFee, setShippingFee] = useState(
    SW_PRESETS.meesho.categories[Object.keys(SW_PRESETS.meesho.categories)[0]].ship
  );
  const [closingFee, setClosingFee] = useState(
    SW_PRESETS.meesho.categories[Object.keys(SW_PRESETS.meesho.categories)[0]].closing
  );
  const [platformGst, setPlatformGst] = useState(
    SW_PRESETS.meesho.categories[Object.keys(SW_PRESETS.meesho.categories)[0]].gst
  );

  const [acos, setAcos] = useState(10);
  const [returnRate, setReturnRate] = useState(10);
  const [productLossToggle, setProductLossToggle] = useState(false);
  const [targetMargin, setTargetMargin] = useState(20);

  const [leadName, setLeadName] = useState("");
  const [leadPhone, setLeadPhone] = useState("");
  const [presetNote, setPresetNote] = useState(
    `${SW_PRESETS.meesho.label} — ${Object.keys(SW_PRESETS.meesho.categories)[0]} preset applied. Edit values below if your actual rates differ.`
  );

  const applyPreset = (plat: PlatformKey, cat: string) => {
    const preset = SW_PRESETS[plat].categories[cat];
    if (!preset) return;
    setReferralRate(preset.referral);
    setShippingFee(preset.ship);
    setClosingFee(preset.closing);
    setPlatformGst(preset.gst);
    setPresetNote(
      `${SW_PRESETS[plat].label} — ${cat} preset applied. Edit values below if your actual rates differ.`
    );
  };

  const handlePlatformChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newPlatform = e.target.value as PlatformKey;
    const newCategory = Object.keys(SW_PRESETS[newPlatform].categories)[0];
    setPlatform(newPlatform);
    setCategory(newCategory);
    applyPreset(newPlatform, newCategory);
  };

  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newCategory = e.target.value;
    setCategory(newCategory);
    applyPreset(platform, newCategory);
  };

  // ---- Live calculation ----
  const calc = useMemo(() => {
    const baseReferral = sellingPrice * (referralRate / 100);
    const subtotalFees = baseReferral + shippingFee + closingFee;
    const gstOnFees = subtotalFees * (platformGst / 100);
    const totalPlatformFees = subtotalFees + gstOnFees;

    const netSettlement = sellingPrice - totalPlatformFees;
    const grossProfit = netSettlement - (productCost + pkgCost);
    const marketingSpend = sellingPrice * (acos / 100);
    const returnLoss = 161 * (returnRate / 100);
    const inventoryLoss = productLossToggle ? productCost * (returnRate / 100) : 0;

    const netProfitPerUnit = grossProfit - (marketingSpend + returnLoss + inventoryLoss);
    const feesPercentage = sellingPrice > 0 ? (totalPlatformFees / sellingPrice) * 100 : 0;
    const marginPercentage = sellingPrice > 0 ? (netProfitPerUnit / sellingPrice) * 100 : 0;

    // Reverse / break-even
    const fixedCosts =
      (shippingFee + closingFee) * (1 + platformGst / 100) +
      productCost +
      pkgCost +
      returnLoss +
      inventoryLoss;
    const denominator =
      1 - (referralRate / 100) * (1 + platformGst / 100) - acos / 100 - targetMargin / 100;
    const requiredSP = denominator > 0 ? fixedCosts / denominator : null;

    return {
      baseReferral,
      gstOnFees,
      totalPlatformFees,
      netSettlement,
      grossProfit,
      marketingSpend,
      returnLoss,
      inventoryLoss,
      netProfitPerUnit,
      feesPercentage,
      marginPercentage,
      requiredSP,
    };
  }, [
    sellingPrice,
    productCost,
    pkgCost,
    referralRate,
    shippingFee,
    closingFee,
    platformGst,
    acos,
    returnRate,
    productLossToggle,
    targetMargin,
  ]);

  const applyBreakEvenPrice = () => {
    if (calc.requiredSP !== null) {
      setSellingPrice(Number(calc.requiredSP.toFixed(2)));
    }
  };

  const inr = (n: number) => "₹" + n.toFixed(2);

  const copyCalculatorResults = () => {
    const textReport = `--- MY DIGITAL SETUPS P&L REPORT ---
Marketplace: ${SW_PRESETS[platform].label}
Category: ${category}
Selling Price: ₹${sellingPrice}
Total Platform Fees: ${inr(calc.totalPlatformFees)}
Net Settlement: ${inr(calc.netSettlement)}
Net Profit Per Unit: ${inr(calc.netProfitPerUnit)}
Profit Margin: ${calc.marginPercentage.toFixed(2)}% Margin
-----------------------------------`;

    navigator.clipboard
      .writeText(textReport)
      .then(() => alert("Report copied to clipboard successfully!"))
      .catch(() => alert("Failed to copy. Please extract text manually."));
  };

  const shareMyReport = () => {
    const reportText = `--- MY DIGITAL SETUPS P&L REPORT ---
Marketplace: ${SW_PRESETS[platform].label}
Category: ${category}
Selling Price: ₹${sellingPrice}
Total Platform Fees: ${inr(calc.totalPlatformFees)}
Net Settlement: ${inr(calc.netSettlement)}
Net Profit Per Unit: ${inr(calc.netProfitPerUnit)}
Profit Margin: ${calc.marginPercentage.toFixed(2)}% Margin
-----------------------------------
Calculate yours: https://mydigitalsetups.in/calculator/`;

    if (navigator.share) {
      navigator.share({ title: "My P&L Report - My Digital Setups", text: reportText }).catch(() => {});
    } else {
      window.open("https://web.whatsapp.com/send?text=" + encodeURIComponent(reportText), "_blank");
    }
  };

  const sendReportOnWhatsapp = () => {
    const name = leadName.trim();
    const phone = leadPhone.trim();

    if (!name || !phone || phone.length < 10) {
      alert("Please enter your name and a valid 10-digit WhatsApp number.");
      return;
    }

    const ownerWhatsapp = SW_PRESETS[platform].whatsapp;
    const leadMsg = `New Lead from P&L Calculator!
Name: ${name}
Phone: ${phone}
Marketplace: ${SW_PRESETS[platform].label}
Category: ${category}
Selling Price: ₹${sellingPrice}
Net Profit: ${inr(calc.netProfitPerUnit)}
Margin: ${calc.marginPercentage.toFixed(2)}% Margin
Fees: ${inr(calc.totalPlatformFees)}
Settlement: ${inr(calc.netSettlement)}`;

    window.open("https://wa.me/" + ownerWhatsapp + "?text=" + encodeURIComponent(leadMsg), "_blank");
  };

  const showCta = calc.marginPercentage < 10;
  const ctaMessage = calc.netProfitPerUnit < 0
    ? "🚨 You're making a LOSS on this product! Let's fix your pricing & ads strategy."
    : `⚠️ Your margin is quite low (${calc.marginPercentage.toFixed(1)}%). We can help optimize this.`;
  const ctaWhatsappHref = `https://wa.me/${SW_PRESETS[platform].whatsapp}?text=${encodeURIComponent(
    `Hi! I calculated my P&L on your website. My margin is ${calc.marginPercentage.toFixed(
      1
    )}% (Net Profit: ${inr(calc.netProfitPerUnit)}) on ${SW_PRESETS[platform].label}. I'd like help improving my profitability.`
  )}`;

  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 bg-brand-gold/10 text-brand-dark text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
            <Calculator size={14} /> Profit Calculator
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-brand-dark mb-3">
            Estimate your <span className="text-gradient-gold">marketplace profit</span>
          </h2>
          <p className="text-gray-500 text-sm">
            Premium P&amp;L Analytics Model — pick your marketplace &amp; category to auto-fill industry-average fees.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
        <div className="sw-calculator-box-cyber">
          <div className="sw-calc-header-cyber">
            <h3>My Digital Setups</h3>
            <p>Premium P&amp;L Analytics Model</p>
            <button className="sw-copy-btn-cyber" onClick={copyCalculatorResults} type="button">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ verticalAlign: "middle", marginRight: 4 }}>
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
              </svg>
              Copy Report
            </button>
          </div>

          {/* STEP 0: Platform & Category Presets */}
          <div className="sw-calc-section-cyber">
            <div className="sw-section-title-cyber">Select Marketplace &amp; Category</div>
            <div className="sw-input-row-cyber">
              <div className="sw-input-field-cyber">
                <label>Marketplace</label>
                <select value={platform} onChange={handlePlatformChange}>
                  <option value="meesho">Meesho</option>
                  <option value="flipkart">Flipkart</option>
                  <option value="amazon">Amazon</option>
                </select>
              </div>
              <div className="sw-input-field-cyber">
                <label>Category</label>
                <select value={category} onChange={handleCategoryChange}>
                  {Object.keys(SW_PRESETS[platform].categories).map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="sw-preset-note-cyber">{presetNote}</div>
          </div>

          {/* STEP 1: Pricing & Base Cost */}
          <div className="sw-calc-section-cyber">
            <div className="sw-section-title-cyber">1. Pricing &amp; Base Costs</div>
            <div className="sw-input-row-cyber">
              <div className="sw-input-field-cyber">
                <label>Selling Price (₹)</label>
                <input type="number" value={sellingPrice} onChange={(e) => setSellingPrice(Number(e.target.value))} />
              </div>
              <div className="sw-input-field-cyber">
                <label>Product Cost / COGS (₹)</label>
                <input type="number" value={productCost} onChange={(e) => setProductCost(Number(e.target.value))} />
              </div>
            </div>
            <div className="sw-input-row-cyber">
              <div className="sw-input-field-cyber">
                <label>Packaging Cost (₹)</label>
                <input type="number" value={pkgCost} onChange={(e) => setPkgCost(Number(e.target.value))} />
              </div>
              <div className="sw-input-field-cyber">
                <label>Product GST (%)</label>
                <input type="number" value={productGst} onChange={(e) => setProductGst(Number(e.target.value))} />
              </div>
            </div>
          </div>

          {/* STEP 2: Marketplace & Shipping Fees */}
          <div className="sw-calc-section-cyber">
            <div className="sw-section-title-cyber">2. Marketplace Fees &amp; Shipping</div>
            <div className="sw-input-row-cyber">
              <div className="sw-input-field-cyber">
                <label>Referral Fee / Commission (%)</label>
                <input type="number" value={referralRate} onChange={(e) => setReferralRate(Number(e.target.value))} />
              </div>
              <div className="sw-input-field-cyber">
                <label>Forward Shipping Fee (₹)</label>
                <input type="number" value={shippingFee} onChange={(e) => setShippingFee(Number(e.target.value))} />
              </div>
            </div>
            <div className="sw-input-row-cyber">
              <div className="sw-input-field-cyber">
                <label>Other Closing Fee (₹)</label>
                <input type="number" value={closingFee} onChange={(e) => setClosingFee(Number(e.target.value))} />
              </div>
              <div className="sw-input-field-cyber">
                <label>GST on Platform Fees (%)</label>
                <input type="number" value={platformGst} onChange={(e) => setPlatformGst(Number(e.target.value))} />
              </div>
            </div>
          </div>

          {/* STEP 3: Variable Costs & Ads */}
          <div className="sw-calc-section-cyber">
            <div className="sw-section-title-cyber">3. Marketing &amp; Risk Dynamics</div>
            <div className="sw-input-row-cyber">
              <div className="sw-input-field-cyber">
                <label>Marketing / PPC ACOS (%)</label>
                <input type="number" value={acos} onChange={(e) => setAcos(Number(e.target.value))} />
              </div>
              <div className="sw-input-field-cyber">
                <label>Return / RTO Rate (%)</label>
                <input type="number" value={returnRate} onChange={(e) => setReturnRate(Number(e.target.value))} />
              </div>
            </div>

            <div className="sw-toggle-container-cyber">
              <label className="sw-switch-label-cyber">
                <input type="checkbox" checked={productLossToggle} onChange={(e) => setProductLossToggle(e.target.checked)} />
                <span className="sw-slider-cyber"></span>
              </label>
              <span className="sw-toggle-text-cyber">Consider 100% Product Inventory Cost Loss on Returns</span>
            </div>
          </div>

          {/* STEP 4: REVERSE CALCULATOR */}
          <div className="sw-calc-section-cyber sw-reverse-box-cyber">
            <div className="sw-section-title-cyber">4. Reverse Calculator: Find Your Required Selling Price</div>
            <div className="sw-input-row-cyber">
              <div className="sw-input-field-cyber">
                <label>Target Net Profit Margin (%)</label>
                <input type="number" value={targetMargin} onChange={(e) => setTargetMargin(Number(e.target.value))} />
              </div>
              <div className="sw-input-field-cyber" style={{ display: "flex", alignItems: "flex-end" }}>
                <button className="sw-breakeven-btn-cyber" onClick={applyBreakEvenPrice} type="button">
                  Apply This Price
                </button>
              </div>
            </div>
            <div className="sw-breakeven-result-cyber">
              Required Selling Price:{" "}
              <span style={{ color: calc.requiredSP === null ? "#ef4444" : "#38bdf8" }}>
                {calc.requiredSP === null ? "Not achievable with current fees" : inr(calc.requiredSP)}
              </span>
            </div>
          </div>

          {/* LIVE RESULTS DASHBOARD */}
          <div className="sw-results-dashboard-cyber">
            <div className="sw-result-card-cyber total-fees-cyber">
              <span className="res-title-cyber">Total Fees</span>
              <span className="res-value-cyber">{inr(calc.totalPlatformFees)}</span>
              <span className="res-sub-cyber">{calc.feesPercentage.toFixed(1)}% of SP</span>
            </div>
            <div className="sw-result-card-cyber settlement-cyber">
              <span className="res-title-cyber">Net Settlement</span>
              <span className="res-value-cyber">{inr(calc.netSettlement)}</span>
              <span className="res-sub-cyber">Platform Payout</span>
            </div>
            <div className={`sw-result-card-cyber ${calc.netProfitPerUnit >= 0 ? "positive-profit-cyber" : "negative-loss-cyber"}`}>
              <span className="res-title-cyber">Net Profit</span>
              <span className="res-value-cyber">{inr(calc.netProfitPerUnit)}</span>
              <span className="res-sub-cyber">{calc.marginPercentage.toFixed(2)}% Margin</span>
            </div>
          </div>

          {/* DETAILED BREAKDOWN SHEET */}
          <div className="sw-breakdown-sheet-cyber">
            <div className="sw-breakdown-row-cyber">
              <span>Base Referral Commission</span>
              <span>{inr(calc.baseReferral)}</span>
            </div>
            <div className="sw-breakdown-row-cyber">
              <span>GST on Marketplace Fees</span>
              <span>{inr(calc.gstOnFees)}</span>
            </div>
            <div className="sw-breakdown-row-cyber highlight-row-cyber">
              <span>Gross Profit (Pre-Marketing)</span>
              <span>{inr(calc.grossProfit)}</span>
            </div>
            <div className="sw-breakdown-row-cyber">
              <span>Marketing / Ads Spend</span>
              <span>{inr(calc.marketingSpend)}</span>
            </div>
            <div className="sw-breakdown-row-cyber">
              <span>Reverse Shipping Loss (Fixed ₹161/RTO)</span>
              <span style={{ color: "#ff4d4d" }}>{inr(calc.returnLoss)}</span>
            </div>
            {productLossToggle && (
              <div className="sw-breakdown-row-cyber">
                <span>Product Damage/Loss Cost</span>
                <span style={{ color: "#ff4d4d" }}>{inr(calc.inventoryLoss)}</span>
              </div>
            )}
          </div>

          {/* LOW MARGIN / CTA BANNER */}
          {showCta && (
            <div className="sw-cta-banner-cyber">
              <span>{ctaMessage}</span>
              <a href={ctaWhatsappHref} target="_blank" rel="noopener noreferrer" className="sw-cta-btn-cyber">
                Talk to an Expert
              </a>
            </div>
          )}

          {/* SEND REPORT ON WHATSAPP (LEAD CAPTURE) */}
          <div className="sw-lead-section-cyber">
            <div className="sw-section-title-cyber">Get This Report on WhatsApp</div>
            <div className="sw-input-row-cyber">
              <div className="sw-input-field-cyber">
                <label>Your Name</label>
                <input type="text" value={leadName} onChange={(e) => setLeadName(e.target.value)} placeholder="Your Name" />
              </div>
              <div className="sw-input-field-cyber">
                <label>WhatsApp Number</label>
                <input type="tel" value={leadPhone} onChange={(e) => setLeadPhone(e.target.value)} placeholder="10-digit number" />
              </div>
            </div>
            <button className="sw-send-whatsapp-btn-cyber" onClick={sendReportOnWhatsapp} type="button">
              📲 Send Report &amp; Get Free Consultation
            </button>
            <button className="sw-share-btn-cyber" onClick={shareMyReport} type="button">
              📤 Share My Report (WhatsApp/Save)
            </button>
            <div className="sw-lead-disclaimer-cyber">We'll WhatsApp you this report + a free 10-min consultation offer. No spam.</div>
          </div>

          {/* FOOTER NOTE */}
          <div className="sw-calc-note-cyber">
            <strong>Note:</strong> Preset values (commission %, shipping, GST) are approximate industry averages and may vary by exact sub-category, product weight, and seller tier. Always cross-check with your latest marketplace seller dashboard. These values are for estimation purposes only.
          </div>
        </div>
        </motion.div>
      </div>

      <style jsx>{`
        .sw-calculator-box-cyber {
          max-width: 600px;
          margin: 30px auto 0;
          padding: 30px;
          background: #0d0e12;
          border: 1px solid #1f2430;
          border-radius: 20px;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.7), inset 0 1px 0 rgba(255, 255, 255, 0.05);
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
          color: #e2e8f0;
          position: relative;
          overflow: hidden;
        }
        .sw-calc-header-cyber {
          text-align: center;
          margin-bottom: 25px;
          border-bottom: 1px solid #1f2430;
          padding-bottom: 20px;
          position: relative;
        }
        .sw-calc-header-cyber h3 {
          margin: 0;
          font-size: 24px;
          color: #ffffff;
          font-weight: 700;
          text-shadow: 0 0 15px rgba(255, 255, 255, 0.2);
        }
        .sw-calc-header-cyber p {
          margin: 5px 0 0;
          font-size: 11px;
          color: #38bdf8;
          text-transform: uppercase;
          letter-spacing: 2px;
          text-shadow: 0 0 8px rgba(56, 189, 248, 0.4);
        }
        .sw-copy-btn-cyber {
          position: absolute;
          right: 0;
          top: 0;
          background: #0ea5e9;
          color: #fff;
          border: none;
          padding: 7px 14px;
          font-size: 12px;
          font-weight: 600;
          border-radius: 8px;
          cursor: pointer;
          box-shadow: 0 0 15px rgba(14, 165, 233, 0.4);
          transition: all 0.3s ease;
        }
        .sw-copy-btn-cyber:hover {
          background: #38bdf8;
          transform: translateY(-2px);
          box-shadow: 0 0 25px rgba(56, 189, 248, 0.7);
        }
        .sw-calc-section-cyber { margin-bottom: 25px; }
        .sw-section-title-cyber {
          font-size: 13px;
          font-weight: 700;
          color: #64748b;
          text-transform: uppercase;
          margin-bottom: 15px;
          letter-spacing: 1px;
        }
        .sw-input-row-cyber {
          display: table;
          width: 100%;
          margin-bottom: 12px;
        }
        .sw-input-field-cyber {
          display: table-cell;
          width: 50%;
          padding-right: 12px;
          box-sizing: border-box;
        }
        .sw-input-field-cyber:last-child {
          padding-right: 0;
          padding-left: 12px;
        }
        .sw-input-field-cyber label {
          display: block;
          font-size: 12px;
          font-weight: 600;
          margin-bottom: 6px;
          color: #94a3b8;
        }
        .sw-input-field-cyber input,
        .sw-input-field-cyber select {
          width: 100%;
          padding: 11px 14px;
          border: 1px solid #334155;
          border-radius: 10px;
          font-size: 15px;
          background: #111319;
          color: #ffffff;
          box-sizing: border-box;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .sw-input-field-cyber select {
          appearance: none;
          -webkit-appearance: none;
          cursor: pointer;
        }
        .sw-input-field-cyber input:focus,
        .sw-input-field-cyber select:focus {
          border-color: #38bdf8;
          outline: none;
          background: #161922;
          transform: translateY(-2px);
          box-shadow: 0 4px 20px rgba(56, 189, 248, 0.25), 0 0 10px rgba(56, 189, 248, 0.2);
        }
        .sw-preset-note-cyber {
          font-size: 11px;
          color: #64748b;
          margin-top: -4px;
          font-style: italic;
        }
        .sw-toggle-container-cyber {
          display: flex;
          align-items: center;
          margin-top: 15px;
          background: rgba(234, 88, 12, 0.04);
          padding: 12px 16px;
          border-radius: 10px;
          border: 1px solid rgba(234, 88, 12, 0.2);
          transition: all 0.3s ease;
        }
        .sw-toggle-container-cyber:hover {
          box-shadow: 0 0 15px rgba(234, 88, 12, 0.15);
          transform: translateY(-1px);
        }
        .sw-switch-label-cyber {
          position: relative;
          display: inline-block;
          width: 42px;
          height: 22px;
          margin-right: 12px;
          flex-shrink: 0;
        }
        .sw-switch-label-cyber input { opacity: 0; width: 0; height: 0; }
        .sw-slider-cyber {
          position: absolute;
          cursor: pointer;
          top: 0; left: 0; right: 0; bottom: 0;
          background-color: #334155;
          transition: 0.3s;
          border-radius: 20px;
        }
        .sw-slider-cyber:before {
          position: absolute;
          content: "";
          height: 16px; width: 16px;
          left: 3px; bottom: 3px;
          background-color: #ffffff;
          transition: 0.3s;
          border-radius: 50%;
        }
        .sw-switch-label-cyber input:checked + .sw-slider-cyber {
          background-color: #ea580c;
          box-shadow: 0 0 12px rgba(234, 88, 12, 0.6);
        }
        .sw-switch-label-cyber input:checked + .sw-slider-cyber:before { transform: translateX(20px); }
        .sw-toggle-text-cyber { font-size: 13px; color: #f97316; font-weight: 500; }
        .sw-results-dashboard-cyber {
          display: table;
          width: 100%;
          margin-top: 30px;
          border-spacing: 12px 0;
        }
        .sw-result-card-cyber {
          display: table-cell;
          width: 33.33%;
          padding: 20px 12px;
          text-align: center;
          border-radius: 14px;
          box-sizing: border-box;
          vertical-align: top;
          transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          background: #111319;
          border: 1px solid #1f2430;
        }
        .sw-result-card-cyber:hover { transform: translateY(-8px) scale(1.03); }
        .total-fees-cyber { border-color: #eab308; box-shadow: 0 5px 15px rgba(234, 179, 8, 0.05); }
        .total-fees-cyber:hover { box-shadow: 0 10px 30px rgba(234, 179, 8, 0.25), 0 0 15px rgba(234, 179, 8, 0.2); }
        .settlement-cyber { border-color: #3b82f6; box-shadow: 0 5px 15px rgba(59, 130, 246, 0.05); }
        .settlement-cyber:hover { box-shadow: 0 10px 30px rgba(59, 130, 246, 0.3), 0 0 15px rgba(59, 130, 246, 0.2); }
        .positive-profit-cyber { border-color: #10b981; box-shadow: 0 5px 15px rgba(16, 185, 129, 0.05); }
        .positive-profit-cyber:hover { box-shadow: 0 10px 35px rgba(16, 185, 129, 0.35), 0 0 20px rgba(16, 185, 129, 0.25); }
        .negative-loss-cyber { border-color: #ef4444; box-shadow: 0 5px 15px rgba(239, 68, 68, 0.05); }
        .negative-loss-cyber:hover { box-shadow: 0 10px 35px rgba(239, 68, 68, 0.4), 0 0 20px rgba(239, 68, 68, 0.3); }
        .res-title-cyber { display: block; font-size: 11px; font-weight: 700; text-transform: uppercase; margin-bottom: 8px; color: #94a3b8; }
        .res-value-cyber { display: block; font-size: 21px; font-weight: 800; margin-bottom: 5px; color: #ffffff; }
        .res-sub-cyber { display: block; font-size: 11px; font-weight: 500; color: #64748b; }
        .sw-breakdown-sheet-cyber {
          margin-top: 30px;
          background: #111319;
          border-radius: 12px;
          padding: 18px;
          border: 1px solid #1f2430;
        }
        .sw-breakdown-row-cyber {
          display: flex;
          justify-content: space-between;
          font-size: 13.5px;
          padding: 10px 0;
          color: #94a3b8;
          border-bottom: 1px dashed #1f2430;
        }
        .sw-breakdown-row-cyber:last-child { border-bottom: none; }
        .highlight-row-cyber {
          font-weight: 700;
          color: #38bdf8;
          border-bottom: 1px solid #334155;
          padding-bottom: 12px;
          margin-bottom: 6px;
          text-shadow: 0 0 8px rgba(56, 189, 248, 0.3);
        }
        .sw-cta-banner-cyber {
          margin-top: 22px;
          padding: 16px 18px;
          background: rgba(239, 68, 68, 0.08);
          border: 1px solid rgba(239, 68, 68, 0.35);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          flex-wrap: wrap;
        }
        .sw-cta-banner-cyber span { font-size: 13px; color: #fca5a5; font-weight: 600; }
        .sw-cta-btn-cyber {
          background: #ef4444;
          color: #fff !important;
          text-decoration: none;
          font-size: 13px;
          font-weight: 700;
          padding: 10px 16px;
          border-radius: 8px;
          white-space: nowrap;
          box-shadow: 0 0 15px rgba(239, 68, 68, 0.4);
          transition: all 0.3s ease;
        }
        .sw-cta-btn-cyber:hover { background: #f87171; transform: translateY(-2px); }
        .sw-lead-section-cyber {
          margin-top: 28px;
          padding: 20px;
          background: rgba(16, 185, 129, 0.05);
          border: 1px solid rgba(16, 185, 129, 0.25);
          border-radius: 14px;
        }
        .sw-send-whatsapp-btn-cyber {
          width: 100%;
          margin-top: 8px;
          padding: 13px;
          background: #10b981;
          color: #fff;
          border: none;
          border-radius: 10px;
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
          box-shadow: 0 0 15px rgba(16, 185, 129, 0.4);
          transition: all 0.3s ease;
        }
        .sw-send-whatsapp-btn-cyber:hover { background: #34d399; transform: translateY(-2px); }
        .sw-share-btn-cyber {
          width: 100%;
          margin-top: 10px;
          padding: 13px;
          background: transparent;
          color: #38bdf8;
          border: 1px solid #38bdf8;
          border-radius: 10px;
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        .sw-share-btn-cyber:hover { background: rgba(56, 189, 248, 0.1); transform: translateY(-2px); }
        .sw-lead-disclaimer-cyber { font-size: 11px; color: #64748b; margin-top: 8px; text-align: center; }
        .sw-reverse-box-cyber {
          background: rgba(56, 189, 248, 0.05);
          border: 1px solid rgba(56, 189, 248, 0.25);
          border-radius: 14px;
          padding: 18px;
        }
        .sw-breakeven-btn-cyber {
          width: 100%;
          padding: 11px;
          background: #0ea5e9;
          color: #fff;
          border: none;
          border-radius: 10px;
          font-size: 13px;
          font-weight: 700;
          cursor: pointer;
          box-shadow: 0 0 12px rgba(14, 165, 233, 0.4);
          transition: all 0.3s ease;
        }
        .sw-breakeven-btn-cyber:hover { background: #38bdf8; transform: translateY(-2px); }
        .sw-breakeven-result-cyber {
          margin-top: 14px;
          text-align: center;
          font-size: 15px;
          font-weight: 700;
          color: #94a3b8;
        }
        .sw-breakeven-result-cyber span { font-size: 19px; text-shadow: 0 0 8px rgba(56, 189, 248, 0.3); }
        .sw-calc-note-cyber {
          margin-top: 25px;
          padding: 14px;
          font-size: 12px;
          line-height: 1.6;
          color: #64748b;
          background: #111319;
          border-radius: 10px;
          border-left: 4px solid #334155;
        }
        @media (max-width: 500px) {
          .sw-input-field-cyber { display: block; width: 100%; padding: 0 !important; margin-bottom: 12px; }
          .sw-results-dashboard-cyber { display: block; border-spacing: 0; }
          .sw-result-card-cyber { display: block; width: 100%; margin-bottom: 15px; }
          .sw-copy-btn-cyber { position: static; display: block; width: 100%; margin-top: 10px; text-align: center; }
          .sw-cta-banner-cyber { flex-direction: column; align-items: stretch; text-align: center; }
        }
      `}</style>
    </section>
  );
}