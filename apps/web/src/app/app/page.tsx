import Link from "next/link";
import { data } from "@/lib/data";
import * as m from "@/lib/metrics";
import { AppNav, Bars, Kpi, Spark, money, pickStore } from "@/components/ui";

export default async function Overview({ searchParams }: { searchParams: Promise<{ store?: string }> }) {
  const store = pickStore((await searchParams).store);
  const q = store === "all" ? "" : `?store=${store}`;
  const k = m.kpis(data, store, 28);
  const leaks = m.priceDrift(data, store);
  const leakWeek = leaks.reduce((a, b) => a + b.leakPerWeek, 0);
  const so = m.stockouts(data, store);
  const lostProfit = so.reduce((a, b) => a + b.lostProfit, 0);
  const inv = m.invoiceIssues(data, store, 14).filter((i) => i.recoverable);
  const invAmt = inv.reduce((a, b) => a + b.impact, 0);
  const reorder = m.reorderSuggestions(data, store);
  const slow = m.slowMovers(data, store);
  const weekly = m.weeklyRevenue(data, store);
  const todo = [
    { href: `/app/pricing${q}`, title: `${leaks.length} shelf prices are behind a cost increase`, money: `${money(leakWeek)} a week leaking`, cta: "Review prices" },
    { href: `/app/reorder${q}`, title: `${reorder.filter((r) => r.urgent).length} products will run out before the next delivery`, money: `${reorder.length} to order in total`, cta: "Review orders" },
    { href: `/app/invoices${q}`, title: `${inv.length} invoice lines in the last 14 days are worth a credit request`, money: `${money(invAmt)} recoverable`, cta: "Review invoices" },
  ];
  return (
    <>
      <AppNav current="/app" store={store} />
      <main className="mx-auto w-full max-w-6xl flex-1 space-y-6 px-4 py-6">
        <section>
          <h1 className="text-xl font-semibold">Today&apos;s to-do list</h1>
          <p className="text-sm text-slate-500">Ranked by money at stake. Nothing changes until you approve it.</p>
          <div className="mt-3 grid gap-3 md:grid-cols-3">
            {todo.map((t) => (
              <Link key={t.href} href={t.href} className="card block p-4 hover:border-brand">
                <div className="text-lg font-semibold text-red-700">{t.money}</div>
                <div className="mt-1 text-sm text-slate-700">{t.title}</div>
                <div className="mt-3 text-sm font-medium text-brand">{t.cta} →</div>
              </Link>
            ))}
          </div>
        </section>
        <section className="grid grid-cols-2 gap-3 md:grid-cols-4">
          <Kpi label="Revenue, 28 days" value={money(k.revenue)} hint="In-store sales, fuel not included" />
          <Kpi label="Gross margin" value={`${k.grossMarginPct}%`} hint={`${money(k.grossProfit)} gross profit`} />
          <Kpi label="Stockout rate" value={`${k.stockoutRatePct}%`} hint={`About ${money(lostProfit)} profit lost`} tone="bad" />
          <Kpi label="Slow stock" value={money(slow.reduce((a, b) => a + b.tiedUpCost, 0))} hint={`${slow.length} products, no sales in 30 days`} />
        </section>
        <section className="grid gap-4 md:grid-cols-2">
          <div className="card p-4">
            <h2 className="font-medium">Weekly revenue, 14 weeks</h2>
            <Spark values={weekly.map((w) => w.revenue)} />
            <div className="flex justify-between text-xs text-slate-500"><span>{weekly[0].week}</span><span>{weekly.at(-1)!.week}</span></div>
          </div>
          <div className="card p-4">
            <h2 className="mb-3 font-medium">Gross profit by category</h2>
            <Bars rows={m.categoryMix(data, store).sort((a, b) => b.grossProfit - a.grossProfit).slice(0, 7).map((c) => ({ label: c.category, value: c.grossProfit }))} />
          </div>
        </section>
        <section className="card overflow-x-auto p-4">
          <h2 className="mb-2 font-medium">Worst stockouts, last 28 days</h2>
          <table className="t">
            <thead><tr><th>Store</th><th>Product</th><th className="n">Days empty</th><th className="n">Lost units</th><th className="n">Lost profit</th></tr></thead>
            <tbody>{so.slice(0, 8).map((r) => (<tr key={r.store + r.sku}><td>{r.store}</td><td>{r.name}</td><td className="n">{r.daysOut}</td><td className="n">{r.lostUnits}</td><td className="n">{money(r.lostProfit, 2)}</td></tr>))}</tbody>
          </table>
        </section>
      </main>
    </>
  );
}
