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
              Sara
            </Link>
            <nav className="foot-nav" aria-label={text.title}>
              {text.nav.map(([href, label]) => (
                <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}>
                  {label}
                </Link>
              ))}
            </nav>
          </header>
          <main className="wrap">{children}</main>
        </>
      )}
      <footer className="site-foot">
        <span className="foot-item">{text.copyright}</span>
        {pathname === "/" ? null : (
          <Link className="foot-item" href="/docs">
            {text.docsLabel}
          </Link>
        )}
        <LanguageSwitch />
        <ThemeSwitch />
      </footer>
    </LanguageContext.Provider>
  );
}

function LanguageSwitch() {
  const { lang, setLang } = useLang();
  const text = copy[lang];
  const [open, setOpen] = useState(false);

  return (
    <div className="foot-menu">
      <button
        type="button"
        className="foot-item"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={text.languageLabel}
        onClick={() => setOpen((value) => !value)}
      >
        {copy[lang].langName}
      </button>
      {open ? (
        <ul className="foot-popover" role="listbox" aria-label={text.languageLabel}>
          {langs.map((code) => (
            <li key={code}>
              <button
                type="button"
                role="option"
                dir="ltr"
                aria-selected={code === lang}
                lang={copy[code].htmlLang}
                onClick={() => {
                  setLang(code);
                  setOpen(false);
                }}
              >
                {copy[code].langName}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

function ThemeSwitch() {
  const [theme, setTheme] = useState<"light" | "dark" | "system">("system");

  useEffect(() => {
    const stored = window.localStorage.getItem("sara-theme");
    if (stored === "light" || stored === "dark" || stored === "system") setTheme(stored);
  }, []);

  useEffect(() => {
    const apply = () => {
      const dark =
        theme === "dark" ||
        (theme === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);
      document.documentElement.dataset.theme = dark ? "dark" : "light";
    };
    apply();
    if (theme !== "system") return;
    const query = window.matchMedia("(prefers-color-scheme: dark)");
    query.addEventListener("change", apply);
    return () => query.removeEventListener("change", apply);
  }, [theme]);

  const order = ["light", "dark", "system"] as const;
  const index = order.indexOf(theme);

  return (
    <div className="theme-switch" role="group" aria-label="Theme">
      <span style={{ transform: `translateX(${index * 24}px)` }} />
      {order.map((value) => (
        <button
          key={value}
          type="button"
          aria-pressed={theme === value}
          aria-label={value}
          onClick={() => {
            setTheme(value);
            window.localStorage.setItem("sara-theme", value);
          }}
        >
          {value === "light" ? <SunIcon /> : value === "dark" ? <MoonIcon /> : <SystemIcon />}
        </button>
      ))}
    </div>
  );
}

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" width="13" height="13" aria-hidden>
      <circle cx="12" cy="12" r="4" fill="currentColor" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" width="13" height="13" aria-hidden>
      <path d="M16 13.2A6.2 6.2 0 0 1 10.8 4 6.4 6.4 0 1 0 16 13.2Z" fill="currentColor" />
    </svg>
  );
}

function SystemIcon() {
  return (
    <svg viewBox="0 0 24 24" width="13" height="13" aria-hidden>
      <rect x="4" y="5" width="16" height="11" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M9 19h6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
