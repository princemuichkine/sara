import Constants from "expo-constants";
import { chatBody, readReply, type ChatMessage, type Lang } from "./protocol";

function apiUrl() {
  const extra = Constants.expoConfig?.extra as { apiUrl?: string } | undefined;
  const configured = extra?.apiUrl?.trim() || process.env.EXPO_PUBLIC_API_URL?.trim();
  return (configured || "https://sara.mr").replace(/\/$/, "");
}

export async function askSara(lang: Lang, messages: ChatMessage[]) {
  const response = await fetch(`${apiUrl()}/api/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(chatBody(lang, messages)),
  });
  const payload: unknown = await response.json().catch(() => null);
  return readReply(response.status, payload);
}
