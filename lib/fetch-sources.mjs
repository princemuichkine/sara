import { readFile, mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const inbox = path.join(root, "content", "inbox");
const MAX_CHARS = 1500;

function extract(html) {
  const main = html.match(/<article[\s\S]*?<\/article>/i) || html.match(/<main[\s\S]*?<\/main>/i);
  return strip(main ? main[0] : html);
}

function strip(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

export function personalRecord(text) {
  const certificate = /certificat de vaccination|personne vaccin[eé]e|num[eé]ro de lot/i.test(text);
  const idNumber = /\b\d{8,}\b/.test(text);
  return certificate && idNumber;
}

export async function fetchAllowlist() {
  const raw = await readFile(path.join(root, "content", "allowlist.json"), "utf8");
  const pages = JSON.parse(raw);
  await mkdir(inbox, { recursive: true });
  const results = [];
  for (const page of pages) {
    const target = path.join(inbox, `${page.id}.json`);
    try {
      const response = await fetch(page.url, {
        redirect: "follow",
        signal: AbortSignal.timeout(15000),
        headers: {
          "User-Agent": "HappySourceBot/0.1 (commune health pack; public pages only)",
          Accept: "text/html",
        },
      });
      const html = await response.text();
      const text = extract(html).slice(0, MAX_CHARS);
      if (!response.ok || text.length < 80) {
        const note = {
          id: page.id,
          url: page.url,
          fetchedAt: new Date().toISOString(),
          reviewed: false,
          status: "empty",
          http: response.status,
        };
        await writeFile(target, JSON.stringify(note, null, 2));
        results.push(note);
        continue;
      }
      if (personalRecord(text)) {
        const note = {
          id: page.id,
          url: page.url,
          fetchedAt: new Date().toISOString(),
          reviewed: false,
          status: "rejected",
          reason: "Page looks like a personal record. It was not kept.",
        };
        await writeFile(target, JSON.stringify(note, null, 2));
        results.push(note);
        continue;
      }
      const note = {
        id: page.id,
        url: page.url,
        why: page.why,
        fetchedAt: new Date().toISOString(),
        reviewed: false,
        status: "inbox",
        excerpt: text,
      };
      await writeFile(target, JSON.stringify(note, null, 2));
      results.push({ id: page.id, status: "inbox", chars: text.length });
    } catch (error) {
      const note = {
        id: page.id,
        url: page.url,
        fetchedAt: new Date().toISOString(),
        reviewed: false,
        status: "error",
        reason: error instanceof Error ? error.message.slice(0, 180) : "error",
      };
      await writeFile(target, JSON.stringify(note, null, 2));
      results.push(note);
    }
  }
  return results;
}

export async function reviewedExcerpts() {
  const { readdir, readFile: read } = await import("node:fs/promises");
  let names = [];
  try {
    names = await readdir(inbox);
  } catch {
    return [];
  }
  const notes = [];
  for (const name of names) {
    if (!name.endsWith(".json")) continue;
    const note = JSON.parse(await read(path.join(inbox, name), "utf8"));
    if (note.reviewed === true && note.status === "inbox" && note.excerpt) {
      notes.push(note);
    }
  }
  return notes;
}
