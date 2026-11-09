import type { Metadata } from "next";
import { SaraHome } from "@/components/SaraHome";

export const metadata: Metadata = {
  title: "SARA",
  description:
    "SARA répond aux mères en Mauritanie, de la grossesse aux deux ans de l'enfant.",
};

export default function Page() {
  return <SaraHome />;
}
