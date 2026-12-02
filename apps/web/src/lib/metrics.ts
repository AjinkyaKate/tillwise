// Pure functions over the synthetic dataset. No imports on purpose, so the same
// file runs in the Next.js app, in the discovery analysis script and in tests.

export type Store = { id: string; name: string; type: string; city: string };
export type Vendor = { id: string; name: string; type: string; deliveryDows: number[]; lead: number };
export type Sku = { id: string; name: string; category: string; vendor: string; cost: number; retail: number; pack: number };
export type State = { store: string; sku: string; onHand: number; book: number; onOrder: number; par: number; rop: number; cost: number; retail: number; lastSaleDate: string | null };
export type InvoiceLine = { invoice: string; po: string; date: string; store: string; vendor: string; sku: string; qtyOrdered: number; qtyInvoiced: number; qtyReceived: number; poCost: number; invoiceCost: number; issue: string };
export type PriceChange = { date: string; store: string; sku: string; kind: string; old: number; new: number; source: string };
export type ShrinkCount = { date: string; store: string; sku: string; book: number; counted: number; variance: number; costValue: number };
export type Dataset = {
  meta: { seed: number; start: string; end: string; days: number; note: string };
  stores: Store[]; vendors: Vendor[]; skus: Sku[]; state: State[];
  series: Record<string, { u: number[]; l: number[]; h: number[] }>;
  invoiceLines: InvoiceLine[]; priceChanges: PriceChange[]; shrinkCounts: ShrinkCount[];
};

const r2 = (n: number) => Math.round(n * 100) / 100;
const DAY = 86400000;
export const dayIndex = (d: Dataset, date: string) => Math.round((Date.parse(date) - Date.parse(d.meta.start)) / DAY);
export const dateAt = (d: Dataset, i: number) => new Date(Date.parse(d.meta.start) + i * DAY).toISOString().slice(0, 10);
const inStore = (store: string | undefined, id: string) => !store || store === "all" || store === id;
const skuMap = (d: Dataset) => new Map(d.skus.map((k) => [k.id, k]));

/** Retail and cost for every day, rebuilt by walking price changes back from today's prices. */
export function priceHistory(d: Dataset, st: State) {
  const n = d.meta.days;
  const retail = new Array<number>(n).fill(st.retail);
  const cost = new Array<number>(n).fill(st.cost);
  const changes = d.priceChanges.filter((c) => c.store === st.store && c.sku === st.sku).sort((a, b) => b.date.localeCompare(a.date));
  for (const c of changes) {
    const arr = c.kind === "cost" ? cost : retail;
    for (let i = 0; i < dayIndex(d, c.date); i++) arr[i] = c.old;
  }
  return { retail, cost };
}

export function kpis(d: Dataset, store?: string, lastDays?: number) {
  const from = lastDays ? d.meta.days - lastDays : 0;
  let revenue = 0, cogs = 0, units = 0, lostUnits = 0, lostRevenue = 0, skuDays = 0, outDays = 0;
  for (const st of d.state) {
    if (!inStore(store, st.store)) continue;
    const s = d.series[`${st.store}|${st.sku}`];
    const p = priceHistory(d, st);
    for (let i = from; i < d.meta.days; i++) {
      revenue += s.u[i] * p.retail[i]; cogs += s.u[i] * p.cost[i]; units += s.u[i];
      lostUnits += s.l[i]; lostRevenue += s.l[i] * p.retail[i];
      skuDays++; if (s.h[i] === 0) outDays++;
    }
  }
  return {
    revenue: r2(revenue), grossProfit: r2(revenue - cogs), grossMarginPct: r2(((revenue - cogs) / revenue) * 100), units,
    lostUnits, lostRevenue: r2(lostRevenue), stockoutRatePct: r2((outDays / skuDays) * 100),
  };
}

export function weeklyRevenue(d: Dataset, store?: string) {
  const weeks = Math.floor(d.meta.days / 7);
  const out = Array.from({ length: weeks }, (_, w) => ({ week: dateAt(d, w * 7), revenue: 0, grossProfit: 0 }));
  for (const st of d.state) {
    if (!inStore(store, st.store)) continue;
    const s = d.series[`${st.store}|${st.sku}`];
    const p = priceHistory(d, st);
    for (let i = 0; i < weeks * 7; i++) {
      const w = out[Math.floor(i / 7)];
      w.revenue += s.u[i] * p.retail[i]; w.grossProfit += s.u[i] * (p.retail[i] - p.cost[i]);
    }
  }
  return out.map((w) => ({ week: w.week, revenue: r2(w.revenue), grossProfit: r2(w.grossProfit) }));
}

