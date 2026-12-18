export const SITE_NAME = "Workline";
export const SITE_TAGLINE = "Jobs, scholarships and hiring in Rwanda";
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const JOB_CATEGORIES = [
  "Information Technology",
  "Finance & Accounting",
  "Health & Medical",
  "Education & Training",
  "Engineering & Construction",
  "Sales & Marketing",
  "NGO & Development",
  "Agriculture",
  "Hospitality & Tourism",
  "Administration",
  "Logistics & Transport",
  "Legal",
  "Other",
] as const;

export const JOB_TYPES = ["Full-time", "Part-time", "Contract", "Internship", "Volunteer", "Remote"] as const;

export const EXPERIENCE_LEVELS = ["Entry level", "Mid level", "Senior level", "Management"] as const;

export const LOCATIONS = [
  "Kigali",
  "Gasabo",
  "Kicukiro",
  "Nyarugenge",
  "Musanze",
  "Rubavu",
  "Huye",
  "Rwamagana",
  "Muhanga",
  "Nyagatare",
  "Rusizi",
  "Karongi",
  "Remote",
  "Anywhere in Rwanda",
] as const;

export const STUDY_LEVELS = ["Undergraduate", "Masters", "PhD", "Diploma / TVET", "Short course", "Any level"] as const;

export const FUNDING_TYPES = ["Fully funded", "Partially funded", "Tuition only", "Stipend"] as const;
