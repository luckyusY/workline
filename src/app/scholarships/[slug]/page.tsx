import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getScholarship } from "@/lib/data";
import { formatDate } from "@/lib/utils";
import { DeadlinePill, Tag } from "@/components/Cards";
import { OrgLogo } from "@/components/OrgLogo";
import { BackLink, DetailSkeleton, Fact, SafetyNote, Section } from "@/components/DetailParts";

export async function generateMetadata({ params }: PageProps<"/scholarships/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = await getScholarship(slug);
  if (!s) return { title: "Scholarship not found", robots: { index: false } };
  const description = `${s.funding} ${s.level} scholarship by ${s.provider} (${s.country}). Deadline: ${formatDate(s.deadline)}.`;
  return {
    title: s.title,
    description,
    alternates: { canonical: `/scholarships/${s.slug}` },
    openGraph: { title: s.title, description, type: "article" },
  };
}

export default function ScholarshipPage({ params }: PageProps<"/scholarships/[slug]">) {
  return (
    <Suspense fallback={<DetailSkeleton />}>
      <ScholarshipDetail params={params} />
    </Suspense>
  );
}

async function ScholarshipDetail({ params }: { params: PageProps<"/scholarships/[slug]">["params"] }) {
  const { slug } = await params;
  const s = await getScholarship(slug);
  if (!s) notFound();

  return (
    <>
      <div className="border-b border-line bg-sky-soft/40">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
          <BackLink href="/scholarships">All scholarships</BackLink>
          <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-center">
            <OrgLogo name={s.provider} src={s.providerLogo} size={72} />
            <div>
              <h1 className="font-display text-3xl font-bold leading-tight sm:text-4xl">{s.title}</h1>
              <p className="mt-1 text-lg text-muted">{s.provider}</p>
            </div>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            <Tag tone={s.funding === "Fully funded" ? "sun" : "plain"}>{s.funding}</Tag>
            <Tag tone="sky">{s.level}</Tag>
            <Tag>🌍 {s.country}</Tag>
            {s.fieldOfStudy && <Tag>{s.fieldOfStudy}</Tag>}
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_330px]">
        <article className="space-y-8">
          <Section title="About this scholarship">
            <div className="prose-listing">{s.description}</div>
          </Section>
          {s.eligibility && (
            <Section title="Who can apply">
              <div className="prose-listing">{s.eligibility}</div>
            </Section>
          )}
          {s.benefits && (
            <Section title="What it covers">
              <div className="prose-listing">{s.benefits}</div>
            </Section>
          )}
        </article>

        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl border border-line bg-white p-5">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm font-semibold">Deadline</span>
              <DeadlinePill days={s.daysLeft} deadline={s.deadline} />
            </div>
            <dl>
              <Fact label="Closing date" value={formatDate(s.deadline)} />
              <Fact label="Study level" value={s.level} />
              <Fact label="Funding" value={s.funding} />
              <Fact label="Country" value={s.country} />
              <Fact label="Field" value={s.fieldOfStudy} />
            </dl>
            {s.applyUrl && (
              <a href={s.applyUrl} target="_blank" rel="noopener noreferrer nofollow" className="btn mt-5 w-full bg-sky text-white hover:brightness-95">
                Apply on official site ↗
              </a>
            )}
          </div>
          <SafetyNote />
        </aside>
      </div>
    </>
  );
}
