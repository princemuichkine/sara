"use client";

import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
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
  const menuLabel = docsMenuLabel(lang);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className={open ? "docs is-open" : "docs"}>
      <header className="docs-top">
        <Link className="docs-mark" href="/" aria-label="Sara">
          <SaraMark size={40} />
        </Link>
        <button
          className="docs-menu"
          type="button"
          aria-expanded={open}
          aria-label={menuLabel}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </header>
      <button
        className="docs-scrim"
        type="button"
        aria-label={menuLabel}
        tabIndex={open ? 0 : -1}
        onClick={() => setOpen(false)}
      />
      <aside className="docs-side" aria-label={text.docsLabel}>
        <Link className="docs-side-name" href="/" aria-label="Sara" onClick={() => setOpen(false)}>
          <SaraMark size={36} />
        </Link>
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
