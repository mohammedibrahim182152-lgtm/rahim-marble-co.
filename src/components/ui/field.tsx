import { cn } from "@/lib/utils";

export function Field({
  label,
  htmlFor,
  error,
  optional,
  className,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  optional?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={htmlFor} className="text-sm font-medium text-ink/85">
        {label} {optional && <span className="font-normal text-ink/40">(optional)</span>}
      </label>
      {children}
      {error && <p className="text-xs text-oxide">{error}</p>}
    </div>
  );
}

export const inputClass =
  "w-full rounded-sm border border-ink/15 bg-white px-4 py-2.5 text-sm text-ink placeholder:text-ink/35 transition-colors focus:border-brass-500 focus:outline-none focus:ring-1 focus:ring-brass-500";
