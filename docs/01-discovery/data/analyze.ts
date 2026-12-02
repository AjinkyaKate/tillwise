// Discovery data analysis. Run from the repo root:
//   node data/generate.mjs && node docs/01-discovery/data/analyze.ts
// Uses the same metric functions as the app (apps/web/src/lib/metrics.ts),
// prints the numbers quoted in findings.md and writes SVG charts next to this file.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import * as m from "../../../apps/web/src/lib/metrics.ts";

const here = dirname(fileURLToPath(import.meta.url));
const d: m.Dataset = JSON.parse(readFileSync(join(here, "../../../apps/web/src/data/tillwise.json"), "utf8"));
mkdirSync(join(here, "charts"), { recursive: true });

const money = (n: number) => "$" + Math.round(n).toLocaleString("en-US");
const weeks = d.meta.days / 7;

function barChart(file: string, title: string, rows: { label: string; value: number }[], fmt = money) {
  const w = 760, rowH = 26, left = 250, top = 44;
  const max = Math.max(...rows.map((r) => r.value));
  const h = top + rows.length * rowH + 16;
  const bars = rows.map((r, i) => {
    const y = top + i * rowH, bw = Math.max(2, ((w - left - 110) * r.value) / max);
    return `<text x="${left - 8}" y="${y + 15}" text-anchor="end" font-size="12" fill="#334155">${r.label.replace(/&/g, "and")}</text>` +
      `<rect x="${left}" y="${y + 3}" width="${bw}" height="16" rx="3" fill="#0f766e"/>` +
      `<text x="${left + bw + 6}" y="${y + 15}" font-size="12" fill="#0f172a">${fmt(r.value)}</text>`;
  }).join("");
  writeFileSync(join(here, "charts", file), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" font-family="system-ui, sans-serif"><rect width="${w}" height="${h}" fill="#ffffff"/><text x="16" y="26" font-size="15" font-weight="600" fill="#0f172a">${title}</text>${bars}</svg>\n`);
}

function lineChart(file: string, title: string, seriesList: { name: string; color: string; values: number[] }[], labels: string[]) {
  const w = 760, h = 300, l = 60, r = 20, t = 44, b = 40;
  const max = Math.max(...seriesList.flatMap((s) => s.values)) * 1.1;
  const x = (i: number) => l + (i * (w - l - r)) / (labels.length - 1);
  const y = (v: number) => h - b - (v * (h - t - b)) / max;
  const grid = [0, 0.25, 0.5, 0.75, 1].map((g) => `<line x1="${l}" x2="${w - r}" y1="${y(max * g)}" y2="${y(max * g)}" stroke="#e2e8f0"/><text x="${l - 6}" y="${y(max * g) + 4}" text-anchor="end" font-size="11" fill="#64748b">${money(max * g)}</text>`).join("");
  const lines = seriesList.map((s, si) => `<polyline fill="none" stroke="${s.color}" stroke-width="2.5" points="${s.values.map((v, i) => `${x(i)},${y(v)}`).join(" ")}"/><text x="${l + 10 + si * 150}" y="${h - 10}" font-size="12" fill="${s.color}">■ ${s.name}</text>`).join("");
  const xl = labels.map((lb, i) => (i % 2 === 0 ? `<text x="${x(i)}" y="${h - b + 16}" text-anchor="middle" font-size="10" fill="#64748b">${lb.slice(5)}</text>` : "")).join("");
  writeFileSync(join(here, "charts", file), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" font-family="system-ui, sans-serif"><rect width="${w}" height="${h}" fill="#ffffff"/><text x="16" y="26" font-size="15" font-weight="600" fill="#0f172a">${title}</text>${grid}${lines}${xl}</svg>\n`);
}

const out: Record<string, unknown> = {};
const all = m.kpis(d);
out.overall = all;
out.byStore = d.stores.map((s) => ({ store: s.id, name: s.name, ...m.kpis(d, s.id) }));

const colors = ["#0f766e", "#b45309", "#4338ca"];
const wk = d.stores.map((s) => m.weeklyRevenue(d, s.id));
lineChart("weekly-revenue.svg", "Weekly in-store revenue by store", d.stores.map((s, i) => ({ name: s.name, color: colors[i], values: wk[i].map((x) => x.revenue) })), wk[0].map((x) => x.week));

const mix = m.categoryMix(d);
out.categoryMix = mix;
barChart("category-revenue.svg", "Revenue by category (14 weeks, all stores)", mix.map((c) => ({ label: `${c.category} (${c.marginPct}% margin)`, value: c.revenue })));
barChart("category-profit.svg", "Gross profit by category (14 weeks, all stores)", [...mix].sort((a, b) => b.grossProfit - a.grossProfit).map((c) => ({ label: c.category, value: c.grossProfit })));

const so = m.stockouts(d, undefined, d.meta.days);
out.stockouts = {
  lostRevenue: all.lostRevenue, lostRevenuePerStoreWeek: all.lostRevenue / weeks / d.stores.length, stockoutRatePct: all.stockoutRatePct,
  byStore: d.stores.map((s) => ({ store: s.id, lostProfit: so.filter((r) => r.store === s.id).reduce((a, b) => a + b.lostProfit, 0), rate: m.kpis(d, s.id).stockoutRatePct })),
  top10ShareOfLostProfitPct: (so.slice(0, 10).reduce((a, b) => a + b.lostProfit, 0) / so.reduce((a, b) => a + b.lostProfit, 0)) * 100,
  top5: so.slice(0, 5),
};
barChart("stockout-lost-profit.svg", "Lost gross profit from stockouts: top 12 store-products", so.slice(0, 12).map((r) => ({ label: `${r.store} ${r.name}`, value: r.lostProfit })));

const drift = m.priceDrift(d);
out.priceDrift = {
  openLeaks: drift.length, leakToDate: drift.reduce((a, b) => a + b.leakToDate, 0), leakPerWeek: drift.reduce((a, b) => a + b.leakPerWeek, 0),
  avgDaysOpen: drift.reduce((a, b) => a + b.daysSince, 0) / drift.length,
  byStore: d.stores.map((s) => ({ store: s.id, leaks: drift.filter((r) => r.store === s.id).length, perWeek: drift.filter((r) => r.store === s.id).reduce((a, b) => a + b.leakPerWeek, 0) })),
  top5: drift.slice(0, 5),
};
barChart("margin-leak.svg", "Margin leak per week: cost went up, shelf price did not (top 12)", drift.slice(0, 12).map((r) => ({ label: `${r.store} ${r.name}`, value: r.leakPerWeek })));

const inv = m.invoiceStats(d);
const issues = m.invoiceIssues(d);
out.invoices = { ...inv, byIssue: ["short_shipped_billed_full", "one_off_overcharge", "cost_increase_vs_po"].map((k) => ({ issue: k, lines: issues.filter((i) => i.issue === k).length, amount: issues.filter((i) => i.issue === k).reduce((a, b) => a + b.impact, 0) })) };

const slow = m.slowMovers(d);
out.slowMovers = { count: slow.length, tiedUpCost: slow.reduce((a, b) => a + b.tiedUpCost, 0), top5: slow.slice(0, 5) };

const shrink = m.shrinkSummary(d);
out.shrink = { ...shrink, pctOfRevenue: (shrink.total / all.revenue) * 100 };
barChart("shrink-by-category.svg", "Shrink at cost by category (14 weeks, all stores)", shrink.byCategory.map((c) => ({ label: c.key, value: c.value })));

out.forecast = { overall: m.forecastBaseline(d), byStore: d.stores.map((s) => ({ store: s.id, ...m.forecastBaseline(d, s.id) })) };
out.reorder = { suggestions: m.reorderSuggestions(d).length, urgent: m.reorderSuggestions(d).filter((r) => r.urgent).length };

writeFileSync(join(here, "analysis-output.json"), JSON.stringify(out, null, 2) + "\n");
console.log(JSON.stringify(out, (k, v) => (typeof v === "number" ? Math.round(v * 100) / 100 : v), 1));
