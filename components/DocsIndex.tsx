"use client";

import Link from "next/link";
import { DocsFrame, DocsLead } from "@/components/DocsFrame";
import { useLang } from "@/components/Language";
import { publicDocs } from "@/lib/doc-catalog";

export function DocsIndex() {
  const { lang } = useLang();
  const sections = publicDocs(lang);

  return (
    <DocsFrame>
      <article className="docs-article">
        <DocsLead />
        {sections.map((section) => (
          <section key={section.id}>
            <h2>
              <Link href={`/docs/${section.slug}`}>{section.label}</Link>
            </h2>
            <p className="docs-lead">{section.summary}</p>
            {section.pages.length > 0 ? (
              <ul className="docs-index">
                {section.pages.map((item) => (
                  <li key={item.slug}>
                    <Link href={`/docs/${item.slug}`}>
                      <strong>{item.title}</strong>
                      <span>{item.summary}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}
      </article>
    </DocsFrame>
  );
}
