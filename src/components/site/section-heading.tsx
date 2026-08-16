import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  light = false,
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && (
        <p className={cn("eyebrow", light && "text-brass-400")}>{eyebrow}</p>
      )}
      <h2
        className={cn(
          "mt-3 font-display text-3xl font-semibold leading-[1.1] sm:text-4xl lg:text-[2.75rem]",
          light ? "text-marble-50" : "text-ink"
        )}
      >
        {title}
      </h2>
      {description && (
        <p className={cn("mt-4 text-base leading-relaxed", light ? "text-marble-100/75" : "text-ink-soft/80 text-ink/70")}>
          {description}
        </p>
      )}
    </div>
  );
}
