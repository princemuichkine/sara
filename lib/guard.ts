export const LANGS = ["hassaniya", "ar", "fr", "en"] as const;
export type Lang = (typeof LANGS)[number];

export function isLang(value: unknown): value is Lang {
  return typeof value === "string" && (LANGS as readonly string[]).includes(value);
}

const WINDOW_MS = 60_000;
const hits = new Map<string, { count: number; since: number }>();

export function clientIp(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "local";
  return "local";
}

export function allowed(bucket: string, ip: string, limit: number) {
  const key = `${bucket}:${ip}`;
  const now = Date.now();
  const row = hits.get(key);
  if (!row || now - row.since > WINDOW_MS) {
    hits.set(key, { count: 1, since: now });
    return true;
  }
  row.count += 1;
  return row.count <= limit;
}
