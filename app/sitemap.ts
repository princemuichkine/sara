import { publicSlugs } from "@/lib/doc-catalog";
import { siteUrl } from "@/lib/seo";
import type { MetadataRoute } from "next";

const paths = [
  "/",
  "/docs",
  ...publicSlugs.map((slug) => `/docs/${slug}`),
  "/about",
  "/commune",
  "/journey",
  "/privacy",
  "/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({
    url: `${siteUrl}${path}`,
  }));
}
