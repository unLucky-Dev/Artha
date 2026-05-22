"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { currency } from "@/lib/utils";
import { dashboardSummary, categoryChart, dailyTrend } from "@/analytics/engine";
import { useExpenses } from "@/hooks/use-expenses";
import { useAppStore } from "@/store/use-app-store";

const ExpensePie = dynamic(() => import("@/components/charts/expense-pie").then((m) => m.ExpensePie), { ssr: false });
const DailyLine = dynamic(() => import("@/components/charts/daily-line").then((m) => m.DailyLine), { ssr: false });

export default function DashboardPage() {
  const { expenses, loading, syncNow } = useExpenses();
  const { syncState, connection } = useAppStore();

  if (!connection) {
    return (
      <Card>
        <p className="text-sm text-zinc-600 dark:text-zinc-300">No spreadsheet connected yet.</p>
        <Link href="/sheets" className="mt-2 inline-block text-sm font-semibold text-[var(--brand)] underline">Connect now</Link>
      </Card>
    );
  }

  if (loading) return <Card>Loading dashboard...</Card>;

  const summary = dashboardSummary(expenses);
  const pieData = categoryChart(expenses);
  const trend = dailyTrend(expenses);

  return (
    <div className="space-y-4">
      <Card className="p-5">
        <p className="text-xs uppercase tracking-[0.16em] text-zinc-500">This Month</p>
        <p className="mt-2 text-3xl font-semibold tracking-tight">{currency(summary.totalExpense)}</p>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">Burning {currency(summary.burnRate)} per day. Savings rate {summary.savingsRate.toFixed(1)}%.</p>
      </Card>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <Card><p className="text-[11px] text-zinc-500">Income</p><p className="mt-1 text-xl font-semibold">{currency(summary.totalIncome)}</p></Card>
        <Card><p className="text-[11px] text-zinc-500">Top Category</p><p className="mt-1 text-xl font-semibold">{summary.topCategory}</p></Card>
        <Card><p className="text-[11px] text-zinc-500">Highest</p><p className="mt-1 text-xl font-semibold">{currency(summary.highestExpense)}</p></Card>
        <Card><p className="text-[11px] text-zinc-500">Entries</p><p className="mt-1 text-xl font-semibold">{expenses.length}</p></Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card><h3 className="mb-3 text-sm font-semibold">Category Split</h3><ExpensePie data={pieData} /></Card>
        <Card><h3 className="mb-3 text-sm font-semibold">Daily Spend Trend</h3><DailyLine data={trend} /></Card>
      </div>

      <Card className="flex items-center justify-between">
        <p className="text-sm">Sync: <strong className="capitalize">{syncState}</strong></p>
        <Button variant="outline" onClick={syncNow}>Sync Now</Button>
      </Card>
    </div>
  );
}
