import { data } from "@/lib/data";
import * as m from "@/lib/metrics";
import { AppNav, Kpi, money, pickStore } from "@/components/ui";
import { ApproveButton } from "@/components/actions";

export default async function Pricing({ searchParams }: { searchParams: Promise<{ store?: string }> }) {
  const store = pickStore((await searchParams).store);
  const rows = m.priceDrift(data, store);
  return (
    <>
      <AppNav current="/app/pricing" store={store} />
      <main className="mx-auto w-full max-w-6xl flex-1 space-y-5 px-4 py-6">
        <div><h1 className="text-xl font-semibold">Margin leaks</h1><p className="text-sm text-slate-500">The vendor raised the cost on an invoice and the shelf price never followed. The suggested price restores the margin you had before.</p></div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          <Kpi label="Open leaks" value={String(rows.length)} />
          <Kpi label="Leaking per week" value={money(rows.reduce((a, b) => a + b.leakPerWeek, 0), 2)} tone="bad" />
          <Kpi label="Lost so far" value={money(rows.reduce((a, b) => a + b.leakToDate, 0), 2)} tone="bad" />
          <Kpi label="Average days open" value={rows.length ? String(Math.round(rows.reduce((a, b) => a + b.daysSince, 0) / rows.length)) : "0"} />
        </div>
        <div className="card overflow-x-auto">
          <table className="t">
            <thead><tr><th>Store</th><th>Product</th><th>Cost changed</th><th className="n">Cost</th><th className="n">Price now</th><th className="n">Margin</th><th className="n">Per week</th><th className="n">Suggested</th><th></th></tr></thead>
            <tbody>{rows.map((r) => (
              <tr key={r.store + r.sku}>
                <td>{r.store}</td><td className="min-w-44">{r.name}<div className="text-xs text-slate-500">{r.source}</div></td><td className="whitespace-nowrap">{r.costChangeDate}<div className="text-xs text-slate-500">{r.daysSince} days ago</div></td>
                <td className="n">{money(r.oldCost, 2)} → {money(r.newCost, 2)}</td><td className="n">{money(r.retail, 2)}</td><td className="n">{r.oldMarginPct}% → <span className="text-red-700">{r.newMarginPct}%</span></td>
                <td className="n text-red-700">{money(r.leakPerWeek, 2)}</td><td className="n font-medium">{money(r.suggestedRetail, 2)}</td>
                <td className="n"><ApproveButton via="Margin leaks page" label="Update price" action={{ type: "price_change", store: r.store, sku: r.sku, name: r.name, oldRetail: r.retail, newRetail: r.suggestedRetail, oldMarginPct: r.newMarginPct, newMarginPct: Math.round(((r.suggestedRetail - r.newCost) / r.suggestedRetail) * 10000) / 100, summary: `Change ${r.name} at ${r.store} from $${r.retail.toFixed(2)} to $${r.suggestedRetail.toFixed(2)}` }} /></td>
              </tr>))}</tbody>
          </table>
        </div>
      </main>
    </>
  );
}
