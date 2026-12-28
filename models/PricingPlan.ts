import { Schema, models, model } from "mongoose";

const PricingPlanSchema = new Schema(
  {
    name: { type: String, required: true },
    price: { type: Number, required: true },
    billingCycle: { type: String, enum: ["monthly", "yearly"], default: "monthly" },
    features: { type: [String], default: [] },
    isPopular: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default models.PricingPlan || model("PricingPlan", PricingPlanSchema);
