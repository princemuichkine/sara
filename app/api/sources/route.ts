import { fetchAllowlist } from "@/lib/fetch-sources.mjs";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const secret = process.env.CRON_SECRET;
  const header = request.headers.get("authorization");
  if (!secret || header !== `Bearer ${secret}`) {
    return Response.json({ error: "not found" }, { status: 404 });
  }
  const results = await fetchAllowlist();
  return Response.json({ results });
}
