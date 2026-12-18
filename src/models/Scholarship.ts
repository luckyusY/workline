import { Schema, model, models, type InferSchemaType, type Model } from "mongoose";

const ScholarshipSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, index: true },
    provider: { type: String, required: true, trim: true },
    providerLogo: { type: String, default: "" },
    country: { type: String, required: true },
    level: { type: String, required: true },
    funding: { type: String, required: true },
    fieldOfStudy: { type: String, default: "" },
    description: { type: String, required: true },
    eligibility: { type: String, default: "" },
    benefits: { type: String, default: "" },
    applyUrl: { type: String, default: "" },
    deadline: { type: Date },
    featured: { type: Boolean, default: false },
    status: { type: String, enum: ["pending", "published", "rejected"], default: "pending", index: true },
  },
  { timestamps: true },
);

ScholarshipSchema.index({ title: "text", provider: "text", description: "text" });

export type ScholarshipDoc = InferSchemaType<typeof ScholarshipSchema>;

export const Scholarship: Model<ScholarshipDoc> =
  (models.Scholarship as Model<ScholarshipDoc>) || model<ScholarshipDoc>("Scholarship", ScholarshipSchema);
