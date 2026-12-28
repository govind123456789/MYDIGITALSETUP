import mongoose, { Schema, models, model } from "mongoose";

const UserSchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    phone: { type: String },
    passwordHash: { type: String }, // not required if using Google OAuth only
    role: { type: String, enum: ["customer", "admin"], default: "customer" },
    businessName: { type: String },
    interestedService: { type: String },
    emailVerified: { type: Date, default: null },
    image: { type: String }, // profile picture (from Google OAuth)
  },
  { timestamps: true }
);

export default models.User || model("User", UserSchema);
