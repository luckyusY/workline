import type { Metadata } from "next";
import { Suspense } from "react";
import { getJobs } from "@/lib/data";
import { JOB_CATEGORIES, JOB_TYPES, LOCATIONS } from "@/lib/constants";
import { pick, pickPage } from "@/lib/search-params";
import { CardSkeleton, EmptyState, JobCard } from "@/components/Cards";
import { FilterForm } from "@/components/FilterForm";
import { Pagination } from "@/components/Pagination";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Jobs in Rwanda",
  description: "Browse the latest jobs and internships in Kigali and across Rwanda. Filter by field, location and job type.",
  alternates: { canonical: "/jobs" },
};

export default function JobsPage({ searchParams }: PageProps<"/jobs">) {
  return (
    <>
      <PageHeader eyebrow="Jobs" title="Jobs in Rwanda">
        Full-time roles, internships and contracts from employers across the country.
      </PageHeader>
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <Suspense fallback={<CardSkeleton />}>
          <JobResults searchParams={searchParams} />
        </Suspense>
      </div>
    </>
  );
}

async function JobResults({ searchParams }: { searchParams: PageProps<"/jobs">["searchParams"] }) {
  const sp = await searchParams;
  const filters = {
    q: pick(sp, "q"),
    category: pick(sp, "category", JOB_CATEGORIES),
    location: pick(sp, "location", LOCATIONS),
    type: pick(sp, "type", JOB_TYPES),
  };
  const { items, total, page, pages } = await getJobs({ ...filters, page: pickPage(sp) });

  return (
    <>
      <FilterForm
        action="/jobs"
        q={filters.q}
        qPlaceholder="Search job title, company or skill"
        filters={[
          { name: "category", label: "Category", all: "All categories", options: JOB_CATEGORIES, value: filters.category },
          { name: "location", label: "Location", all: "All locations", options: LOCATIONS, value: filters.location },
          { name: "type", label: "Job type", all: "All job types", options: JOB_TYPES, value: filters.type },
        ]}
      />
      <p className="mb-4 mt-8 text-sm text-muted">
        {total} {total === 1 ? "job" : "jobs"} found
      </p>
      {items.length ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((j) => (
            <JobCard key={j._id} job={j} />
          ))}
        </div>
      ) : (
        <EmptyState title="No jobs match your search">Try a different keyword, or clear some filters.</EmptyState>
      )}
      <Pagination page={page} pages={pages} basePath="/jobs" params={filters} />
    </>
  );
}
