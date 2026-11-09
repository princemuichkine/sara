"use client";

import { copy } from "@/lib/copy.mjs";
import { aboutBlocks } from "@/lib/about.mjs";
import { useLang } from "@/components/Language";

export function About() {
  const { lang } = useLang();
  const text = copy[lang];

  return (
    <>
      <h1>{text.aboutTitle}</h1>
      <div className="blocks">
        {aboutBlocks.map((block) => (
          <article key={block.title.en}>
            <h2>{block.title[lang]}</h2>
            <p>{block.body[lang]}</p>
          </article>
        ))}
      </div>
    </>
  );
}
