import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import type { QueryFilter } from "mongoose";
import { connectDB } from "./db";
import { Job, type JobDoc } from "@/models/Job";
import { Scholarship, type ScholarshipDoc } from "@/models/Scholarship";
import { daysLeft, escapeRegex } from "./utils";

type Serialized<T> = {
  [K in keyof T]: T[K] extends Date ? string : T[K] extends Date | null | undefined ? string | null : T[K];
};

export type JobDTO = Serialized<Omit<JobDoc, "createdAt" | "updatedAt" | "deadline">> & {
  _id: string;
  deadline: string | null;
  createdAt: string;
  updatedAt: string;
  daysLeft?: number | null;
};

export type ScholarshipDTO = Serialized<Omit<ScholarshipDoc, "createdAt" | "updatedAt" | "deadline">> & {
  _id: string;
  deadline: string | null;
  createdAt: string;
  updatedAt: string;
  daysLeft?: number | null;
};

/** Turn lean Mongo docs into plain JSON (ObjectIds and Dates become strings). */
function plain<T>(value: unknown): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

/** Adds `daysLeft` to listings. Only call inside a "use cache" scope (it reads the clock). */
function withDays<T extends { deadline?: string | null }>(items: T[]): (T & { daysLeft: number | null })[] {
  const now = Date.now();
  return items.map((i) => ({ ...i, daysLeft: daysLeft(i.deadline, now) }));
}

/** Published and not past its deadline (deadline is the end of that day). */
function openFilter() {
  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);
  return {
    status: "published" as const,
    $or: [{ deadline: null }, { deadline: { $exists: false } }, { deadline: { $gte: startOfToday } }],
  };
}

export type JobFilters = { q?: string; category?: string; location?: string; type?: string; page?: number };
export type ScholarshipFilters = { q?: string; level?: string; funding?: string; country?: string; page?: number };

export const PAGE_SIZE = 12;

export async function getJobs(filters: JobFilters = {}) {
  "use cache";
  cacheLife("minutes");
  cacheTag("jobs");
  await connectDB();

  const and: QueryFilter<JobDoc>[] = [openFilter() as QueryFilter<JobDoc>];
  if (filters.q) {
    const rx = new RegExp(escapeRegex(filters.q), "i");
    and.push({ $or: [{ title: rx }, { company: rx }, { description: rx }, { category: rx }] });
  }
  if (filters.category) and.push({ category: filters.category });
  if (filters.location) and.push({ location: filters.location });
  if (filters.type) and.push({ type: filters.type });

  const query = { $and: and };
  const page = Math.max(1, filters.page ?? 1);
  const [items, total] = await Promise.all([
    Job.find(query)
      .sort({ featured: -1, createdAt: -1 })
      .skip((page - 1) * PAGE_SIZE)
      .limit(PAGE_SIZE)
      .lean(),
    Job.countDocuments(query),
  ]);
  return { items: withDays(plain<JobDTO[]>(items)), total, page, pages: Math.max(1, Math.ceil(total / PAGE_SIZE)) };
}

export async function getJob(slug: string) {
  "use cache";
  cacheLife("minutes");
  cacheTag("jobs", `job:${slug}`);
  await connectDB();
  const job = await Job.findOne({ slug, status: "published" }).lean();
  return job ? withDays([plain<JobDTO>(job)])[0] : null;
}

export async function getRelatedJobs(category: string, excludeSlug: string) {
  "use cache";
  cacheLife("minutes");
  cacheTag("jobs");
  await connectDB();
  const items = await Job.find({ ...openFilter(), category, slug: { $ne: excludeSlug } })
    .sort({ createdAt: -1 })
    .limit(4)
    .lean();
  return withDays(plain<JobDTO[]>(items));
}

