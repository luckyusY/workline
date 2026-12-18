import Link from "next/link";

export function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-line pt-7">
      <h2 className="font-display mb-3 text-xl font-semibold">{title}</h2>
      {children}
    </section>
  );
}

export function Fact({ label, value }: { label: string; value?: string | null }) {
  if (!value) return null;
  return (
    <div className="flex items-start justify-between gap-4 border-b border-line/70 py-3 text-sm last:border-0">
      <dt className="text-muted">{label}</dt>
      <dd className="text-right font-medium text-ink">{value}</dd>
    </div>
  );
}

export function BackLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="inline-flex items-center gap-1 text-sm font-medium text-muted hover:text-ink">
      ← {children}
    </Link>
  );
}

export function SafetyNote() {
  return (
    <div className="rounded-2xl border border-sun/60 bg-sun-soft p-4 text-sm leading-6 text-ink/80">
      <p className="font-semibold text-ink">Stay safe</p>
      Real employers never ask you to pay to apply or to get a job. If a listing asks for money, do not pay, and tell us.
    </div>
  );
}

export function DetailSkeleton() {
  return (
    <div className="mx-auto max-w-6xl animate-pulse px-4 py-10 sm:px-6">
      <div className="h-4 w-24 rounded bg-line" />
      <div className="mt-6 h-10 w-2/3 rounded-lg bg-line" />
      <div className="mt-3 h-5 w-1/3 rounded bg-line/70" />
      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_320px]">
        <div className="h-96 rounded-2xl bg-white" />
        <div className="h-72 rounded-2xl bg-white" />
      </div>
    </div>
  );
}
