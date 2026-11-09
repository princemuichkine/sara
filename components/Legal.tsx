"use client";

import { legal } from "@/lib/legal.mjs";
import { useLang } from "@/components/Language";

export function Legal({ page }: { page: "privacy" | "terms" }) {
  const { lang } = useLang();
  const text = legal[lang][page];

  return (
    <>
      <h1>{text.title}</h1>
      <div className="blocks">
        {text.sections.map((section) => (
          <article key={section.heading}>
            <h2>{section.heading}</h2>
            <p>{section.body}</p>
          </article>
        ))}
      </div>
    </>
  );
}
