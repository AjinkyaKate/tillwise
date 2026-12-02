import Link from "next/link";
import { SiteHeader } from "@/components/ui";
import { allDocs } from "@/lib/docs";

export default function Discovery() {
  const docs = allDocs();
  const sections = [...new Set(docs.map((d) => d.section))];
  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-10">
        <h1 className="text-3xl font-bold">Project docs</h1>
        <p className="mt-2 text-slate-600">Everything behind the product: discovery research, strategy, roadmap, delivery decisions and the launch story. Start with the <Link className="text-brand underline" href="/discovery/01-discovery/synthesis/discovery-summary">discovery summary</Link>.</p>
        {sections.map((s) => (
          <section key={s} className="mt-8">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">{s}</h2>
            <ul className="card mt-2 divide-y divide-slate-100">
              {docs.filter((d) => d.section === s).map((d) => (<li key={d.slug.join("/")}><Link className="block px-4 py-2.5 text-sm hover:bg-slate-50" href={`/discovery/${d.slug.join("/")}`}>{d.title}</Link></li>))}
            </ul>
          </section>
        ))}
      </main>
    </>
  );
}
