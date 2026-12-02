"use client";
import { useState, useSyncExternalStore } from "react";
import type { PendingAction } from "@/lib/tools";

export type LoggedAction = PendingAction & { id: string; at: string; via: string };
const KEY = "tillwise.actions.v1";

export function readLog(): LoggedAction[] {
  try { return JSON.parse(localStorage.getItem(KEY) ?? "[]"); } catch { return []; }
}
export function logAction(a: PendingAction, via: string) {
  const row: LoggedAction = { ...a, id: Math.random().toString(36).slice(2, 9), at: new Date().toISOString(), via };
  try { localStorage.setItem(KEY, JSON.stringify([row, ...readLog()])); } catch { /* storage blocked: the confirmation still shows */ }
  return row;
}

/** Confirm-before-acting. The action only reaches the log after an explicit click. */
export function ConfirmCard({ action, via, onDone }: { action: PendingAction; via: string; onDone?: (confirmed: boolean) => void }) {
  const [state, setState] = useState<"pending" | "confirmed" | "cancelled">("pending");
  return (
    <div className="rounded-xl border border-amber-300 bg-amber-50 p-3 text-sm">
      <div className="text-xs font-semibold uppercase tracking-wide text-amber-800">{state === "pending" ? "Needs your approval" : state === "confirmed" ? "Approved and logged" : "Cancelled, nothing changed"}</div>
      <div className="mt-1 font-medium">{action.summary}</div>
      {action.type === "purchase_order" ? (
        <table className="t mt-2 bg-white">
          <thead><tr><th>Product</th><th className="n">Cases</th><th className="n">Units</th><th className="n">Cost</th></tr></thead>
          <tbody>{action.lines.map((l) => (<tr key={l.sku}><td>{l.name}</td><td className="n">{l.cases}</td><td className="n">{l.qty}</td><td className="n">${(l.qty * l.unitCost).toFixed(2)}</td></tr>))}</tbody>
        </table>
      ) : (
        <div className="mt-1 text-slate-700">Margin goes from {action.oldMarginPct}% to {action.newMarginPct}%.</div>
      )}
      {state === "pending" && (
        <div className="mt-3 flex gap-2">
          <button className="btn" onClick={() => { logAction(action, via); setState("confirmed"); onDone?.(true); }}>Approve</button>
          <button className="btn btn-ghost" onClick={() => { setState("cancelled"); onDone?.(false); }}>Cancel</button>
        </div>
      )}
    </div>
  );
}

export function ApproveButton({ action, via, label }: { action: PendingAction; via: string; label: string }) {
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState(false);
  if (done) return <span className="text-xs font-medium text-emerald-700">Approved</span>;
  if (!open) return <button className="btn btn-ghost whitespace-nowrap px-2 py-1 text-xs" onClick={() => setOpen(true)}>{label}</button>;
  return <div className="min-w-64 text-left"><ConfirmCard action={action} via={via} onDone={(ok) => { setOpen(false); setDone(ok); }} /></div>;
}

const subscribe = (cb: () => void) => { window.addEventListener("tillwise-log", cb); return () => window.removeEventListener("tillwise-log", cb); };
const snapshot = () => { try { return localStorage.getItem(KEY) ?? "[]"; } catch { return "[]"; } };

export function ActionLog() {
  const raw = useSyncExternalStore(subscribe, snapshot, () => null);
  if (raw === null) return null;
  const rows: LoggedAction[] = JSON.parse(raw);
  if (!rows.length) return <p className="text-sm text-slate-500">No approved actions yet. Approve a price change or a purchase order and it will show up here.</p>;
  return (
    <>
      <table className="t">
        <thead><tr><th>When</th><th>Type</th><th>What</th><th>Came from</th></tr></thead>
        <tbody>{rows.map((r) => (<tr key={r.id}><td className="whitespace-nowrap">{r.at.slice(0, 16).replace("T", " ")}</td><td>{r.type === "purchase_order" ? "Purchase order" : "Price change"}</td><td>{r.summary}</td><td>{r.via}</td></tr>))}</tbody>
      </table>
      <button className="btn btn-ghost mt-4" onClick={() => { localStorage.removeItem(KEY); window.dispatchEvent(new Event("tillwise-log")); }}>Clear log</button>
    </>
  );
}
