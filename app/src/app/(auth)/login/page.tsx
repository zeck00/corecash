"use client";

import { useState } from "react";
import Link from "next/link";
import { login } from "@/lib/actions/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2 } from "lucide-react";

export default function LoginPage() {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    setError(null);
    const result = await login(formData);
    if (result?.error) {
      setError(result.error);
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-background">
      <div className="w-full max-w-sm">
        <div className="mb-8">
          <Link href="/">
            <span className="font-heading font-black text-xl tracking-tight">
              CORE<span className="text-amber-600">CASH</span>
            </span>
          </Link>
          <h1 className="font-heading font-bold text-lg mt-4 tracking-tight">
            Welcome back.
          </h1>
          <p className="text-sm text-stone-500 mt-0.5">
            Sign in to your account.
          </p>
        </div>

        <form action={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <Label className="text-[11px] font-bold uppercase tracking-[0.08em] text-stone-600">
              Email
            </Label>
            <Input
              name="email"
              type="email"
              required
              placeholder="you@shop.com"
              className="h-11 border-2 border-stone-200 bg-white font-medium placeholder:text-stone-400 focus-visible:border-stone-400"
            />
          </div>
          <div className="space-y-1.5">
            <Label className="text-[11px] font-bold uppercase tracking-[0.08em] text-stone-600">
              Password
            </Label>
            <Input
              name="password"
              type="password"
              required
              minLength={6}
              className="h-11 border-2 border-stone-200 bg-white font-medium focus-visible:border-stone-400"
            />
          </div>

          {error && (
            <div className="rounded-sm border-2 border-red-300 bg-red-50 px-3 py-2.5">
              <p className="text-sm font-medium text-red-800">{error}</p>
            </div>
          )}

          <Button
            type="submit"
            className="w-full h-11 text-sm font-bold uppercase tracking-wide cursor-pointer bg-stone-900 hover:bg-stone-800 text-stone-50"
            disabled={loading}
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
                Signing in...
              </>
            ) : (
              "Sign In"
            )}
          </Button>
        </form>

        <p className="text-sm text-stone-500 mt-6">
          No account?{" "}
          <Link
            href="/signup"
            className="font-bold text-stone-900 hover:text-amber-700 transition-colors"
          >
            Sign up free
          </Link>
        </p>
      </div>
    </div>
  );
}