export function categoryMix(d: Dataset, store?: string) {
  const skus = skuMap(d);
  const m = new Map<string, { revenue: number; grossProfit: number }>();
  for (const st of d.state) {
    if (!inStore(store, st.store)) continue;
    const s = d.series[`${st.store}|${st.sku}`];
    const p = priceHistory(d, st);
    const cat = skus.get(st.sku)!.category;
    const row = m.get(cat) ?? { revenue: 0, grossProfit: 0 };
    for (let i = 0; i < d.meta.days; i++) { row.revenue += s.u[i] * p.retail[i]; row.grossProfit += s.u[i] * (p.retail[i] - p.cost[i]); }
    m.set(cat, row);
  }
  return [...m].map(([category, v]) => ({ category, revenue: r2(v.revenue), grossProfit: r2(v.grossProfit), marginPct: r2((v.grossProfit / v.revenue) * 100) }))
    .sort((a, b) => b.revenue - a.revenue);
}

/** Days a product ended the day with an empty shelf, and what that cost. */
export function stockouts(d: Dataset, store?: string, lastDays = 28) {
  const skus = skuMap(d);
  const from = d.meta.days - lastDays;
  const rows = [];
  for (const st of d.state) {
    if (!inStore(store, st.store)) continue;
    const s = d.series[`${st.store}|${st.sku}`];
    let daysOut = 0, lost = 0;
    for (let i = from; i < d.meta.days; i++) { if (s.h[i] === 0) daysOut++; lost += s.l[i]; }
    if (!daysOut) continue;
    const k = skus.get(st.sku)!;
    rows.push({ store: st.store, sku: st.sku, name: k.name, category: k.category, daysOut, lostUnits: lost, lostRevenue: r2(lost * st.retail), lostProfit: r2(lost * (st.retail - st.cost)) });
  }
  return rows.sort((a, b) => b.lostProfit - a.lostProfit);
}

/** Average units per day for each weekday, from the last 4 weeks, skipping days the shelf was empty. */
export function dowForecast(d: Dataset, store: string, sku: string, asOf = d.meta.days) {
  const s = d.series[`${store}|${sku}`];
  const sum = new Array(7).fill(0), cnt = new Array(7).fill(0);
  for (let i = Math.max(0, asOf - 28); i < asOf; i++) {
    if (s.h[i] === 0 && s.u[i] === 0) continue; // sold out all day: tells us nothing about demand
    const dow = i % 7; sum[dow] += s.u[i]; cnt[dow]++;
  }
  const overall = sum.reduce((a, b) => a + b, 0) / Math.max(1, cnt.reduce((a, b) => a + b, 0));
  return sum.map((x, i) => (cnt[i] ? x / cnt[i] : overall));
}

/** Reorder suggestions: cover demand until the delivery after next, plus 2 days of safety. */
export function reorderSuggestions(d: Dataset, store?: string) {
  const skus = skuMap(d);
  const vendors = new Map(d.vendors.map((v) => [v.id, v]));
  const today = d.meta.days; // the first day after the data ends
  const todayDow = new Date(Date.parse(d.meta.start) + today * DAY).getUTCDay();
  const rows = [];
  for (const st of d.state) {
    if (!inStore(store, st.store)) continue;
    const k = skus.get(st.sku)!;
    const v = vendors.get(k.vendor)!;
    const f = dowForecast(d, st.store, st.sku);
    const avg = f.reduce((a, b) => a + b, 0) / 7;
    if (avg < 0.15) continue; // slow movers are handled separately
    // days until next two deliveries
    const deliveries: number[] = [];
    for (let i = v.lead; deliveries.length < 2 && i < 21; i++) if (v.deliveryDows.includes((todayDow + i) % 7)) deliveries.push(i);
    const horizon = deliveries[1] + 2;
    let need = 0;
    for (let i = 0; i < horizon; i++) need += f[(today + i) % 7];
    const have = st.onHand + st.onOrder;
    const coverDays = avg ? r2(st.onHand / avg) : 99;
    if (have >= need) continue;
    const qty = Math.ceil((need - have) / k.pack) * k.pack;
    rows.push({
      store: st.store, sku: st.sku, name: k.name, category: k.category, vendor: v.name, vendorId: v.id, onHand: st.onHand, onOrder: st.onOrder,
      avgDaily: r2(avg), coverDays, nextDelivery: dateAt(d, today + deliveries[0]), suggestedQty: qty, cases: qty / k.pack, estCost: r2(qty * st.cost),
      reason: `Sells about ${r2(avg)} a day. ${st.onHand} on hand covers ${coverDays} days, next delivery is in ${deliveries[0]} days and the one after in ${deliveries[1]}.`,
      urgent: coverDays < deliveries[0] && st.onOrder === 0,
    });
  }
  return rows.sort((a, b) => a.coverDays - b.coverDays);
}

