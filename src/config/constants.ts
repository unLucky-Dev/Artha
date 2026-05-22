export const APP_NAME = "Artha";
export const APP_DESCRIPTION = "Spreadsheet-powered personal expense tracker";

export const SHEET_TABS = {
  expenses: "Expenses",
  categories: "Categories",
  budgets: "Budgets",
  settings: "Settings",
  dashboardCache: "DashboardCache",
} as const;

export const EXPENSE_HEADERS = [
  "ID",
  "Date",
  "Amount",
  "Category",
  "Subcategory",
  "Payment Method",
  "Description",
  "Type",
  "Tags",
  "Created At",
  "Updated At",
] as const;

export const GOOGLE_SHEETS_SCOPE = "https://www.googleapis.com/auth/spreadsheets";
