import { Section } from "@/components/sections";
import { PostsList } from "@/components/posts-list";
import { getPosts } from "@/lib/posts";
export const metadata = { title: "Blog" };
export default function Page() {
  const posts = getPosts().map(({ slug, titulo, categoria, data, resumo }) => ({ slug, titulo, categoria, data, resumo }));
  return <Section h1 rotulo="Field notes" titulo="Lab Notes"><PostsList posts={posts} /></Section>;
}