export async function getScholarships(filters: ScholarshipFilters = {}) {
  "use cache";
  cacheLife("minutes");
  cacheTag("scholarships");
  await connectDB();

  const and: QueryFilter<ScholarshipDoc>[] = [openFilter() as QueryFilter<ScholarshipDoc>];
  if (filters.q) {
    const rx = new RegExp(escapeRegex(filters.q), "i");
    and.push({ $or: [{ title: rx }, { provider: rx }, { description: rx }, { fieldOfStudy: rx }] });
  }
  if (filters.level) and.push({ level: filters.level });
  if (filters.funding) and.push({ funding: filters.funding });
  if (filters.country) and.push({ country: new RegExp(`^${escapeRegex(filters.country)}$`, "i") });

  const query = { $and: and };
  const page = Math.max(1, filters.page ?? 1);
  const [items, total] = await Promise.all([
    Scholarship.find(query)
      .sort({ featured: -1, deadline: 1, createdAt: -1 })
      .skip((page - 1) * PAGE_SIZE)
      .limit(PAGE_SIZE)
      .lean(),
    Scholarship.countDocuments(query),
  ]);
  return { items: withDays(plain<ScholarshipDTO[]>(items)), total, page, pages: Math.max(1, Math.ceil(total / PAGE_SIZE)) };
}

export async function getScholarship(slug: string) {
  "use cache";
  cacheLife("minutes");
  cacheTag("scholarships", `scholarship:${slug}`);
  await connectDB();
  const s = await Scholarship.findOne({ slug, status: "published" }).lean();
  return s ? withDays([plain<ScholarshipDTO>(s)])[0] : null;
}

export async function getScholarshipCountries() {
  "use cache";
  cacheLife("hours");
  cacheTag("scholarships");
  await connectDB();
  const countries: string[] = await Scholarship.distinct("country", { status: "published" });
  return countries.sort();
}

export async function getHomeData() {
  "use cache";
  cacheLife("minutes");
  cacheTag("jobs", "scholarships");
  await connectDB();
  const [jobs, scholarships, jobCount, scholarshipCount, companies, categoryCounts] = await Promise.all([
    Job.find(openFilter()).sort({ featured: -1, createdAt: -1 }).limit(6).lean(),
    Scholarship.find(openFilter()).sort({ featured: -1, deadline: 1 }).limit(4).lean(),
    Job.countDocuments(openFilter()),
    Scholarship.countDocuments(openFilter()),
    Job.distinct("company", { status: "published" }),
    Job.aggregate<{ _id: string; count: number }>([
      { $match: openFilter() },
      { $group: { _id: "$category", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]),
  ]);
  return {
    jobs: withDays(plain<JobDTO[]>(jobs)),
    scholarships: withDays(plain<ScholarshipDTO[]>(scholarships)),
    stats: { jobs: jobCount, scholarships: scholarshipCount, companies: companies.length },
    categories: categoryCounts.map((c) => ({ name: c._id, count: c.count })),
  };
}

export async function getSitemapEntries() {
  "use cache";
  cacheLife("hours");
  cacheTag("jobs", "scholarships");
  await connectDB();
  const [jobs, scholarships] = await Promise.all([
    Job.find({ status: "published" }, { slug: 1, updatedAt: 1 }).lean(),
    Scholarship.find({ status: "published" }, { slug: 1, updatedAt: 1 }).lean(),
  ]);
  return plain<{ jobs: { slug: string; updatedAt: string }[]; scholarships: { slug: string; updatedAt: string }[] }>({
    jobs,
    scholarships,
  });
}

/* ---------- Admin (uncached, always fresh) ---------- */

export async function adminListJobs(status?: "pending" | "published" | "rejected") {
  await connectDB();
  const items = await Job.find(status ? { status } : {}).sort({ createdAt: -1 }).limit(200).lean();
  return plain<JobDTO[]>(items);
}

export async function adminListScholarships(status?: "pending" | "published" | "rejected") {
  await connectDB();
  const items = await Scholarship.find(status ? { status } : {}).sort({ createdAt: -1 }).limit(200).lean();
  return plain<ScholarshipDTO[]>(items);
}

export async function adminCounts() {
  await connectDB();
  const [pendingJobs, publishedJobs, pendingScholarships, publishedScholarships] = await Promise.all([
    Job.countDocuments({ status: "pending" }),
    Job.countDocuments({ status: "published" }),
    Scholarship.countDocuments({ status: "pending" }),
    Scholarship.countDocuments({ status: "published" }),
  ]);
  return { pendingJobs, publishedJobs, pendingScholarships, publishedScholarships };
}
