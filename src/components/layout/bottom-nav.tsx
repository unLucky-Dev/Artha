"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, CircleDollarSign, Home, Plus, Settings } from "lucide-react";
import { cn } from "@/lib/utils";

const items = [
  { href: "/dashboard", label: "Home", icon: Home },
  { href: "/analytics", label: "Insights", icon: BarChart3 },
  { href: "/add", label: "Add", icon: Plus },
  { href: "/budgets", label: "Budget", icon: CircleDollarSign },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed inset-x-3 bottom-3 z-40 rounded-2xl border border-white/70 bg-white/90 p-1.5 shadow-[0_12px_40px_rgba(15,23,42,0.15)] backdrop-blur md:hidden dark:border-zinc-700 dark:bg-zinc-950/90">
      <ul className="grid grid-cols-5 gap-1">
        {items.map((item) => {
          const active = pathname === item.href;
          const Icon = item.icon;
          return (
            <li key={item.href}>
              <Link
                className={cn(
                  "flex flex-col items-center justify-center rounded-xl py-2 text-[11px] font-medium transition",
                  active ? "bg-[var(--brand)] text-white" : "text-zinc-500 dark:text-zinc-300",
                )}
                href={item.href}
              >
                <Icon className="mb-0.5 h-4 w-4" />
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
