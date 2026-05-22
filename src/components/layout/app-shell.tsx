import Link from "next/link";
import { Plus } from "lucide-react";
import { BottomNav } from "@/components/layout/bottom-nav";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-30 border-b border-white/60 bg-white/80 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/70">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-6">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-zinc-500">Expense OS</p>
            <h1 className="text-lg font-semibold">Artha</h1>
          </div>
          <Link
            href="/add"
            className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[var(--brand)] px-3 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(15,118,110,0.35)]"
          >
            <Plus className="h-4 w-4" />
            Add
          </Link>
        </div>
      </header>

      <div className="mx-auto flex w-full max-w-6xl gap-6 px-4 pb-28 pt-4 md:px-6 md:pb-8 md:pt-6">
        <aside className="hidden w-56 rounded-3xl border border-white/70 bg-white/70 p-4 backdrop-blur dark:border-zinc-800 dark:bg-zinc-900/60 md:block">
          <nav className="space-y-1.5 text-sm text-zinc-600 dark:text-zinc-300">
            <Link className="block rounded-lg px-2 py-2 hover:bg-zinc-100 dark:hover:bg-zinc-800" href="/dashboard">Dashboard</Link>
            <Link className="block rounded-lg px-2 py-2 hover:bg-zinc-100 dark:hover:bg-zinc-800" href="/analytics">Analytics</Link>
            <Link className="block rounded-lg px-2 py-2 hover:bg-zinc-100 dark:hover:bg-zinc-800" href="/add">Add Expense</Link>
            <Link className="block rounded-lg px-2 py-2 hover:bg-zinc-100 dark:hover:bg-zinc-800" href="/budgets">Budgets</Link>
            <Link className="block rounded-lg px-2 py-2 hover:bg-zinc-100 dark:hover:bg-zinc-800" href="/sheets">Sheets</Link>
            <Link className="block rounded-lg px-2 py-2 hover:bg-zinc-100 dark:hover:bg-zinc-800" href="/settings">Settings</Link>
          </nav>
        </aside>

        <main className="w-full space-y-4">{children}</main>
      </div>

      <BottomNav />
    </div>
  );
}
