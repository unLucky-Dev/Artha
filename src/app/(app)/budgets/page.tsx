"use client";

import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { currency, monthKey } from "@/lib/utils";
import { budgetUtilization } from "@/analytics/engine";
import { useExpenses } from "@/hooks/use-expenses";
import type { Budget } from "@/types/domain";

const defaultBudgets: Budget[] = [
  { id: "b1", month: monthKey(), category: "Food", limit: 12000 },
  { id: "b2", month: monthKey(), category: "Travel", limit: 6000 },
  { id: "b3", month: monthKey(), category: "Shopping", limit: 8000 },
];

export default function BudgetsPage() {
  const { expenses } = useExpenses();
  const rows = budgetUtilization(expenses, defaultBudgets);

  return (
    <Card>
      <h2 className="text-2xl font-semibold">Budgets</h2>
      <div className="mt-4 space-y-4">
        {rows.map((b) => (
          <div key={b.id}>
            <div className="mb-1 flex items-center justify-between text-sm">
              <span>{b.category}</span>
              <span>{currency(b.spent)} / {currency(b.limit)}</span>
            </div>
            <Progress value={b.pct} />
            {b.pct > 100 ? <p className="mt-1 text-xs text-rose-600">Budget exceeded</p> : null}
          </div>
        ))}
      </div>
    </Card>
  );
}
