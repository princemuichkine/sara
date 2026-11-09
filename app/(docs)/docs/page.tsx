import type { Metadata } from "next";
import Link from "next/link";
import { DocsFrame, DocsLead } from "@/components/DocsFrame";
import { docSections } from "@/lib/docs";

export const metadata: Metadata = {
  title: "Documentation · SARA",
  description: "How SARA works, what it refuses, and who it belongs to.",
};

export default function DocsHome() {
  return (
    <DocsFrame>
      <article className="docs-article">
        <DocsLead />
        {docSections.map((section) => (
          <section key={section.label}>
            <h2>{section.label}</h2>
            <ul className="docs-index">
              {section.pages.map((page) => (
                <li key={page.slug}>
                  <Link href={`/docs/${page.slug}`}>
                    <strong>{page.title}</strong>
                    <span>{page.description}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </article>
    </DocsFrame>
  );
}
