import type { Metadata } from "next";
import { DocsIndex } from "@/components/DocsIndex";

export const metadata: Metadata = {
  title: "Documentation · SARA",
  description: "The school, the first thousand days, and what SARA keeps.",
};

export default function DocsHome() {
  return <DocsIndex />;
}
