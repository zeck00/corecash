import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { CoreCard } from "@/components/core-card";
import { StatCard } from "@/components/stat-card";
import { formatCurrency } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Dashboard",
  robots: { index: false, follow: false },
};

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: cores } = await supabase
    .from("cores")
    .select("*")
    .eq("user_id", user!.id)
    .eq("status", "pending")
    .order("return_deadline", { ascending: true });

  const { data: profile } = await supabase
    .from("profiles")
    .select("shop_name")
    .eq("id", user!.id)
    .single();

  const pendingCores = cores || [];
  const totalOutstanding = pendingCores.reduce(
    (sum, c) => sum + Number(c.deposit_amount),
    0
  );

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <span className="font-heading font-black text-base tracking-tight">
            CORE<span className="text-amber-600">CASH</span>
          </span>
          <p className="text-[11px] text-stone-500 font-medium mt-0.5">
            {profile?.shop_name || "Your Shop"} &middot;{" "}
            {pendingCores.length} pending
          </p>
        </div>
        <Link
          href="/profile"
          className="text-[11px] font-bold text-stone-400 hover:text-stone-700 cursor-pointer uppercase tracking-wide"
        >
          Profile
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 mb-5">
        <StatCard
          label="Pending"
          value={String(pendingCores.length)}
          subtext="active cores"
        />
        <StatCard
          label="At Risk"
          value={formatCurrency(totalOutstanding)}
          subtext="outstanding"
          variant={totalOutstanding > 0 ? "danger" : "default"}
        />
      </div>

      {pendingCores.length > 0 && (
        <div className="flex items-center justify-between mb-3">
          <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-stone-400 font-heading">
            Cores by deadline
          </p>
          <Link
            href="/cores/new"
            className="text-[11px] font-bold text-amber-700 hover:text-amber-800 cursor-pointer"
          >
            + Add
          </Link>
        </div>
      )}

      {pendingCores.length === 0 ? (
        <div className="text-center py-16 px-4 border-2 border-dashed border-stone-200 rounded-md">
          <div className="h-10 w-10 rounded-sm bg-stone-100 flex items-center justify-center mx-auto mb-3">
            <Plus className="h-4 w-4 text-stone-400" />
          </div>
          <p className="font-heading font-bold text-sm text-stone-700">
            No pending cores
          </p>
          <p className="text-[12px] text-stone-500 mt-1 mb-5">
            Log your first core deposit to start tracking.
          </p>
          <Link href="/cores/new">
            <Button className="cursor-pointer bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold uppercase tracking-wide">
              Log First Core
            </Button>
          </Link>
        </div>
      ) : (
        <div className="space-y-2">
          {pendingCores.map((core) => (
            <CoreCard key={core.id} core={core} />
          ))}
        </div>
      )}
    </div>
  );
}
