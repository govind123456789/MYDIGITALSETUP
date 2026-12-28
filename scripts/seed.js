/**
 * Run with: npm run seed
 * Creates one admin user (admin@mydigitalsetups.in) with the password from
 * SEED_ADMIN_PASSWORD in .env.local,
 * and a few sample pricing plans so the admin panel has data to show.
 *
 * IMPORTANT: Never commit the real password. Use at least 12 characters.
 */
require("dotenv").config({ path: ".env.local" });
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const UserSchema = new mongoose.Schema(
  {
    name: String,
    email: { type: String, unique: true },
    phone: String,
    passwordHash: String,
    role: { type: String, default: "customer" },
    businessName: String,
    interestedService: String,
  },
  { timestamps: true }
);

const PricingPlanSchema = new mongoose.Schema(
  {
    name: String,
    price: Number,
    billingCycle: String,
    features: [String],
    isPopular: Boolean,
    order: Number,
  },
  { timestamps: true }
);

async function seed() {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log("Connected to MongoDB");

  const User = mongoose.models.User || mongoose.model("User", UserSchema);
  const PricingPlan = mongoose.models.PricingPlan || mongoose.model("PricingPlan", PricingPlanSchema);

  const existingAdmin = await User.findOne({ email: "admin@mydigitalsetups.in" });
  if (!existingAdmin) {
    const password = process.env.SEED_ADMIN_PASSWORD;
    if (!password || password.length < 12) {
      throw new Error("Set SEED_ADMIN_PASSWORD (at least 12 characters) in .env.local first.");
    }
    const passwordHash = await bcrypt.hash(password, 10);
    await User.create({
      name: "Admin",
      email: "admin@mydigitalsetups.in",
      passwordHash,
      role: "admin",
    });
    console.log("✅ Admin user created: admin@mydigitalsetups.in");
  } else {
    console.log("Admin user already exists, skipping.");
  }

  const planCount = await PricingPlan.countDocuments();
  if (planCount === 0) {
    await PricingPlan.insertMany([
      { name: "Starter", price: 4999, billingCycle: "monthly", features: ["1 Marketplace Account", "Basic Listing", "Monthly Report"], order: 1 },
      { name: "Growth", price: 9999, billingCycle: "monthly", features: ["3 Marketplace Accounts", "AI Product Listing", "Weekly Report", "Ad Management"], isPopular: true, order: 2 },
      { name: "Enterprise", price: 19999, billingCycle: "monthly", features: ["Unlimited Marketplaces", "Dedicated Manager", "Daily Reporting", "Brand Store Setup"], order: 3 },
    ]);
    console.log("✅ Sample pricing plans created.");
  } else {
    console.log("Pricing plans already exist, skipping.");
  }

  await mongoose.disconnect();
  console.log("Done.");
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
