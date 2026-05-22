import type { Expense, SyncMutation } from "@/types/domain";

type AppDb = {
  getAll: (store: "expenses" | "mutations") => Promise<unknown[]>;
  get: (store: "meta", key: string) => Promise<unknown>;
  put: (store: "mutations" | "meta", value: unknown) => Promise<unknown>;
  delete: (store: "mutations", id: string) => Promise<unknown>;
  transaction: (store: "expenses", mode: "readwrite") => { store: { put: (v: unknown) => Promise<unknown> }; done: Promise<void> };
};

let dbPromise: Promise<AppDb> | null = null;

async function getDb() {
  if (typeof window === "undefined") {
    throw new Error("IndexedDB unavailable on server");
  }

  if (!dbPromise) {
    dbPromise = (async () => {
      const { openDB } = await import("idb");
      return openDB("artha-db", 1, {
        upgrade(db) {
          if (!db.objectStoreNames.contains("expenses")) db.createObjectStore("expenses", { keyPath: "id" });
          if (!db.objectStoreNames.contains("mutations")) db.createObjectStore("mutations", { keyPath: "id" });
          if (!db.objectStoreNames.contains("meta")) db.createObjectStore("meta", { keyPath: "key" });
        },
      }) as Promise<AppDb>;
    })();
  }

  return dbPromise;
}

export async function saveExpenses(expenses: Expense[]) {
  const db = await getDb();
  const tx = db.transaction("expenses", "readwrite");
  for (const e of expenses) await tx.store.put(e);
  await tx.done;
}

export async function getExpenses() {
  return (await (await getDb()).getAll("expenses")) as Expense[];
}

export async function queueMutation(m: SyncMutation) {
  return (await getDb()).put("mutations", m);
}

export async function getQueuedMutations() {
  return (await (await getDb()).getAll("mutations")) as SyncMutation[];
}

export async function deleteMutation(id: string) {
  return (await getDb()).delete("mutations", id);
}

export async function setMeta(key: string, value: string) {
  return (await getDb()).put("meta", { key, value });
}

export async function getMeta(key: string) {
  const res = (await (await getDb()).get("meta", key)) as { value?: string } | undefined;
  return res?.value;
}
