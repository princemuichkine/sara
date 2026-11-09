"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { copy, langs } from "@/lib/copy.mjs";

export type Lang = "hassaniya" | "ar" | "fr" | "en";

const LanguageContext = createContext<{
  lang: Lang;
  setLang: (lang: Lang) => void;
}>({
  lang: "hassaniya",
  setLang: () => {},
});

function isLang(value: string | null): value is Lang {
  return value === "hassaniya" || value === "ar" || value === "fr" || value === "en";
}

export function useLang() {
  return useContext(LanguageContext);
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("hassaniya");
  const [ready, setReady] = useState(false);
  const pathname = usePathname();
  const text = copy[lang];

  useEffect(() => {
    const stored = window.localStorage.getItem("sara-lang");
    if (isLang(stored)) setLangState(stored);
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    document.documentElement.lang = text.htmlLang;
    document.documentElement.dir = text.dir;
    window.localStorage.setItem("sara-lang", lang);
  }, [lang, ready, text.dir, text.htmlLang]);

  const bare = pathname === "/" || pathname.startsWith("/docs");

  return (
    <LanguageContext.Provider value={{ lang, setLang: setLangState }}>
      {bare ? (
        children
      ) : (
        <>
          <div className="strip">
            <div className="wrap">
              <p>{text.banner}</p>
            </div>
          </div>
          <header className="wrap top">
            <Link className="mark" href="/">
              SARA
            </Link>
            <nav className="foot-nav" aria-label={text.title}>
              {text.nav.map(([href, label]) => (
                <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}>
                  {label}
                </Link>
              ))}
            </nav>
            <div className="langs" role="group" aria-label={text.languageLabel}>
              {langs.map((code) => (
                <button
                  key={code}
                  type="button"
                  aria-pressed={lang === code}
                  onClick={() => setLangState(code)}
                >
                  {copy[code].langLabel}
                </button>
              ))}
            </div>
          </header>
          <main className="wrap">{children}</main>
        </>
      )}
      <footer className="site-foot">
        <span>{text.copyright}</span>
        <Link href="/docs">{text.docsLabel}</Link>
        <div className="langs" role="group" aria-label={text.languageLabel}>
          <span>{text.languageLabel}</span>
          {langs.map((code) => (
            <button
              key={code}
              type="button"
              aria-pressed={lang === code}
              onClick={() => setLangState(code)}
            >
              {copy[code].langLabel}
            </button>
          ))}
        </div>
      </footer>
    </LanguageContext.Provider>
  );
}
