import type { Metadata } from "next";
import { SaraHome } from "@/components/SaraHome";

export const metadata: Metadata = {
  title: "SARA",
  description:
    "SARA prépare un accompagnement gratuit pour les mères pendant les mille premiers jours, dans la commune de Tevragh Zeina.",
};

export default function Page() {
  return <SaraHome />;
}
