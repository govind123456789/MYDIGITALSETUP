import { Schema, models, model } from "mongoose";

// Simple key-value content store so admin can edit hero text, stats, testimonials
// from the /admin/content panel without redeploying code.
const SiteContentSchema = new Schema(
  {
    key: { type: String, required: true, unique: true }, // e.g. "hero_heading", "stat_clients"
    value: { type: String, required: true },
  },
  { timestamps: true }
);

export default models.SiteContent || model("SiteContent", SiteContentSchema);
