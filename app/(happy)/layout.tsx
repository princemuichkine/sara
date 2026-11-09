import { LanguageProvider } from "@/components/Language";
import type { ReactNode } from "react";

export default function HappyLayout({ children }: { children: ReactNode }) {
  return <LanguageProvider>{children}</LanguageProvider>;
}
