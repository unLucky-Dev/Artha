"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useExpenses } from "@/hooks/use-expenses";

const schema = z.object({
  date: z.string().min(1),
  amount: z.number().positive(),
  category: z.string().min(1),
  description: z.string().optional(),
  type: z.enum(["Expense", "Income"]),
  tags: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

export default function AddExpensePage() {
  const router = useRouter();
  const { addExpense, adding } = useExpenses();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { date: new Date().toISOString().slice(0, 10), type: "Expense" },
  });

  return (
    <Card className="p-5">
      <h2 className="text-2xl font-semibold">Add Expense</h2>
      <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">Capture in under 5 seconds.</p>
      <form
        className="mt-4 space-y-3"
        onSubmit={handleSubmit(async (v) => {
          await addExpense({
            ...v,
            tags: v.tags ? v.tags.split(",").map((t) => t.trim()).filter(Boolean) : [],
          });
          router.push("/dashboard");
        })}
      >
        <Input type="date" {...register("date")} />
        <Input type="number" step="0.01" placeholder="Amount" {...register("amount", { valueAsNumber: true })} />
        <Input placeholder="Category (Food, Travel...)" {...register("category")} />
        <Input placeholder="Description" {...register("description")} />
        <Input placeholder="Tags (comma separated)" {...register("tags")} />
        <select className="h-12 w-full rounded-2xl border border-zinc-300/90 bg-white/85 px-3.5 text-sm dark:border-zinc-700 dark:bg-zinc-900/85" {...register("type")}>
          <option value="Expense">Expense</option>
          <option value="Income">Income</option>
        </select>
        <p className="text-xs text-rose-600">{errors.amount?.message || errors.category?.message || errors.date?.message}</p>
        <Button type="submit" className="mt-1 h-12 w-full" disabled={adding}>{adding ? "Saving..." : "Save Expense"}</Button>
      </form>
    </Card>
  );
}
