import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Hire in Rwanda",
  description: "Post vacancies and internships on Workline and reach job seekers across Rwanda.",
};

const STEPS = [
  { n: "01", title: "Post your vacancy", body: "Tell us about the role, where it is and how to apply. Add your logo so candidates recognise you." },
  { n: "02", title: "We review it", body: "Our team checks every listing for accuracy and fraud, usually within 24 hours, then publishes it." },
  { n: "03", title: "Candidates apply to you", body: "Applications go straight to your link or inbox. Workline never stands between you and your applicants." },
];

const WHY = [
  ["Focused on Rwanda", "Every job seeker on Workline is looking for work in Rwanda, from Kigali to every district."],
  ["Free to post", "Standard listings cost nothing. Featured placement on the home page is available on request."],
  ["Trusted listings", "Manual review keeps scams off the site, so candidates trust what they read and apply with confidence."],
  ["Search friendly", "Each job is published with structured data so it can appear in search engines' job results."],
];

export default function HirePage() {
  return (
    <>
      <PageHeader eyebrow="For employers" title="Hire great people in Rwanda">
        Workline connects your organisation with graduates, professionals and interns across the country.
      </PageHeader>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-5 md:grid-cols-3">
          {STEPS.map((s) => (
            <div key={s.n} className="rounded-2xl border border-line bg-white p-6">
              <span className="font-display text-4xl font-bold text-sun">{s.n}</span>
              <h2 className="font-display mt-3 text-xl font-semibold">{s.title}</h2>
              <p className="mt-2 leading-relaxed text-muted">{s.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 grid gap-10 md:grid-cols-[1fr_1.3fr]">
          <div>
            <h2 className="font-display text-3xl font-bold">Why employers use Workline</h2>
            <p className="mt-3 text-muted">Simple, local and focused on getting your vacancy in front of the right people.</p>
            <Link href="/post-job" className="btn-primary mt-6">
              Post a job now
            </Link>
          </div>
          <dl className="grid gap-4 sm:grid-cols-2">
            {WHY.map(([t, b]) => (
              <div key={t} className="rounded-2xl bg-brand-soft/60 p-5">
                <dt className="font-semibold text-brand">{t}</dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-ink/75">{b}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
