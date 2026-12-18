"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { connectDB } from "./db";
import { Job } from "@/models/Job";
import { Scholarship } from "@/models/Scholarship";
import { uploadLogo } from "./cloudinary";
import { uniqueSlug } from "./utils";
import { checkPassword, createSession, destroySession, isAdmin, requireAdmin } from "./auth";
import { FUNDING_TYPES, JOB_CATEGORIES, JOB_TYPES, LOCATIONS, STUDY_LEVELS } from "./constants";

export type FormState = { ok?: boolean; error?: string; message?: string };

const str = (fd: FormData, key: string, max = 200) => String(fd.get(key) ?? "").trim().slice(0, max);

function requireFields(values: Record<string, string>) {
  const missing = Object.entries(values)
    .filter(([, v]) => !v)
    .map(([k]) => k);
  if (missing.length) throw new Error(`Please fill in: ${missing.join(", ")}.`);
}

function oneOf(value: string, list: readonly string[], label: string) {
  if (!list.includes(value)) throw new Error(`Choose a valid ${label}.`);
}

function validUrl(value: string) {
  if (!value) return "";
  try {
    const u = new URL(value);
    if (u.protocol !== "http:" && u.protocol !== "https:") throw new Error();
    return u.toString();
  } catch {
    throw new Error("The application link must be a valid http(s) URL.");
  }
}

function validEmail(value: string, label = "email") {
  if (!value) return "";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) throw new Error(`Enter a valid ${label}.`);
  return value.toLowerCase();
}

function parseDeadline(value: string) {
  if (!value) return undefined;
  const d = new Date(`${value}T23:59:59`);
  if (Number.isNaN(d.getTime())) throw new Error("Enter a valid deadline.");
  return d;
}

function readJob(fd: FormData) {
  const data = {
    title: str(fd, "title", 140),
    company: str(fd, "company", 120),
    location: str(fd, "location", 60),
    type: str(fd, "type", 40),
    category: str(fd, "category", 60),
    experience: str(fd, "experience", 40),
    salary: str(fd, "salary", 80),
    description: str(fd, "description", 15000),
    requirements: str(fd, "requirements", 10000),
    howToApply: str(fd, "howToApply", 3000),
    applyUrl: validUrl(str(fd, "applyUrl", 500)),
    applyEmail: validEmail(str(fd, "applyEmail", 120), "application email"),
    contactEmail: validEmail(str(fd, "contactEmail", 120), "contact email"),
    deadline: parseDeadline(str(fd, "deadline", 20)),
  };
  requireFields({
    "job title": data.title,
    company: data.company,
    description: data.description,
  });
  oneOf(data.location, LOCATIONS, "location");
  oneOf(data.type, JOB_TYPES, "job type");
  oneOf(data.category, JOB_CATEGORIES, "category");
  if (!data.applyUrl && !data.applyEmail && !data.howToApply)
    throw new Error("Tell candidates how to apply: a link, an email or instructions.");
  return data;
}

/** Public: employers submit a job. It waits for admin approval. */
export async function submitJob(_prev: FormState, fd: FormData): Promise<FormState> {
  if (str(fd, "website")) return { ok: true, message: "Thanks!" }; // honeypot
  try {
    const data = readJob(fd);
    if (!data.contactEmail) throw new Error("Add a contact email so we can reach you about this listing.");
    const companyLogo = await uploadLogo(fd.get("logo"));
    await connectDB();
    await Job.create({ ...data, companyLogo, slug: uniqueSlug(`${data.title} ${data.company}`), status: "pending" });
    return {
      ok: true,
      message: "Your job was submitted. Our team will review it and publish it shortly, usually within 24 hours.",
    };
  } catch (e) {
    return { error: e instanceof Error ? e.message : "Something went wrong. Please try again." };
  }
}

/* ---------------- Admin ---------------- */

export async function login(_prev: FormState, fd: FormData): Promise<FormState> {
  if (!checkPassword(String(fd.get("password") ?? ""))) return { error: "Wrong password." };
  await createSession();
  redirect("/admin");
}

export async function logout() {
  await destroySession();
  redirect("/admin/login");
}

export async function adminCreateJob(_prev: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  try {
    const data = readJob(fd);
    const companyLogo = await uploadLogo(fd.get("logo"));
    await connectDB();
    const slug = uniqueSlug(`${data.title} ${data.company}`);
    await Job.create({ ...data, companyLogo, slug, featured: fd.get("featured") === "on", status: "published" });
  } catch (e) {
    return { error: e instanceof Error ? e.message : "Could not save the job." };
  }
  updateTag("jobs");
  redirect("/admin?tab=jobs");
}

export async function adminCreateScholarship(_prev: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  try {
    const data = {
      title: str(fd, "title", 160),
      provider: str(fd, "provider", 120),
      country: str(fd, "country", 60),
      level: str(fd, "level", 40),
      funding: str(fd, "funding", 40),
      fieldOfStudy: str(fd, "fieldOfStudy", 160),
      description: str(fd, "description", 15000),
      eligibility: str(fd, "eligibility", 10000),
      benefits: str(fd, "benefits", 5000),
      applyUrl: validUrl(str(fd, "applyUrl", 500)),
      deadline: parseDeadline(str(fd, "deadline", 20)),
    };
    requireFields({
      title: data.title,
      provider: data.provider,
      country: data.country,
      description: data.description,
      "application link": data.applyUrl,
    });
    oneOf(data.level, STUDY_LEVELS, "study level");
    oneOf(data.funding, FUNDING_TYPES, "funding type");
    const providerLogo = await uploadLogo(fd.get("logo"));
    await connectDB();
    await Scholarship.create({
      ...data,
      providerLogo,
      slug: uniqueSlug(data.title),
      featured: fd.get("featured") === "on",
      status: "published",
    });
  } catch (e) {
    return { error: e instanceof Error ? e.message : "Could not save the scholarship." };
  }
  updateTag("scholarships");
  redirect("/admin?tab=scholarships");
}

const STATUSES = ["pending", "published", "rejected"] as const;

export async function setListingStatus(fd: FormData) {
  if (!(await isAdmin())) redirect("/admin/login");
  const kind = String(fd.get("kind"));
  const id = String(fd.get("id"));
  const status = String(fd.get("status"));
  if (!STATUSES.includes(status as (typeof STATUSES)[number])) return;
  await connectDB();
  if (kind === "job") {
    await Job.updateOne({ _id: id }, { status });
    updateTag("jobs");
  } else if (kind === "scholarship") {
    await Scholarship.updateOne({ _id: id }, { status });
    updateTag("scholarships");
  }
}

export async function toggleFeatured(fd: FormData) {
  if (!(await isAdmin())) redirect("/admin/login");
  const kind = String(fd.get("kind"));
  const id = String(fd.get("id"));
  const featured = fd.get("featured") === "true";
  await connectDB();
  if (kind === "job") {
    await Job.updateOne({ _id: id }, { featured });
    updateTag("jobs");
  } else if (kind === "scholarship") {
    await Scholarship.updateOne({ _id: id }, { featured });
    updateTag("scholarships");
  }
}

export async function deleteListing(fd: FormData) {
  if (!(await isAdmin())) redirect("/admin/login");
  const kind = String(fd.get("kind"));
  const id = String(fd.get("id"));
  await connectDB();
  if (kind === "job") {
    await Job.deleteOne({ _id: id });
    updateTag("jobs");
  } else if (kind === "scholarship") {
    await Scholarship.deleteOne({ _id: id });
    updateTag("scholarships");
  }
}
