import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getJob, getRelatedJobs, type JobDTO } from "@/lib/data";
import { formatDate } from "@/lib/utils";
import { SITE_NAME, SITE_URL } from "@/lib/constants";
import { DeadlinePill, JobCard, Tag } from "@/components/Cards";
import { OrgLogo } from "@/components/OrgLogo";
import { BackLink, DetailSkeleton, Fact, SafetyNote, Section } from "@/components/DetailParts";

export async function generateMetadata({ params }: PageProps<"/jobs/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const job = await getJob(slug);
  if (!job) return { title: "Job not found", robots: { index: false } };
  const description = `${job.company} is hiring a ${job.title} in ${job.location}, Rwanda. ${job.type}. ${job.description.slice(0, 120)}…`;
  return {
    title: `${job.title} at ${job.company}`,
    description,
    alternates: { canonical: `/jobs/${job.slug}` },
    openGraph: { title: `${job.title} at ${job.company}`, description, type: "article" },
  };
}

export default function JobPage({ params }: PageProps<"/jobs/[slug]">) {
  return (
    <Suspense fallback={<DetailSkeleton />}>
      <JobDetail params={params} />
    </Suspense>
  );
}

async function JobDetail({ params }: { params: PageProps<"/jobs/[slug]">["params"] }) {
  const { slug } = await params;
  const job = await getJob(slug);
  if (!job) notFound();
  const related = await getRelatedJobs(job.category, job.slug);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jobJsonLd(job) }} />
      <div className="border-b border-line bg-white/50">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
          <BackLink href="/jobs">All jobs</BackLink>
          <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-center">
            <OrgLogo name={job.company} src={job.companyLogo} size={72} />
            <div>
              <h1 className="font-display text-3xl font-bold leading-tight sm:text-4xl">{job.title}</h1>
              <p className="mt-1 text-lg text-muted">{job.company}</p>
            </div>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            <Tag tone="brand">{job.type}</Tag>
            <Tag>📍 {job.location}</Tag>
            <Tag>{job.category}</Tag>
            {job.experience && <Tag>{job.experience}</Tag>}
            {job.salary && <Tag tone="sun">{job.salary}</Tag>}
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_330px]">
        <article className="space-y-8">
          <Section title="About the role">
            <div className="prose-listing">{job.description}</div>
          </Section>
          {job.requirements && (
            <Section title="Requirements">
              <div className="prose-listing">{job.requirements}</div>
            </Section>
          )}
          {job.howToApply && (
            <Section title="How to apply">
              <div className="prose-listing">{job.howToApply}</div>
            </Section>
          )}
        </article>

        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl border border-line bg-white p-5">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm font-semibold">Deadline</span>
              <DeadlinePill days={job.daysLeft} deadline={job.deadline} />
            </div>
            <dl>
              <Fact label="Closing date" value={formatDate(job.deadline)} />
              <Fact label="Posted" value={formatDate(job.createdAt)} />
              <Fact label="Job type" value={job.type} />
              <Fact label="Location" value={job.location} />
              <Fact label="Salary" value={job.salary} />
            </dl>
            <div className="mt-5 grid gap-2">
              {job.applyUrl && (
                <a href={job.applyUrl} target="_blank" rel="noopener noreferrer nofollow" className="btn-primary w-full">
                  Apply now ↗
                </a>
              )}
              {job.applyEmail && (
                <a
                  href={`mailto:${job.applyEmail}?subject=${encodeURIComponent(`Application: ${job.title}`)}`}
                  className={`${job.applyUrl ? "btn-ghost" : "btn-primary"} w-full`}
                >
                  Apply by email
                </a>
              )}
            </div>
          </div>
          <SafetyNote />
        </aside>
      </div>

      {related.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="font-display mb-5 text-2xl font-bold">Similar jobs</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((j) => (
              <JobCard key={j._id} job={j} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}

const TYPE_MAP: Record<string, string> = {
  "Full-time": "FULL_TIME",
  "Part-time": "PART_TIME",
  Contract: "CONTRACTOR",
  Internship: "INTERN",
  Volunteer: "VOLUNTEER",
  Remote: "OTHER",
};

function jobJsonLd(job: JobDTO) {
  const data = {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: [job.description, job.requirements].filter(Boolean).join("\n\n"),
    datePosted: job.createdAt,
    ...(job.deadline ? { validThrough: job.deadline } : {}),
    employmentType: TYPE_MAP[job.type] ?? "OTHER",
    hiringOrganization: { "@type": "Organization", name: job.company, ...(job.companyLogo ? { logo: job.companyLogo } : {}) },
    ...(job.location === "Remote"
      ? { jobLocationType: "TELECOMMUTE", applicantLocationRequirements: { "@type": "Country", name: "Rwanda" } }
      : {
          jobLocation: {
            "@type": "Place",
            address: { "@type": "PostalAddress", addressLocality: job.location, addressCountry: "RW" },
          },
        }),
    url: `${SITE_URL}/jobs/${job.slug}`,
    provider: { "@type": "Organization", name: SITE_NAME },
  };
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
