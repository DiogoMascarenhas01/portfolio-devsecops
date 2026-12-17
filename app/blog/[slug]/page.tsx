import { notFound } from "next/navigation";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import rehypePrettyCode from "rehype-pretty-code";
import { getPosts } from "@/lib/posts";
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => getPosts().map((p) => ({ slug: p.slug }));
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const p = getPosts().find((x) => x.slug === slug);
  return { title: p?.titulo, description: p?.resumo };
}
export default async function Page({ params }: Props) {
  const { slug } = await params;
  const p = getPosts().find((x) => x.slug === slug);
  if (!p) notFound();
  return (
    <article className="mx-auto max-w-3xl px-5 pb-24 pt-32">
      <Link href="/blog" className="font-mono text-xs text-primary">← voltar</Link>
      <p className="mt-8 font-mono text-xs uppercase tracking-widest text-primary">{p.categoria}</p>
      <h1 className="mt-3 text-3xl font-bold md:text-4xl">{p.titulo}</h1>
      <div className="prose-sec mt-8">
        <MDXRemote source={p.corpo} options={{ mdxOptions: { rehypePlugins: [[rehypePrettyCode, { theme: "github-dark" }]] } }} />
      </div>
    </article>
  );
}
