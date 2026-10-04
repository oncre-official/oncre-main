import { Store, ShoppingBag, ShieldCheck } from "lucide-react";
import { MerchantServiceType } from "@/lib/merchant-context";

interface DashboardHeroCardProps {
  currentMode: MerchantServiceType;
  merchant: {
    fullName: string;
    businessName: string;
  };
  onOpenInviteBuyer: () => void;
  onOpenRecommendSeller: () => void;
}

export function DashboardHeroCard({
  currentMode,
  merchant,
  onOpenInviteBuyer,
  onOpenRecommendSeller,
}: DashboardHeroCardProps) {
  return (
    <div className="rounded-2xl bg-[#0F224A] text-white p-6 sm:p-8 shadow-md relative overflow-hidden">
      {/* Subtle decorative glow */}
      <div className="absolute -right-20 -top-20 w-80 h-80 rounded-full bg-blue-600/15 blur-3xl pointer-events-none" />

      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2.5 mb-2">
            <span className="text-xs uppercase tracking-widest text-blue-200/80 font-bold">OnCRE Dashboard</span>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 text-[10px] font-semibold">
              <ShieldCheck className="h-3 w-3" />
              <span>Verified</span>
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
            {currentMode === "all" && `Good morning, ${merchant.fullName}`}
            {currentMode === "tracking" && `Hello, ${merchant.fullName}`}
            {currentMode === "trade-credit" && `Hello, ${merchant.businessName || merchant.fullName}`}
            {currentMode === "recovery" && `Hello, ${merchant.businessName || merchant.fullName}`}
          </h1>

          <p className="mt-1 text-sm text-blue-100/70">
            {currentMode === "all" && "Here's what's happening with your business across all active channels."}
            {currentMode === "tracking" && "Uses Tracking & Reminders only."}
            {currentMode === "trade-credit" && "Uses Trade Credit and Tracking."}
            {currentMode === "recovery" && "Uses Recovery only."}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={onOpenInviteBuyer}
            className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 px-3.5 py-2 text-xs font-semibold text-white transition-all cursor-pointer backdrop-blur"
          >
            <Store className="h-3.5 w-3.5 text-blue-300" />
            <span>Invite Buyer on Credit</span>
          </button>
          <button
            onClick={onOpenRecommendSeller}
            className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 px-3.5 py-2 text-xs font-semibold text-white transition-all cursor-pointer backdrop-blur"
          >
            <ShoppingBag className="h-3.5 w-3.5 text-emerald-300" />
            <span>Recommend a Seller</span>
          </button>
        </div>
      </div>

      {/* Dynamic Financial Metrics Bar */}
      <div className="mt-8 pt-6 border-t border-white/10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {/* Metric: Money Owed to You */}
        {currentMode !== "recovery" && (
          <div className="rounded-xl bg-white/5 border border-white/10 p-4 backdrop-blur-xs">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-medium text-blue-200">Money Owed to You</span>
              <span className="inline-flex items-center rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 text-[10px] font-medium">
                Service active
              </span>
            </div>
            <div className="text-3xl font-extrabold tracking-tight text-white mt-1">
              {currentMode === "trade-credit" ? "₦780,000" : "₦450,000"}
            </div>
            <p className="mt-1 text-[11px] text-blue-200/70">
              {currentMode === "trade-credit" ? "Across 5 trade credit buyers" : "Across 8 credit sales customers"}
            </p>
          </div>
        )}

        {/* Metric: Money You Owe (Visible in Unified & Trade Credit) */}
        {(currentMode === "all" || currentMode === "trade-credit") && (
          <div className="rounded-xl bg-white/5 border border-white/10 p-4 backdrop-blur-xs">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-medium text-blue-200">Money You Owe</span>
              <span className="inline-flex items-center rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30 px-2 py-0.5 text-[10px] font-medium">
                Trade Credit Limit
              </span>
            </div>
            <div className="text-3xl font-extrabold tracking-tight text-white mt-1">
              ₦120,000
            </div>
            <p className="mt-1 text-[11px] text-blue-200/70">
              Owed to 1 verified supplier (Next due in 14 days)
            </p>
          </div>
        )}

        {/* Metric: Total Submitted for Recovery */}
        {(currentMode === "all" || currentMode === "recovery") && (
          <div className="rounded-xl bg-white/5 border border-white/10 p-4 backdrop-blur-xs">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-medium text-blue-200">Total Submitted for Recovery</span>
              <span className="inline-flex items-center rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30 px-2 py-0.5 text-[10px] font-medium">
                Recovery active
              </span>
            </div>
            <div className="text-3xl font-extrabold tracking-tight text-white mt-1">
              ₦1,200,000
            </div>
            <p className="mt-1 text-[11px] text-blue-200/70">
              3 debtor cases in 21-day recovery engine
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
