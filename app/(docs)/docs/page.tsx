import type { Metadata } from "next";
import Link from "next/link";
import { DocsFrame } from "@/components/DocsFrame";
import { docSections } from "@/lib/docs";

export const metadata: Metadata = {
  title: "Documentation · SARA",
  description: "How SARA works, what it refuses, and who it belongs to.",
};

export default function DocsHome() {
  return (
    <DocsFrame>
      <article className="docs-article">
        <p className="docs-kicker">Documentation</p>
        <h1>SARA</h1>
        <p className="docs-lead">
          An assistant for the first thousand days of a child&apos;s life, in the commune of Tevragh Zeina. These pages are the decisions behind the site at sara.mr.
        </p>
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
