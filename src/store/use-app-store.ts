import { create } from "zustand";
import type { Expense, SheetConnection, SyncState } from "@/types/domain";

interface AppState {
  token: string | null;
  connection: SheetConnection | null;
  expenses: Expense[];
  syncState: SyncState;
  query: string;
  setToken: (token: string | null) => void;
  setConnection: (c: SheetConnection | null) => void;
  setExpenses: (expenses: Expense[]) => void;
  addExpenseLocal: (expense: Expense) => void;
  setSyncState: (s: SyncState) => void;
  setQuery: (q: string) => void;
}

export const useAppStore = create<AppState>((set) => ({
  token: null,
  connection: null,
  expenses: [],
  syncState: "synced",
  query: "",
  setToken: (token) => set({ token }),
  setConnection: (connection) => set({ connection }),
  setExpenses: (expenses) => set({ expenses }),
  addExpenseLocal: (expense) => set((s) => ({ expenses: [expense, ...s.expenses] })),
  setSyncState: (syncState) => set({ syncState }),
  setQuery: (query) => set({ query }),
}));
