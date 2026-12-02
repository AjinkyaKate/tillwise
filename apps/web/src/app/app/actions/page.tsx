import { AppNav, pickStore } from "@/components/ui";
import { ActionLog } from "@/components/actions";

export default async function Actions({ searchParams }: { searchParams: Promise<{ store?: string }> }) {
  const store = pickStore((await searchParams).store);
  return (
    <>
      <AppNav current="/app/actions" store={store} />
      <main className="mx-auto w-full max-w-6xl flex-1 space-y-4 px-4 py-6">
        <div><h1 className="text-xl font-semibold">Action log</h1><p className="text-sm text-slate-500">Every change a person approved, and where it came from. In this demo the log lives in your browser and does not rewrite the sample data.</p></div>
        <div className="card overflow-x-auto p-4"><ActionLog /></div>
      </main>
    </>
  );
}
