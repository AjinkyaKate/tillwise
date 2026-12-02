// Tillwise synthetic data generator.
// Everything here is invented. No real store, vendor, brand or customer data.
// Run: node data/generate.mjs [seed]   (default seed 42, deterministic)
//
// It simulates 3 stores x ~120 SKUs x 98 days with a simple inventory policy,
// then injects the problems we want discovery to be able to measure:
//   1. Chronic stockouts on fast beverages at the highway store (pars too low)
//   2. Vendor cost increases where the retail price never follows (margin leak)
//   3. A cigarette list-price increase that one store never passes on
//   4. Slow movers / dead stock
//   5. Shrink concentrated in tobacco and energy drinks at one store,
//      which also creates phantom inventory (book says in stock, shelf is empty)
//   6. Invoice discrepancies: short shipments billed in full, one-off overcharges
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const SEED = Number(process.argv[2] ?? 42);
const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const DAYS = 98;
const START = Date.UTC(2026, 7, 24); // Mon 2026-08-24 .. Sun 2026-11-29

// ---------- seeded random helpers ----------
let s = SEED >>> 0;
function rnd() {
  s |= 0; s = (s + 0x6d2b79f5) | 0;
  let t = Math.imul(s ^ (s >>> 15), 1 | s);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}
const between = (a, b) => a + rnd() * (b - a);
const int = (a, b) => Math.floor(between(a, b + 1));
function poisson(lambda) {
  if (lambda <= 0) return 0;
  if (lambda > 30) {
    // normal approximation
    const u = Math.sqrt(-2 * Math.log(1 - rnd())) * Math.cos(2 * Math.PI * rnd());
    return Math.max(0, Math.round(lambda + Math.sqrt(lambda) * u));
  }
  const L = Math.exp(-lambda); let k = 0, p = 1;
  do { k++; p *= rnd(); } while (p > L);
  return k - 1;
}
const r2 = (n) => Math.round(n * 100) / 100;
const dateOf = (d) => new Date(START + d * 86400000).toISOString().slice(0, 10);
const dowOf = (d) => new Date(START + d * 86400000).getUTCDay(); // 0 = Sunday

// ---------- master data ----------
const stores = [
  { id: "S01", name: "Katy Freeway", type: "Highway fuel stop", city: "Houston, TX", factor: 1.45, shrinkMult: 1 },
  { id: "S02", name: "Maple Street", type: "Neighborhood store", city: "Pasadena, TX", factor: 1.0, shrinkMult: 3.2 },
  { id: "S03", name: "Route 36", type: "Small-town store", city: "Sealy, TX", factor: 0.7, shrinkMult: 1 },
];

// deliveryDows use getUTCDay numbering (1 = Monday)
const vendors = [
  { id: "V01", name: "Lone Star Wholesale", type: "Broadline wholesaler", deliveryDows: [2], lead: 2 },
  { id: "V02", name: "Gulf Coast Beverage", type: "DSD beverage", deliveryDows: [1, 4], lead: 1 },
  { id: "V03", name: "Bayou Beer Distributing", type: "DSD beer", deliveryDows: [3], lead: 1 },
  { id: "V04", name: "Crisp Route Snacks", type: "DSD snacks", deliveryDows: [2, 5], lead: 1 },
  { id: "V05", name: "Hill Country Dairy", type: "DSD dairy", deliveryDows: [1, 4], lead: 1 },
  { id: "V06", name: "FreshStop Foods", type: "Foodservice supplier", deliveryDows: [1, 3, 5], lead: 1 },
];

// category: [vendor, target margin, shrink rate (share of units sold), weekend lift]
const categories = {
  Cigarettes: ["V01", 0.14, 0.004, 1.0],
  "Other tobacco": ["V01", 0.28, 0.006, 1.0],
  "Packaged beverages": ["V02", 0.38, 0.003, 1.25],
  "Energy drinks": ["V02", 0.36, 0.008, 1.2],
  Beer: ["V03", 0.2, 0.002, 1.5],
  "Salty snacks": ["V04", 0.35, 0.003, 1.2],
  Candy: ["V01", 0.45, 0.006, 1.1],
  Dairy: ["V05", 0.28, 0.001, 1.0],
  Foodservice: ["V06", 0.55, 0.001, 0.9],
  Grocery: ["V01", 0.35, 0.001, 1.0],
  Automotive: ["V01", 0.45, 0.001, 1.0],
  "Health and beauty": ["V01", 0.5, 0.004, 1.0],
};

