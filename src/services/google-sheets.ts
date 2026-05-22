import { EXPENSE_HEADERS, SHEET_TABS } from "@/config/constants";
import type { Expense } from "@/types/domain";

const API = "https://sheets.googleapis.com/v4/spreadsheets";

function authHeaders(token: string) {
  return {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  };
}

async function req<T>(url: string, init: RequestInit): Promise<T> {
  const r = await fetch(url, init);
  if (r.status === 429) throw new Error("Google Sheets API rate limited (429)");
  if (!r.ok) throw new Error(`Google Sheets error ${r.status}`);
  return r.json() as Promise<T>;
}

export async function createSpreadsheet(token: string, title = "Artha Expenses") {
  const body = {
    properties: { title },
    sheets: Object.values(SHEET_TABS).map((name) => ({ properties: { title: name } })),
  };

  return req<{ spreadsheetId: string; properties: { title: string } }>(API, {
    method: "POST",
    headers: authHeaders(token),
    body: JSON.stringify(body),
  });
}

export async function ensureExpenseHeader(token: string, spreadsheetId: string) {
  const range = `${SHEET_TABS.expenses}!A1:K1`;
  await req(`${API}/${spreadsheetId}/values/${encodeURIComponent(range)}?valueInputOption=RAW`, {
    method: "PUT",
    headers: authHeaders(token),
    body: JSON.stringify({ values: [EXPENSE_HEADERS] }),
  });
}

export function expenseToRow(e: Expense) {
  return [
    e.id,
    e.date,
    String(e.amount),
    e.category,
    e.subcategory || "",
    e.paymentMethod || "",
    e.description || "",
    e.type,
    e.tags.join(","),
    e.createdAt,
    e.updatedAt || "",
  ];
}

export function rowToExpense(row: string[]): Expense {
  return {
    id: row[0],
    date: row[1],
    amount: Number(row[2] || 0),
    category: row[3] || "Other",
    subcategory: row[4] || "",
    paymentMethod: row[5] || "",
    description: row[6] || "",
    type: (row[7] as "Expense" | "Income") || "Expense",
    tags: (row[8] || "").split(",").filter(Boolean),
    createdAt: row[9] || new Date().toISOString(),
    updatedAt: row[10] || undefined,
  };
}

export async function readExpenses(token: string, spreadsheetId: string): Promise<Expense[]> {
  const range = `${SHEET_TABS.expenses}!A2:K`;
  const data = await req<{ values?: string[][] }>(`${API}/${spreadsheetId}/values/${encodeURIComponent(range)}`, {
    method: "GET",
    headers: authHeaders(token),
  });
  return (data.values || []).map(rowToExpense).filter((e) => e.id);
}

export async function appendExpense(token: string, spreadsheetId: string, expense: Expense) {
  const range = `${SHEET_TABS.expenses}!A:K`;
  return req(`${API}/${spreadsheetId}/values/${encodeURIComponent(range)}:append?valueInputOption=RAW`, {
    method: "POST",
    headers: authHeaders(token),
    body: JSON.stringify({ values: [expenseToRow(expense)] }),
  });
}
