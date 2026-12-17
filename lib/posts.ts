import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
const dir = path.join(process.cwd(), "content/blog");
export type Post = { slug: string; titulo: string; categoria: string; data: string; resumo: string; corpo: string };
export function getPosts(): Post[] {
  return fs.readdirSync(dir).filter((f) => f.endsWith(".mdx")).map((f) => {
    const { data, content } = matter(fs.readFileSync(path.join(dir, f), "utf8"));
    return { slug: f.replace(/\.mdx$/, ""), ...(data as Omit<Post, "slug" | "corpo">), corpo: content };
  }).sort((a, b) => b.data.localeCompare(a.data));
}
