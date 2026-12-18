import Link from "next/link";
import { Brand } from "./Brand";
import { MobileNav } from "./MobileNav";

export const NAV = [
  { href: "/jobs", label: "Jobs" },
  { href: "/scholarships", label: "Scholarships" },
  { href: "/jobs?type=Internship", label: "Internships" },
  { href: "/hire", label: "For employers" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-paper/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4 sm:px-6">
        <Brand />
        <nav className="hidden items-center gap-1 md:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2 text-[15px] font-medium text-ink/75 transition hover:bg-ink/5 hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/post-job" className="btn-primary hidden !px-4 !py-2 text-sm sm:inline-flex">
            Post a job
          </Link>
          <MobileNav items={NAV} />
        </div>
      </div>
    </header>
  );
}
