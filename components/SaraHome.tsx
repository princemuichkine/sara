"use client";

import Link from "next/link";
import { useEffect } from "react";
import { SaraMark } from "@/components/SaraMark";

export function SaraHome() {
  useEffect(() => {
    document.documentElement.lang = "fr";
    document.documentElement.dir = "ltr";
  }, []);

  return (
    <div className="sara-home" lang="fr" dir="ltr">
      <main>
        <section>
          <SaraMark size={72} />
          <h1>Les mille premiers jours.</h1>
          <p className="sara-lead">
            SARA accompagne les mères, de la grossesse jusqu&apos;aux deux ans de l&apos;enfant, dans une seule commune.
          </p>
          <p className="sara-promise">
            <span />
            Gratuit pour la mère. Elle oriente. Elle ne soigne pas.
          </p>
          <p className="sara-hassaniya" lang="ar" dir="rtl">
            الألف يوم اللولين. سارا مع الأم، والأم ما تخلّص.
          </p>
          <div className="sara-actions">
            <Link href="/ask">Parler à SARA</Link>
            <Link href="/docs">Documentation</Link>
          </div>
        </section>
        <aside className="sara-preview" aria-label="SARA">
          <div className="sara-preview-bar">
            <SaraMark size={32} />
            SARA
          </div>
          <p className="sara-preview-user">L&apos;enfant est chaud et ne veut pas téter.</p>
          <p className="sara-preview-agent">
            Allez au poste de santé maintenant. Ce n&apos;est pas un diagnostic.
          </p>
          <div className="sara-preview-composer">
            <span>Écrire à SARA</span>
            <i />
          </div>
        </aside>
      </main>
      <footer>
        <span>Nouakchott · Tevragh Zeina</span>
        <Link href="/ask">Assistant</Link>
        <Link href="/docs">Docs</Link>
      </footer>
    </div>
  );
}
