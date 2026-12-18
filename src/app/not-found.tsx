import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <p className="font-display text-7xl font-bold text-sun">404</p>
      <h1 className="font-display mt-4 text-3xl font-bold">This page has moved on</h1>
      <p className="mt-3 text-muted">The listing may have closed or been removed. There are plenty more opportunities waiting.</p>
      <div className="mt-8 flex justify-center gap-3">
        <Link href="/jobs" className="btn-primary">Browse jobs</Link>
        <Link href="/scholarships" className="btn-ghost">Scholarships</Link>
      </div>
    </div>
  );
}
