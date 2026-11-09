"use client";

import { copy } from "@/lib/copy.mjs";
import { stages } from "@/lib/journey.mjs";
import { useLang } from "@/components/Language";

export function Journey() {
  const { lang } = useLang();
  const text = copy[lang];

  return (
    <>
      <h1>{text.journeyTitle}</h1>
      <p className="lead">{text.journeyLead}</p>
      <ol className="stages">
        {stages.map((stage, index) => (
          <li className="stage" key={stage.id}>
            <b>{index + 1}</b>
            <div>
              <h3>{stage.title[lang]}</h3>
              <p>{stage.body[lang]}</p>
            </div>
          </li>
        ))}
      </ol>
    </>
  );
}
