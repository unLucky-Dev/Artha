import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline" | "ghost";
}

export function Button({ className, variant = "default", ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex min-h-11 items-center justify-center rounded-2xl px-4 py-2 text-sm font-semibold transition active:scale-[0.99] disabled:opacity-60",
        variant === "default" && "bg-[var(--brand)] text-white shadow-[0_10px_26px_rgba(15,118,110,0.35)] hover:bg-[var(--brand-strong)]",
        variant === "outline" && "border border-zinc-300 bg-white/80 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900",
        variant === "ghost" && "hover:bg-zinc-100 dark:hover:bg-zinc-800",
        className,
      )}
      {...props}
    />
  );
}
