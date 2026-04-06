"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { DEFAULT_DEADLINE_DAYS } from "@/lib/constants";
import { Loader2 } from "lucide-react";

interface CoreFormProps {
  action: (formData: FormData) => Promise<{ error: string } | void | undefined>;
  defaultValues?: {
    part_name?: string;
    supplier?: string;
    deposit_amount?: number;
    return_deadline?: string;
    vin?: string;
    notes?: string;
  };
  submitLabel?: string;
}

function getDefaultDeadline(): string {
  const d = new Date();
  d.setDate(d.getDate() + DEFAULT_DEADLINE_DAYS);
  return d.toISOString().split("T")[0];
}

export function CoreForm({
  action,
  defaultValues,
  submitLabel = "Log Core",
}: CoreFormProps) {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    setError(null);
    const result = await action(formData);
    if (result?.error) {
      setError(result.error);
      setLoading(false);
    }
  }

  return (
    <form action={handleSubmit} className="space-y-5">
      <div className="space-y-1.5">
        <Label
          htmlFor="part_name"
          className="text-[11px] font-bold uppercase tracking-[0.08em] text-stone-600"
        >
          Part Name <span className="text-red-600">*</span>
        </Label>
        <Input
          id="part_name"
          name="part_name"
          required
          placeholder="Alternator, Starter, Brake Caliper..."
          defaultValue={defaultValues?.part_name}
          className="h-11 border-2 border-stone-200 bg-white font-medium placeholder:text-stone-400 focus-visible:border-stone-400 focus-visible:ring-stone-400"
        />
      </div>

      <div className="space-y-1.5">
        <Label
          htmlFor="supplier"
          className="text-[11px] font-bold uppercase tracking-[0.08em] text-stone-600"
        >
          Supplier
        </Label>
        <Input
          id="supplier"
          name="supplier"
          placeholder="AutoZone, O'Reilly, NAPA..."
          defaultValue={defaultValues?.supplier}
          className="h-11 border-2 border-stone-200 bg-white font-medium placeholder:text-stone-400 focus-visible:border-stone-400 focus-visible:ring-stone-400"
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <Label
            htmlFor="deposit_amount"
            className="text-[11px] font-bold uppercase tracking-[0.08em] text-stone-600"
          >
            Deposit <span className="text-red-600">*</span>
          </Label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-500 text-sm font-bold font-mono">
              $
            </span>
            <Input
              id="deposit_amount"
              name="deposit_amount"
              type="number"
              step="0.01"
              min="0.01"
              required
              placeholder="75.00"
              defaultValue={defaultValues?.deposit_amount}
              className="h-11 pl-7 border-2 border-stone-200 bg-white font-mono font-semibold placeholder:text-stone-400 focus-visible:border-stone-400 focus-visible:ring-stone-400"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <Label
            htmlFor="return_deadline"
            className="text-[11px] font-bold uppercase tracking-[0.08em] text-stone-600"
          >
            Return By <span className="text-red-600">*</span>
          </Label>
          <Input
            id="return_deadline"
            name="return_deadline"
            type="date"
            required
            defaultValue={
              defaultValues?.return_deadline || getDefaultDeadline()
            }
            className="h-11 border-2 border-stone-200 bg-white font-mono font-medium focus-visible:border-stone-400 focus-visible:ring-stone-400"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label
          htmlFor="vin"
          className="text-[11px] font-bold uppercase tracking-[0.08em] text-stone-600"
        >
          VIN / Job Ref
        </Label>
        <Input
          id="vin"
          name="vin"
          maxLength={17}
          placeholder="Optional"
          defaultValue={defaultValues?.vin}
          className="h-11 border-2 border-stone-200 bg-white font-mono font-medium placeholder:font-sans placeholder:text-stone-400 focus-visible:border-stone-400 focus-visible:ring-stone-400"
        />
      </div>

      <div className="space-y-1.5">
        <Label
          htmlFor="notes"
          className="text-[11px] font-bold uppercase tracking-[0.08em] text-stone-600"
        >
          Notes
        </Label>
        <Input
          id="notes"
          name="notes"
          placeholder="Optional notes..."
          defaultValue={defaultValues?.notes}
          className="h-11 border-2 border-stone-200 bg-white font-medium placeholder:text-stone-400 focus-visible:border-stone-400 focus-visible:ring-stone-400"
        />
      </div>

      {error && (
        <div className="rounded-sm border-2 border-red-300 bg-red-50 px-3 py-2.5">
          <p className="text-sm font-medium text-red-800">{error}</p>
        </div>
      )}

      <Button
        type="submit"
        className="w-full h-12 text-sm font-bold uppercase tracking-wide cursor-pointer bg-amber-600 hover:bg-amber-700 text-white"
        disabled={loading}
      >
        {loading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin mr-2" />
            Saving...
          </>
        ) : (
          submitLabel
        )}
      </Button>
    </form>
  );
}
