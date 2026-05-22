"use client";

import { useEffect } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { uid } from "@/lib/utils";
import { queueMutation, saveExpenses, getExpenses } from "@/offline/db";
import { flushQueue } from "@/offline/sync-engine";
import { appendExpense, readExpenses } from "@/services/google-sheets";
import { useAppStore } from "@/store/use-app-store";
import type { Expense } from "@/types/domain";

export function useExpenses() {
  const { token, connection, setExpenses, addExpenseLocal, setSyncState } = useAppStore();

  const query = useQuery({
    queryKey: ["expenses", connection?.spreadsheetId],
    enabled: !!token && !!connection,
    queryFn: async () => {
      const rows = await readExpenses(token!, connection!.spreadsheetId);
      setExpenses(rows);
      await saveExpenses(rows);
      return rows;
    },
  });

  useEffect(() => {
    if (!query.data && !navigator.onLine) {
      getExpenses().then(setExpenses);
      setSyncState("offline");
    }
  }, [query.data, setExpenses, setSyncState]);

  const addMutation = useMutation({
    mutationFn: async (input: Omit<Expense, "id" | "createdAt">) => {
      const expense: Expense = {
        ...input,
        id: uid("exp"),
        createdAt: new Date().toISOString(),
      };
      addExpenseLocal(expense);

      if (!navigator.onLine || !token || !connection) {
        await queueMutation({
          id: uid("mut"),
          kind: "append_expense",
          payload: expense,
          createdAt: new Date().toISOString(),
          retries: 0,
        });
        setSyncState("pending");
        return expense;
      }

      await appendExpense(token, connection.spreadsheetId, expense);
      setSyncState("synced");
      return expense;
    },
  });

  async function syncNow() {
    if (!token || !connection) return;
    setSyncState("syncing");
    try {
      await flushQueue(token, connection.spreadsheetId);
      const rows = await readExpenses(token, connection.spreadsheetId);
      setExpenses(rows);
      await saveExpenses(rows);
      setSyncState("synced");
    } catch {
      setSyncState("failed");
    }
  }

  return {
    expenses: query.data || [],
    loading: query.isLoading,
    refetch: query.refetch,
    addExpense: addMutation.mutateAsync,
    adding: addMutation.isPending,
    syncNow,
  };
}
