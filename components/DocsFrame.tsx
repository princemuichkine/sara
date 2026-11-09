"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { SaraMark } from "@/components/SaraMark";
import { useLang } from "@/components/Language";
import { copy } from "@/lib/copy.mjs";
import {
  docsMenuLabel,
  publicDocs,
  type PublicPage,
} from "@/lib/doc-catalog";

export function DocsFrame({
  current,
  children,
}: {
  current?: string;
  children: ReactNode;
}) {
  const { lang } = useLang();
  const text = copy[lang];
  const sections = publicDocs(lang);
  const [open, setOpen] = useState(false);

  return (
    <div className={open ? "docs is-open" : "docs"}>
      <header className="docs-top">
        <Link className="docs-mark" href="/" aria-label="SARA">
          <SaraMark size={40} />
          <span>SARA</span>
        </Link>
        <button
          className="docs-menu"
          type="button"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {docsMenuLabel(lang)}
        </button>
      </header>
      <aside className="docs-side" aria-label={text.docsLabel}>
        {sections.map((section) => (
          <nav key={section.id} aria-label={section.label}>
            <Link
              className="docs-section"
              href={`/docs/${section.slug}`}
              aria-current={current === section.slug ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {section.label}
            </Link>
            {section.pages.length > 0 ? (
              <ul>
                {section.pages.map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={`/docs/${item.slug}`}
                      aria-current={current === item.slug ? "page" : undefined}
                      onClick={() => setOpen(false)}
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            ) : null}
          </nav>
        ))}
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
      <h1>{text.docsLabel}</h1>
      <p className="docs-lead">{text.docsIntro}</p>
    </>
  );
}

export function DocsPager({ previous, next }: { previous?: PublicPage; next?: PublicPage }) {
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
