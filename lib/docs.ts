import { readFileSync } from "node:fs";
import path from "node:path";

export function readDoc(slug: string): string {
  const file = path.join(process.cwd(), "docs", `${slug}.md`);
  return readFileSync(file, "utf8");
}
