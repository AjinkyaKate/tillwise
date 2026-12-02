import { data } from "@/lib/data";
import * as m from "@/lib/metrics";
import { AppNav, Kpi, money, pickStore } from "@/components/ui";

const label: Record<string, string> = { short_shipped_billed_full: "Short shipped, billed in full", one_off_overcharge: "Charged above PO cost", cost_increase_vs_po: "New cost increase" };

export default async function Invoices({ searchParams }: { searchParams: Promise<{ store?: string }> }) {
  const store = pickStore((await searchParams).store);
  const stats = m.invoiceStats(data, store);
  const rows = m.invoiceIssues(data, store, 28);
  return (
    <>
      <AppNav current="/app/invoices" store={store} />
      <main className="mx-auto w-full max-w-6xl flex-1 space-y-5 px-4 py-6">
        <div><h1 className="text-xl font-semibold">Invoice checks</h1><p className="text-sm text-slate-500">Every invoice line is compared with the purchase order and with what was received. This demo starts from structured invoice lines. Reading paper invoices with AI is the next module on the roadmap.</p></div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          <Kpi label="Invoices, 14 weeks" value={String(stats.invoices)} hint={`${stats.lines.toLocaleString("en-US")} lines`} />
          <Kpi label="Lines with an issue" value={`${stats.issueRatePct}%`} hint={`${stats.linesWithIssue} lines`} />
          <Kpi label="Worth a credit request" value={money(stats.recoverableAmount, 2)} hint={`${stats.recoverableLines} lines over 14 weeks`} tone="bad" />
          <Kpi label="Shown below" value={String(rows.length)} hint="Last 28 days" />
        </div>
        <div className="card overflow-x-auto">
          <table className="t">
            <thead><tr><th>Date</th><th>Invoice</th><th>Store</th><th>Vendor</th><th>Product</th><th>Issue</th><th className="n">Ordered / received</th><th className="n">PO cost / billed</th><th className="n">Impact</th></tr></thead>
            <tbody>{rows.map((r, i) => (<tr key={i}><td className="whitespace-nowrap">{r.date}</td><td>{r.invoice}</td><td>{r.store}</td><td>{r.vendorName}</td><td>{r.name}</td><td><span className={`rounded px-1.5 py-0.5 text-xs ${r.recoverable ? "bg-red-50 text-red-700" : "bg-amber-50 text-amber-800"}`}>{label[r.issue]}</span></td><td className="n">{r.qtyOrdered} / {r.qtyReceived}</td><td className="n">{money(r.poCost, 2)} / {money(r.invoiceCost, 2)}</td><td className="n">{money(r.impact, 2)}</td></tr>))}</tbody>
          </table>
        </div>
      </main>
    </>
  );
}
