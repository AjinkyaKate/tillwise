import { AppNav, pickStore } from "@/components/ui";
import { Chat } from "@/components/chat";

export default async function Assistant({ searchParams }: { searchParams: Promise<{ store?: string }> }) {
  const store = pickStore((await searchParams).store);
  return (
    <>
      <AppNav current="/app/assistant" store={store} />
      <main className="mx-auto w-full max-w-3xl flex-1 space-y-4 px-4 py-6">
        <div><h1 className="text-xl font-semibold">Ask Till</h1><p className="text-sm text-slate-500">Answers come from tools that read the store data. Every number is checked against the data before you see it. Orders and price changes are only prepared, and you approve them.</p></div>
        <Chat />
      </main>
    </>
  );
}
