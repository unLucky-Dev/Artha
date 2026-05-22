import { cn } from "@/lib/utils";

export function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={cn(
        "h-12 w-full rounded-2xl border border-zinc-300/90 bg-white/85 px-3.5 text-sm outline-none ring-[var(--brand)] transition focus:border-[var(--brand)] focus:ring-2 dark:border-zinc-700 dark:bg-zinc-900/85",
        props.className,
      )}
    />
  );
}
