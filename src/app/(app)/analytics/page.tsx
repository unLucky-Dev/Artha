"use client";

import { Card } from "@/components/ui/card";
import { currency } from "@/lib/utils";
import { useExpenses } from "@/hooks/use-expenses";
import { dashboardSummary } from "@/analytics/engine";

export default function AnalyticsPage() {
  const { expenses } = useExpenses();
  const s = dashboardSummary(expenses);

  return (
    <div className="space-y-4">
      <Card>
        <h2 className="text-2xl font-semibold">Insights</h2>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">You spent {currency(s.totalExpense)} this month with an average burn rate of {currency(s.burnRate)} / day.</p>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">Highest single expense: {currency(s.highestExpense)}.</p>
      </Card>
      <Card>
        <h3 className="text-lg font-medium">Smart Summary</h3>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">Savings rate is {s.savingsRate.toFixed(1)}%. Keep category &apos;{s.topCategory}&apos; under control to improve monthly savings.</p>
      </Card>
    </div>
  );
}
