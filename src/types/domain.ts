export type ExpenseType = "Expense" | "Income";

export interface Expense {
  id: string;
  date: string;
  amount: number;
  category: string;
  subcategory?: string;
  paymentMethod?: string;
  description?: string;
  type: ExpenseType;
  tags: string[];
  createdAt: string;
  updatedAt?: string;
}

export interface Category {
  id: string;
  name: string;
  color: string;
  icon?: string;
  lastUsedAt?: string;
}

export interface Budget {
  id: string;
  month: string;
  category: string;
  limit: number;
}

export interface SheetConnection {
  spreadsheetId: string;
  spreadsheetName: string;
  connectedAt: string;
}

export type SyncState = "synced" | "pending" | "offline" | "syncing" | "failed";

export interface SyncMutation {
  id: string;
  kind: "append_expense" | "update_expense";
  payload: Expense;
  createdAt: string;
  retries: number;
}

export interface DashboardSummary {
  totalExpense: number;
  totalIncome: number;
  savingsRate: number;
  topCategory: string;
  highestExpense: number;
  burnRate: number;
  avgDailySpend: number;
}
