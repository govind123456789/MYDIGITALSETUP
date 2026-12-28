import { Schema, models, model } from "mongoose";

const LeadSchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String },
    phone: { type: String, required: true },
    message: { type: String },
    source: {
      type: String,
      enum: ["contact-form", "whatsapp", "calculator", "health-score", "compliance", "service", "other"],
      default: "contact-form",
    },
    interestedService: { type: String },
    businessName: { type: String },
    city: { type: String },
    preferredContact: {
      type: String,
      enum: ["No preference", "Phone call", "WhatsApp", "Email"],
      default: "No preference",
    },
    status: {
      type: String,
      enum: ["new", "contacted", "converted", "closed"],
      default: "new",
    },
    notes: { type: String },
  },
  { timestamps: true }
);

export default models.Lead || model("Lead", LeadSchema);
