import type { Metadata } from "next";
import { Suspense } from "react";
import { getScholarshipCountries, getScholarships } from "@/lib/data";
import { FUNDING_TYPES, STUDY_LEVELS } from "@/lib/constants";
import { pick, pickPage } from "@/lib/search-params";
import { CardSkeleton, EmptyState, ScholarshipCard } from "@/components/Cards";
import { FilterForm } from "@/components/FilterForm";
import { Pagination } from "@/components/Pagination";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Scholarships for Rwandan students",
  description:
    "Fully and partially funded scholarships for Rwandan students: undergraduate, masters, PhD and short courses, in Rwanda and abroad.",
  alternates: { canonical: "/scholarships" },
};

export default function ScholarshipsPage({ searchParams }: PageProps<"/scholarships">) {
  return (
    <>
      <PageHeader eyebrow="Scholarships" title="Scholarships for Rwandans" tone="sky">
        Funded study opportunities in Rwanda and around the world, sorted by closing date.
      </PageHeader>
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <Suspense fallback={<CardSkeleton />}>
          <ScholarshipResults searchParams={searchParams} />
        </Suspense>
      </div>
    </>
  );
}

async function ScholarshipResults({ searchParams }: { searchParams: PageProps<"/scholarships">["searchParams"] }) {
  const sp = await searchParams;
  const countries = await getScholarshipCountries();
  const filters = {
    q: pick(sp, "q"),
    level: pick(sp, "level", STUDY_LEVELS),
    funding: pick(sp, "funding", FUNDING_TYPES),
    country: pick(sp, "country", countries),
  };
  const { items, total, page, pages } = await getScholarships({ ...filters, page: pickPage(sp) });

  return (
    <>
      <FilterForm
        action="/scholarships"
        q={filters.q}
        qPlaceholder="Search scholarship, university or field"
        filters={[
          { name: "level", label: "Study level", all: "All levels", options: STUDY_LEVELS, value: filters.level },
          { name: "funding", label: "Funding", all: "Any funding", options: FUNDING_TYPES, value: filters.funding },
          { name: "country", label: "Country", all: "All countries", options: countries, value: filters.country },
        ]}
      />
      <p className="mb-4 mt-8 text-sm text-muted">
        {total} {total === 1 ? "scholarship" : "scholarships"} found
      </p>
      {items.length ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((s) => (
            <ScholarshipCard key={s._id} s={s} />
          ))}
        </div>
      ) : (
        <EmptyState title="No scholarships match your search">Try another level or country.</EmptyState>
      )}
      <Pagination page={page} pages={pages} basePath="/scholarships" params={filters} />
    </>
  );
}
