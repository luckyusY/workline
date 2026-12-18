export function PageHeader({
  eyebrow,
  title,
  children,
  tone = "brand",
}: {
  eyebrow: string;
  title: string;
  children?: React.ReactNode;
  tone?: "brand" | "sky";
}) {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="grain absolute inset-0 opacity-60" aria-hidden />
      <div
        className={`absolute -right-24 -top-24 size-80 rounded-full blur-3xl ${tone === "sky" ? "bg-sky/20" : "bg-sun/25"}`}
        aria-hidden
      />
      <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-14">
        <p className={`text-sm font-semibold uppercase tracking-wider ${tone === "sky" ? "text-sky" : "text-brand"}`}>{eyebrow}</p>
        <h1 className="font-display mt-2 text-4xl font-bold sm:text-5xl">{title}</h1>
        {children && <div className="mt-3 max-w-2xl text-lg text-ink/70">{children}</div>}
      </div>
    </section>
  );
}
