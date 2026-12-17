import type { MetadataRoute } from "next";
import { getPosts } from "@/lib/posts";
import { site } from "@/data/site";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/introducao", "/projetos", "/workbench", "/blog", ...getPosts().map((p) => `/blog/${p.slug}`)].map((p) => ({ url: site.url + p }));
}
