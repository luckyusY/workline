import Link from "next/link";
import type { JobDTO, ScholarshipDTO } from "@/lib/data";
import { formatDate } from "@/lib/utils";
import { OrgLogo } from "./OrgLogo";

export function DeadlinePill({ days, deadline }: { days?: number | null; deadline: string | null }) {
  if (days == null) return <span className="text-xs text-muted">Open until filled</span>;
  const urgent = days <= 5;
  return (
    <span
      className={`rounded-full px-2.5 py-1 text-xs font-medium ${urgent ? "bg-danger/10 text-danger" : "bg-ink/5 text-ink/70"}`}
      title={`Deadline ${formatDate(deadline)}`}
    >
      {days <= 0 ? "Closes today" : days === 1 ? "1 day left" : `${days} days left`}
    </span>
  );
}

export function Tag({ children, tone = "plain" }: { children: React.ReactNode; tone?: "plain" | "brand" | "sun" | "sky" }) {
  const tones = {
    plain: "bg-white border border-line text-ink/75",
    brand: "bg-brand-soft text-brand",
    sun: "bg-sun-soft text-[#7a5d00]",
    sky: "bg-sky-soft text-[#00658c]",
  };
  return <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ${tones[tone]}`}>{children}</span>;
}

export function JobCard({ job }: { job: JobDTO }) {
  return (
    <Link
      href={`/jobs/${job.slug}`}
      className="group relative flex flex-col gap-4 rounded-2xl border border-line bg-white p-5 transition hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-[0_12px_30px_-12px_rgba(11,110,79,0.25)]"
    >
      {job.featured && (
        <span className="absolute right-4 top-4 rounded-full bg-sun px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-ink">
          Featured
        </span>
      )}
      <div className="flex items-start gap-3.5">
        <OrgLogo name={job.company} src={job.companyLogo} />
        <div className="min-w-0 pr-16">
          <h3 className="font-display text-[17px] font-semibold leading-snug text-ink group-hover:text-brand">{job.title}</h3>
          <p className="mt-0.5 truncate text-sm text-muted">{job.company}</p>
        </div>
      </div>
      <div className="flex flex-wrap gap-1.5">
        <Tag tone="brand">{job.type}</Tag>
        <Tag>📍 {job.location}</Tag>
        {job.salary && <Tag tone="sun">{job.salary}</Tag>}
      </div>
      <div className="mt-auto flex items-center justify-between border-t border-line/70 pt-3.5 text-xs text-muted">
        <span>{job.category}</span>
        <DeadlinePill days={job.daysLeft} deadline={job.deadline} />
      </div>
    </Link>
  );
}

export function ScholarshipCard({ s }: { s: ScholarshipDTO }) {
  return (
    <Link
      href={`/scholarships/${s.slug}`}
      className="group flex flex-col gap-4 rounded-2xl border border-line bg-white p-5 transition hover:-translate-y-0.5 hover:border-sky/40 hover:shadow-[0_12px_30px_-12px_rgba(0,150,207,0.3)]"
    >
      <div className="flex items-start gap-3.5">
        <OrgLogo name={s.provider} src={s.providerLogo} />
        <div className="min-w-0">
          <h3 className="font-display text-[17px] font-semibold leading-snug text-ink group-hover:text-sky">{s.title}</h3>
          <p className="mt-0.5 truncate text-sm text-muted">{s.provider}</p>
        </div>
      </div>
      <div className="flex flex-wrap gap-1.5">
        <Tag tone={s.funding === "Fully funded" ? "sun" : "plain"}>{s.funding}</Tag>
        <Tag tone="sky">{s.level}</Tag>
        <Tag>🌍 {s.country}</Tag>
      </div>
      <div className="mt-auto flex items-center justify-between border-t border-line/70 pt-3.5 text-xs text-muted">
        <span className="truncate pr-2">{s.fieldOfStudy || "All fields"}</span>
        <DeadlinePill days={s.daysLeft} deadline={s.deadline} />
      </div>
    </Link>
  );
}

export function EmptyState({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <div className="grain rounded-2xl border border-dashed border-line bg-white/60 px-6 py-14 text-center">
      <p className="font-display text-xl font-semibold">{title}</p>
      {children && <div className="mt-2 text-sm text-muted">{children}</div>}
    </div>
  );
}

export function CardSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="h-[178px] animate-pulse rounded-2xl border border-line bg-white/70" />
      ))}
    </div>
  );
}
