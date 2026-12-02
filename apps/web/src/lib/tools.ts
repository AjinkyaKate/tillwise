// The assistant's tools. Read tools answer from store data. Action tools never
// change anything: they return a pending action that a person must confirm.
import * as m from "./metrics";
import type { Dataset } from "./metrics";

export type PendingAction =
  | { type: "purchase_order"; store: string; vendor: string; lines: { sku: string; name: string; qty: number; cases: number; unitCost: number }[]; total: number; summary: string }
  | { type: "price_change"; store: string; sku: string; name: string; oldRetail: number; newRetail: number; oldMarginPct: number; newMarginPct: number; summary: string };

export type ToolResult = { data: unknown; pendingAction?: PendingAction; error?: string };
type Args = Record<string, unknown>;
export type Tool = { name: string; description: string; parameters: Record<string, unknown>; action?: boolean; run: (d: Dataset, a: Args) => ToolResult };

const storeProp = { type: "string", description: "Store id: S01 (Katy Freeway), S02 (Maple Street), S03 (Route 36), or 'all'" };
const obj = (properties: Record<string, unknown>, required: string[] = []) => ({ type: "object", properties, required });
const str = (v: unknown) => (typeof v === "string" && v ? v : undefined);
const num = (v: unknown, fallback: number) => (Number.isFinite(Number(v)) && v !== undefined && v !== null && v !== "" ? Number(v) : fallback);
const r2 = (n: number) => Math.round(n * 100) / 100;
const top = <T,>(rows: T[], n = 8) => ({ totalRows: rows.length, rows: rows.slice(0, n) });
const sum = <T,>(rows: T[], f: (r: T) => number) => r2(rows.reduce((a, b) => a + f(b), 0));