// name, unit cost, base units/day at a factor-1.0 store, case pack
const catalog = {
  Cigarettes: [
    ["Redwood Kings Box", 8.1, 14, 10], ["Redwood Gold 100s", 8.1, 9, 10], ["Redwood Menthol Box", 8.1, 8, 10],
    ["Harbor Lights Red", 7.2, 11, 10], ["Harbor Lights Blue", 7.2, 7, 10], ["Harbor Lights Menthol", 7.2, 6, 10],
    ["Summit Full Flavor", 6.4, 6, 10], ["Summit Smooth 100s", 6.4, 4, 10], ["Canyon Value Red", 5.3, 7, 10],
    ["Canyon Value Menthol", 5.3, 5, 10], ["Canyon Value Gold", 5.3, 4, 10], ["Ironwood Non-Filter", 7.6, 1.2, 10],
  ],
  "Other tobacco": [
    ["Timberline Long Cut Wintergreen", 4.9, 6, 5], ["Timberline Long Cut Mint", 4.9, 4, 5], ["Timberline Pouches", 5.1, 3, 5],
    ["Dockside Cigarillos 2pk Sweet", 0.82, 9, 30], ["Dockside Cigarillos 2pk Grape", 0.82, 6, 30], ["Dockside Cigarillos 2pk Natural", 0.82, 4, 30],
    ["Nimbus Nicotine Pouch 6mg", 3.9, 5, 5], ["Nimbus Nicotine Pouch 3mg", 3.9, 3, 5], ["Old Mill Pipe Tobacco 1.5oz", 3.1, 0.6, 6],
  ],
  "Packaged beverages": [
    ["Ridgeline Cola 20oz", 1.22, 22, 24], ["Ridgeline Diet Cola 20oz", 1.22, 12, 24], ["Ridgeline Lemon-Lime 20oz", 1.22, 9, 24],
    ["Ridgeline Orange 20oz", 1.22, 6, 24], ["Clearfall Water 1L", 0.78, 18, 12], ["Clearfall Water 20oz", 0.42, 24, 24],
    ["Clearfall Sparkling Lime", 0.95, 5, 12], ["Peak Sport Drink Blue 28oz", 1.28, 13, 12], ["Peak Sport Drink Red 28oz", 1.28, 10, 12],
    ["Peak Sport Drink Lemon 28oz", 1.28, 7, 12], ["Sunvale Sweet Tea 18oz", 1.18, 9, 12], ["Sunvale Unsweet Tea 18oz", 1.18, 5, 12],
    ["Sunvale Lemonade 18oz", 1.18, 6, 12], ["Brewline Cold Coffee Mocha", 1.72, 7, 12], ["Brewline Cold Coffee Vanilla", 1.72, 5, 12],
    ["Orchard Apple Juice 15oz", 1.31, 3, 12], ["Orchard Orange Juice 15oz", 1.31, 4, 12], ["Ridgeline Cola 2L", 1.48, 5, 8],
  ],
  "Energy drinks": [
    ["Voltra Original 16oz", 1.92, 16, 24], ["Voltra Zero 16oz", 1.92, 11, 24], ["Voltra Tropical 16oz", 1.92, 7, 24],
    ["Kestrel Energy 12oz", 1.84, 12, 24], ["Kestrel Sugar Free 12oz", 1.84, 8, 24], ["Apex Charge Berry 16oz", 1.66, 6, 12],
    ["Apex Charge Citrus 16oz", 1.66, 4, 12], ["Voltra Shot 2oz", 1.74, 5, 12],
  ],
  Beer: [
    ["Brazos Light 12pk Can", 11.6, 7, 2], ["Brazos Light 24oz Can", 2.02, 10, 12], ["Brazos Lager 12pk Can", 11.6, 4, 2],
    ["Pecos Gold 6pk Bottle", 7.4, 3, 4], ["Pecos Gold 24oz Can", 2.1, 6, 12], ["Cantera Especial 12pk", 13.9, 5, 2],
    ["Cantera Especial 24oz Can", 2.55, 7, 12], ["Lowland IPA 6pk", 8.7, 1.4, 4], ["Hard Creek Seltzer Variety 12pk", 14.2, 2.2, 2],
    ["Hard Creek Seltzer Lime 24oz", 2.3, 3, 12],
  ],
  "Salty snacks": [
    ["Crisp Route Classic Chips 2.6oz", 1.3, 12, 12], ["Crisp Route BBQ Chips 2.6oz", 1.3, 8, 12], ["Crisp Route Sour Cream Chips 2.6oz", 1.3, 6, 12],
    ["Fuego Rolled Tortilla Chips 4oz", 1.62, 11, 12], ["Fuego Nacho Chips 3oz", 1.4, 7, 12], ["Puffley Cheese Puffs 3oz", 1.34, 6, 12],
    ["Trailhead Beef Jerky Original 3oz", 4.6, 4, 8], ["Trailhead Beef Jerky Teriyaki 3oz", 4.6, 3, 8], ["Trailhead Meat Stick", 1.05, 9, 24],
    ["Saltwell Peanuts 3oz", 0.92, 5, 12], ["Saltwell Sunflower Seeds 5oz", 1.18, 5, 12], ["Crisp Route Pretzels 3oz", 1.2, 2.5, 12],
    ["Popwell Kettle Corn 2oz", 1.26, 2, 12],
  ],
  Candy: [
    ["Dandy Bar Peanut Chocolate", 0.98, 10, 24], ["Dandy Bar Caramel", 0.98, 7, 24], ["Dandy Bar King Size", 1.52, 5, 18],
    ["Milo Cups 2pk", 0.98, 9, 24], ["Milo Cups King Size", 1.52, 4, 18], ["Zing Sour Gummies 5oz", 1.44, 6, 12],
    ["Zing Gummy Bears 5oz", 1.44, 5, 12], ["Frostmint Gum 15ct", 0.86, 8, 10], ["Frostmint Gum Spearmint 15ct", 0.86, 5, 10],
    ["Brightdrops Hard Candy Roll", 0.62, 3, 20], ["Dandy Bar White Chocolate", 0.98, 1.5, 24], ["Cocoa Ridge Dark Bar 3oz", 1.9, 1.2, 12],
  ],
  Dairy: [
    ["Hill Country Whole Milk Gallon", 3.3, 6, 4], ["Hill Country 2% Milk Half Gallon", 2.1, 4, 6], ["Hill Country Chocolate Milk Pint", 1.12, 7, 12],
    ["Hill Country Creamer French Vanilla", 2.4, 1.5, 6], ["Hill Country String Cheese", 0.62, 4, 24], ["Hill Country Greek Yogurt Cup", 0.98, 2, 12],
  ],
  Foodservice: [
    ["Roller Grill Hot Dog", 0.58, 16, 48], ["Roller Grill Taquito", 0.66, 12, 48], ["Breakfast Taco Bacon Egg", 0.94, 14, 24],
    ["Breakfast Taco Sausage Egg", 0.94, 10, 24], ["Kolache Sausage Cheese", 0.88, 9, 24], ["Fountain Drink 32oz", 0.34, 30, 100],
    ["Fresh Coffee 16oz", 0.31, 34, 100], ["Fresh Coffee 20oz", 0.36, 20, 100], ["Pizza Slice Pepperoni", 0.84, 8, 24],
    ["Fresh Donut Glazed", 0.4, 9, 24],
  ],
  Grocery: [
    ["Pantry Bread White Loaf", 1.6, 3, 6], ["Pantry Eggs Dozen", 2.3, 3, 6], ["Pantry Instant Noodles Cup", 0.52, 6, 12],
    ["Pantry Canned Chili", 1.5, 1.2, 12], ["Pantry Cereal Cup", 1.02, 1.5, 12], ["Bag Ice 10lb", 0.95, 14, 20],
    ["Pantry Paper Towels Roll", 1.26, 1, 12], ["Pantry Charcoal 8lb", 4.1, 0.8, 4],
  ],
  Automotive: [
    ["RoadPro Motor Oil 5W-30 Qt", 3.6, 2.2, 12], ["RoadPro Washer Fluid Gallon", 1.9, 1.8, 6], ["RoadPro Fuel Treatment", 3.2, 0.9, 12],
    ["RoadPro Air Freshener Tree", 0.72, 3, 24], ["RoadPro Phone Charger Cable", 3.9, 2.4, 12], ["RoadPro DEF 1 Gallon", 4.4, 1.1, 6],
  ],
  "Health and beauty": [
    ["Reliva Pain Relief 2ct", 0.48, 5, 25], ["Reliva Allergy 2ct", 0.52, 2.5, 25], ["Reliva Antacid Roll", 0.66, 2.5, 12],
    ["Reliva Lip Balm", 0.88, 2, 24], ["Reliva Energy Capsule 2ct", 0.6, 3, 25], ["Reliva Hand Sanitizer 2oz", 0.9, 0.8, 12],
  ],
};

