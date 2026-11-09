import { LanguageProvider } from "@/components/Language";
import type { ReactNode } from "react";

export default function SaraLayout({ children }: { children: ReactNode }) {
  return <LanguageProvider>{children}</LanguageProvider>;
}
