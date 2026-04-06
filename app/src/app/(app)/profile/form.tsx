"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { updateProfile } from "@/lib/actions/profile";
import { Loader2, Check } from "lucide-react";

interface ProfileFormProps {
  defaultValues: {
    shop_name: string;
    email: string;
  };
}

export function ProfileForm({ defaultValues }: ProfileFormProps) {
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    setSaved(false);
    setError(null);
    const result = await updateProfile(formData);
    if (result?.error) {
      setError(result.error);
    } else {
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    }
    setLoading(false);
  }

  return (
    <form action={handleSubmit} className="space-y-4">
      <div className="space-y-1.5">
        <Label className="text-[11px] font-bold uppercase tracking-[0.08em] text-stone-600">
          Shop Name
        </Label>
        <Input
          name="shop_name"
          defaultValue={defaultValues.shop_name}
          placeholder="Joe's Auto Repair"
          className="h-10 border-2 border-stone-200 bg-white font-medium placeholder:text-stone-400 focus-visible:border-stone-400"
        />
      </div>

      <div className="space-y-1.5">
        <Label className="text-[11px] font-bold uppercase tracking-[0.08em] text-stone-600">
          Email
        </Label>
        <Input
          value={defaultValues.email}
          disabled
          className="h-10 border-2 border-stone-200 bg-stone-50 font-mono text-sm text-stone-500"
        />
      </div>

      <Button
        type="submit"
        size="sm"
        disabled={loading}
        className="cursor-pointer bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold uppercase tracking-wide"
      >
        {loading ? (
          <Loader2 className="h-3.5 w-3.5 animate-spin mr-1.5" />
        ) : saved ? (
          <Check className="h-3.5 w-3.5 mr-1.5" />
        ) : null}
        {saved ? "Saved" : "Save Changes"}
      </Button>

      {error && (
        <div className="rounded-sm border-2 border-red-300 bg-red-50 px-3 py-2.5">
          <p className="text-sm font-medium text-red-800">{error}</p>
        </div>
      )}
    </form>
  );
}
