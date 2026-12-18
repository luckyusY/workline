import { Schema, model, models, type InferSchemaType, type Model } from "mongoose";

const JobSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, index: true },
    company: { type: String, required: true, trim: true },
    companyLogo: { type: String, default: "" },
    location: { type: String, required: true },
    type: { type: String, required: true },
    category: { type: String, required: true },
    experience: { type: String, default: "" },
    salary: { type: String, default: "" },
    description: { type: String, required: true },
    requirements: { type: String, default: "" },
    howToApply: { type: String, default: "" },
    applyUrl: { type: String, default: "" },
    applyEmail: { type: String, default: "" },
    contactEmail: { type: String, default: "" },
    deadline: { type: Date },
    featured: { type: Boolean, default: false },
    status: { type: String, enum: ["pending", "published", "rejected"], default: "pending", index: true },
  },
  { timestamps: true },
);

JobSchema.index({ title: "text", company: "text", description: "text" });

export type JobDoc = InferSchemaType<typeof JobSchema>;

export const Job: Model<JobDoc> = (models.Job as Model<JobDoc>) || model<JobDoc>("Job", JobSchema);
