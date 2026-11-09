"use client";

import Link from "next/link";
import { SaraMark } from "@/components/SaraMark";
import { useLang } from "@/components/Language";
import { copy } from "@/lib/copy.mjs";

export function SaraHome() {
  const { lang } = useLang();
  const text = copy[lang];

  return (
    <div className="sara-home" lang={text.htmlLang} dir={text.dir}>
      <main>
        <section>
          <SaraMark size={72} />
          <h1>{text.homeTitle}</h1>
          <p className="sara-lead">{text.homeLead}</p>
          <p className="sara-promise">
            <span />
            {text.homePromise}
          </p>
          <div className="sara-actions">
            <Link href="/ask">{text.homeTalk}</Link>
            <Link href="/docs">{text.docsLabel}</Link>
          </div>
        </section>
        <aside className="sara-preview" aria-label="SARA">
          <div className="sara-preview-bar">
            <SaraMark size={32} />
            SARA
          </div>
          <p className="sara-preview-user">{text.previewUser}</p>
          <p className="sara-preview-agent">{text.previewAgent}</p>
          <Link className="sara-preview-composer" href="/ask">
            <span>{text.previewPlaceholder}</span>
            <SendMark />
          </Link>
        </aside>
      </main>
    </div>
  );
}

function SendMark() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden>
      <path
        d="M12 19V6M6.5 11.5 12 6l5.5 5.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