/** Products with stock on the shelf and no sale in the last N days. */
export function slowMovers(d: Dataset, store?: string, noSaleDays = 30) {
  const skus = skuMap(d);
  const rows = [];
  for (const st of d.state) {
    if (!inStore(store, st.store) || st.onHand <= 0) continue;
    const s = d.series[`${st.store}|${st.sku}`];
    let sold = 0;
    for (let i = d.meta.days - noSaleDays; i < d.meta.days; i++) sold += s.u[i];
    if (sold > 1) continue;
    const k = skus.get(st.sku)!;
    rows.push({ store: st.store, sku: st.sku, name: k.name, category: k.category, onHand: st.onHand, unitsSold30d: sold, lastSaleDate: st.lastSaleDate, tiedUpCost: r2(st.onHand * st.cost) });
  }
  return rows.sort((a, b) => b.tiedUpCost - a.tiedUpCost);
}

const priceEnding = (raw: number) => {
  const whole = Math.floor(raw);
  const end = [0.09, 0.19, 0.29, 0.49, 0.59, 0.79, 0.99].find((e) => whole + e >= raw - 0.001) ?? 0.99;
  return r2(whole + end);
};

/** Margin leaks: the vendor raised the cost and the shelf price did not follow. */
export function priceDrift(d: Dataset, store?: string) {
  const skus = skuMap(d);
  const rows = [];
  for (const st of d.state) {
    if (!inStore(store, st.store)) continue;
    const ch = d.priceChanges.filter((c) => c.store === st.store && c.sku === st.sku).sort((a, b) => a.date.localeCompare(b.date));
    const costUp = ch.filter((c) => c.kind === "cost" && c.new > c.old).at(-1);
    if (!costUp) continue;
    if (ch.some((c) => c.kind === "retail" && c.date >= costUp.date)) continue; // already passed on
    const k = skus.get(st.sku)!;
    const s = d.series[`${st.store}|${st.sku}`];
    const from = dayIndex(d, costUp.date);
    let unitsSince = 0;
    for (let i = from; i < d.meta.days; i++) unitsSince += s.u[i];
    const daysSince = d.meta.days - from;
    const oldMargin = (st.retail - costUp.old) / st.retail;
    const newMargin = (st.retail - st.cost) / st.retail;
    const suggestedRetail = priceEnding(st.cost / (1 - oldMargin));
    rows.push({
      store: st.store, sku: st.sku, name: k.name, category: k.category, vendor: k.vendor, costChangeDate: costUp.date, daysSince, source: costUp.source,
      oldCost: costUp.old, newCost: st.cost, costUpPct: r2(((st.cost - costUp.old) / costUp.old) * 100), retail: st.retail,
      oldMarginPct: r2(oldMargin * 100), newMarginPct: r2(newMargin * 100), unitsSince,
      leakToDate: r2(unitsSince * (st.cost - costUp.old)), leakPerWeek: r2((unitsSince / daysSince) * 7 * (st.cost - costUp.old)), suggestedRetail,
    });
  }
  return rows.sort((a, b) => b.leakPerWeek - a.leakPerWeek);
}

export function invoiceIssues(d: Dataset, store?: string, lastDays?: number) {
  const skus = skuMap(d);
  const vendors = new Map(d.vendors.map((v) => [v.id, v.name]));
  const from = lastDays ? dateAt(d, d.meta.days - lastDays) : d.meta.start;
  return d.invoiceLines
    .filter((l) => l.issue && inStore(store, l.store) && l.date >= from)
    .map((l) => ({
      ...l, name: skus.get(l.sku)!.name, vendorName: vendors.get(l.vendor)!,
      impact: r2(l.issue === "short_shipped_billed_full" ? (l.qtyInvoiced - l.qtyReceived) * l.invoiceCost : (l.invoiceCost - l.poCost) * l.qtyInvoiced),
      recoverable: l.issue !== "cost_increase_vs_po",
    }))
    .sort((a, b) => b.date.localeCompare(a.date) || b.impact - a.impact);
}