const skus = [];
let n = 1000;
for (const [cat, items] of Object.entries(catalog)) {
  const [vendor, margin] = categories[cat];
  for (const [name, cost, base, pack] of items) {
    // price endings like .29 .49 .79 .99, the way a price book usually looks
    const raw = cost / (1 - margin * between(0.92, 1.08));
    const endings = [0.09, 0.19, 0.29, 0.49, 0.59, 0.79, 0.99];
    const whole = Math.floor(raw);
    const end = endings.find((e) => whole + e >= raw) ?? 0.99;
    skus.push({ id: `K${n++}`, name, category: cat, vendor, cost, retail: r2(whole + end), base, pack });
  }
}

// ---------- injected problems ----------
const byName = (frag) => skus.filter((k) => k.name.includes(frag)).map((k) => k.id);
// 1. pars too low at S01 for fast beverages
const lowPar = new Set(skus.filter((k) => ["Packaged beverages", "Energy drinks"].includes(k.category) && k.base >= 11).map((k) => k.id));
// 4. slow movers: a few items that barely sell but are stocked deep
const slow = new Set([...byName("Non-Filter"), ...byName("Pipe Tobacco"), ...byName("White Chocolate"), ...byName("Dark Bar"),
  ...byName("Charcoal"), ...byName("Canned Chili"), ...byName("Hand Sanitizer"), ...byName("Lowland IPA"), ...byName("Kettle Corn"),
  ...byName("Fuel Treatment"), ...byName("Sparkling Lime"), ...byName("Paper Towels")]);
