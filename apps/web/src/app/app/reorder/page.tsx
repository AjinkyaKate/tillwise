import { data } from "@/lib/data";
import * as m from "@/lib/metrics";
import { AppNav, Kpi, money, pickStore } from "@/components/ui";
import { ApproveButton } from "@/components/actions";

export default async function Reorder({ searchParams }: { searchParams: Promise<{ store?: string }> }) {
  const store = pickStore((await searchParams).store);
  const rows = m.reorderSuggestions(data, store);
  const groups = new Map<string, typeof rows>();
  for (const r of rows) { const key = `${r.store}|${r.vendor}`; groups.set(key, [...(groups.get(key) ?? []), r]); }
  return (
    <>
      <AppNav current="/app/reorder" store={store} />
      <main className="mx-auto w-full max-w-6xl flex-1 space-y-5 px-4 py-6">
        <div><h1 className="text-xl font-semibold">Reorder suggestions</h1><p className="text-sm text-slate-500">Based on what each product sold on each weekday over the last 4 weeks, ignoring days the shelf was empty. Covers demand until the delivery after next, plus 2 days of safety.</p></div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          <Kpi label="Products to order" value={String(rows.length)} />
          <Kpi label="Run out before next delivery" value={String(rows.filter((r) => r.urgent).length)} tone="bad" />
          <Kpi label="Estimated order cost" value={money(rows.reduce((a, b) => a + b.estCost, 0))} />
          <Kpi label="Purchase orders" value={String(groups.size)} hint="One per store and vendor" />
        </div>
        {[...groups].map(([key, list]) => {
          const total = Math.round(list.reduce((a, b) => a + b.estCost, 0) * 100) / 100;
          return (
            <div key={key} className="card overflow-x-auto">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 p-3">
                <div><span className="font-medium">{list[0].store} · {list[0].vendor}</span><span className="ml-2 text-sm text-slate-500">next delivery {list[0].nextDelivery} · {list.length} products · {money(total, 2)}</span></div>
                <ApproveButton via="Reorder page" label="Draft purchase order" action={{ type: "purchase_order", store: list[0].store, vendor: list[0].vendor, total, lines: list.map((r) => ({ sku: r.sku, name: r.name, qty: r.suggestedQty, cases: r.cases, unitCost: Math.round((r.estCost / r.suggestedQty) * 100) / 100 })), summary: `Purchase order to ${list[0].vendor} for ${list[0].store}: ${list.length} products, $${total.toFixed(2)}` }} />
              </div>
              <table className="t">
                <thead><tr><th>Product</th><th className="n">On hand</th><th className="n">Sells / day</th><th className="n">Days of cover</th><th className="n">Order</th><th>Why</th></tr></thead>
                <tbody>{list.map((r) => (<tr key={r.sku}><td>{r.name}{r.urgent && <span className="ml-2 rounded bg-red-50 px-1.5 py-0.5 text-xs text-red-700">urgent</span>}</td><td className="n">{r.onHand}</td><td className="n">{r.avgDaily}</td><td className="n">{r.coverDays}</td><td className="n whitespace-nowrap font-medium">{r.cases} cs ({r.suggestedQty})</td><td className="text-xs text-slate-500">{r.reason}</td></tr>))}</tbody>
              </table>
            </div>
          );
        })}
      </main>
    </>
  );
}
