import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const metadata: Metadata = {
  title: "Core Details",
  robots: { index: false, follow: false },
};
import { createClient } from "@/lib/supabase/server";
import { CoreDetailActions } from "./actions";
import { UrgencyBadge } from "@/components/urgency-badge";
import { formatCurrency, formatDate } from "@/lib/utils";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

const statusConfig: Record<string, { label: string; style: string }> = {
  pending: {
    label: "PENDING",
    style: "bg-blue-600/10 text-blue-800 border-blue-600/20",
  },
  returned: {
    label: "RETURNED",
    style: "bg-emerald-600/10 text-emerald-800 border-emerald-600/20",
  },
  refunded: {
    label: "REFUNDED",
    style: "bg-green-600/10 text-green-800 border-green-600/20",
  },
  disputed: {
    label: "DISPUTED",
    style: "bg-amber-500/10 text-amber-800 border-amber-500/20",
  },
  lost: {
    label: "LOST",
    style: "bg-red-600/10 text-red-800 border-red-600/20",
  },
};

export default async function CoreDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: core } = await supabase
    .from("cores")
    .select("*")
    .eq("id", id)
    .eq("user_id", user!.id)
    .single();

  if (!core) notFound();

  const status = statusConfig[core.status] || statusConfig.pending;

  return (
    <div>
      <Link
        href="/dashboard"
        className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-[0.08em] text-stone-400 hover:text-stone-700 transition-colors mb-5 cursor-pointer"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back
      </Link>

      <div className="space-y-4">
        {/* Header */}
        <div>
          <div className="flex items-center gap-2.5 mb-1">
            <h1 className="font-heading font-black text-xl tracking-tight">
              {core.part_name}
            </h1>
            <span
              className={`inline-flex items-center rounded-sm border px-1.5 py-px text-[10px] font-bold font-mono tracking-wide ${status.style}`}
            >
              {status.label}
            </span>
          </div>
          {core.supplier && (
            <p className="text-sm text-stone-500 font-medium">
              {core.supplier}
            </p>
          )}
        </div>

        {/* Data grid */}
        <div className="rounded-md border-2 border-stone-200 bg-card overflow-hidden">
          <div className="grid grid-cols-2 divide-x-2 divide-stone-200">
            <div className="p-3.5">
              <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-stone-400 font-heading">
                Deposit
              </p>
              <p className="text-lg font-black font-heading mt-0.5 tabular-nums">
                {formatCurrency(core.deposit_amount)}
              </p>
            </div>
            <div className="p-3.5">
              <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-stone-400 font-heading">
                Return By
              </p>
              <p className="text-sm font-bold font-mono mt-1">
                {formatDate(core.return_deadline)}
              </p>
              {core.status === "pending" && (
                <div className="mt-1.5">
                  <UrgencyBadge deadline={core.return_deadline} />
                </div>
              )}
            </div>
          </div>

          {(core.vin || core.refund_amount || core.returned_at) && (
            <div className="grid grid-cols-2 divide-x-2 divide-stone-200 border-t-2 border-stone-200">
              {core.vin && (
                <div className="p-3.5">
                  <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-stone-400 font-heading">
                    VIN
                  </p>
                  <p className="font-mono text-sm font-medium mt-0.5">
                    {core.vin}
                  </p>
                </div>
              )}
              {core.refund_amount && (
                <div className="p-3.5">
                  <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-stone-400 font-heading">
                    Refund
                  </p>
                  <p className="text-lg font-black font-heading text-emerald-700 mt-0.5 tabular-nums">
                    {formatCurrency(core.refund_amount)}
                  </p>
                </div>
              )}
              {core.returned_at && !core.vin && !core.refund_amount && (
                <div className="p-3.5">
                  <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-stone-400 font-heading">
                    Returned
                  </p>
                  <p className="text-sm font-mono mt-0.5">
                    {formatDate(core.returned_at)}
                  </p>
                </div>
              )}
              {core.returned_at && (core.vin || core.refund_amount) && (
                <div className="p-3.5">
                  <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-stone-400 font-heading">
                    Returned
                  </p>
                  <p className="text-sm font-mono mt-0.5">
                    {formatDate(core.returned_at)}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        {core.notes && (
          <div className="rounded-md border-2 border-stone-200 bg-card p-3.5">
            <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-stone-400 font-heading mb-1">
              Notes
            </p>
            <p className="text-sm leading-relaxed">{core.notes}</p>
          </div>
        )}

        <CoreDetailActions core={core} />
      </div>
    </div>
  );
}
