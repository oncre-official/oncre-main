import { Link } from "@tanstack/react-router";
import {
  BellRing,
  Store,
  ShieldCheck,
  ArrowRight,
  TrendingUp,
  Handshake,
  Clock,
} from "lucide-react";
import fram1 from "@/assets/fram1.svg";
import fram2 from "@/assets/fram2.svg";
import fram3 from "@/assets/fram3.svg";
import visualPattern from "@/assets/visual-pattern.svg";

export function HowItWorksSection() {
  return (
    <section className="relative overflow-hidden bg-[#0A1A3A] py-24 text-white">
      <div
        aria-hidden
        className="absolute inset-0 opacity-100 pointer-events-none"
        style={{
          backgroundImage: `url(${visualPattern})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      <div className="container-page relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-300">
            HOW ONCRE WORKS
          </p>
          <h2 className="mt-3 text-3xl font-bold sm:text-5xl tracking-tight">
            One System. Every Stage of Credit.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-blue-100/80 max-w-2xl mx-auto leading-relaxed">
            Whether you're giving credit, tracking payments, or recovering unpaid money, OnCRE has a solution for you.
          </p>
          {/* Old copy:
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Simple. Structured. It works.</h2>
          */}
        </div>

        {/* 3 Connected Pillars from image6.png */}
        <div className="grid gap-6 md:grid-cols-3 items-stretch max-w-5xl mx-auto">
          {/* Pillar 1: Tracking & Reminders */}
          <div className="flex flex-col justify-between rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xs text-center shadow-lg hover:border-blue-400/40 transition-colors">
            <div>
              <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl mb-5">
                <img src={fram3} alt="Tracking & Reminders" className="h-full w-full object-cover" />
              </div>
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/20 text-blue-300 mb-3 border border-blue-400/20">
                <BellRing className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-white">Tracking &amp; Reminders</h3>
              <p className="mt-2 text-xs sm:text-sm text-blue-100/70 leading-relaxed">
                Keep track of who owes you and get payment reminders.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-white/10">
              <Link
                to="/solutions/tracking"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-blue-300 hover:text-white transition-colors"
              >
                <span>Explore Tracking</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Pillar 2: Trade Credit (Center Highlighted) */}
          <div className="flex flex-col justify-between rounded-3xl border-2 border-blue-400 bg-blue-950/60 p-6 backdrop-blur-xs text-center shadow-2xl relative md:-translate-y-2">
            <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-blue-500 px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white shadow-xs">
              Flagship Platform
            </span>
            <div>
              <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl mb-5">
                <img src={fram1} alt="Trade Credit" className="h-full w-full object-cover" />
              </div>
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-white mb-3 shadow-sm">
                <Store className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-white">Trade Credit</h3>
              <p className="mt-2 text-xs sm:text-sm text-blue-100/80 leading-relaxed">
                Buy or sell goods on credit with confidence.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-white/15">
              <Link
                to="/solutions/trade-credit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3 text-xs sm:text-sm font-semibold text-white hover:bg-blue-500 transition-colors shadow-sm"
              >
                <span>Explore Trade Credit</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Pillar 3: Recovery */}
          <div className="flex flex-col justify-between rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xs text-center shadow-lg hover:border-purple-400/40 transition-colors">
            <div>
              <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl mb-5">
                <img src={fram2} alt="Recovery" className="h-full w-full object-cover" />
              </div>
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-500/20 text-purple-300 mb-3 border border-purple-400/20">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-white">Recovery</h3>
              <p className="mt-2 text-xs sm:text-sm text-blue-100/70 leading-relaxed">
                Get help recovering unpaid money.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-white/10">
              <Link
                to="/solutions/recovery-business"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-purple-300 hover:text-white transition-colors"
              >
                <span>Explore Recovery</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Strip from image6.png: Same customers. A stronger future. */}
        <div className="mt-14 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xs max-w-5xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h4 className="text-lg font-bold text-white">Same customers. A stronger future.</h4>
            <p className="text-xs text-blue-200/70 mt-0.5">Empowering sustainable commercial growth across Nigeria.</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-semibold text-blue-100">
            <div className="flex items-center gap-2 rounded-lg bg-white/5 px-3 py-2 border border-white/10">
              <TrendingUp className="h-3.5 w-3.5 text-blue-400" />
              <span>More sales</span>
            </div>
            <div className="flex items-center gap-2 rounded-lg bg-white/5 px-3 py-2 border border-white/10">
              <Handshake className="h-3.5 w-3.5 text-emerald-400" />
              <span>Better relationships</span>
            </div>
            <div className="flex items-center gap-2 rounded-lg bg-white/5 px-3 py-2 border border-white/10">
              <Clock className="h-3.5 w-3.5 text-amber-400" />
              <span>Less time chasing</span>
            </div>
            <div className="flex items-center gap-2 rounded-lg bg-white/5 px-3 py-2 border border-white/10">
              <ShieldCheck className="h-3.5 w-3.5 text-blue-400" />
              <span>Clearer credit history</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
