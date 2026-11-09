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
              onClick={() => {
                document.getElementById("sara-phone")?.scrollIntoView({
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
        <aside className="sara-phone" id="sara-phone" aria-label="SARA">
          <div className="sara-phone-status" aria-hidden>
            <span>9:41</span>
            <span className="sara-phone-island" />
            <span />
          </div>
          <div className="sara-preview">
            <SaraChat scripted />
          </div>
        </aside>
      </main>
    </div>
  );
}