// 2. vendor cost drift: day, pct, retail follow-up lag in days (null = never updated)
const drift = new Map();
const driftPool = skus.filter((k) => k.category !== "Cigarettes" && !slow.has(k.id));
while (drift.size < 20) {
  const k = driftPool[int(0, driftPool.length - 1)];
  if (drift.has(k.id)) continue;
  drift.set(k.id, { day: int(14, 70), pct: r2(between(0.03, 0.09)), lag: drift.size < 6 ? int(5, 18) : null });
}
// 3. cigarette list price increase on day 52 (2026-10-15); S02 never passes it on
const CIG_DAY = 52, CIG_UP = 0.18; // dollars per pack cost, retail should go +0.20

// ---------- simulation ----------
const sales = [];        // csv rows
const pos = [];          // purchase orders
const invLines = [];     // invoice lines
const priceChanges = []; // cost and retail changes
const shrinkCounts = []; // cycle counts
const series = {};       // compact per store-sku arrays for the app
const state = [];        // closing position per store-sku
let poSeq = 1, invSeq = 1;

for (const st of stores) {
  const open = new Map(); // vendor -> list of open PO lines awaiting delivery
  const items = skus.map((k) => {
    const [, , shrinkRate, weekend] = categories[k.category];
    const isSlow = slow.has(k.id);
    const demand = (isSlow ? 0.04 : k.base) * st.factor * between(0.85, 1.15);
    const v = vendors.find((x) => x.id === k.vendor);
    const gap = 7 / v.deliveryDows.length;
    let cover = gap + v.lead + 2.5;              // healthy par: cycle + lead + safety
    if (st.id === "S01" && lowPar.has(k.id)) cover = gap * 0.8; // par set for a slower store
    let par = Math.max(k.pack, Math.ceil((demand * cover) / k.pack) * k.pack);
    if (isSlow) par = k.pack * 3;                // dead stock sitting on the shelf
    return { k, v, demand, weekend, shrinkRate: shrinkRate * st.shrinkMult * (["Cigarettes", "Other tobacco", "Energy drinks"].includes(k.category) ? 1 : 1 / st.shrinkMult),
      par, rop: Math.max(1, Math.round(par * 0.55)), actual: isSlow ? par : Math.round(par * between(0.6, 1)), book: 0, onOrder: 0,
      cost: k.cost, retail: k.retail, lastSale: -1, units: [], lost: [], onHand: [], revenue: 0, cogs: 0 };
  });
  for (const it of items) it.book = it.actual;

  for (let d = 0; d < DAYS; d++) {
    const dow = dowOf(d), date = dateOf(d);
    const weekendDay = dow === 5 || dow === 6 || dow === 0;

    // price events
    for (const it of items) {
      const dr = drift.get(it.k.id);
      if (dr && d === dr.day) {
        const nc = r2(it.cost * (1 + dr.pct));
        priceChanges.push({ date, store: st.id, sku: it.k.id, kind: "cost", old: it.cost, new: nc, source: "vendor invoice" });
        it.cost = nc;
      }
      if (dr && dr.lag !== null && d === dr.day + dr.lag) {
        const nr = r2(it.retail * (1 + dr.pct));
        priceChanges.push({ date, store: st.id, sku: it.k.id, kind: "retail", old: it.retail, new: nr, source: "manual price book edit" });
        it.retail = nr;
      }
      if (it.k.category === "Cigarettes") {
        if (d === CIG_DAY) {
          priceChanges.push({ date, store: st.id, sku: it.k.id, kind: "cost", old: it.cost, new: r2(it.cost + CIG_UP), source: "manufacturer list price" });
          it.cost = r2(it.cost + CIG_UP);
        }
        if (d === CIG_DAY + 3 && st.id !== "S02") {
          priceChanges.push({ date, store: st.id, sku: it.k.id, kind: "retail", old: it.retail, new: r2(it.retail + 0.2), source: "manual price book edit" });
          it.retail = r2(it.retail + 0.2);
        }
      }
    }

    // deliveries arriving today
    for (const v of vendors) {
      const due = (open.get(v.id) ?? []).filter((l) => l.due === d);
      if (!due.length) continue;
      open.set(v.id, open.get(v.id).filter((l) => l.due !== d));
      const invoice = `INV-${String(invSeq++).padStart(5, "0")}`;
      for (const l of due) {
        const it = l.it;
        let received = l.qty, invoicedCost = it.cost, issue = "";
        if (rnd() < 0.04) { received = Math.max(0, l.qty - it.k.pack); issue = "short_shipped_billed_full"; }
        else if (rnd() < 0.025) { invoicedCost = r2(it.cost * between(1.04, 1.12)); issue = "one_off_overcharge"; }
        else if (invoicedCost > l.poCost + 0.001) issue = "cost_increase_vs_po";
        invLines.push({ invoice, po: l.po, date, store: st.id, vendor: v.id, sku: it.k.id, qtyOrdered: l.qty, qtyInvoiced: l.qty, qtyReceived: received, poCost: l.poCost, invoiceCost: invoicedCost, issue });
        it.actual += received; it.book += l.qty; it.onOrder -= l.qty; // book trusts the invoice
      }
    }

    // sales
    for (const it of items) {
      const lift = weekendDay ? it.weekend : 1;
      const want = poisson(it.demand * lift * (dow === 1 || dow === 2 ? 0.92 : 1));
      const sold = Math.min(want, it.actual);
      const lost = want - sold;
      it.actual -= sold; it.book = Math.max(0, it.book - sold);
      // shrink: theft, damage, miscounts. Hits the shelf, not the book.
      const stolen = Math.min(it.actual, poisson(sold * it.shrinkRate * 6 + it.shrinkRate * 2));
      it.actual -= stolen;
      if (sold > 0) it.lastSale = d;
      it.revenue += sold * it.retail; it.cogs += sold * it.cost;
      it.units.push(sold); it.lost.push(lost); it.onHand.push(it.actual);
      sales.push([date, st.id, it.k.id, sold, lost, it.retail, it.cost, it.actual]);
    }

    // cycle count every 14 days (Sunday night): book is corrected to the shelf
    if (d % 14 === 13) {
      for (const it of items) {
        const variance = it.book - it.actual;
        if (variance !== 0) shrinkCounts.push({ date, store: st.id, sku: it.k.id, book: it.book, counted: it.actual, variance, costValue: r2(variance * it.cost) });
        it.book = it.actual;
      }
    }

    // ordering: the manager orders from the book quantity, the day(s) before delivery
    for (const v of vendors) {
      const deliveryIn = v.lead;
      if (!v.deliveryDows.includes((dow + deliveryIn) % 7)) continue;
      const lines = [];
      for (const it of items.filter((x) => x.v.id === v.id)) {
        if (it.book + it.onOrder > it.rop) continue;
        const qty = Math.ceil((it.par - it.book - it.onOrder) / it.k.pack) * it.k.pack;
        if (qty <= 0) continue;
        lines.push({ it, qty });
      }
      if (!lines.length) continue;
      const po = `PO-${String(poSeq++).padStart(5, "0")}`;
      for (const l of lines) {
        // the PO still carries the last cost the store knew about (lags a new cost by one order)
        const dr = drift.get(l.it.k.id);
        const justChanged = (dr && d >= dr.day && d < dr.day + 7) || (l.it.k.category === "Cigarettes" && d >= CIG_DAY && d < CIG_DAY + 7);
        const poCost = justChanged ? (l.it.k.category === "Cigarettes" ? r2(l.it.cost - CIG_UP) : r2(l.it.cost / (1 + dr.pct))) : l.it.cost;
        pos.push({ po, date, store: st.id, vendor: v.id, sku: l.it.k.id, qty: l.qty, unitCost: poCost, expected: dateOf(Math.min(DAYS - 1, d + deliveryIn)) });
        l.it.onOrder += l.qty;
        if (!open.has(v.id)) open.set(v.id, []);
        open.get(v.id).push({ it: l.it, qty: l.qty, po, poCost, due: d + deliveryIn });
      }
    }
  }

  for (const it of items) {
    series[`${st.id}|${it.k.id}`] = { u: it.units, l: it.lost, h: it.onHand };
    state.push({ store: st.id, sku: it.k.id, onHand: it.actual, book: it.book, onOrder: it.onOrder, par: it.par, rop: it.rop,
      cost: it.cost, retail: it.retail, lastSaleDate: it.lastSale < 0 ? null : dateOf(it.lastSale) });
  }
}

