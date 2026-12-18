type SP = Record<string, string | string[] | undefined>;

export function pick(sp: SP, key: string, allowed?: readonly string[]) {
  const raw = sp[key];
  const v = (Array.isArray(raw) ? raw[0] : raw)?.trim().slice(0, 100);
  if (!v) return undefined;
  if (allowed && !allowed.includes(v)) return undefined;
  return v;
}

export function pickPage(sp: SP) {
  const n = Number(pick(sp, "page"));
  return Number.isInteger(n) && n > 0 && n < 1000 ? n : 1;
}
