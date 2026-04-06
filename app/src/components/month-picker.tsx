"use client";

import { useRouter } from "next/navigation";
import { ChevronDown } from "lucide-react";

interface MonthPickerProps {
  selectedMonth: string;
  options: { value: string; label: string }[];
}

export function MonthPicker({ selectedMonth, options }: MonthPickerProps) {
  const router = useRouter();

  return (
    <div className="relative">
      <select
        aria-label="Select month"
        value={selectedMonth}
        onChange={(e) => router.push(`/summary?month=${e.target.value}`)}
        className="w-full appearance-none rounded-md border-2 border-stone-200 bg-card px-3 py-2.5 pr-9 text-sm font-bold text-card-foreground font-heading cursor-pointer transition-colors hover:border-stone-300 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-1"
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-400 pointer-events-none" />
    </div>
  );
}
