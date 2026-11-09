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
          <SaraMark size={72} />
          <h1>{text.homeTitle}</h1>
          <p className="sara-lead">{text.homeLead}</p>
          <p className="sara-promise">
            <span />
            {text.homePromise}
          </p>
          <div className="sara-actions">
            <button
              type="button"
              onClick={() => document.getElementById("sara-draft")?.focus()}
            >
              {text.homeTalk}
            </button>
            <Link href="/docs">{text.docsLabel}</Link>
          </div>
        </section>
        <aside className="sara-preview" aria-label="SARA">
          <SaraChat />
        </aside>
      </main>
    </div>
  );
}
