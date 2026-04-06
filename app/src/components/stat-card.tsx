import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: string;
  subtext?: string;
  className?: string;
  variant?: "default" | "success" | "danger";
}

const variantBorder = {
  default: "border-stone-200",
  success: "border-emerald-300",
  danger: "border-red-300",
};

const variantAccent = {
  default: "",
  success: "before:bg-emerald-500",
  danger: "before:bg-red-500",
};

export function StatCard({
  label,
  value,
  subtext,
  className,
  variant = "default",
}: StatCardProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-md border-2 bg-card p-3.5",
        "before:absolute before:left-0 before:top-0 before:h-full before:w-[3px]",
        variantBorder[variant],
        variantAccent[variant],
        className
      )}
    >
      <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-stone-500 font-heading">
        {label}
      </p>
      <p className="text-[22px] font-extrabold tracking-tight mt-0.5 text-card-foreground font-heading tabular-nums">
        {value}
      </p>
      {subtext && (
        <p className="text-[11px] text-stone-500 mt-0.5 font-medium">
          {subtext}
        </p>
      )}
    </div>
  );
}
