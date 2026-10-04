import { Check, ArrowRight, ShieldCheck, Store, BellRing, Scale, ShoppingBag } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useMerchant } from "@/lib/merchant-context";

export function Step4Done({ isFail = false }: { isFail?: boolean }) {
  const { merchant } = useMerchant();

  const activeServicesList = [
    { key: "tracking", label: "Tracking & Reminders", icon: BellRing, active: merchant.activeServices.tracking },
    { key: "tradeCreditSelling", label: "Trade Credit (Selling)", icon: Store, active: merchant.activeServices.tradeCreditSelling },
    { key: "tradeCreditBuying", label: "Trade Credit (Buying)", icon: ShoppingBag, active: merchant.activeServices.tradeCreditBuying },
    { key: "recovery", label: "Debt Recovery Engine", icon: Scale, active: merchant.activeServices.recovery },
  ].filter((s) => s.active);

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 mx-auto max-w-[520px] px-4 sm:px-0 text-center mt-6 pb-20">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 mb-5 shadow-sm">
        <Check className="h-8 w-8 stroke-[2.5]" />
      </div>

      <h1 className="text-3xl font-bold text-navy mb-2">You're All Set!</h1>
      <p className="text-base font-medium text-brand mb-1">One Account. Multiple Ways to Trade.</p>
      <p className="text-sm text-muted-foreground mb-8 max-w-[420px] mx-auto">
        Your OnCRE Merchant Account is active. You can now track credit, transact with partners, and unlock new capabilities anytime.
      </p>

      {/* Account Overview Card */}
      <div className="rounded-2xl border border-border bg-white p-6 text-left shadow-sm mb-8 space-y-4">
        <div className="flex items-center justify-between border-b border-border/60 pb-4">
          <div>
            <span className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Merchant Account</span>
            <h3 className="text-lg font-bold text-navy">{merchant.businessName || "Precious Ajonode Group"}</h3>
            <p className="text-xs text-muted-foreground">{merchant.fullName} · {merchant.phone}</p>
          </div>
          <div className="flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-semibold text-emerald-700">
            <ShieldCheck className="h-4 w-4" />
            <span>Verified Merchant</span>
          </div>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2.5">
            Activated Capabilities
          </h4>
          <div className="grid gap-2 sm:grid-cols-2">
            {activeServicesList.map((svc) => (
              <div key={svc.key} className="flex items-center gap-2 rounded-lg bg-slate-50 border border-slate-100 p-2.5 text-xs font-medium text-navy">
                <svc.icon className="h-4 w-4 text-brand shrink-0" />
                <span>{svc.label}</span>
              </div>
            ))}
          </div>
        </div>

        {merchant.inviterName && (
          <div className="rounded-lg bg-blue-50/70 border border-blue-100 p-3 text-xs text-navy leading-relaxed">
            Connected partner: <span className="font-semibold text-brand">{merchant.inviterName}</span>. Your credit line request is pending their review.
          </div>
        )}
      </div>

      <Link
        to="/dashboard"
        className="mx-auto flex w-full max-w-[360px] items-center justify-center gap-2 rounded-md bg-brand py-3.5 text-sm font-semibold text-white transition-all hover:bg-brand/90 shadow-sm"
      >
        <span>Enter Merchant Dashboard</span>
        <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  );
}
