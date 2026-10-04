import { useState } from "react";
import { BellRing, Store, ShoppingBag, Scale, Check, ArrowRight, ShieldCheck, Info } from "lucide-react";
import { cn } from "@/lib/utils";
import { useMerchant } from "@/lib/merchant-context";

export function Step3Activate({ onNext }: { onNext: () => void }) {
  const { merchant, setMerchant } = useMerchant();

  const [tracking, setTracking] = useState<boolean>(true);
  const [tradeCreditSelling, setTradeCreditSelling] = useState<boolean>(merchant.activeServices.tradeCreditSelling ?? true);
  const [tradeCreditBuying, setTradeCreditBuying] = useState<boolean>(merchant.activeServices.tradeCreditBuying ?? false);
  const [recovery, setRecovery] = useState<boolean>(merchant.activeServices.recovery ?? false);

  const handleFinish = () => {
    setMerchant((prev) => ({
      ...prev,
      activeServices: {
        tracking,
        tradeCreditSelling,
        tradeCreditBuying,
        recovery,
      },
    }));
    onNext();
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 mx-auto max-w-[680px] px-4 sm:px-0 text-center mt-6 pb-20">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-blue-100 text-brand mb-4 shadow-sm">
        <ShieldCheck className="h-7 w-7" />
      </div>

      <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 border border-blue-100 px-3 py-1 mb-2 text-xs font-semibold text-brand">
        Progressive Activation
      </div>

      <h1 className="text-3xl font-bold text-navy mb-2">Choose your starting capabilities</h1>
      <p className="text-sm text-muted-foreground mb-8 max-w-[560px] mx-auto leading-relaxed">
        Rather than requiring you to activate every service during onboarding, OnCRE uses <strong>progressive activation</strong>. Your merchant account stays the same as you unlock more features.
      </p>

      {/* Services Selection Grid */}
      <div className="space-y-3.5 text-left mb-8">
        {/* Service 1: Tracking & Reminders */}
        <div
          onClick={() => setTracking(true)}
          className={cn(
            "rounded-xl border p-4 sm:p-5 transition-all cursor-pointer relative flex items-start gap-4 shadow-sm",
            tracking ? "border-brand bg-blue-50/40 ring-1 ring-brand" : "border-border bg-white hover:border-gray-300"
          )}
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-brand mt-0.5">
            <BellRing className="h-5 w-5" />
          </div>
          <div className="flex-1">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-base font-semibold text-navy">Tracking &amp; Reminders</h3>
              <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-800">
                Included Immediately
              </span>
            </div>
            <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
              Record credit given to customers, log transactions, and auto-send WhatsApp &amp; SMS reminders.
            </p>
            <p className="mt-2 text-[11px] font-medium text-brand">
              Available: After merchant registration &amp; setup (no upfront fee).
            </p>
          </div>
          <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded border border-brand bg-brand text-white mt-1">
            <Check className="h-3.5 w-3.5 stroke-[3]" />
          </div>
        </div>

        {/* Service 2: Trade Credit - Selling */}
        <div
          onClick={() => setTradeCreditSelling(!tradeCreditSelling)}
          className={cn(
            "rounded-xl border p-4 sm:p-5 transition-all cursor-pointer relative flex items-start gap-4 shadow-sm",
            tradeCreditSelling ? "border-brand bg-blue-50/40 ring-1 ring-brand" : "border-border bg-white hover:border-gray-300"
          )}
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-indigo-100 text-indigo-700 mt-0.5">
            <Store className="h-5 w-5" />
          </div>
          <div className="flex-1">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-base font-semibold text-navy">Trade Credit — Selling</h3>
              <span className="rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-semibold text-brand">
                For Sellers
              </span>
            </div>
            <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
              Extend credit safely to approved retail buyers with verified limits and automated collection schedules.
            </p>
            <p className="mt-2 text-[11px] font-medium text-navy/70">
              Available: After merchant onboarding and service activation.
            </p>
          </div>
          <div
            className={cn(
              "flex h-5 w-5 shrink-0 items-center justify-center rounded border mt-1 transition-colors",
              tradeCreditSelling ? "border-brand bg-brand text-white" : "border-gray-300 bg-white"
            )}
          >
            {tradeCreditSelling && <Check className="h-3.5 w-3.5 stroke-[3]" />}
          </div>
        </div>

        {/* Service 3: Trade Credit - Buying */}
        <div
          onClick={() => setTradeCreditBuying(!tradeCreditBuying)}
          className={cn(
            "rounded-xl border p-4 sm:p-5 transition-all cursor-pointer relative flex items-start gap-4 shadow-sm",
            tradeCreditBuying ? "border-brand bg-blue-50/40 ring-1 ring-brand" : "border-border bg-white hover:border-gray-300"
          )}
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-700 mt-0.5">
            <ShoppingBag className="h-5 w-5" />
          </div>
          <div className="flex-1">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-base font-semibold text-navy">Trade Credit — Buying</h3>
              <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-900">
                For Buyers
              </span>
            </div>
            <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
              Request stock and inventory on credit from participating wholesalers and distributors.
            </p>
            <p className="mt-2 text-[11px] font-medium text-navy/70">
              Available: After required verification and credit assessment.
            </p>
          </div>
          <div
            className={cn(
              "flex h-5 w-5 shrink-0 items-center justify-center rounded border mt-1 transition-colors",
              tradeCreditBuying ? "border-brand bg-brand text-white" : "border-gray-300 bg-white"
            )}
          >
            {tradeCreditBuying && <Check className="h-3.5 w-3.5 stroke-[3]" />}
          </div>
        </div>

        {/* Service 4: Recovery */}
        <div
          onClick={() => setRecovery(!recovery)}
          className={cn(
            "rounded-xl border p-4 sm:p-5 transition-all cursor-pointer relative flex items-start gap-4 shadow-sm",
            recovery ? "border-brand bg-blue-50/40 ring-1 ring-brand" : "border-border bg-white hover:border-gray-300"
          )}
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-purple-100 text-purple-700 mt-0.5">
            <Scale className="h-5 w-5" />
          </div>
          <div className="flex-1">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-base font-semibold text-navy">Debt Recovery</h3>
              <span className="rounded-full bg-purple-100 px-2.5 py-0.5 text-xs font-semibold text-purple-800">
                Case-by-Case
              </span>
            </div>
            <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
              Submit unpaid overdue debts for OnCRE's 21-day automated recovery engine.
            </p>
            <p className="mt-2 text-[11px] font-medium text-navy/70">
              Available: When you submit an eligible case and complete the mandate.
            </p>
          </div>
          <div
            className={cn(
              "flex h-5 w-5 shrink-0 items-center justify-center rounded border mt-1 transition-colors",
              recovery ? "border-brand bg-brand text-white" : "border-gray-300 bg-white"
            )}
          >
            {recovery && <Check className="h-3.5 w-3.5 stroke-[3]" />}
          </div>
        </div>
      </div>

      {/* Benchmarked Note from Document */}
      <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 mb-8 text-left flex items-start gap-3">
        <Info className="h-5 w-5 text-brand shrink-0 mt-0.5" />
        <div className="text-xs text-muted-foreground leading-relaxed">
          <span className="font-semibold text-navy">How OnCRE Activation Works:</span> Your merchant account stays the same throughout. You don't need to commit to everything upfront. Services can be activated or paused anytime directly from your dashboard.
        </div>
      </div>

      <button
        onClick={handleFinish}
        className="w-full rounded-md bg-brand py-3.5 text-sm font-semibold text-white transition-all hover:bg-brand/90 shadow-sm flex items-center justify-center gap-2 cursor-pointer"
      >
        <span>Complete Activation &amp; Proceed</span>
        <ArrowRight className="h-4 w-4" />
      </button>
    </div>
  );
}
