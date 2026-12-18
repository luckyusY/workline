import Link from "next/link";

export function Brand({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="group flex items-center gap-2.5" aria-label="Workline home">
      <span className="relative grid size-9 place-items-center rounded-xl bg-brand text-white shadow-sm shadow-brand/30">
        <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M3 7l4.5 11L12 8l4.5 10L21 7" />
        </svg>
        <span className="absolute -right-1 -top-1 size-3 rounded-full border-2 border-paper bg-sun" />
      </span>
      <span className={`font-display text-xl font-bold ${light ? "text-white" : "text-ink"}`}>
        Workline<span className="text-sun">.</span>
      </span>
    </Link>
  );
}
