import Link from "next/link";
import type { ReactNode } from "react";
import { docSections, type DocPage } from "@/lib/docs";

export function DocsFrame({
  current,
  children,
}: {
  current?: string;
  children: ReactNode;
}) {
  return (
    <div className="docs">
      <aside className="docs-side">
        <Link className="docs-brand" href="/docs">
          SARA docs
        </Link>
        <p className="docs-side-note">The first thousand days, in one commune.</p>
        {docSections.map((section) => (
          <nav key={section.label} aria-label={section.label}>
            <p>{section.label}</p>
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
          Back to the site
        </Link>
      </aside>
      <div className="docs-main">{children}</div>
    </div>
  );
}

export function DocsPager({ previous, next }: { previous?: DocPage; next?: DocPage }) {
  return (
    <nav className="docs-pager" aria-label="Pages">
      {previous ? (
        <Link href={`/docs/${previous.slug}`}>
          <span>Previous</span>
          {previous.title}
        </Link>
      ) : (
        <span />
      )}
      {next ? (
        <Link href={`/docs/${next.slug}`}>
          <span>Next</span>
          {next.title}
        </Link>
      ) : (
        <span />
      )}
    </nav>
  );
}
