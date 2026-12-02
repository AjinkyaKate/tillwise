import Link from "next/link";
import { notFound } from "next/navigation";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { SiteHeader } from "@/components/ui";
import { allDocs, readDoc } from "@/lib/docs";

export const dynamicParams = false;
export function generateStaticParams() {
  return allDocs().map((d) => ({ slug: d.slug }));
}

export default async function DocPage({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  const text = readDoc(slug);
  if (!text) notFound();
  const gh = `https://github.com/AjinkyaKate/tillwise/blob/main/docs/${slug.join("/")}.md`;
  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-8">
        <div className="mb-6 flex items-center justify-between text-sm text-slate-500"><Link href="/discovery" className="hover:text-ink">← All docs</Link><a href={gh} className="hover:text-ink">View on GitHub</a></div>
        <article className="prose">
          <Markdown remarkPlugins={[remarkGfm]} components={{
            // relative links between docs keep working on the site
            a: ({ href = "", children }) => <a href={/^(https?:|#|\/|mailto:)/.test(href) ? href : href.replace(/\.md(#.*)?$/, "$1")}>{children}</a>,
            img: ({ src = "", alt = "" }) => /^https?:/.test(String(src)) ? <img src={String(src)} alt={alt} /> : <img src={`https://raw.githubusercontent.com/AjinkyaKate/tillwise/main/docs/${slug.slice(0, -1).join("/")}/${src}`} alt={alt} />,
          }}>{text}</Markdown>
        </article>
      </main>
    </>
  );
}
