"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useLang } from "@/components/Language";
import { copy } from "@/lib/copy.mjs";
import { docSections, type DocPage } from "@/lib/docs";

export function DocsFrame({
  current,
  children,
}: {
  current?: string;
  children: ReactNode;
}) {
  const { lang } = useLang();
  const text = copy[lang];
  const sections = {
    Start: text.docsStart,
    Build: text.docsBuild,
    Care: text.docsCare,
  };

  return (
    <div className="docs">
      <aside className="docs-side">
        <Link className="docs-brand" href="/docs">
          SARA
        </Link>
        <p className="docs-side-note">{text.homeLead}</p>
        {docSections.map((section) => (
          <nav key={section.label} aria-label={sections[section.label as keyof typeof sections]}>
            <p>{sections[section.label as keyof typeof sections]}</p>
            <ul>
              {section.pages.map((page) => (
                <li key={page.slug}>
                  <Link href={`/docs/${page.slug}`} aria-current={current === page.slug ? "page" : undefined}>
                    {page.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
        <Link className="docs-back" href="/">
          {text.docsBack}
        </Link>
      </aside>
      <div className="docs-main">{children}</div>
    </div>
  );
}

export function DocsLead() {
  const { lang } = useLang();
  const text = copy[lang];
  return (
    <>
      <p className="docs-kicker">{text.docsKicker}</p>
      <h1>SARA</h1>
      <p className="docs-lead">{text.docsIntro}</p>
    </>
  );
}

export function DocsPager({ previous, next }: { previous?: DocPage; next?: DocPage }) {
  const { lang } = useLang();
  const text = copy[lang];

  return (
    <nav className="docs-pager" aria-label={text.docsLabel}>
      {previous ? (
        <Link href={`/docs/${previous.slug}`}>
          <span>{text.docsPrevious}</span>
          {previous.title}
        </Link>
      ) : (
        <span />
      )}
      {next ? (
        <Link href={`/docs/${next.slug}`}>
          <span>{text.docsNext}</span>
          {next.title}
        </Link>
      ) : (
        <span />
      )}
    </nav>
  );
}
