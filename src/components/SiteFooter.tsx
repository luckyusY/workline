import Link from "next/link";
import { Brand } from "./Brand";

const COLUMNS = [
  {
    title: "Find work",
    links: [
      { href: "/jobs", label: "All jobs" },
      { href: "/jobs?type=Internship", label: "Internships" },
      { href: "/jobs?location=Kigali", label: "Jobs in Kigali" },
      { href: "/jobs?type=Remote", label: "Remote jobs" },
    ],
  },
  {
    title: "Study",
    links: [
      { href: "/scholarships", label: "All scholarships" },
      { href: "/scholarships?funding=Fully+funded", label: "Fully funded" },
      { href: "/scholarships?level=Masters", label: "Masters" },
      { href: "/scholarships?level=Undergraduate", label: "Undergraduate" },
    ],
  },
  {
    title: "Employers",
    links: [
      { href: "/post-job", label: "Post a job" },
      { href: "/hire", label: "Hiring on Workline" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="mt-24 bg-ink text-white/80">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div className="max-w-xs">
          <Brand light />
          <p className="mt-4 text-sm leading-6 text-white/60">
            Jobs, internships and scholarships for people in Rwanda, and a simple way for Rwandan employers to hire.
          </p>
        </div>
        {COLUMNS.map((col) => (
          <div key={col.title}>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-sun">{col.title}</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="transition hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-xs text-white/45 sm:flex-row sm:justify-between sm:px-6">
          <p>Workline · Made in Kigali, Rwanda</p>
          <p>Always apply through the official link. Workline never asks candidates for payment.</p>
        </div>
      </div>
    </footer>
  );
}
