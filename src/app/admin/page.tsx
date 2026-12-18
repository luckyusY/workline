import Link from "next/link";
import { Suspense } from "react";
import { requireAdmin } from "@/lib/auth";
import { adminCounts, adminListJobs, adminListScholarships, type JobDTO, type ScholarshipDTO } from "@/lib/data";
import { deleteListing, logout, setListingStatus, toggleFeatured } from "@/lib/actions";
import { formatDate } from "@/lib/utils";
import { pick } from "@/lib/search-params";
import { ConfirmButton } from "./ConfirmButton";

const TABS = [
  { key: "pending", label: "Pending review" },
  { key: "jobs", label: "Jobs" },
  { key: "scholarships", label: "Scholarships" },
] as const;

export default function AdminPage({ searchParams }: PageProps<"/admin">) {
  return (
    <Suspense fallback={<p className="text-muted">Loading dashboard…</p>}>
      <Dashboard searchParams={searchParams} />
    </Suspense>
  );
}

async function Dashboard({ searchParams }: { searchParams: PageProps<"/admin">["searchParams"] }) {
  await requireAdmin();
  const sp = await searchParams;
  const tab = pick(sp, "tab", TABS.map((t) => t.key)) ?? "pending";
  const counts = await adminCounts();

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold">Dashboard</h1>
          <p className="text-muted">Review submissions and manage listings.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/admin/jobs/new" className="btn-primary !py-2 text-sm">
            + New job
          </Link>
          <Link href="/admin/scholarships/new" className="btn !py-2 bg-sky text-sm text-white">
            + New scholarship
          </Link>
          <form action={logout}>
            <button className="btn-ghost !py-2 text-sm">Sign out</button>
          </form>
        </div>
      </div>

      <dl className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
        {(
          [
            ["Pending jobs", counts.pendingJobs],
            ["Published jobs", counts.publishedJobs],
            ["Pending scholarships", counts.pendingScholarships],
            ["Published scholarships", counts.publishedScholarships],
          ] as const
        ).map(([l, v]) => (
          <div key={l} className="rounded-2xl border border-line bg-white p-4">
            <dt className="text-xs uppercase tracking-wider text-muted">{l}</dt>
            <dd className="font-display mt-1 text-3xl font-bold">{v}</dd>
          </div>
        ))}
      </dl>

      <nav className="mt-8 flex gap-1 border-b border-line">
        {TABS.map((t) => (
          <Link
            key={t.key}
            href={`/admin?tab=${t.key}`}
            className={`-mb-px border-b-2 px-4 py-2.5 text-sm font-medium ${
              tab === t.key ? "border-brand text-brand" : "border-transparent text-muted hover:text-ink"
            }`}
          >
            {t.label}
          </Link>
        ))}
      </nav>

      <div className="mt-6">
        {tab === "pending" && <PendingTab />}
        {tab === "jobs" && <JobsTab />}
        {tab === "scholarships" && <ScholarshipsTab />}
      </div>
    </>
  );
}

async function PendingTab() {
  const [jobs, scholarships] = await Promise.all([adminListJobs("pending"), adminListScholarships("pending")]);
  if (!jobs.length && !scholarships.length) return <p className="py-10 text-center text-muted">Nothing waiting for review. 🎉</p>;
  return (
    <div className="space-y-3">
      {jobs.map((j) => (
        <JobRow key={j._id} job={j} expanded />
      ))}
      {scholarships.map((s) => (
        <ScholarshipRow key={s._id} s={s} />
      ))}
    </div>
  );
}

async function JobsTab() {
  const jobs = await adminListJobs();
  if (!jobs.length) return <p className="py-10 text-center text-muted">No jobs yet.</p>;
  return (
    <div className="space-y-3">
      {jobs.map((j) => (
        <JobRow key={j._id} job={j} />
      ))}
    </div>
  );
}

