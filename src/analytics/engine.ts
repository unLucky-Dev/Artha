import { eachDayOfInterval, endOfMonth, format, startOfMonth } from "date-fns";
import type { Budget, DashboardSummary, Expense } from "@/types/domain";

export function dashboardSummary(expenses: Expense[]): DashboardSummary {
  const month = new Date().toISOString().slice(0, 7);
  const current = expenses.filter((e) => e.date.startsWith(month));
  const totalExpense = current.filter((e) => e.type === "Expense").reduce((a, b) => a + b.amount, 0);
  const totalIncome = current.filter((e) => e.type === "Income").reduce((a, b) => a + b.amount, 0);

  const categoryMap = new Map<string, number>();
  current.filter((e) => e.type === "Expense").forEach((e) => categoryMap.set(e.category, (categoryMap.get(e.category) || 0) + e.amount));
  const topCategory = [...categoryMap.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] || "-";
  const highestExpense = Math.max(0, ...current.filter((e) => e.type === "Expense").map((e) => e.amount));
  const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpense) / totalIncome) * 100 : 0;
  const days = new Date().getDate();
  const burnRate = totalExpense / Math.max(days, 1);

  return { totalExpense, totalIncome, savingsRate, topCategory, highestExpense, burnRate, avgDailySpend: burnRate };
}

export function categoryChart(expenses: Expense[]) {
  const m = new Map<string, number>();
  expenses.filter((e) => e.type === "Expense").forEach((e) => m.set(e.category, (m.get(e.category) || 0) + e.amount));
  return [...m.entries()].map(([name, value]) => ({ name, value }));
}

export function dailyTrend(expenses: Expense[]) {
  const start = startOfMonth(new Date());
  const end = endOfMonth(new Date());
  const days = eachDayOfInterval({ start, end });

  return days.map((d) => {
    const key = format(d, "yyyy-MM-dd");
    const spend = expenses.filter((e) => e.date === key && e.type === "Expense").reduce((a, b) => a + b.amount, 0);
    return { day: format(d, "dd"), spend };
  });
}

export function budgetUtilization(expenses: Expense[], budgets: Budget[]) {
  return budgets.map((b) => {
    const spent = expenses
      .filter((e) => e.type === "Expense" && e.date.startsWith(b.month) && e.category === b.category)
      .reduce((a, c) => a + c.amount, 0);
    const pct = b.limit > 0 ? (spent / b.limit) * 100 : 0;
    return { ...b, spent, pct };
  });
}
