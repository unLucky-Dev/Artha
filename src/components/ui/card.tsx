import { cn } from "@/lib/utils";

export function Card({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-3xl border border-white/75 bg-white/78 p-4 shadow-[0_16px_50px_rgba(15,23,42,0.10)] backdrop-blur-xl md:p-5 dark:border-zinc-800 dark:bg-zinc-900/72",
        className,
      )}
      {...props}
    />
  );
}
