import Link from "next/link";
import { data } from "@/lib/data";

export const money = (n: number, digits = 0) => "$" + n.toLocaleString("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits });

export function SiteHeader() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="text-lg font-bold tracking-tight text-ink">Till<span className="text-brand">wise</span></Link>
        <nav className="flex gap-5 text-sm text-slate-600">
          <Link href="/app" className="hover:text-ink">Demo app</Link>
          <Link href="/discovery" className="hover:text-ink">Discovery docs</Link>
          <a href="https://github.com/AjinkyaKate/tillwise" className="hover:text-ink">GitHub</a>
        </nav>
      </div>
    </header>
  );
}

const tabs = [["/app", "Overview"], ["/app/reorder", "Reorder"], ["/app/pricing", "Margin leaks"], ["/app/invoices", "Invoices"], ["/app/assistant", "Ask Till"], ["/app/actions", "Action log"]];

export function AppNav({ current, store }: { current: string; store: string }) {
  const q = store && store !== "all" ? `?store=${store}` : "";
  return (
    <div className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4">
        <nav className="flex gap-1 overflow-x-auto text-sm">
          {tabs.map(([href, label]) => (
            <Link key={href} href={href + q} className={`whitespace-nowrap border-b-2 px-3 py-3 ${current === href ? "border-brand font-medium text-ink" : "border-transparent text-slate-500 hover:text-ink"}`}>{label}</Link>
          ))}
        </nav>
        <div className="flex gap-1 py-2 text-xs">
          {[{ id: "all", name: "All stores" }, ...data.stores].map((s) => (
            <Link key={s.id} href={`${current}${s.id === "all" ? "" : `?store=${s.id}`}`} className={`rounded-full px-3 py-1 ${store === s.id ? "bg-ink text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}>{s.id === "all" ? s.name : `${s.id} ${s.name}`}</Link>
          ))}
        </div>
      </div>
      <div className="bg-amber-50 px-4 py-1.5 text-center text-xs text-amber-900">Demo on synthetic data ({data.meta.start} to {data.meta.end}). Stores, vendors and products are invented.</div>
    </div>
  );
}

export function Kpi({ label, value, hint, tone }: { label: string; value: string; hint?: string; tone?: "bad" | "good" }) {
  return (
    <div className="card p-4">
      <div className="text-xs font-medium uppercase tracking-wide text-slate-500">{label}</div>
      <div className={`mt-1 text-2xl font-semibold tabular-nums ${tone === "bad" ? "text-red-700" : tone === "good" ? "text-emerald-700" : ""}`}>{value}</div>
      {hint && <div className="mt-1 text-xs text-slate-500">{hint}</div>}
    </div>
  );
}

export function Bars({ rows, format = (n: number) => money(n) }: { rows: { label: string; value: number }[]; format?: (n: number) => string }) {
  const max = Math.max(...rows.map((r) => r.value), 1);
  return (
    <div className="space-y-1.5">
      {rows.map((r) => (
        <div key={r.label} className="flex items-center gap-2 text-sm">
          <div className="w-40 shrink-0 truncate text-slate-600" title={r.label}>{r.label}</div>
          <div className="h-4 flex-1 rounded bg-slate-100"><div className="h-4 rounded bg-brand" style={{ width: `${(r.value / max) * 100}%` }} /></div>
          <div className="w-20 shrink-0 text-right tabular-nums">{format(r.value)}</div>
        </div>
      ))}
    </div>
  );
}

export function Spark({ values }: { values: number[] }) {
  const max = Math.max(...values), min = Math.min(...values) * 0.9;
  const pts = values.map((v, i) => `${(i / (values.length - 1)) * 300},${70 - ((v - min) / (max - min || 1)) * 62}`).join(" ");
  return <svg viewBox="0 0 300 74" className="h-24 w-full" preserveAspectRatio="none"><polyline points={pts} fill="none" stroke="#0f766e" strokeWidth="2.5" vectorEffect="non-scaling-stroke" /></svg>;
}

export const pickStore = (v: string | string[] | undefined) => (typeof v === "string" && data.stores.some((s) => s.id === v) ? v : "all");
