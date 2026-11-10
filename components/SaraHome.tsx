"use client";

import Link from "next/link";
import { SaraChat } from "@/components/SaraChat";
import { SaraMark } from "@/components/SaraMark";
import { useLang } from "@/components/Language";
import { copy } from "@/lib/copy.mjs";

export function SaraHome() {
  const { lang } = useLang();
  const text = copy[lang];

  return (
    <div className="sara-home">
      <main>
        <section lang={text.htmlLang} dir={text.dir}>
          <SaraMark size={72} greet />
          <h1>{text.homeTitle}</h1>
          <p className="sara-lead">{text.homeLead}</p>
          <p className="sara-promise">
            <span aria-hidden="true">*</span>
            {text.homePromise}
          </p>
          <div className="sara-actions">
            <button
              type="button"
              onClick={() => {
                document.getElementById("sara-preview")?.scrollIntoView({
                  behavior: "smooth",
                  block: "center",
                });
              }}
            >
              {text.homeTalk}
            </button>
            <Link href="/docs">{text.docsLabel}</Link>
          </div>
        </section>
        <aside className="sara-preview" id="sara-preview" aria-label="Sara">
          <SaraChat scripted />
        </aside>
      </main>
    </div>
  );
}
