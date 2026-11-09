import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DocsFrame, DocsPager } from "@/components/DocsFrame";
import { docBySlug, docPages, neighborDocs, readDoc } from "@/lib/docs";
import { Markdown } from "@/lib/markdown";

export function generateStaticParams() {
  return docPages.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = docBySlug(slug);
  if (!page) return { title: "Documentation · SARA" };
  return {
    title: `${page.title} · SARA docs`,
    description: page.description,
  };
}

export default async function DocPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = docBySlug(slug);
  if (!page) notFound();
  const source = readDoc(slug).replace(/^# .+\n+/, "");
  const { previous, next } = neighborDocs(slug);

  return (
    <DocsFrame current={slug}>
      <article className="docs-article">
        <p className="docs-kicker">{page.title}</p>
        <h1>{page.title}</h1>
        <p className="docs-lead">{page.description}</p>
        <Markdown source={source} />
        <DocsPager previous={previous} next={next} />
      </article>
    </DocsFrame>
  );
}
