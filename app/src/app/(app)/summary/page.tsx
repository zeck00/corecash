import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Monthly Summary",
  robots: { index: false, follow: false },
};
import { StatCard } from "@/components/stat-card";
import { MonthPicker } from "@/components/month-picker";
import { formatCurrency, formatDate } from "@/lib/utils";

const statusConfig: Record<string, { label: string; style: string }> = {
  pending: { label: "PND", style: "bg-blue-600/10 text-blue-800 border-blue-600/20" },
  returned: { label: "RTN", style: "bg-emerald-600/10 text-emerald-800 border-emerald-600/20" },
  refunded: { label: "REF", style: "bg-green-600/10 text-green-800 border-green-600/20" },
  disputed: { label: "DSP", style: "bg-amber-500/10 text-amber-800 border-amber-500/20" },
  lost: { label: "LST", style: "bg-red-600/10 text-red-800 border-red-600/20" },
};

export default async function SummaryPage({
  searchParams,
}: {
  searchParams: Promise<{ month?: string }>;
}) {
  const { month } = await searchParams;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const now = new Date();
  const selectedMonth =
    month || `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
  const [year, mon] = selectedMonth.split("-").map(Number);
  const startDate = new Date(year, mon - 1, 1).toISOString();
  const endDate = new Date(year, mon, 1).toISOString();

  const { data: cores } = await supabase
    .from("cores")
    .select("*")
    .eq("user_id", user!.id)
    .gte("created_at", startDate)
    .lt("created_at", endDate)
    .order("created_at", { ascending: false });

  const allCores = cores || [];

  const stats = allCores.reduce(
    (acc, core) => {
      const amount = Number(core.deposit_amount);
      acc.totalDeposited += amount;
      if (core.status === "refunded" || core.status === "returned") {
        acc.totalRecovered += Number(core.refund_amount || amount);
      } else if (core.status === "lost") {
        acc.totalLost += amount;
      } else if (core.status === "pending") {
        acc.totalOutstanding += amount;
      }
      return acc;
    },
    { totalDeposited: 0, totalRecovered: 0, totalLost: 0, totalOutstanding: 0 }
  );

  const recoveryRate =
    stats.totalRecovered + stats.totalLost > 0
      ? Math.round(
          (stats.totalRecovered / (stats.totalRecovered + stats.totalLost)) * 100
        )
      : 100;

  const monthOptions: { value: string; label: string }[] = [];
  for (let i = 0; i < 12; i++) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const value = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    const label = d.toLocaleDateString("en-US", { month: "long", year: "numeric" });
    monthOptions.push({ value, label });
  }

  return (
    <div>
      <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-stone-400 font-heading mb-1">
        Summary
      </p>
      <h1 className="font-heading font-black text-xl tracking-tight mb-4">
        Monthly P&L
      </h1>

      <div className="mb-5">
        <MonthPicker selectedMonth={selectedMonth} options={monthOptions} />
      </div>

      <div className="grid grid-cols-2 gap-3 mb-6">
        <StatCard
          label="Deposited"
          value={formatCurrency(stats.totalDeposited)}
          subtext={`${allCores.length} core${allCores.length !== 1 ? "s" : ""}`}
        />
        <StatCard
          label="Recovered"
          value={formatCurrency(stats.totalRecovered)}
          subtext={`${recoveryRate}% rate`}
          variant="success"
        />
        <StatCard
          label="Outstanding"
          value={formatCurrency(stats.totalOutstanding)}
        />
        <StatCard
          label="Lost"
          value={formatCurrency(stats.totalLost)}
          variant={stats.totalLost > 0 ? "danger" : "default"}
        />
      </div>

      {allCores.length > 0 && (
        <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-stone-400 font-heading mb-2">
          All cores this month
        </p>
      )}

      {allCores.length === 0 ? (
        <div className="text-center py-12 border-2 border-dashed border-stone-200 rounded-md">
          <p className="text-sm text-stone-500 font-medium">
            No cores logged this month.
          </p>
        </div>
      ) : (
        <div className="space-y-1.5">
          {allCores.map((core) => {
            const sc = statusConfig[core.status] || statusConfig.pending;
            return (
              <div
                key={core.id}
                className="flex items-center justify-between py-2.5 px-3 bg-card rounded-md border-2 border-stone-200"
              >
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] font-bold truncate font-heading">
                    {core.part_name}
                  </p>
                  <p className="text-[11px] text-stone-500 font-mono">
                    {formatDate(core.created_at)}
                  </p>
                </div>
                <div className="flex items-center gap-2 ml-3 shrink-0">
                  <span
                    className={`inline-flex items-center rounded-sm border px-1.5 py-px text-[10px] font-bold font-mono tracking-wide ${sc.style}`}
                  >
                    {sc.label}
                  </span>
                  <span className="text-sm font-black font-mono tabular-nums">
                    {formatCurrency(core.deposit_amount)}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
