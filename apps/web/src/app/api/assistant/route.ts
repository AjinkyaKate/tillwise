import { ask, type ChatMessage } from "@/lib/assistant";

export async function POST(request: Request) {
  let body: { messages?: ChatMessage[] };
  try { body = await request.json(); } catch { return Response.json({ error: "Bad request" }, { status: 400 }); }
  const messages = (body.messages ?? [])
    .filter((m) => (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .slice(-10)
    .map((m) => ({ role: m.role, content: m.content.slice(0, 1000) }));
  if (!messages.length || messages.at(-1)!.role !== "user") return Response.json({ error: "Send a question" }, { status: 400 });
  return Response.json(await ask(messages));
}
