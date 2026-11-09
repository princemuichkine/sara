import { readFileSync } from "node:fs";
import path from "node:path";

export type DocPage = {
  slug: string;
  title: string;
  description: string;
};

export type DocSection = {
  label: string;
  pages: DocPage[];
};

export const docSections: DocSection[] = [
  {
    label: "Start",
    pages: [
      {
        slug: "name",
        title: "Name",
        description: "Why the product is called SARA, and why the domain is sara.mr.",
      },
      {
        slug: "domain",
        title: "Domain",
        description: "Where sara.mr is hosted, and who should hold it.",
      },
      {
        slug: "product",
        title: "Product",
        description: "What the screen does, and what it refuses to do.",
      },
      {
        slug: "ownership",
        title: "Ownership",
        description: "Why this is not Nomad, and what sharing the technology means.",
      },
    ],
  },
  {
    label: "Build",
    pages: [
      {
        slug: "architecture",
        title: "Architecture",
        description: "The pack answers first. A model may only phrase that answer.",
      },
      {
        slug: "language",
        title: "Language",
        description: "Hassaniya, Arabic, French, and English, and what still needs a speaker.",
      },
      {
        slug: "services",
        title: "Services",
        description: "Public Mauritanian services the assistant may point to, and the ones it may not open.",
      },
      {
        slug: "privacy",
        title: "Privacy",
        description: "What this draft stores, which is nothing about a person.",
      },
    ],
  },
  {
    label: "Care",
    pages: [
      {
        slug: "clinical-review",
        title: "Clinical review",
        description: "The signature a midwife still has to give before a real mother uses it.",
      },
      {
        slug: "open-source",
        title: "Open source",
        description: "Apache-2.0 for work paid for by the grant.",
      },
      {
        slug: "demo",
        title: "Demo",
        description: "The five-minute video, with invented questions only.",
      },
      {
        slug: "outreach",
        title: "Outreach",
        description: "Letters that ask for read access. None of them have been sent from this repo.",
      },
      {
        slug: "q52-and-screener",
        title: "Screener",
        description: "Sentences the application can reuse.",
      },
    ],
  },
];

export const docPages: DocPage[] = docSections.flatMap((section) => section.pages);

export function docBySlug(slug: string): DocPage | undefined {
  return docPages.find((page) => page.slug === slug);
}

export function readDoc(slug: string): string {
  const file = path.join(process.cwd(), "docs", `${slug}.md`);
  return readFileSync(file, "utf8");
}

export function neighborDocs(slug: string): { previous?: DocPage; next?: DocPage } {
  const index = docPages.findIndex((page) => page.slug === slug);
  return {
    previous: index > 0 ? docPages[index - 1] : undefined,
    next: index >= 0 && index < docPages.length - 1 ? docPages[index + 1] : undefined,
  };
}
