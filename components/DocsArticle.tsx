"use client";

import { notFound } from "next/navigation";
import { DocsFrame, DocsPager } from "@/components/DocsFrame";
import { useLang } from "@/components/Language";
import { neighborPublic, publicPage, publicSlugs } from "@/lib/doc-catalog";

export function DocsArticle({ slug }: { slug: string }) {
  const { lang } = useLang();
  const page = publicPage(lang, slug);
  if (!page) {
    notFound();
  }
  const { previous, next } = neighborPublic(lang, slug);

  return (
    <DocsFrame current={slug}>
      <article className="docs-article">
        {slug === "school" ? (
          <p className="docs-school-name">
            <img src="/school/tiktok/logo.jpg" alt="" />
            <span>École Sara</span>
          </p>
        ) : (
          <p className="docs-kicker">Sara</p>
        )}
        <h1>{page.title}</h1>
        <p className="docs-lead">{page.summary}</p>
        {page.images && page.images.length > 0 ? (
          <ul className="school-photos">
            {page.images.map((image) => (
              <li key={image.src}>
                <img src={image.src} alt={image.alt} />
              </li>
            ))}
          </ul>
        ) : null}
        {page.paragraphs.map((paragraph) => (
          <p className="docs-body" key={paragraph}>
            {paragraph}
          </p>
        ))}
        {page.pin ? (
          <p className="docs-pin">
            <a href={page.pin.href}>{page.pin.label}</a>
          </p>
        ) : null}
        {page.link ? (
          <p className="docs-body">
            <a href={page.link.href}>{page.link.label}</a>
          </p>
        ) : null}
        <DocsPager previous={previous} next={next} />
      </article>
    </DocsFrame>
  );
}

export function isPublicDoc(slug: string): boolean {
  return (publicSlugs as readonly string[]).includes(slug);
}
