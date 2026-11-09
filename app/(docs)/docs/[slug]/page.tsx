import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DocsArticle } from "@/components/DocsArticle";
import { publicPage, publicSlugs } from "@/lib/doc-catalog";

export function generateStaticParams() {
  return publicSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = publicPage("en", slug);
  if (!page) return { title: "Documentation · Sara" };
  return {
    title: `${page.title} · Sara`,
    description: page.summary,
  };
}

export default async function DocPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!publicPage("en", slug)) notFound();
  return <DocsArticle slug={slug} />;
}
