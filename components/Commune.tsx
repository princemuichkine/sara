"use client";

import { CommuneMap } from "@/components/CommuneMap";
import { copy } from "@/lib/copy.mjs";
import { entries } from "@/lib/knowledge.mjs";
import { useLang } from "@/components/Language";

export function Commune() {
  const { lang } = useLang();
  const text = copy[lang];
  const commune = entries.find((entry) => entry.id === "commune");
  const boundaries = entries.find((entry) => entry.id === "boundaries");

  return (
    <>
      <h1>{text.communeTitle}</h1>
      <p className="lead">{text.communeLead}</p>
      <CommuneMap />
      <div className="blocks">
        <article>
          <h2>{commune?.title[lang]}</h2>
          <p>{commune?.body[lang]}</p>
        </article>
        <article>
          <h2>{boundaries?.title[lang]}</h2>
          <p>{boundaries?.body[lang]}</p>
        </article>
      </div>
    </>
  );
}
