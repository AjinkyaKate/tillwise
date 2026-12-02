"use client";
import { useRef, useState } from "react";
import type { AssistantReply } from "@/lib/assistant";
import { ConfirmCard } from "./actions";

type Turn = { role: "user"; content: string } | { role: "assistant"; content: string; reply?: AssistantReply };
const starters = ["Where am I losing margin?", "What should I reorder at S01?", "Which invoices need a credit request?", "How many Voltra Original do we have?", "Change the price of Kestrel Energy at S01", "Draft a purchase order for Gulf Coast Beverage at S01"];

export function Chat() {
  const [turns, setTurns] = useState<Turn[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const end = useRef<HTMLDivElement>(null);

  async function send(text: string) {
    const q = text.trim();
    if (!q || busy) return;
    const next: Turn[] = [...turns, { role: "user", content: q }];
    setTurns(next); setInput(""); setBusy(true);
    try {
      const res = await fetch("/api/assistant", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ messages: next.map((t) => ({ role: t.role, content: t.content })) }) });
      if (!res.ok) throw new Error();
      const reply: AssistantReply = await res.json();
      setTurns([...next, { role: "assistant", content: reply.answer, reply }]);
    } catch {
      setTurns([...next, { role: "assistant", content: "I could not reach the assistant just now. Nothing was changed. Please try again." }]);
    } finally { setBusy(false); setTimeout(() => end.current?.scrollIntoView({ behavior: "smooth" }), 50); }
  }

  return (
    <div className="card flex min-h-[60vh] flex-col">
      <div className="flex-1 space-y-4 p-4">
        {turns.length === 0 && (
          <div>
            <p className="text-sm text-slate-600">Ask about sales, stock, orders, prices or invoices. Till answers only from store data and asks before changing anything.</p>
            <div className="mt-3 flex flex-wrap gap-2">{starters.map((s) => (<button key={s} className="btn btn-ghost text-left" onClick={() => send(s)}>{s}</button>))}</div>
          </div>
        )}
        {turns.map((t, i) => t.role === "user" ? (
          <div key={i} className="ml-auto w-fit max-w-[85%] rounded-2xl bg-ink px-4 py-2 text-sm text-white">{t.content}</div>
        ) : (
          <div key={i} className="max-w-[92%] space-y-2">
            <div className="whitespace-pre-wrap rounded-2xl bg-slate-100 px-4 py-3 text-sm">{t.content}</div>
            {t.reply?.pendingActions.map((a, j) => <ConfirmCard key={j} action={a} via="Ask Till" />)}
            {t.reply && (
              <details className="text-xs text-slate-500">
                <summary className="cursor-pointer">
                  {t.reply.grounding.ok ? "✓ Figures traced to store data" : "⚠ Some figures could not be traced"} · {t.reply.tools.length ? t.reply.tools.map((x) => x.name).join(", ") : "no data lookup"} · {t.reply.mode === "llm" ? "LLM" : t.reply.mode === "fallback" ? "safe fallback" : "demo mode, no LLM key"} · {t.reply.latencyMs} ms
                </summary>
                <pre className="mt-1 max-h-64 overflow-auto rounded-lg bg-slate-900 p-3 text-slate-100">{JSON.stringify(t.reply.tools, null, 2)}</pre>
              </details>
            )}
          </div>
        ))}
        {busy && <div className="text-sm text-slate-400">Till is checking the store data…</div>}
        <div ref={end} />
      </div>
      <form className="flex gap-2 border-t border-slate-200 p-3" onSubmit={(e) => { e.preventDefault(); send(input); }}>
        <input className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-brand" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask about your stores" maxLength={500} />
        <button className="btn" disabled={busy}>Ask</button>
      </form>
    </div>
  );
}
