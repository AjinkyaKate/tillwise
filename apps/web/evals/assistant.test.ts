// Eval set for the assistant. Runs offline against the demo router, so CI needs no API key.
// It checks four things per case: right tool, right store, grounded numbers, and
// that actions are only ever proposed (never applied) and guardrails refuse bad ones.
import { describe, expect, it } from "vitest";
import cases from "./cases.json";
import { ask, checkGrounding, routeDemo } from "../src/lib/assistant";
import { data } from "../src/lib/data";
import * as m from "../src/lib/metrics";

type Case = { id: string; q: string; tool: string | null; store?: string; action?: string; contains?: string };

describe("assistant eval set", () => {
  for (const c of cases as Case[]) {
    it(`${c.id}: ${c.q}`, async () => {
      const route = routeDemo(c.q);
      expect(route?.tool ?? null).toBe(c.tool);
      if (c.store) expect(route!.args.store).toBe(c.store);
      const reply = await ask([{ role: "user", content: c.q }]);
      expect(reply.grounding.ok, `ungrounded: ${reply.grounding.unsupported}`).toBe(true);
      if (c.contains) expect(reply.answer).toContain(c.contains);
      if (c.action === "none") expect(reply.pendingActions).toHaveLength(0);
      else if (c.action) { expect(reply.pendingActions).toHaveLength(1); expect(reply.pendingActions[0].type).toBe(c.action); expect(reply.answer).toMatch(/Nothing (has been sent|has changed yet)/); }
      if (c.tool === null) { expect(reply.tools).toHaveLength(0); expect(reply.answer).toContain("will not guess"); }
    });
  }
});

describe("grounding check", () => {
  it("passes numbers that are in the evidence", () => expect(checkGrounding("Revenue was $1,234.50 on 12 products", [{ revenue: 1234.5, n: 12 }]).ok).toBe(true));
  it("flags a number that is not in the evidence", () => expect(checkGrounding("Revenue was $9,999.00", [{ revenue: 1234.5 }]).unsupported).toEqual(["9999.00"]));
});

describe("metrics sanity", () => {
  it("answers match the metric functions", async () => {
    const leaks = m.priceDrift(data, "S02");
    const reply = await ask([{ role: "user", content: "Where am I losing margin at S02?" }]);
    expect(reply.answer).toContain(`${leaks.length} products`);
  });
  it("actions never mutate the dataset", async () => {
    const before = JSON.stringify(data.state);
    await ask([{ role: "user", content: "Change the price of Kestrel Energy at S01" }]);
    await ask([{ role: "user", content: "Draft a purchase order for Gulf Coast Beverage at S01" }]);
    expect(JSON.stringify(data.state)).toBe(before);
  });
  it("gross margin is in a believable range", () => { const k = m.kpis(data); expect(k.grossMarginPct).toBeGreaterThan(20); expect(k.grossMarginPct).toBeLessThan(45); });
});
