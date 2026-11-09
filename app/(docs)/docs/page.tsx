import type { Metadata } from "next";
import { DocsIndex } from "@/components/DocsIndex";

export const metadata: Metadata = {
  title: "Documentation · Sara",
  description: "The school, the first thousand days, and what Sara keeps.",
};

export default function DocsHome() {
  return <DocsIndex />;
}