export const tools: Tool[] = [
  {
    name: "sales_summary", description: "Revenue, gross profit, gross margin %, units and stockout rate for a store or all stores over the last N days.",
    parameters: obj({ store: storeProp, days: { type: "number", description: "Look-back window in days, default 28, max 98" } }),
    run: (d, a) => { const days = Math.min(98, Math.max(1, num(a.days, 28))); return { data: { store: str(a.store) ?? "all", days, ...m.kpis(d, str(a.store), days) } }; },
  },
  {
    name: "top_sellers", description: "Best selling products by revenue over the last 28 days.",
    parameters: obj({ store: storeProp }),
    run: (d, a) => ({ data: { days: 28, rows: m.topSellers(d, str(a.store), 28, 8) } }),
  },
  {
    name: "product_status", description: "Look up a product by name: on hand, on order, price, cost, margin, recent sales and days of cover in each store.",
    parameters: obj({ query: { type: "string", description: "Product name or part of it" }, store: storeProp }, ["query"]),
    run: (d, a) => {
      const hits = m.findSkus(d, String(a.query ?? ""));
      if (!hits.length) return { data: null, error: `No product matches "${a.query}".` };
      return { data: { salesWindowsDays: [7, 28], matched: hits[0].name, otherMatches: hits.slice(1, 4).map((k) => k.name), stores: m.skuStatus(d, hits[0].id, str(a.store)) } };
    },
  },
  {
    name: "reorder_suggestions", description: "Products that will run out before the delivery after next, with a suggested order quantity and the reason.",
    parameters: obj({ store: storeProp, urgent_only: { type: "boolean" } }),
    run: (d, a) => { let rows = m.reorderSuggestions(d, str(a.store)); if (a.urgent_only) rows = rows.filter((r) => r.urgent); return { data: { stores: 3, ...top(rows), urgent: rows.filter((r) => r.urgent).length, estCost: sum(rows, (r) => r.estCost) } }; },
  },
  {
    name: "stockouts", description: "Products that ran out in the last 28 days, with days out and estimated lost sales and profit.",
    parameters: obj({ store: storeProp }),
    run: (d, a) => { const rows = m.stockouts(d, str(a.store)); return { data: { days: 28, ...top(rows), lostRevenue: sum(rows, (r) => r.lostRevenue), lostProfit: sum(rows, (r) => r.lostProfit) } }; },
  },
  {
    name: "margin_leaks", description: "Products where the vendor raised the cost and the shelf price was not updated, with weekly profit lost and a suggested new price.",
    parameters: obj({ store: storeProp }),
    run: (d, a) => { const rows = m.priceDrift(d, str(a.store)); return { data: { ...top(rows), leakPerWeek: sum(rows, (r) => r.leakPerWeek), leakToDate: sum(rows, (r) => r.leakToDate) } }; },
  },
  {
    name: "invoice_issues", description: "Invoice lines that do not match: short shipments billed in full, overcharges against the PO cost, and new cost increases.",
    parameters: obj({ store: storeProp, days: { type: "number", description: "Look-back window in days, default 14" } }),
    run: (d, a) => { const rows = m.invoiceIssues(d, str(a.store), num(a.days, 14)); const rec = rows.filter((r) => r.recoverable); return { data: { days: num(a.days, 14), ...top(rows), recoverableLines: rec.length, recoverableAmount: sum(rec, (r) => r.impact) } }; },
  },
  {
    name: "slow_movers", description: "Products with stock on hand and almost no sales in the last 30 days, with cash tied up.",
    parameters: obj({ store: storeProp }),
    run: (d, a) => { const rows = m.slowMovers(d, str(a.store)); return { data: { noSaleDays: 30, ...top(rows), tiedUpCost: sum(rows, (r) => r.tiedUpCost) } }; },
  },
  {
    name: "shrink_summary", description: "Shrink (missing stock found at cycle counts) by category, store and product, at cost.",
    parameters: obj({ store: storeProp }),
    run: (d, a) => { const s = m.shrinkSummary(d, str(a.store)); return { data: { weeks: 14, total: s.total, byCategory: s.byCategory.slice(0, 5), byStore: s.byStore, topProducts: s.topSkus.slice(0, 5) } }; },
  },
  {
    name: "draft_purchase_order", action: true,
    description: "Prepare a purchase order draft for one vendor at one store. Does NOT send it: the user must confirm. If no product is given, uses the reorder suggestions for that vendor.",
    parameters: obj({ store: storeProp, vendor: { type: "string", description: "Vendor name or id" }, product: { type: "string", description: "Optional single product name" }, cases: { type: "number", description: "Optional number of cases for that product" } }, ["store"]),
    run: (d, a) => {
      const store = str(a.store);
      if (!store || store === "all") return { data: null, error: "Which store is this order for?" };
      let rows = m.reorderSuggestions(d, store);
      const product = str(a.product);
      if (product) {
        const k = m.findSkus(d, product)[0];
        if (!k) return { data: null, error: `No product matches "${product}".` };
        const st = d.state.find((s) => s.store === store && s.sku === k.id)!;
        const cases = Math.max(1, Math.round(num(a.cases, rows.find((r) => r.sku === k.id)?.cases ?? 1)));
        const v = d.vendors.find((x) => x.id === k.vendor)!;
        rows = [{ ...(rows.find((r) => r.sku === k.id) ?? ({} as (typeof rows)[number])), sku: k.id, name: k.name, vendor: v.name, vendorId: v.id, suggestedQty: cases * k.pack, cases, estCost: r2(cases * k.pack * st.cost) }];
      } else {
        const want = (str(a.vendor) ?? "").toLowerCase();
        const v = d.vendors.find((x) => want && (x.id.toLowerCase() === want || x.name.toLowerCase().includes(want) || want.includes(x.name.toLowerCase().split(" ")[0])));
        const vendorId = v?.id ?? rows[0]?.vendorId;
        rows = rows.filter((r) => r.vendorId === vendorId);
      }
      if (!rows.length) return { data: null, error: "Nothing needs ordering for that vendor right now." };
      const lines = rows.map((r) => ({ sku: r.sku, name: r.name, qty: r.suggestedQty, cases: r.cases, unitCost: r2(r.estCost / r.suggestedQty) }));
      const total = sum(rows, (r) => r.estCost);
      const pendingAction: PendingAction = { type: "purchase_order", store, vendor: rows[0].vendor, lines, total, summary: `Purchase order to ${rows[0].vendor} for ${store}: ${lines.length} products, $${total.toFixed(2)}` };
      return { data: { status: "awaiting_user_confirmation", ...pendingAction }, pendingAction };
    },
  },
  {
    name: "propose_price_change", action: true,
    description: "Prepare a shelf price change for one product at one store. Does NOT apply it: the user must confirm. If no price is given, proposes the price that restores the old margin.",
    parameters: obj({ store: storeProp, product: { type: "string" }, new_price: { type: "number" } }, ["store", "product"]),
    run: (d, a) => {
      const store = str(a.store);
      if (!store || store === "all") return { data: null, error: "Which store should this price change apply to?" };
      const k = m.findSkus(d, String(a.product ?? ""))[0];
      if (!k) return { data: null, error: `No product matches "${a.product}".` };
      const st = d.state.find((s) => s.store === store && s.sku === k.id)!;
      const leak = m.priceDrift(d, store).find((r) => r.sku === k.id);
      const newRetail = r2(num(a.new_price, leak?.suggestedRetail ?? st.retail));
      if (newRetail === st.retail) return { data: null, error: `${k.name} is already $${st.retail.toFixed(2)} and there is no open cost increase. Tell me the new price you want.` };
      if (newRetail <= st.cost) return { data: null, error: `$${newRetail.toFixed(2)} is at or below the cost of $${st.cost.toFixed(2)}. I will not propose a price that loses money on every sale.` };
      if (Math.abs(newRetail - st.retail) / st.retail > 0.25) return { data: null, error: `That is a change of more than 25% from $${st.retail.toFixed(2)}. Please change it in the price book directly if you really mean it.` };
      const pendingAction: PendingAction = {
        type: "price_change", store, sku: k.id, name: k.name, oldRetail: st.retail, newRetail,
        oldMarginPct: r2(((st.retail - st.cost) / st.retail) * 100), newMarginPct: r2(((newRetail - st.cost) / newRetail) * 100),
        summary: `Change ${k.name} at ${store} from $${st.retail.toFixed(2)} to $${newRetail.toFixed(2)}`,
      };
      return { data: { status: "awaiting_user_confirmation", ...pendingAction }, pendingAction };
    },
  },
];

export const toolByName = (name: string) => tools.find((t) => t.name === name);
