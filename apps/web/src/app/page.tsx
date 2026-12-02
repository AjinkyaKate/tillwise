import Link from "next/link";
import { SiteHeader } from "@/components/ui";

const phases = [
  ["1. Discovery", "Done (desk research)", "Market, 27 modern AI-first competitor profiles, 144 voice-of-customer data points, synthetic data analysis, AI opportunity assessment. Interviews not yet run, flagged as lower confidence.", "/discovery/01-discovery/synthesis/discovery-summary"],
  ["2. Delivery", "MVP live", "Roadmap scored with RICE, 3 PRDs, and a working MVP: margin leaks, reorder suggestions, invoice checks, and an assistant that confirms before acting.", "/discovery/03-roadmap/roadmap"],
  ["3. Distribution", "Drafted", "Positioning, launch plan, case study and a 3-minute demo script.", "/discovery/05-distribution/case-study"],
];

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-14">
        <p className="text-sm font-medium uppercase tracking-wide text-brand">Portfolio product case study</p>
        <h1 className="mt-3 max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl">The back office that tells a store owner what to do today.</h1>
        <p className="mt-5 max-w-2xl text-lg text-slate-600">
          Independent convenience store owners run on thin margins and late nights with invoices. Tillwise watches sales, stock and vendor invoices, points at the money being lost, and prepares the fix. The owner approves every change.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/app" className="btn px-5 py-2.5 text-base">Open the demo app</Link>
          <Link href="/app/assistant" className="btn btn-ghost px-5 py-2.5 text-base">Ask Till a question</Link>
          <Link href="/discovery" className="btn btn-ghost px-5 py-2.5 text-base">Read the discovery docs</Link>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-3">
          {phases.map(([title, status, body, href]) => (
            <Link key={title} href={href} className="card block p-5 hover:border-brand">
              <div className="flex items-center justify-between"><h2 className="font-semibold">{title}</h2><span className="rounded-full bg-emerald-50 px-2 py-0.5 text-xs text-emerald-800">{status}</span></div>
              <p className="mt-2 text-sm text-slate-600">{body}</p>
            </Link>
          ))}
        </div>

        <div className="mt-14 grid gap-8 sm:grid-cols-2">
          <div>
            <h2 className="text-xl font-semibold">The problem</h2>
            <p className="mt-2 text-slate-600">Vendor costs change on invoices every week. Shelf prices get updated by hand, late or never. Orders are placed from memory. The owner finds out about the damage at month end, if at all. Existing back-office tools show reports. They rarely say what to do next.</p>
          </div>
          <div>
            <h2 className="text-xl font-semibold">How this project was built</h2>
            <p className="mt-2 text-slate-600">Public sources and synthetic data only. No company code, screens or customer data. Every research claim carries a source and a confidence level, and every gap is labelled as an assumption with a task to validate it.</p>
          </div>
        </div>
      </main>
      <footer className="border-t border-slate-200 py-6 text-center text-sm text-slate-500">Built by Ajinkya Kate. Synthetic data. Not affiliated with any vendor named in the research.</footer>
    </>
  );
}
