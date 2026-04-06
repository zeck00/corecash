import {
  getDaysRemaining,
  getUrgencyLevel,
  getDaysLabel,
  type UrgencyLevel,
} from "@/lib/utils";
import { cn } from "@/lib/utils";

const urgencyStyles: Record<UrgencyLevel, string> = {
  safe: "bg-emerald-600/10 text-emerald-800 border-emerald-600/20",
  warning: "bg-amber-500/10 text-amber-800 border-amber-500/20",
  urgent: "bg-orange-500/10 text-orange-800 border-orange-500/20",
  "due-today": "bg-red-600/10 text-red-800 border-red-600/20",
  overdue: "bg-stone-900 text-stone-100 border-stone-900",
};

export function UrgencyBadge({ deadline }: { deadline: string | Date }) {
  const days = getDaysRemaining(deadline);
  const level = getUrgencyLevel(days);

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-sm border px-1.5 py-px text-[11px] font-mono font-semibold tracking-tight whitespace-nowrap",
        urgencyStyles[level]
      )}
    >
      {getDaysLabel(days)}
    </span>
  );
}
