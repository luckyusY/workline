"use client";

import Link from "next/link";

type Filter = { name: string; label: string; options: readonly string[]; value?: string; all: string };

/** A GET form: changing a select submits it, so filters live in the URL and pages stay shareable. */
export function FilterForm({
  action,
  q,
  qPlaceholder,
  filters,
}: {
  action: string;
  q?: string;
  qPlaceholder: string;
  filters: Filter[];
}) {
  const active = Boolean(q) || filters.some((f) => f.value);
  return (
    <form action={action} className="rounded-2xl border border-line bg-white p-4 sm:p-5">
      <div className="flex gap-2">
        <input name="q" defaultValue={q} placeholder={qPlaceholder} className="field" aria-label="Search" />
        <button className="btn-primary !px-4">Search</button>
      </div>
      <div className="mt-3 grid gap-2 sm:grid-cols-3">
        {filters.map((f) => (
          <select
            key={f.name}
            name={f.name}
            defaultValue={f.value ?? ""}
            aria-label={f.label}
            className="field !py-2 text-sm"
            onChange={(e) => e.currentTarget.form?.requestSubmit()}
          >
            <option value="">{f.all}</option>
            {f.options.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        ))}
      </div>
      {active && (
        <Link href={action} className="mt-3 inline-block text-sm font-medium text-brand hover:underline">
          Clear all filters
        </Link>
      )}
    </form>
  );
}
