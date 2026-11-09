import type { Metadata } from "next";
import { Fraunces, Noto_Naskh_Arabic } from "next/font/google";
import "./globals.css";

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
});

const arabic = Noto_Naskh_Arabic({
  subsets: ["arabic"],
  weight: ["500", "600", "700"],
  variable: "--font-arabic",
});

export const metadata: Metadata = {
  title: "Happy",
  description:
    "Happy is a draft assistant for the first thousand days of a child's life in one commune of Nouakchott.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" className={`${display.variable} ${arabic.variable}`}>
      <body>
        {children}
      </body>
    </html>
  );
}
