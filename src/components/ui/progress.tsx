export function Progress({ value }: { value: number }) {
  return (
    <div className="h-2 w-full rounded-full bg-zinc-200 dark:bg-zinc-700">
      <div className="h-2 rounded-full bg-[var(--brand)]" style={{ width: `${Math.min(100, Math.max(0, value))}%` }} />
    </div>
  );
}
