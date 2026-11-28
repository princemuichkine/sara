import { FaviconRing } from "@/components/FaviconRing";
import { LanguageProvider } from "@/components/Language";
import { descriptionAr, descriptionFr, siteTitle, siteUrl } from "@/lib/seo";
import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import { Geist, Noto_Naskh_Arabic } from "next/font/google";
import "./globals.css";

const sans = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
});

const arabic = Noto_Naskh_Arabic({
  subsets: ["arabic"],
  weight: ["500", "600", "700"],
  variable: "--font-arabic",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    absolute: siteTitle,
  },
  description: descriptionAr,
  alternates: {
    canonical: "/",
    languages: {
      ar: "/",
      "ar-MR": "/",
      fr: "/",
      en: "/",
      "x-default": "/",
    },
  },
  openGraph: {
    type: "website",
    locale: "ar",
    alternateLocale: ["ar_MR", "fr_FR", "en_US"],
    url: "/",
    siteName: "Sara",
    title: siteTitle,
    description: descriptionAr,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" className={`${sans.variable} ${arabic.variable}`} suppressHydrationWarning>
      <head>
        <meta lang="fr" name="description" content={descriptionFr} />
      </head>
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var t=localStorage.getItem('sara-theme')||'system';var d=t==='dark'||(t==='system'&&matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.dataset.theme=d?'dark':'light'}catch(e){}",
          }}
        />
        <FaviconRing />
        <LanguageProvider>{children}</LanguageProvider>
        <Analytics />
      </body>
    </html>
  );
}