async function ScholarshipsTab() {
  const items = await adminListScholarships();
  if (!items.length) return <p className="py-10 text-center text-muted">No scholarships yet.</p>;
  return (
    <div className="space-y-3">
      {items.map((s) => (
        <ScholarshipRow key={s._id} s={s} />
      ))}
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const tone =
    status === "published" ? "bg-brand-soft text-brand" : status === "pending" ? "bg-sun-soft text-[#7a5d00]" : "bg-danger/10 text-danger";
  return <span className={`rounded-full px-2 py-0.5 text-xs font-semibold capitalize ${tone}`}>{status}</span>;
}

function RowActions({ kind, id, status, featured, slug }: { kind: "job" | "scholarship"; id: string; status: string; featured: boolean; slug: string }) {
  const base = kind === "job" ? "/jobs" : "/scholarships";
  return (
    <div className="flex flex-wrap items-center gap-2">
      {status !== "published" && (
        <form action={setListingStatus}>
          <input type="hidden" name="kind" value={kind} />
          <input type="hidden" name="id" value={id} />
          <input type="hidden" name="status" value="published" />
          <button className="btn-primary !px-3 !py-1.5 text-xs">Publish</button>
        </form>
      )}
      {status === "pending" && (
        <form action={setListingStatus}>
          <input type="hidden" name="kind" value={kind} />
          <input type="hidden" name="id" value={id} />
          <input type="hidden" name="status" value="rejected" />
          <button className="btn-ghost !px-3 !py-1.5 text-xs">Reject</button>
        </form>
      )}
      {status === "published" && (
        <>
          <Link href={`${base}/${slug}`} target="_blank" className="btn-ghost !px-3 !py-1.5 text-xs">
            View ↗
          </Link>
          <form action={toggleFeatured}>
            <input type="hidden" name="kind" value={kind} />
            <input type="hidden" name="id" value={id} />
            <input type="hidden" name="featured" value={String(!featured)} />
            <button className="btn-ghost !px-3 !py-1.5 text-xs">{featured ? "★ Unfeature" : "☆ Feature"}</button>
          </form>
          <form action={setListingStatus}>
            <input type="hidden" name="kind" value={kind} />
            <input type="hidden" name="id" value={id} />
            <input type="hidden" name="status" value="pending" />
            <button className="btn-ghost !px-3 !py-1.5 text-xs">Unpublish</button>
          </form>
        </>
      )}
      <form action={deleteListing}>
        <input type="hidden" name="kind" value={kind} />
        <input type="hidden" name="id" value={id} />
        <ConfirmButton message="Delete this listing permanently?" className="btn !px-3 !py-1.5 text-xs text-danger hover:bg-danger/10">
          Delete
        </ConfirmButton>
      </form>
    </div>
  );
}

function JobRow({ job, expanded = false }: { job: JobDTO; expanded?: boolean }) {
  return (
    <div className="rounded-2xl border border-line bg-white p-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded bg-brand px-1.5 py-0.5 text-[10px] font-bold uppercase text-white">Job</span>
            <StatusBadge status={job.status} />
            {job.featured && <span className="text-xs font-semibold text-[#7a5d00]">★ Featured</span>}
          </div>
          <p className="mt-1.5 font-semibold">{job.title}</p>
          <p className="text-sm text-muted">
            {job.company} · {job.location} · {job.type} · Deadline {formatDate(job.deadline)}
          </p>
          {job.contactEmail && <p className="text-xs text-muted">Submitted by {job.contactEmail}</p>}
        </div>
        <RowActions kind="job" id={job._id} status={job.status} featured={job.featured} slug={job.slug} />
      </div>
      {expanded && (
        <details className="mt-3 text-sm">
          <summary className="cursor-pointer font-medium text-brand">Read full listing</summary>
          <div className="prose-listing mt-3 rounded-xl bg-paper p-4 text-sm">
            {job.description}
            {job.requirements && `\n\nRequirements:\n${job.requirements}`}
            {`\n\nApply: ${[job.applyUrl, job.applyEmail, job.howToApply].filter(Boolean).join(" · ")}`}
          </div>
        </details>
      )}
    </div>
  );
}

function ScholarshipRow({ s }: { s: ScholarshipDTO }) {
  return (
    <div className="rounded-2xl border border-line bg-white p-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded bg-sky px-1.5 py-0.5 text-[10px] font-bold uppercase text-white">Scholarship</span>
            <StatusBadge status={s.status} />
            {s.featured && <span className="text-xs font-semibold text-[#7a5d00]">★ Featured</span>}
          </div>
          <p className="mt-1.5 font-semibold">{s.title}</p>
          <p className="text-sm text-muted">
            {s.provider} · {s.country} · {s.level} · Deadline {formatDate(s.deadline)}
          </p>
        </div>
        <RowActions kind="scholarship" id={s._id} status={s.status} featured={s.featured} slug={s.slug} />
      </div>
    </div>
  );
}
