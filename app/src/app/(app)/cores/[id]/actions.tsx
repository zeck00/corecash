"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  markReturned,
  markRefunded,
  markDisputed,
  markLost,
  deleteCore,
} from "@/lib/actions/cores";
import { useRouter } from "next/navigation";
import {
  Loader2,
  RotateCcw,
  DollarSign,
  AlertTriangle,
  XCircle,
  Trash2,
} from "lucide-react";

interface Core {
  id: string;
  status: string;
  deposit_amount: number;
}

function RefundForm({
  coreId,
  depositAmount,
  loading,
  onSubmit,
  onCancel,
}: {
  coreId: string;
  depositAmount: number;
  loading: boolean;
  onSubmit: (formData: FormData) => void;
  onCancel: () => void;
}) {
  return (
    <form
      action={onSubmit}
      className="space-y-3 p-4 rounded-md border-2 border-stone-200 bg-card"
    >
      <Label className="text-[11px] font-bold uppercase tracking-[0.08em] text-stone-600">
        Refund Amount
      </Label>
      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-500 text-sm font-bold font-mono">
          $
        </span>
        <Input
          name="refund_amount"
          type="number"
          step="0.01"
          min="0.01"
          defaultValue={depositAmount}
          required
          className="h-10 pl-7 border-2 border-stone-200 font-mono font-semibold"
        />
      </div>
      <div className="flex gap-2">
        <Button
          type="submit"
          size="sm"
          disabled={loading}
          className="cursor-pointer bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold uppercase tracking-wide"
        >
          {loading && <Loader2 className="h-3.5 w-3.5 animate-spin mr-1.5" />}
          Confirm
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={onCancel}
          className="cursor-pointer text-xs font-bold"
        >
          Cancel
        </Button>
      </div>
    </form>
  );
}

export function CoreDetailActions({ core }: { core: Core }) {
  const [showRefund, setShowRefund] = useState(false);
  const [loading, setLoading] = useState<string | null>(null);
  const router = useRouter();

  async function handleAction(
    actionFn: (id: string) => Promise<{ error: string } | void | undefined>,
    label: string
  ) {
    setLoading(label);
    const result = await actionFn(core.id);
    if (result?.error) {
      alert(result.error);
    }
    setLoading(null);
    router.refresh();
  }

  async function handleRefund(formData: FormData) {
    setLoading("refund");
    const result = await markRefunded(core.id, formData);
    if (result?.error) {
      alert(result.error);
    }
    setLoading(null);
    setShowRefund(false);
    router.refresh();
  }

  async function handleDelete() {
    if (!confirm("Delete this core? This cannot be undone.")) return;
    setLoading("delete");
    await deleteCore(core.id);
  }

  // Terminal states
  if (core.status === "refunded" || core.status === "lost") {
    return (
      <div className="pt-2">
        <Button
          variant="ghost"
          size="sm"
          className="text-red-700 hover:text-red-800 hover:bg-red-50 cursor-pointer text-xs font-bold uppercase tracking-wide"
          onClick={handleDelete}
          disabled={loading === "delete"}
          aria-label="Delete this core record"
        >
          {loading === "delete" ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin mr-1.5" />
          ) : (
            <Trash2 className="h-3.5 w-3.5 mr-1.5" />
          )}
          Delete Record
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-2.5 pt-2">
      {core.status === "pending" && (
        <>
          <Button
            className="w-full h-11 cursor-pointer font-bold uppercase tracking-wide text-xs bg-stone-900 hover:bg-stone-800 text-stone-50"
            onClick={() => handleAction(markReturned, "returned")}
            disabled={loading !== null}
            aria-label="Mark this core as returned"
          >
            {loading === "returned" ? (
              <Loader2 className="h-4 w-4 animate-spin mr-2" />
            ) : (
              <RotateCcw className="h-4 w-4 mr-2" />
            )}
            Mark Returned
          </Button>

          {!showRefund ? (
            <Button
              variant="outline"
              className="w-full h-11 cursor-pointer border-2 border-emerald-300 text-emerald-800 hover:bg-emerald-50 font-bold uppercase tracking-wide text-xs"
              onClick={() => setShowRefund(true)}
              aria-label="Record refund received for this core"
            >
              <DollarSign className="h-4 w-4 mr-2" />
              Refund Received
            </Button>
          ) : (
            <RefundForm
              coreId={core.id}
              depositAmount={core.deposit_amount}
              loading={loading === "refund"}
              onSubmit={handleRefund}
              onCancel={() => setShowRefund(false)}
            />
          )}

          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              className="flex-1 cursor-pointer border-2 text-xs font-bold uppercase tracking-wide"
              onClick={() => handleAction(markDisputed, "disputed")}
              disabled={loading !== null}
              aria-label="Mark this core as disputed"
            >
              <AlertTriangle className="h-3.5 w-3.5 mr-1.5" />
              Dispute
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="flex-1 cursor-pointer border-2 border-red-200 text-red-700 hover:bg-red-50 text-xs font-bold uppercase tracking-wide"
              onClick={() => handleAction(markLost, "lost")}
              disabled={loading !== null}
              aria-label="Mark this core deposit as lost"
            >
              <XCircle className="h-3.5 w-3.5 mr-1.5" />
              Lost
            </Button>
          </div>
        </>
      )}

      {(core.status === "returned" || core.status === "disputed") && (
        <>
          {!showRefund ? (
            <Button
              className="w-full h-11 cursor-pointer font-bold uppercase tracking-wide text-xs bg-emerald-700 hover:bg-emerald-800 text-white"
              onClick={() => setShowRefund(true)}
              aria-label="Record refund received for this core"
            >
              <DollarSign className="h-4 w-4 mr-2" />
              Refund Received
            </Button>
          ) : (
            <RefundForm
              coreId={core.id}
              depositAmount={core.deposit_amount}
              loading={loading === "refund"}
              onSubmit={handleRefund}
              onCancel={() => setShowRefund(false)}
            />
          )}

          <Button
            variant="outline"
            size="sm"
            className="cursor-pointer border-2 border-red-200 text-red-700 hover:bg-red-50 text-xs font-bold uppercase tracking-wide"
            onClick={() => handleAction(markLost, "lost")}
            disabled={loading !== null}
            aria-label="Mark this core deposit as lost"
          >
            <XCircle className="h-3.5 w-3.5 mr-1.5" />
            Mark Lost
          </Button>
        </>
      )}

      <Button
        variant="ghost"
        size="sm"
        className="text-red-600 hover:text-red-700 hover:bg-red-50 cursor-pointer text-xs font-bold"
        onClick={handleDelete}
        disabled={loading === "delete"}
        aria-label="Delete this core record permanently"
      >
        {loading === "delete" ? (
          <Loader2 className="h-3.5 w-3.5 animate-spin mr-1.5" />
        ) : (
          <Trash2 className="h-3.5 w-3.5 mr-1.5" />
        )}
        Delete
      </Button>
    </div>
  );
}
