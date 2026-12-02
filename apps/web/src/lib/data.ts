import raw from "../data/tillwise.json";
import type { Dataset } from "./metrics";

export const data = raw as unknown as Dataset;
export const storeName = (id: string) => data.stores.find((s) => s.id === id)?.name ?? id;
