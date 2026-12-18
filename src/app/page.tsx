import Link from "next/link";
import { Suspense } from "react";
import { getHomeData } from "@/lib/data";
import { CardSkeleton, EmptyState, JobCard, ScholarshipCard } from "@/components/Cards";
import { LOCATIONS } from "@/lib/constants";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Suspense fallback={<HomeSkeleton />}>
        <HomeListings />
      </Suspense>
      <EmployerBand />
    </>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="grain absolute inset-0 opacity-70" aria-hidden />
      <div className="absolute -right-32 -top-32 size-[420px] rounded-full bg-sun/25 blur-3xl" aria-hidden />
      <div className="absolute -bottom-40 -left-24 size-[380px] rounded-full bg-sky/15 blur-3xl" aria-hidden />
      <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-14 sm:px-6 sm:pb-24 sm:pt-20">
        <p className="inline-flex items-center gap-2 rounded-full border border-line bg-white/80 px-3 py-1 text-xs font-medium text-ink/70">
          <span className="flex gap-0.5" aria-hidden>
            <span className="h-2.5 w-1 rounded-sm bg-sky" />
            <span className="h-2.5 w-1 rounded-sm bg-sun" />
            <span className="h-2.5 w-1 rounded-sm bg-brand" />
          </span>
          Rwanda&apos;s home for careers and study opportunities
        </p>
        <h1 className="font-display mt-6 max-w-3xl text-[42px] font-bold leading-[1.02] sm:text-6xl lg:text-7xl">
          Find the work that{" "}
          <span className="relative whitespace-nowrap text-brand">
            moves you
            <svg className="absolute -bottom-2 left-0 h-3 w-full text-sun" viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden>
              <path d="M2 9c40-6 120-8 196-3" stroke="currentColor" strokeWidth="5" fill="none" strokeLinecap="round" />
            </svg>
          </span>{" "}
          forward.
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/70">
          Jobs, internships and scholarships from employers and institutions across Rwanda and beyond, in one place.
        </p>

        <form
          action="/jobs"
          className="mt-9 flex max-w-3xl flex-col gap-2 rounded-2xl border border-line bg-white p-2 shadow-[0_20px_50px_-25px_rgba(15,29,23,0.35)] sm:flex-row"
        >
          <label className="sr-only" htmlFor="hero-q">
            Keyword
          </label>
          <input id="hero-q" name="q" placeholder="Job title, company or skill" className="min-w-0 flex-1 rounded-xl px-4 py-3 text-base outline-none" />
          <label className="sr-only" htmlFor="hero-loc">
            Location
          </label>
          <select
            id="hero-loc"
            name="location"
            defaultValue=""
            className="rounded-xl bg-paper/70 px-4 py-3 text-base text-ink/80 outline-none sm:w-48"
          >
            <option value="">All locations</option>
            {LOCATIONS.map((l) => (
              <option key={l}>{l}</option>
            ))}
          </select>
          <button className="btn-primary !rounded-xl !px-7 !py-3 text-base">Search jobs</button>
        </form>

        <div className="mt-6 flex flex-wrap items-center gap-2 text-sm text-ink/60">
          <span>Popular:</span>
          {[
            ["Internships", "/jobs?type=Internship"],
            ["IT jobs", "/jobs?category=Information+Technology"],
            ["NGO jobs", "/jobs?category=NGO+%26+Development"],
            ["Fully funded scholarships", "/scholarships?funding=Fully+funded"],
          ].map(([label, href]) => (
            <Link
              key={href}
              href={href}
              className="rounded-full border border-line bg-white/70 px-3 py-1 transition hover:border-brand hover:text-brand"
            >
              {label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

async function HomeListings() {
  const { jobs, scholarships, stats, categories } = await getHomeData();
  return (
    <>
      <section className="mx-auto -mt-px max-w-6xl px-4 sm:px-6">
        <dl className="grid grid-cols-3 divide-x divide-line rounded-b-2xl border-x border-b border-line bg-white">
          {(
            [
              ["Open jobs", stats.jobs],
              ["Scholarships", stats.scholarships],
              ["Employers", stats.companies],
            ] as const
          ).map(([label, value]) => (
            <div key={label} className="px-4 py-5 text-center sm:py-6">
              <dt className="text-xs uppercase tracking-wider text-muted sm:text-sm">{label}</dt>
              <dd className="font-display mt-1 text-2xl font-bold text-ink sm:text-3xl">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mx-auto mt-16 max-w-6xl px-4 sm:px-6">
        <SectionHead title="Latest jobs" subtitle="Fresh openings from employers across Rwanda" href="/jobs" cta="Browse all jobs" />
        {jobs.length ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {jobs.map((j) => (
              <JobCard key={j._id} job={j} />
            ))}
          </div>
        ) : (
          <EmptyState title="No open jobs yet">New listings appear here as soon as they are published.</EmptyState>
        )}
      </section>

      {categories.length > 0 && (
        <section className="mx-auto mt-16 max-w-6xl px-4 sm:px-6">
          <SectionHead title="Browse by field" subtitle="Find openings in the area you know best" />
          <div className="flex flex-wrap gap-2.5">
            {categories.map((c) => (
              <Link
                key={c.name}
                href={`/jobs?category=${encodeURIComponent(c.name)}`}
                className="group flex items-center gap-2 rounded-xl border border-line bg-white px-4 py-2.5 text-sm font-medium transition hover:border-brand hover:bg-brand hover:text-white"
              >
                {c.name}
                <span className="rounded-md bg-brand-soft px-1.5 text-xs text-brand group-hover:bg-white/20 group-hover:text-white">
                  {c.count}
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="mt-20 bg-sky-soft/60 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHead
            title="Scholarships closing soon"
            subtitle="Study in Rwanda and abroad: funded places for Rwandan students"
            href="/scholarships"
            cta="See all scholarships"
          />
          {scholarships.length ? (
            <div className="grid gap-4 sm:grid-cols-2">
              {scholarships.map((s) => (
                <ScholarshipCard key={s._id} s={s} />
              ))}
            </div>
          ) : (
            <EmptyState title="No open scholarships right now">Check back soon.</EmptyState>
          )}
        </div>
      </section>
    </>
  );
}

function SectionHead({ title, subtitle, href, cta }: { title: string; subtitle?: string; href?: string; cta?: string }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h2 className="font-display text-3xl font-bold">{title}</h2>
        {subtitle && <p className="mt-1 text-muted">{subtitle}</p>}
      </div>
      {href && (
        <Link href={href} className="text-sm font-semibold text-brand hover:underline">
          {cta} →
        </Link>
      )}
    </div>
  );
}

function HomeSkeleton() {
  return (
    <div className="mx-auto mt-16 max-w-6xl px-4 sm:px-6">
      <div className="mb-6 h-9 w-48 animate-pulse rounded-lg bg-line/60" />
      <CardSkeleton />
    </div>
  );
}

function EmployerBand() {
  return (
    <section className="mx-auto mt-20 max-w-6xl px-4 sm:px-6">
      <div className="relative overflow-hidden rounded-3xl bg-brand px-6 py-12 text-white sm:px-12 sm:py-14">
        <div className="absolute -right-16 -top-16 size-64 rounded-full bg-sun/30 blur-2xl" aria-hidden />
        <div className="relative grid items-center gap-8 md:grid-cols-[1.5fr_1fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-sun">For employers</p>
            <h2 className="font-display mt-2 text-3xl font-bold sm:text-4xl">Hiring in Rwanda? Reach qualified candidates fast.</h2>
            <p className="mt-3 max-w-lg text-white/75">
              Post your vacancy in minutes. We review every listing to keep Workline trusted by job seekers.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 md:justify-end">
            <Link href="/post-job" className="btn-sun">
              Post a job, free
            </Link>
            <Link href="/hire" className="btn border border-white/30 text-white hover:bg-white/10">
              How it works
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
