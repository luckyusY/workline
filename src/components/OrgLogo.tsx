import Image from "next/image";
import { initials } from "@/lib/utils";

const PALETTE = ["bg-brand-soft text-brand", "bg-sun-soft text-[#8a6a00]", "bg-sky-soft text-sky"];

export function OrgLogo({ name, src, size = 48 }: { name: string; src?: string | null; size?: number }) {
  const style = { width: size, height: size };
  if (src) {
    return (
      <span className="grid shrink-0 place-items-center overflow-hidden rounded-xl border border-line bg-white p-1" style={style}>
        <Image src={src} alt={`${name} logo`} width={size} height={size} className="h-full w-full object-contain" unoptimized />
      </span>
    );
  }
  const tone = PALETTE[name.length % PALETTE.length];
  return (
    <span
      className={`grid shrink-0 place-items-center rounded-xl font-display font-bold ${tone}`}
      style={{ ...style, fontSize: size * 0.36 }}
      aria-hidden
    >
      {initials(name)}
    </span>
  );
}
