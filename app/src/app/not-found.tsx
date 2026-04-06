import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="text-center max-w-sm">
        {/* Logo spinning like a lost core */}
        <div className="relative mx-auto mb-8 w-24 h-24">
          <div className="absolute inset-0 rounded-full bg-amber-500/10 animate-ping" style={{ animationDuration: "3s" }} />
          <div className="relative w-24 h-24 flex items-center justify-center" style={{ animation: "spin 8s linear infinite" }}>
            <Image
              src="/logo.png"
              alt="Core Cash"
              width={96}
              height={96}
              className="w-20 h-20 object-contain"
            />
          </div>
        </div>

        {/* 404 in the style of a deposit amount badge */}
        <div className="inline-flex items-center justify-center bg-stone-900 rounded-md px-4 py-2 mb-5">
          <span className="font-mono font-black text-2xl text-stone-100 tracking-tight">$404</span>
          <span className="ml-2 text-[8px] font-bold uppercase tracking-[0.1em] text-stone-500 border-l border-stone-700 pl-2">
            NON<br />REFUNDABLE
          </span>
        </div>

        <h1 className="font-heading font-black text-2xl tracking-tight text-foreground mb-2">
          This core is lost.
        </h1>
        <p className="text-sm text-stone-500 mb-8 leading-relaxed">
          Looks like this page missed its return deadline.
          <br />
          Unlike your cores, we can&apos;t track this one down.
        </p>

        <Link href="/">
          <Button className="cursor-pointer bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold uppercase tracking-wide h-11 px-6">
            <ArrowLeft className="h-3.5 w-3.5 mr-1.5" />
            Back to Dashboard
          </Button>
        </Link>

        {/* Fake urgency badge */}
        <div className="mt-6 inline-flex items-center rounded-sm border border-stone-900 bg-stone-900 px-2 py-0.5">
          <span className="text-[9px] font-mono font-bold text-stone-100 tracking-tight">
            OVERDUE
          </span>
        </div>
      </div>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