export function invoiceStats(d: Dataset, store?: string) {
  const lines = d.invoiceLines.filter((l) => inStore(store, l.store));
  const issues = invoiceIssues(d, store);
  const recoverable = issues.filter((i) => i.recoverable);
  return {
    invoices: new Set(lines.map((l) => l.invoice)).size, lines: lines.length, linesWithIssue: issues.length,
    issueRatePct: r2((issues.length / lines.length) * 100), recoverableAmount: r2(recoverable.reduce((a, b) => a + b.impact, 0)),
    recoverableLines: recoverable.length,
  };
}

export function shrinkSummary(d: Dataset, store?: string) {
  const skus = skuMap(d);
  const byCat = new Map<string, number>(), byStore = new Map<string, number>(), bySku = new Map<string, number>();
  for (const c of d.shrinkCounts) {
    if (c.variance <= 0) continue; // negative variance = short shipment found, not shrink
    byStore.set(c.store, (byStore.get(c.store) ?? 0) + c.costValue);
    if (!inStore(store, c.store)) continue;
    const k = skus.get(c.sku)!;
    byCat.set(k.category, (byCat.get(k.category) ?? 0) + c.costValue);
    bySku.set(`${c.store}|${k.name}`, (bySku.get(`${c.store}|${k.name}`) ?? 0) + c.costValue);
  }
  const top = (m: Map<string, number>) => [...m].map(([key, value]) => ({ key, value: r2(value) })).sort((a, b) => b.value - a.value);
  const total = r2([...byCat.values()].reduce((a, b) => a + b, 0));
  return { total, byCategory: top(byCat), byStore: top(byStore), topSkus: top(bySku).slice(0, 10) };
}

/** Forecast error over the last 4 weeks: "same day last week" versus a 4-week weekday average. */
export function forecastBaseline(d: Dataset, store?: string) {
  let abs1 = 0, abs2 = 0, actual = 0;
  const n = d.meta.days;
  for (const st of d.state) {
    if (!inStore(store, st.store)) continue;
    const s = d.series[`${st.store}|${st.sku}`];
    for (let i = n - 28; i < n; i++) {
      const f = dowForecast(d, st.store, st.sku, i - (i % 7)); // refit at the start of each week
      abs1 += Math.abs(s.u[i] - s.u[i - 7]); abs2 += Math.abs(s.u[i] - f[i % 7]); actual += s.u[i];
    }
  }
  return { naiveWapePct: r2((abs1 / actual) * 100), dowAvgWapePct: r2((abs2 / actual) * 100) };
}

export function findSkus(d: Dataset, query: string) {
  const words = query.toLowerCase().split(/[^a-z0-9%]+/).filter((w) => w.length > 1);
  return d.skus
    .map((k) => ({ k, score: words.filter((w) => `${k.name} ${k.category}`.toLowerCase().includes(w)).length }))
    .filter((x) => x.score > 0).sort((a, b) => b.score - a.score).map((x) => x.k);
}

export function skuStatus(d: Dataset, skuId: string, store?: string) {
  const k = skuMap(d).get(skuId);
  if (!k) return [];
  return d.state.filter((st) => st.sku === skuId && inStore(store, st.store)).map((st) => {
    const s = d.series[`${st.store}|${st.sku}`];
    const last7 = s.u.slice(-7).reduce((a, b) => a + b, 0);
    const last28 = s.u.slice(-28).reduce((a, b) => a + b, 0);
    return { store: st.store, sku: k.id, name: k.name, category: k.category, onHand: st.onHand, onOrder: st.onOrder, retail: st.retail, cost: st.cost,
      marginPct: r2(((st.retail - st.cost) / st.retail) * 100), unitsLast7: last7, unitsLast28: last28, coverDays: last28 ? r2(st.onHand / (last28 / 28)) : null, lastSaleDate: st.lastSaleDate };
  });
}

export function topSellers(d: Dataset, store?: string, lastDays = 28, limit = 10) {
  const skus = skuMap(d);
  const m = new Map<string, { units: number; revenue: number }>();
  for (const st of d.state) {
    if (!inStore(store, st.store)) continue;
    const s = d.series[`${st.store}|${st.sku}`];
    const u = s.u.slice(-lastDays).reduce((a, b) => a + b, 0);
    const row = m.get(st.sku) ?? { units: 0, revenue: 0 };
    row.units += u; row.revenue += u * st.retail; m.set(st.sku, row);
  }
  return [...m].map(([sku, v]) => ({ sku, name: skus.get(sku)!.name, category: skus.get(sku)!.category, units: v.units, revenue: r2(v.revenue) }))
    .sort((a, b) => b.revenue - a.revenue).slice(0, limit);
}
