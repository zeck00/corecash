import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  CircleDollarSign,
  Clock,
  Bell,
  TrendingUp,
  CheckCircle2,
} from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* ── NAV ── */}
      <header className="border-b-2 border-stone-200">
        <nav className="max-w-4xl mx-auto px-5 h-14 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/logo.png"
              alt="Core Cash logo"
              width={120}
              height={90}
              className="h-8 w-auto"
              priority
            />
            <span className="font-heading font-black text-lg tracking-tight">
              CORE<span className="text-amber-600">CASH</span>
            </span>
          </Link>
          <div className="flex items-center gap-2">
            <Link href="/login">
              <Button
                variant="ghost"
                size="sm"
                className="text-xs font-bold uppercase tracking-wide cursor-pointer text-stone-500 hover:text-stone-900"
              >
                Sign In
              </Button>
            </Link>
            <Link href="/signup">
              <Button
                size="sm"
                className="text-xs font-bold uppercase tracking-wide cursor-pointer bg-amber-600 hover:bg-amber-700 text-white"
              >
                Get Started
              </Button>
            </Link>
          </div>
        </nav>
      </header>

      <main>
        {/* ── HERO ── */}
        <section className="noise-bg pt-20 pb-20 px-5 border-b-2 border-stone-200 bg-stone-100">
          <div className="max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-1.5 rounded-sm border-2 border-emerald-300 bg-emerald-50 px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.08em] text-emerald-700 mb-6">
              <CircleDollarSign className="h-3 w-3" />
              Recover $200-$500/mo in missed core returns
            </div>

            <h1 className="font-heading font-black text-[clamp(2rem,6vw,3.5rem)] leading-[1.05] tracking-tight text-stone-900">
              Your cores are
              <br />
              <span className="text-amber-600">costing you money.</span>
            </h1>

            <p className="text-base text-stone-600 mt-5 max-w-lg leading-relaxed font-medium">
              Every remanufactured part comes with a core deposit. Return it late
              and the money&apos;s gone. Sticky notes don&apos;t cut it. Core Cash
              tracks every deposit, every deadline, every dollar.
            </p>

            <div className="flex items-center gap-3 mt-8">
              <Link href="/signup">
                <Button className="h-12 px-7 text-sm font-bold uppercase tracking-wide cursor-pointer bg-stone-900 hover:bg-stone-800 text-stone-50">
                  Start Tracking Free
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </Link>
              <span className="text-[11px] text-stone-500 font-medium">
                No credit card required.
              </span>
            </div>
          </div>
        </section>

        {/* ── HOW IT WORKS ── */}
        <section className="py-16 px-5 border-b-2 border-stone-200">
          <div className="max-w-3xl mx-auto">
            <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-stone-400 mb-2 font-heading">
              How It Works
            </p>
            <h2 className="font-heading font-black text-2xl tracking-tight mb-10">
              Four things. That&apos;s it.
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  step: "01",
                  icon: CircleDollarSign,
                  title: "Log the core",
                  desc: "Part, supplier, deposit amount, deadline. Thirty seconds.",
                },
                {
                  step: "02",
                  icon: Clock,
                  title: "See what's due",
                  desc: "Dashboard sorted by urgency. Red means move now.",
                },
                {
                  step: "03",
                  icon: Bell,
                  title: "Get reminded",
                  desc: "Email at 7, 3, and 1 day out. Stop relying on memory.",
                },
                {
                  step: "04",
                  icon: TrendingUp,
                  title: "Track the money",
                  desc: "Monthly P&L. Know exactly what you saved and what you lost.",
                },
              ].map((f) => (
                <div
                  key={f.step}
                  className="group rounded-md border-2 border-stone-200 bg-card p-5 transition-all duration-150 hover:border-stone-300 hover:shadow-[0_2px_8px_rgba(0,0,0,0.05)]"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <span className="font-mono text-[11px] font-bold text-stone-400">
                      {f.step}
                    </span>
                    <div className="h-8 w-8 rounded-sm bg-stone-100 flex items-center justify-center group-hover:bg-amber-100 transition-colors">
                      <f.icon className="h-4 w-4 text-stone-600 group-hover:text-amber-700 transition-colors" />
                    </div>
                  </div>
                  <h3 className="font-heading font-bold text-sm text-card-foreground">
                    {f.title}
                  </h3>
                  <p className="text-[13px] text-stone-500 mt-1 leading-relaxed">
                    {f.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="py-16 px-5">
          <div className="max-w-md mx-auto text-center">
            <h2 className="font-heading font-black text-2xl tracking-tight mb-3">
              Stop leaving money on the bench.
            </h2>
            <p className="text-sm text-stone-500 mb-6">
              Takes 30 seconds to sign up. Free and open source.
            </p>
            <Link href="/signup">
              <Button className="h-12 px-8 text-sm font-bold uppercase tracking-wide cursor-pointer bg-amber-600 hover:bg-amber-700 text-white">
                Start Free
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t-2 border-stone-200 py-6 px-5">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <Image
            src="/logo.png"
            alt="Core Cash"
            width={80}
            height={60}
            className="h-5 w-auto opacity-40"
          />
          <p className="text-[11px] text-stone-400 font-medium">
            Open source. Built for mechanics.
          </p>
        </div>
      </footer>
    </div>
  );
}