// ---------- write files ----------
const csv = (rows, header) => [header.join(","), ...rows.map((r) => (Array.isArray(r) ? r : header.map((h) => r[h])).map((x) => (typeof x === "string" && /[",]/.test(x) ? `"${x.replace(/"/g, '""')}"` : x ?? "")).join(","))].join("\n") + "\n";
const out = join(ROOT, "data", "seed");
mkdirSync(out, { recursive: true });
const pub = (o) => { const { factor, shrinkMult, deliveryDows, lead, base, ...rest } = o; return rest; };
writeFileSync(join(out, "stores.csv"), csv(stores.map(pub), ["id", "name", "type", "city"]));
writeFileSync(join(out, "vendors.csv"), csv(vendors.map(pub), ["id", "name", "type"]));
writeFileSync(join(out, "skus.csv"), csv(skus, ["id", "name", "category", "vendor", "cost", "retail", "pack"]));
writeFileSync(join(out, "daily_sales.csv"), csv(sales, ["date", "store", "sku", "units_sold", "lost_units_simulated", "retail", "cost", "on_hand_eod"]));
writeFileSync(join(out, "purchase_orders.csv"), csv(pos, ["po", "date", "store", "vendor", "sku", "qty", "unitCost", "expected"]));
writeFileSync(join(out, "invoice_lines.csv"), csv(invLines, ["invoice", "po", "date", "store", "vendor", "sku", "qtyOrdered", "qtyInvoiced", "qtyReceived", "poCost", "invoiceCost", "issue"]));
writeFileSync(join(out, "price_changes.csv"), csv(priceChanges, ["date", "store", "sku", "kind", "old", "new", "source"]));
writeFileSync(join(out, "shrink_counts.csv"), csv(shrinkCounts, ["date", "store", "sku", "book", "counted", "variance", "costValue"]));

const app = {
  meta: { seed: SEED, start: dateOf(0), end: dateOf(DAYS - 1), days: DAYS, note: "Synthetic data. All stores, vendors and products are invented." },
  stores: stores.map(pub),
  vendors: vendors.map((v) => ({ id: v.id, name: v.name, type: v.type, deliveryDows: v.deliveryDows, lead: v.lead })),
  skus: skus.map(({ base, ...k }) => k),
  state, series, invoiceLines: invLines, priceChanges, shrinkCounts,
};
const appOut = join(ROOT, "apps", "web", "src", "data");
mkdirSync(appOut, { recursive: true });
writeFileSync(join(appOut, "tillwise.json"), JSON.stringify(app));

console.log(`seed ${SEED}: ${stores.length} stores, ${skus.length} SKUs, ${sales.length} sales rows, ${pos.length} PO lines, ${invLines.length} invoice lines, ${priceChanges.length} price changes, ${shrinkCounts.length} count variances`);
