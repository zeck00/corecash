import type { Metadata } from "next";
import { CoreForm } from "@/components/core-form";

export const metadata: Metadata = {
  title: "Log a Core",
  robots: { index: false, follow: false },
};
import { createCore } from "@/lib/actions/cores";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NewCorePage() {
  return (
    <div>
      <Link
        href="/dashboard"
        className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-[0.08em] text-stone-400 hover:text-stone-700 transition-colors mb-5 cursor-pointer"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back
      </Link>
      <h1 className="font-heading font-black text-xl tracking-tight mb-6">
        Log a Core
      </h1>
      <CoreForm action={createCore} />
    </div>
  );
}
