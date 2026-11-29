import { after } from "next/server";
import { handleKapsoWebhook } from "@/lib/whatsapp.mjs";

export const runtime = "nodejs";
export const maxDuration = 60;

export function POST(request: Request) {
  return handleKapsoWebhook(request, {
    defer(work) {
      after(work);
    },
  });
}
