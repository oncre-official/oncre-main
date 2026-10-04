import { ShoppingBag, Store, BellRing, Scale, ChevronRight } from "lucide-react";
import { MerchantServiceType } from "@/lib/merchant-context";

interface UnifiedActionGridProps {
  currentMode: MerchantServiceType;
  showKanbanView: boolean;
  onToggleKanban: () => void;
  onOpenRecommendSeller: () => void;
  onOpenInviteBuyer: () => void;
  onOpenRecordCredit: () => void;
  onOpenSubmitCase: () => void;
}

export function UnifiedActionGrid({
  currentMode,
  showKanbanView,
  onToggleKanban,
  onOpenRecommendSeller,
  onOpenInviteBuyer,
  onOpenRecordCredit,
  onOpenSubmitCase,
}: UnifiedActionGridProps) {
  if (currentMode !== "all" && !showKanbanView) return null;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-navy">What would you like to do?</h2>
          <p className="text-xs text-muted-foreground">Select a service to access tools or manage active cases.</p>
        </div>
        <button
          onClick={onToggleKanban}
          className="text-xs font-semibold text-brand hover:underline cursor-pointer"
        >
          {showKanbanView ? "Hide Recovery Pipeline" : "View Case Pipeline"}
        </button>
      </div>

      <div className="space-y-3">
        {/* Row 1: Buy Goods on Credit */}
        <div 
          onClick={onOpenRecommendSeller}
          className="group flex items-center justify-between rounded-2xl border border-border bg-white p-5 transition-all hover:border-brand hover:shadow-sm cursor-pointer"
        >
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-brand group-hover:bg-brand group-hover:text-white transition-colors">
              <ShoppingBag className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-base font-bold text-navy group-hover:text-brand transition-colors">
                Buy Goods on Credit
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                Get stock and supplies on credit from participating wholesalers and distributors
              </p>
            </div>
          </div>
          <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-brand group-hover:translate-x-1 transition-all" />
        </div>

        {/* Row 2: Sell Goods on Credit */}
        <div 
          onClick={onOpenInviteBuyer}
          className="group flex items-center justify-between rounded-2xl border border-border bg-white p-5 transition-all hover:border-brand hover:shadow-sm cursor-pointer"
        >
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700 group-hover:bg-indigo-700 group-hover:text-white transition-colors">
              <Store className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-base font-bold text-navy group-hover:text-indigo-700 transition-colors">
                Sell Goods on Credit
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                Extend credit to verified retail buyers with automated payment schedules
              </p>
            </div>
          </div>
          <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-brand group-hover:translate-x-1 transition-all" />
        </div>

        {/* Row 3: Track & Remind */}
        <div 
          onClick={onOpenRecordCredit}
          className="group flex items-center justify-between rounded-2xl border border-border bg-white p-5 transition-all hover:border-brand hover:shadow-sm cursor-pointer"
        >
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-700 group-hover:bg-amber-600 group-hover:text-white transition-colors">
              <BellRing className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-base font-bold text-navy group-hover:text-amber-700 transition-colors">
                Track &amp; Remind
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                See who owes you and send automatic WhatsApp &amp; SMS payment reminders
              </p>
            </div>
          </div>
          <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-brand group-hover:translate-x-1 transition-all" />
        </div>

        {/* Row 4: Recover My Money */}
        <div 
          onClick={() => {
            if (!showKanbanView) onToggleKanban();
            onOpenSubmitCase();
          }}
          className="group flex items-center justify-between rounded-2xl border border-border bg-white p-5 transition-all hover:border-brand hover:shadow-sm cursor-pointer"
        >
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-purple-700 group-hover:bg-purple-700 group-hover:text-white transition-colors">
              <Scale className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-base font-bold text-navy group-hover:text-purple-700 transition-colors">
                Recover My Money
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                Get help with unpaid debts through OnCRE's 21-day structured recovery engine
              </p>
            </div>
          </div>
          <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-brand group-hover:translate-x-1 transition-all" />
        </div>
      </div>
    </div>
  );
}
