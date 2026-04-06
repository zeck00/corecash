import Link from "next/link";
import { UrgencyBadge } from "@/components/urgency-badge";
import { formatCurrency } from "@/lib/utils";
import { ChevronRight } from "lucide-react";

interface CoreCardProps {
  core: {
    id: string;
    part_name: string;
    supplier: string | null;
    deposit_amount: number;
    return_deadline: string;
    status: string;
  };
}

export function CoreCard({ core }: CoreCardProps) {
  return (
    <Link href={`/cores/${core.id}`} className="group block cursor-pointer">
      <div className="flex items-center gap-3.5 rounded-md border-2 border-stone-200 bg-card p-3 transition-all duration-150 hover:border-stone-300 hover:shadow-[0_2px_8px_rgba(0,0,0,0.06)] active:scale-[0.995]">
        {/* Deposit badge */}
        <div className="flex h-11 w-14 shrink-0 items-center justify-center rounded-sm bg-stone-900 text-stone-100 text-xs font-bold font-mono tracking-tight">
          {formatCurrency(core.deposit_amount).replace(".00", "")}
        </div>

        {/* Info */}
        <div className="min-w-0 flex-1">
          <p className="text-[13px] font-bold text-card-foreground truncate font-heading">
            {core.part_name}
          </p>
          {core.supplier && (
            <p className="text-[11px] text-stone-500 truncate mt-0.5 font-medium">
              {core.supplier}
            </p>
          )}
        </div>

        {/* Urgency + chevron */}
        <div className="flex items-center gap-1.5 shrink-0">
          <UrgencyBadge deadline={core.return_deadline} />
          <ChevronRight className="h-4 w-4 text-stone-300 group-hover:text-stone-500 transition-colors" />
        </div>
      </div>
    </Link>
  );
}
